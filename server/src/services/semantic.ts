import { Layout } from '../validators/layoutSchema'

function textIncludes(n: any, keys: string[]) {
  const txt = String(n.text || n.name || '').toLowerCase()
  return keys.some((k) => txt.includes(k))
}

export function detectHeadline(layout: Layout) {
  // prefer node named headline or with largest fontSize
  const byName = layout.nodes.find((n) => String(n.name || '').toLowerCase().includes('headline'))
  if (byName) return byName.id

  let best = null
  for (const n of layout.nodes) {
    if (n.fontSize && (!best || (n.fontSize > (best.fontSize || 0)))) best = n
  }
  return best?.id || null
}

export function detectProduct(layout: Layout) {
  const byName = layout.nodes.find((n) => String(n.name || '').toLowerCase().includes('product'))
  if (byName) return byName.id

  const imageLike = layout.nodes.find((n) => String(n.type || '').toLowerCase().includes('image') || (n.nw > 0.3 && n.nh > 0.3))
  return imageLike?.id || null
}

export function detectOfferBadge(layout: Layout) {
  // find nodes with text including '%' or 'off'
  const badgeText = layout.nodes.find((n) => textIncludes(n, ['% off', '%', 'off']))
  if (!badgeText) return null

  // find nearby shape node within small distance
  const near = layout.nodes.find((n) => n.type && String(n.type).toLowerCase().includes('shape') && distance(n, badgeText) < 0.2)
  if (near) return `${badgeText.id}::group`
  return badgeText.id
}

export function detectCTA(layout: Layout) {
  const byName = layout.nodes.find((n) => String(n.name || '').toLowerCase().includes('cta') || String(n.name || '').toLowerCase().includes('button'))
  if (byName) return byName.id

  // prefer button-like nodes: short text, moderate width, located lower on the artboard
  const candidates = layout.nodes.filter((n) => (n.text || '').length > 0 && (n.text || '').length < 20 && n.nw > 0.05 && n.nw < 0.6)
  // sort by vertical position (lower preferred)
  candidates.sort((a: any, b: any) => (b.ny || 0) - (a.ny || 0))
  return candidates[0]?.id || null
}

export function detectBackground(layout: Layout) {
  const bg = layout.nodes.find((n) => n.nx === 0 && n.ny === 0 && n.nw === 1 && n.nh === 1)
  if (bg) return bg.id
  // fallback: largest node by area
  let best = null
  let bestArea = 0
  for (const n of layout.nodes) {
    const area = n.nw * n.nh
    if (area > bestArea) { bestArea = area; best = n }
  }
  return best?.id || null
}

function distance(a: any, b: any) {
  const ax = (a.nx || 0) + (a.nw || 0) / 2
  const ay = (a.ny || 0) + (a.nh || 0) / 2
  const bx = (b.nx || 0) + (b.nw || 0) / 2
  const by = (b.ny || 0) + (b.nh || 0) / 2
  return Math.hypot(ax - bx, ay - by)
}
