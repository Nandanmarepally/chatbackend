import create from 'zustand'
import { devtools } from 'zustand/middleware'
import { chat } from '../services/api'
import sampleSquare from '../fixtures/squareAdLayout.json'

type Node = {
  id: string
  type: string
  nx: number
  ny: number
  nw: number
  nh: number
  text?: string
  name?: string
  fontSize?: number
  fill?: string
}

type Layout = {
  artboard: { width: number; height: number }
  nodes: Node[]
}

type Message = { id: string; role: 'user'|'assistant'; text: string }

type State = {
  layout: Layout
  messages: Message[]
  loading: boolean
  selected?: string | null
  logs: string[]
  assistantExplanation?: string | null
  error?: string | null
  setLayout: (l: Layout) => void
  addMessage: (m: Message) => void
  sendMessage: (text: string) => Promise<void>
  loadSample: (l: Layout) => void
  addLog: (s: string) => void
  clearLogs: () => void
  setError: (e?: string|null) => void
}

const defaultLayout: Layout = (sampleSquare as unknown) as Layout

export const useStore = create<State>(devtools((set, get) => ({
  layout: defaultLayout,
  messages: [],
  loading: false,
  selected: null,
  logs: [],
  assistantExplanation: null,
  error: null,
  setLayout: (l) => set({ layout: l }),
  addMessage: (m) => set({ messages: [...get().messages, m] }),
  sendMessage: async (text) => {
    set({ loading: true, error: null })
    const sessionId = 'frontend-session'
    const layout = get().layout
    const uid = Date.now().toString()
    get().addMessage({ id: uid, role: 'user', text })
    try {
      const res = await chat(text, layout, sessionId)
      if (res.success) {
        get().addMessage({ id: Date.now().toString(), role: 'assistant', text: res.assistantMessage || 'OK' })
        set({ layout: res.updatedLayout, assistantExplanation: res.assistantMessage })
        if (res.actions) {
          get().addLog(`Actions: ${JSON.stringify(res.actions)}`)
        }
      } else {
        get().addMessage({ id: Date.now().toString(), role: 'assistant', text: 'Error from server' })
        set({ error: 'Server error' })
      }
    } catch (e:any) {
      get().addMessage({ id: Date.now().toString(), role: 'assistant', text: e.message || 'Network error' })
      set({ error: e?.message || 'Network error' })
    } finally {
      set({ loading: false })
    }
  }
  ,
  loadSample: (l) => set({ layout: l, messages: [], logs: [], assistantExplanation: null, error: null }),
  addLog: (s) => set({ logs: [...get().logs, `${new Date().toLocaleTimeString()}: ${s}`] }),
  clearLogs: () => set({ logs: [] }),
  setError: (e) => set({ error: e || null })
})))
