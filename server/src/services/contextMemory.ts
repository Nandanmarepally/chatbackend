type Message = { role: 'user' | 'assistant' | 'system'; content: string; ts: number }

type Session = {
  id: string
  messages: Message[]
  lastModifiedNode?: string | null
  actions: any[]
}

const SESSIONS = new Map<string, Session>()

export function getSession(id: string) {
  if (!SESSIONS.has(id)) {
    SESSIONS.set(id, { id, messages: [], actions: [] })
  }
  return SESSIONS.get(id) as Session
}

export function addMessage(sessionId: string, role: Message['role'], content: string) {
  const s = getSession(sessionId)
  s.messages.push({ role, content, ts: Date.now() })
}

export function addAction(sessionId: string, action: any) {
  const s = getSession(sessionId)
  s.actions.push(action)
  if (action.target) s.lastModifiedNode = action.target
}

export function getRecentMessages(sessionId: string, limit = 6) {
  const s = getSession(sessionId)
  return s.messages.slice(-limit)
}

export function getLastModifiedNode(sessionId: string) {
  const s = getSession(sessionId)
  return s.lastModifiedNode || null
}

export function clearSession(sessionId: string) {
  SESSIONS.delete(sessionId)
}
