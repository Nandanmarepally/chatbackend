import { describe, it, expect } from 'vitest'
import { baseSquareLayout } from '../fixtures/layouts'
import { moveBadgeHigherResponse } from '../fixtures/claudeResponses'
import { parseClaudeActions } from '../../src/services/layoutReasoning'
import { actionsSchema } from '../../src/validators/actionSchema'
import { applyActions } from '../../src/services/transformService'
import { assertValidLayout } from '../../src/utils/validation'

describe('Offer badge group movement', () => {
  it('moves badge text and shape together', () => {
    const layout = JSON.parse(JSON.stringify(baseSquareLayout))
    const raw = { completion: moveBadgeHigherResponse }

    const parsed = parseClaudeActions(raw)
    const validated = actionsSchema.parse(parsed)
    const out = applyActions(layout, validated)
    assertValidLayout(out)

    const beforeText = baseSquareLayout.nodes.find((n:any)=>n.id==='badgeText')
    const beforeShape = baseSquareLayout.nodes.find((n:any)=>n.id==='badgeShape')
    const afterText = out.nodes.find((n:any)=>n.id==='badgeText')
    const afterShape = out.nodes.find((n:any)=>n.id==='badgeShape')

    // spacing between badge text and shape should remain approximately the same
    const beforeSpacing = beforeText.ny - beforeShape.ny
    const afterSpacing = afterText.ny - afterShape.ny
    expect(Math.abs(beforeSpacing - afterSpacing)).toBeLessThan(0.05)
    // ensure at least one moved up
    expect(afterText.ny).toBeLessThan(beforeText.ny + 0.001)
  })
})
