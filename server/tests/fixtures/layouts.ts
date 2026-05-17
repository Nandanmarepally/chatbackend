export const baseSquareLayout = {
  artboard: { width: 1000, height: 1000 },
  nodes: [
    { id: 'bg', name: 'background', nx: 0, ny: 0, nw: 1, nh: 1, type: 'rect' },
    { id: 'headline', name: 'headline', nx: 0.1, ny: 0.05, nw: 0.8, nh: 0.12, fontSize: 48, text: 'Big Sale' },
    { id: 'product', name: 'product image', nx: 0.1, ny: 0.2, nw: 0.6, nh: 0.5, type: 'image' },
    { id: 'badgeText', name: '20% OFF', nx: 0.85, ny: 0.05, nw: 0.1, nh: 0.05, text: '20% OFF' },
    { id: 'badgeShape', name: 'yellow circle', nx: 0.82, ny: 0.03, nw: 0.08, nh: 0.08, type: 'shape' },
    { id: 'cta', name: 'Buy Now', nx: 0.4, ny: 0.75, nw: 0.2, nh: 0.08, text: 'Buy Now' }
  ]
}
