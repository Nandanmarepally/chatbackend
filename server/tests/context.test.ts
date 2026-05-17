import { describe, it, expect } from 'vitest'
import { getSession, addMessage, addAction, getLastModifiedNode, clearSession } from '../src/services/contextMemory'

describe('contextMemory', () => {
  it('stores messages and actions and resolves last modified node', () => {
    const sid = 'ctx-test'
    clearSession(sid)
    addMessage(sid, 'user', 'Move the headline')
    addAction(sid, { type: 'move_node', target: 'headline' })
    const last = getLastModifiedNode(sid)
    expect(last).toBe('headline')
  })
})
