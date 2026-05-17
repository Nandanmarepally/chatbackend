import { findNodeByTarget } from './utils'
import { deepClone } from '../utils/deepClone'

export function resizeNode(layout: any, action: any) {
  const next = deepClone(layout)
  const { target, nw, nh, scale } = action
  const node = findNodeByTarget(next, target)
  if (!node) throw new Error(`Node not found: ${target}`)

  if (typeof scale === 'number') {
    node.nw = Math.max(0.0001, node.nw * scale)
    node.nh = Math.max(0.0001, node.nh * scale)
  }

  if (typeof nw === 'number') node.nw = Math.max(0.0001, nw)
  if (typeof nh === 'number') node.nh = Math.max(0.0001, nh)

  return next
}
