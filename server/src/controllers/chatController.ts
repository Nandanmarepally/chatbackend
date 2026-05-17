import { Request, Response, NextFunction } from 'express'
import { layoutSchema } from '../validators/layoutSchema'
import { actionsSchema } from '../validators/actionSchema'
import { SYSTEM_PROMPT } from '../prompts/systemPrompt'
import { callClaude } from '../services/claudeService'
import { parseClaudeActions } from '../services/layoutReasoning'
import { applyActions } from '../services/transformService'
import { addMessage, addAction, getRecentMessages, getLastModifiedNode } from '../services/contextMemory'

export async function handleChat(req: Request, res: Response, next: NextFunction) {
  try {
    const { layout, prompt, sessionId = 'default' } = req.body

    const parsed = layoutSchema.safeParse(layout)
    if (!parsed.success) return res.status(400).json({ error: parsed.error.format() })

    // store user message in memory
    addMessage(sessionId, 'user', prompt)

    const recent = getRecentMessages(sessionId)
    const combinedSystem = [SYSTEM_PROMPT]
    for (const m of recent) combinedSystem.push(`${m.role}: ${m.content}`)
    
    // Inject current layout into the context
    combinedSystem.push(`\nCURRENT LAYOUT:\n${JSON.stringify(layout, null, 2)}`)
    const systemText = combinedSystem.join('\n')

    const claudeResp = await callClaude(prompt, systemText)

    let parsedActions: any
    try {
      parsedActions = parseClaudeActions(claudeResp.raw || claudeResp.text || claudeResp)
    } catch (err) {
      // attempt one retry with explicit system reminder
      const retryPrompt = `${SYSTEM_PROMPT}\n\nIMPORTANT: Return ONLY the JSON described in the schema.`
      const retryResp = await callClaude(prompt, retryPrompt)
      parsedActions = parseClaudeActions(retryResp.raw || retryResp.text || retryResp)
    }

    // Resolve pronoun targets (e.g., "it") to last modified node in session
    const lastNode = getLastModifiedNode(sessionId)
    if (lastNode && parsedActions?.actions) {
      for (const a of parsedActions.actions) {
        if (typeof a.target === 'string') {
          const t = a.target.toLowerCase().trim()
          if (['it', 'this', 'that', 'them'].includes(t)) {
            a.target = lastNode
          }
        }
      }
    }

    const validated = actionsSchema.parse(parsedActions)

    // apply transforms
    const newLayout = applyActions(layout, validated)

    // store assistant message and actions
    addMessage(sessionId, 'assistant', JSON.stringify({ explanation: validated.explanation, actions: validated.actions }))
    for (const a of validated.actions) addAction(sessionId, a)

    return res.json({ success: true, assistantMessage: validated.explanation, actions: validated.actions, updatedLayout: newLayout })
  } catch (err) {
    next(err)
  }
}
