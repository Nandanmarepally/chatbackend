import axios from 'axios'

const client = axios.create({ baseURL: '/api', timeout: 20000 })

export async function chat(message: string, layout: any, sessionId = 'frontend-session') {
  const body = { prompt: message, layout, sessionId }
  const r = await client.post('/chat', body)
  return r.data
}

export default client
