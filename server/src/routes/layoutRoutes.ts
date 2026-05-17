import { Router } from 'express'
import { handleTransform } from '../controllers/layoutController'
import { handleChat } from '../controllers/chatController'

const router = Router()

router.post('/transform', handleTransform)
router.post('/chat', handleChat)

export default router
