import { Layout } from '../validators/layoutSchema'

export function assertValidLayout(layout: any) {
  if (!layout || !Array.isArray(layout.nodes)) throw new Error('Invalid layout: missing nodes array')

  for (const n of layout.nodes) {
    if (!n.id) throw new Error('Invalid node: missing id')
    for (const k of ['nx', 'ny', 'nw', 'nh']) {
      const v = Number(n[k])
      if (!Number.isFinite(v) || isNaN(v)) throw new Error(`Invalid coordinate for node ${n.id}: ${k}=${n[k]}`)
      if (k === 'nx' || k === 'ny') {
        if (v < 0 || v > 1) throw new Error(`Coordinate out of range for node ${n.id}: ${k}=${v}`)
      } else {
        if (v <= 0 || v > 1) throw new Error(`Dimension out of range for node ${n.id}: ${k}=${v}`)
      }
    }
  }

  return true
}
