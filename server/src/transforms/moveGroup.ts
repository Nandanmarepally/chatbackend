import { findNodesBySemantic } from './utils'
import { deepClone } from '../utils/deepClone'

export function moveGroup(layout: any, action: any) {
  const next = deepClone(layout)
  const { target, nx, ny } = action

  const nodes = findNodesBySemantic(next, target)
  if (!nodes.length) throw new Error(`Group not found: ${target}`)

  // compute group's top-left
  const minX = Math.min(...nodes.map((n: any) => n.nx))
  const minY = Math.min(...nodes.map((n: any) => n.ny))

  const dx = typeof nx === 'number' ? nx - minX : action.dx || 0
  const dy = typeof ny === 'number' ? ny - minY : action.dy || 0

  for (const node of nodes) {
    node.nx = Math.max(0, Math.min(1 - node.nw, node.nx + dx))
    node.ny = Math.max(0, Math.min(1 - node.nh, node.ny + dy))
  }

  return next
}
