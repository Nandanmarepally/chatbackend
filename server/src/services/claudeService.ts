import { Anthropic } from '@anthropic-ai/sdk'
import { logger } from '../utils/logger'

const MAX_RETRIES = 3

export async function callClaude(userPrompt: string, systemPrompt = '', timeoutMs = 15000) {
  const apiKey = process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY

  // MOCK MODE: If no API key is provided, simulate the LLM to allow UI/UX testing
  if (!apiKey || apiKey === 'your_api_key_here' || apiKey === 'mock') {
    logger.info('Using Mock Claude Service because no valid API key was found.');
    // Simulate network delay
    await new Promise(r => setTimeout(r, 1500));

    const lowerPrompt = userPrompt.toLowerCase();
    let actions: any[] = [];
    let explanation = "I've updated the layout as requested.";

    if (lowerPrompt.includes("9:16")) {
      explanation = "Converted the artboard to 9:16 aspect ratio (1080x1920).";
      actions = [{ type: "resize_artboard", width: 1080, height: 1920 }];
    } else if (lowerPrompt.includes("headline to top")) {
      explanation = "Moved the headline to the top of the canvas.";
      actions = [{ type: "move_node", target: "headline", position: "top" }];
    } else if (lowerPrompt.includes("badge higher")) {
      explanation = "Moved the offer badge slightly higher.";
      actions = [{ type: "move_group", target: "badge", dy: -0.1 }]; // Assuming 'badge' is a group or node
    } else if (lowerPrompt.includes("headline smaller")) {
      explanation = "Reduced the size of the headline.";
      actions = [{ type: "resize_node", target: "headline", scale: 0.8 }];
    } else {
      explanation = "I received your instruction. I am currently running in Mock Mode, so here is a simulated slight resize.";
      actions = [{ type: "resize_node", target: "headline", scale: 0.95 }];
    }

    return { raw: {}, text: JSON.stringify({ explanation, actions }) };
  }

  const client = new Anthropic({ apiKey })
  const model = process.env.CLAUDE_MODEL || 'claude-3-haiku-20240307'

  let lastErr: any = null
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const resp = await client.messages.create({
        model,
        max_tokens: 1500,
        temperature: 0.0,
        system: systemPrompt,
        messages: [
          { role: 'user', content: userPrompt }
        ]
      })

      const text = resp.content[0].type === 'text' ? resp.content[0].text : ''

      logger.debug('Claude response length:', String(text).length)

      return { raw: resp, text }
    } catch (err: any) {
      lastErr = err
      // eslint-disable-next-line no-console
      console.warn(`Claude call failed (attempt ${attempt + 1}):`, err?.message || err)
      // exponential backoff
      const backoff = 200 * Math.pow(2, attempt)
      await new Promise((r) => setTimeout(r, backoff))
    }
  }

  throw new Error(`Claude API failed after ${MAX_RETRIES} attempts: ${lastErr?.message || lastErr}`)
}
