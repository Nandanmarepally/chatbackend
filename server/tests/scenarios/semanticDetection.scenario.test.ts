import { describe, it, expect } from 'vitest'
import { baseSquareLayout } from '../fixtures/layouts'
import { detectHeadline, detectProduct, detectOfferBadge, detectCTA, detectBackground } from '../../src/services/semantic'

describe('Semantic node detection', () => {
  it('detects headline, product, badge, cta, background', () => {
    const layout = JSON.parse(JSON.stringify(baseSquareLayout))
    const h = detectHeadline(layout)
    const p = detectProduct(layout)
    const b = detectOfferBadge(layout)
    const c = detectCTA(layout)
    const bg = detectBackground(layout)

    expect(h).toBe('headline')
    expect(p).toBe('product')
    expect(String(b)).toContain('badge')
    expect(c).toBe('cta')
    expect(bg).toBe('bg')
  })
})
