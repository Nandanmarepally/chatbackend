import { z } from 'zod'

const baseAction = z.object({ type: z.string() })

const moveNode = baseAction.extend({
  type: z.literal('move_node'),
  target: z.string(),
  position: z.string().optional(),
  nx: z.number().optional(),
  ny: z.number().optional(),
})

const moveGroup = baseAction.extend({
  type: z.literal('move_group'),
  target: z.string(),
  nx: z.number().optional(),
  ny: z.number().optional(),
  dx: z.number().optional(),
  dy: z.number().optional(),
})

const resizeNode = baseAction.extend({
  type: z.literal('resize_node'),
  target: z.string(),
  nw: z.number().optional(),
  nh: z.number().optional(),
  scale: z.number().optional(),
})

const alignNode = baseAction.extend({
  type: z.literal('align_node'),
  target: z.string(),
  alignment: z.string(),
  reference: z.string().optional(),
})

const resizeArtboard = baseAction.extend({
  type: z.literal('resize_artboard'),
  width: z.number().optional(),
  height: z.number().optional(),
})

export const actionsSchema = z.object({
  explanation: z.string().optional(),
  actions: z.array(z.union([moveNode, moveGroup, resizeNode, alignNode, resizeArtboard])),
})

export type Actions = z.infer<typeof actionsSchema>
