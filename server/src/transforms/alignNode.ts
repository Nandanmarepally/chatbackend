import { findNodeByTarget } from './utils'
import { deepClone } from '../utils/deepClone'

export function alignNode(layout: any, action: any) {
  const next = deepClone(layout)
  const { target, alignment, reference = 'artboard' } = action
  const node = findNodeByTarget(next, target)
  if (!node) throw new Error(`Node not found: ${target}`)

  let refBox = { nx: 0, ny: 0, nw: 1, nh: 1 }
  if (reference !== 'artboard') {
    const refNode = findNodeByTarget(next, reference)
    if (!refNode) throw new Error(`Reference node not found: ${reference}`)
    refBox = refNode
  }

  switch (alignment) {
    case 'left':
      node.nx = refBox.nx
      break
    case 'center':
    case 'middle':
      node.nx = refBox.nx + (refBox.nw - node.nw) / 2
      break
    case 'right':
      node.nx = refBox.nx + refBox.nw - node.nw
      break
    case 'top':
      node.ny = refBox.ny
      break
    case 'bottom':
      node.ny = refBox.ny + refBox.nh - node.nh
      break
  }

  return next
}
