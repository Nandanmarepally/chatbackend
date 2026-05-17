import { Request, Response, NextFunction } from 'express'
import { callClaude } from '../services/claudeService'
import { parseClaudeActions } from '../services/layoutReasoning'
import { applyActions } from '../services/transformService'
import { layoutSchema } from '../validators/layoutSchema'

export async function handleTransform(req: Request, res: Response, next: NextFunction) {
  try {
    const { layout, prompt } = req.body

    const parsed = layoutSchema.safeParse(layout)
    if (!parsed.success) return res.status(400).json({ error: parsed.error.format() })

    const systemPrompt = ''
    const claudeResp = await callClaude(prompt, systemPrompt)

    const { explanation, actions } = parseClaudeActions(claudeResp)

    const newLayout = applyActions(layout, actions)

    return res.json({ success: true, assistantMessage: explanation, actions, updatedLayout: newLayout })
  } catch (err) {
    next(err)
  }
}
