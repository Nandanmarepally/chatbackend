import { describe, it, expect } from 'vitest'
import { baseSquareLayout } from '../fixtures/layouts'
import { aspectRatioResponse } from '../fixtures/claudeResponses'
import { parseClaudeActions } from '../../src/services/layoutReasoning'
import { actionsSchema } from '../../src/validators/actionSchema'
import { applyActions } from '../../src/services/transformService'
import { assertValidLayout } from '../../src/utils/validation'

describe('Aspect ratio conversion scenarios', () => {
  const cases = [
    { name: '1:1 -> 9:16', w: 900, h: 1600 },
    { name: '1:1 -> 16:9', w: 1600, h: 900 },
    { name: '1:1 -> 4:5', w: 800, h: 1000 },
  ]

  for (const c of cases) {
    it(c.name, () => {
      const layout = JSON.parse(JSON.stringify(baseSquareLayout))
      const raw = { completion: aspectRatioResponse(c.w, c.h) }

      const parsed = parseClaudeActions(raw)
      const validated = actionsSchema.parse(parsed)
      const out = applyActions(layout, validated)

      // artboard updated
      expect(out.artboard.width).toBe(c.w)
      expect(out.artboard.height).toBe(c.h)

      // normalized coords stay valid
      assertValidLayout(out)

      // product remains visually dominant (area greater than others except background)
      const product = out.nodes.find((n:any)=>n.id==='product')
      const areas = out.nodes.filter((n:any)=>n.id!=='bg').map((n:any)=>n.nw * n.nh)
      const maxArea = Math.max(...areas)
      expect(product.nw * product.nh).toBeCloseTo(maxArea)
    })
  }
})
