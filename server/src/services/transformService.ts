import { deepClone } from '../utils/deepClone'
import { moveNode } from '../transforms/moveNode'
import { moveGroup } from '../transforms/moveGroup'
import { resizeArtboard } from '../transforms/resizeArtboard'
import { resizeNode } from '../transforms/resizeNode'
import { alignNode } from '../transforms/alignNode'
import { normalizeCoordinates } from '../transforms/normalizeCoordinates'
import { actionsSchema } from '../validators/actionSchema'
import { logger } from '../utils/logger'
import { assertValidLayout } from '../utils/validation'

export function applyActions(layout: any, actions: any) {
  // validate actions
  const parsed = actionsSchema.parse({ explanation: actions.explanation, actions: actions.actions })

  let next = deepClone(layout)

  for (const [i, a] of parsed.actions.entries()) {
    logger.info(`Applying action ${i + 1}/${parsed.actions.length}:`, a.type, a.target || '')
    switch (a.type) {
      case 'move_node':
        next = moveNode(next, a)
        break
      case 'move_group':
        next = moveGroup(next, a)
        break
      case 'resize_artboard':
        next = resizeArtboard(next, a)
        break
      case 'resize_node':
        next = resizeNode(next, a)
        break
      case 'align_node':
        next = alignNode(next, a)
        break
      default:
        throw new Error(`Unknown action type: ${a.type}`)
    }

    // normalize and validate at each step
    next = normalizeCoordinates(next)
    try {
      assertValidLayout(next)
    } catch (err: any) {
      logger.error('Validation failed after action', a, err.message)
      throw err
    }
  }

  logger.info('All actions applied successfully')
  return next
}
