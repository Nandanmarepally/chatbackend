import { deepClone } from '../utils/deepClone'

export function normalizeCoordinates(layout: any) {
  const next = deepClone(layout)
  if (!Array.isArray(next.nodes)) return next

  for (const node of next.nodes) {
    node.nx = Math.min(1, Math.max(0, Number(node.nx) || 0))
    node.ny = Math.min(1, Math.max(0, Number(node.ny) || 0))
    node.nw = Math.min(1, Math.max(0.0001, Number(node.nw) || 0.01))
    node.nh = Math.min(1, Math.max(0.0001, Number(node.nh) || 0.01))

    // ensure node stays within bounds
    node.nx = Math.min(node.nx, 1 - node.nw)
    node.ny = Math.min(node.ny, 1 - node.nh)
  }

  return next
}
export const clamp = (val: number, min: number = 0, max: number = 1): number => {
  return Math.max(min, Math.min(max, val));
};

export const round = (val: number, decimals: number = 4): number => {
  const multiplier = Math.pow(10, decimals);
  return Math.round(val * multiplier) / multiplier;
};

export const normalizeValue = (val: number): number => {
  return round(clamp(val));
};
