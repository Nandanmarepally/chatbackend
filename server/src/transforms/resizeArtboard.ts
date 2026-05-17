import { deepClone } from '../utils/deepClone'

export function resizeArtboard(layout: any, action: any) {
  const next = deepClone(layout)
  const { width, height } = action
  if (typeof width !== 'number' || typeof height !== 'number') throw new Error('resize_artboard requires width and height')

  next.artboard = next.artboard || {}
  next.artboard.width = width
  next.artboard.height = height

  // coordinates remain normalized; no node mutation
  return next
}
