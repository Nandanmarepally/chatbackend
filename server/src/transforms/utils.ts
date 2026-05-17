export function findNodeByTarget(layout: any, target: string) {
  if (!layout || !Array.isArray(layout.nodes)) return null
  // try id
  const byId = layout.nodes.find((n: any) => n.id === target)
  if (byId) return byId

  // try name contains
  const byName = layout.nodes.find((n: any) => String(n.name || '').toLowerCase().includes(String(target).toLowerCase()))
  if (byName) return byName

  // try semantic roles
  const byRole = layout.nodes.find((n: any) => String(n.role || '').toLowerCase() === String(target).toLowerCase())
  if (byRole) return byRole

  return null
}

export function findNodesBySemantic(layout: any, semantic: string) {
  if (!layout || !Array.isArray(layout.nodes)) return []
  const s = String(semantic).toLowerCase()
  const candidates = layout.nodes.filter((n: any) => {
    const name = String(n.name || '').toLowerCase()
    const role = String(n.role || '').toLowerCase()
    const text = String(n.text || '').toLowerCase()
    return name.includes(s) || role === s || text.includes(s)
  })

  // If a single candidate found, include nearby decorative nodes (shapes) to form a semantic group
  if (candidates.length === 1) {
    const main = candidates[0]
    const threshold = 0.12
    const nearby = layout.nodes.filter((n: any) => {
      if (n.id === main.id) return false
      const dx = (n.nx || 0) - (main.nx || 0)
      const dy = (n.ny || 0) - (main.ny || 0)
      const dist = Math.hypot(dx, dy)
      return dist <= threshold
    })
    return [main, ...nearby]
  }

  return candidates
}
