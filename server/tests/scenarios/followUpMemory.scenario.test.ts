import { describe, it, expect } from 'vitest'
import { baseSquareLayout } from '../fixtures/layouts'
import { moveHeadlineThenSmallerResponses } from '../fixtures/claudeResponses'
import { parseClaudeActions } from '../../src/services/layoutReasoning'
import { actionsSchema } from '../../src/validators/actionSchema'
import { applyActions } from '../../src/services/transformService'
import { getSession, addMessage, addAction, getLastModifiedNode, clearSession } from '../../src/services/contextMemory'
import { assertValidLayout } from '../../src/utils/validation'

describe('Follow-up memory scenarios', () => {
  it('resolves pronoun "it" to last modified node', () => {
    const sid = 'followup-test'
    clearSession(sid)

    // first action: move headline to top
    const raw1 = { completion: moveHeadlineThenSmallerResponses.first }
    const parsed1 = parseClaudeActions(raw1)
    const validated1 = actionsSchema.parse(parsed1)
    const out1 = applyActions(JSON.parse(JSON.stringify(baseSquareLayout)), validated1)
    assertValidLayout(out1)
    for (const a of validated1.actions) addAction(sid, a)

    const last = getLastModifiedNode(sid)
    expect(last).toBe('headline')

    // second action uses pronoun 'it' — simulate model returning that
    const raw2 = { completion: moveHeadlineThenSmallerResponses.second }
    const parsed2 = parseClaudeActions(raw2)
    // resolve pronoun locally as controller would
    for (const a of parsed2.actions) if (a.target === 'it') a.target = last
    const validated2 = actionsSchema.parse(parsed2)
    const out2 = applyActions(out1, validated2)
    assertValidLayout(out2)

    const hBefore = out1.nodes.find((n:any)=>n.id==='headline')
    const hAfter = out2.nodes.find((n:any)=>n.id==='headline')
    expect(hAfter.nw).toBeLessThan(hBefore.nw)
  })
})
