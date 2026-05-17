import request from 'supertest'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import app from '../../src/index'
import * as claudeSvc from '../../src/services/claudeService'
import { baseSquareLayout } from '../fixtures/layouts'
import { aspectRatioResponse, moveBadgeHigherResponse, moveHeadlineThenSmallerResponses } from '../fixtures/claudeResponses'

describe('HTTP /api/chat integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('convert to 9:16 via API', async () => {
    const mock = vi.spyOn(claudeSvc, 'callClaude').mockResolvedValue({ raw: { completion: aspectRatioResponse(900, 1600) }, text: '' })

    const res = await request(app)
      .post('/api/chat')
      .send({ sessionId: 'int-1', prompt: 'Convert to 9:16', layout: baseSquareLayout })
      .set('Content-Type', 'application/json')

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.updatedLayout.artboard.width).toBe(900)
    expect(res.body.updatedLayout.artboard.height).toBe(1600)
    mock.mockRestore()
  })

  it('move headline then make it smaller via API (follow-up)', async () => {
    // first response: move headline
    const mock = vi.spyOn(claudeSvc, 'callClaude')
      .mockResolvedValueOnce({ raw: { completion: moveHeadlineThenSmallerResponses.first }, text: '' })
      .mockResolvedValueOnce({ raw: { completion: moveHeadlineThenSmallerResponses.second }, text: '' })

    const layout1 = JSON.parse(JSON.stringify(baseSquareLayout))
    const r1 = await request(app).post('/api/chat').send({ sessionId: 'int-2', prompt: 'Move the headline to the top', layout: layout1 })
    expect(r1.status).toBe(200)
    expect(r1.body.success).toBe(true)
    expect(r1.body.updatedLayout.nodes.find((n:any)=>n.id==='headline').ny).toBe(0)

    const r2 = await request(app).post('/api/chat').send({ sessionId: 'int-2', prompt: 'Make it smaller', layout: r1.body.updatedLayout })
    expect(r2.status).toBe(200)
    expect(r2.body.success).toBe(true)
    const before = r1.body.updatedLayout.nodes.find((n:any)=>n.id==='headline')
    const after = r2.body.updatedLayout.nodes.find((n:any)=>n.id==='headline')
    expect(after.nw).toBeLessThan(before.nw)
    mock.mockRestore()
  })

  it('move offer badge higher via API', async () => {
    const mock = vi.spyOn(claudeSvc, 'callClaude').mockResolvedValue({ raw: { completion: moveBadgeHigherResponse }, text: '' })

    const res = await request(app).post('/api/chat').send({ sessionId: 'int-3', prompt: 'Move the offer badge higher', layout: baseSquareLayout })
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    // ensure validation succeeded
    const afterText = res.body.updatedLayout.nodes.find((n:any)=>n.id==='badgeText')
    const afterShape = res.body.updatedLayout.nodes.find((n:any)=>n.id==='badgeShape')
    expect(afterText.ny).toBeLessThan(baseSquareLayout.nodes.find((n:any)=>n.id==='badgeText').ny)
    // spacing preserved
    const beforeSpacing = baseSquareLayout.nodes.find((n:any)=>n.id==='badgeText').ny - baseSquareLayout.nodes.find((n:any)=>n.id==='badgeShape').ny
    const afterSpacing = afterText.ny - afterShape.ny
    expect(Math.abs(beforeSpacing - afterSpacing)).toBeLessThan(0.05)
    mock.mockRestore()
  })

  it('returns error for malformed Claude JSON', async () => {
    const mock = vi.spyOn(claudeSvc, 'callClaude').mockResolvedValue({ raw: { completion: 'not a json' }, text: '' })

    const res = await request(app).post('/api/chat').send({ sessionId: 'int-4', prompt: 'Do something', layout: baseSquareLayout })
    expect(res.status).toBeGreaterThanOrEqual(400)
    expect(res.body).toHaveProperty('error')
    mock.mockRestore()
  })
})
