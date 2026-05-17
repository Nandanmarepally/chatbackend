import { z } from 'zod'
import { actionsSchema } from '../validators/actionSchema'

export function parseClaudeActions(rawResponse: any) {
  const text = rawResponse?.completion || rawResponse?.output || rawResponse?.text || rawResponse?.response || JSON.stringify(rawResponse)

  // Try to parse JSON directly
  try {
    const parsed = JSON.parse(String(text))
    const validated = actionsSchema.parse(parsed)
    return validated
  } catch (err) {
    // fallback: extract JSON substring
    const m = /\{[\s\S]*\}/m.exec(String(text))
    if (m) {
      try {
        const parsed = JSON.parse(m[0])
        const validated = actionsSchema.parse(parsed)
        return validated
      } catch (e) {
        // log and throw
        // eslint-disable-next-line no-console
        console.warn('Failed to parse JSON actions from Claude response:', e)
        throw new Error('Failed to parse JSON actions from Claude response')
      }
    }
  }

  // eslint-disable-next-line no-console
  console.warn('No JSON actions found in Claude response. Raw:', text)
  throw new Error('No JSON actions found in Claude response')
}
