import { findNodeByTarget } from './utils'
import { deepClone } from '../utils/deepClone'

export function moveNode(layout: any, action: any) {
  const next = deepClone(layout)
  const { target, position, nx, ny } = action

  const node = findNodeByTarget(next, target)
  if (!node) throw new Error(`Node not found: ${target}`)

  if (typeof nx === 'number') node.nx = nx
  if (typeof ny === 'number') node.ny = ny

  if (position) {
    switch (position) {
      case 'top':
        node.ny = 0
        break
      case 'bottom':
        node.ny = Math.max(0, 1 - node.nh)
        break
      case 'left':
        node.nx = 0
        break
      case 'right':
        node.nx = Math.max(0, 1 - node.nw)
        break
      case 'center':
        node.nx = Math.max(0, 0.5 - node.nw / 2)
        node.ny = Math.max(0, 0.5 - node.nh / 2)
        break
    }
  }

  return next
}
