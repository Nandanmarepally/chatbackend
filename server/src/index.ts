import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import layoutRoutes from './routes/layoutRoutes'
import { errorHandler } from './middleware/errorHandler'
import { requestLogger } from './middleware/requestLogger'

dotenv.config()


const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.use(requestLogger)

app.use('/api', layoutRoutes)

app.use(errorHandler)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${PORT}`)
})

export default app
