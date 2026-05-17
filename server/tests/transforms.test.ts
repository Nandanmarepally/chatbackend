import { describe, it, expect } from 'vitest'
import { moveNode } from '../src/transforms/moveNode'
import { moveGroup } from '../src/transforms/moveGroup'
import { resizeArtboard } from '../src/transforms/resizeArtboard'
import { resizeNode } from '../src/transforms/resizeNode'
import { normalizeCoordinates } from '../src/transforms/normalizeCoordinates'

const sampleLayout = {
  artboard: { width: 1000, height: 1000 },
  nodes: [
    { id: 'headline', name: 'headline', nx: 0.1, ny: 0.5, nw: 0.8, nh: 0.1, fontSize: 48, text: 'Big Sale' },
    { id: 'product', name: 'product image', nx: 0.1, ny: 0.2, nw: 0.4, nh: 0.4, type: 'image' },
    { id: 'badgeText', name: '20% OFF', nx: 0.85, ny: 0.05, nw: 0.1, nh: 0.05, text: '20% OFF' },
    { id: 'badgeShape', name: 'yellow circle', nx: 0.82, ny: 0.03, nw: 0.08, nh: 0.08, type: 'shape' },
  ],
}

describe('transforms', () => {
  it('moveNode is immutable and moves to top', () => {
    const orig = JSON.parse(JSON.stringify(sampleLayout))
    const out = moveNode(sampleLayout, { type: 'move_node', target: 'headline', position: 'top' })
    expect(out).not.toBe(sampleLayout)
    const h = out.nodes.find((n: any) => n.id === 'headline')
    expect(h.ny).toBe(0)
    // original unchanged
    const oh = sampleLayout.nodes.find((n: any) => n.id === 'headline')
    expect(oh.ny).toBe(0.5)
  })

  it('moveGroup moves badge text and shape together', () => {
    const out = moveGroup(sampleLayout, { type: 'move_group', target: '20% OFF', dy: 0.05 })
    const t = out.nodes.find((n: any) => n.id === 'badgeText')
    const s = out.nodes.find((n: any) => n.id === 'badgeShape')
    expect(t.ny).toBeGreaterThan(sampleLayout.nodes.find((n:any)=>n.id==='badgeText').ny)
    expect(s.ny).toBeGreaterThan(sampleLayout.nodes.find((n:any)=>n.id==='badgeShape').ny)
  })

  it('resizeArtboard keeps normalized coordinates', () => {
    const out = resizeArtboard(sampleLayout, { type: 'resize_artboard', width: 1080, height: 1920 })
    expect(out.artboard.width).toBe(1080)
    expect(out.nodes[0].nx).toBe(sampleLayout.nodes[0].nx)
  })

  it('resizeNode scales node immutably', () => {
    const out = resizeNode(sampleLayout, { type: 'resize_node', target: 'headline', scale: 0.5 })
    const h = out.nodes.find((n:any)=>n.id==='headline')
    expect(h.nw).toBeCloseTo(sampleLayout.nodes.find((n:any)=>n.id==='headline').nw * 0.5)
  })

  it('normalizeCoordinates clamps values', () => {
    const broken = JSON.parse(JSON.stringify(sampleLayout))
    broken.nodes[0].nx = -1
    broken.nodes[1].ny = 2
    const out = normalizeCoordinates(broken)
    expect(out.nodes[0].nx).toBeGreaterThanOrEqual(0)
    expect(out.nodes[1].ny).toBeLessThanOrEqual(1)
  })
})
