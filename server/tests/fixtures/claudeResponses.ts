export const aspectRatioResponse = (width: number, height: number) => `{
  "explanation": "Resize artboard to target aspect ratio.",
  "actions": [
    { "type": "resize_artboard", "width": ${width}, "height": ${height} }
  ]
}`

export const moveBadgeHigherResponse = `{
  "explanation": "Move the offer badge higher as a group.",
  "actions": [
    { "type": "move_group", "target": "20% OFF", "dy": -0.05 }
  ]
}`

export const moveHeadlineThenSmallerResponses = {
  first: `{
    "explanation": "Move headline to top.",
    "actions": [ { "type": "move_node", "target": "headline", "position": "top" } ]
  }`,
  second: `{
    "explanation": "Make it smaller.",
    "actions": [ { "type": "resize_node", "target": "it", "scale": 0.6 } ]
  }`
}
