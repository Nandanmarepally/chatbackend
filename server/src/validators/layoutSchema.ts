import { z } from 'zod'

export const nodeSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  role: z.string().optional(),
  type: z.string().optional(),
  text: z.string().optional(),
  nx: z.number().min(0).max(1),
  ny: z.number().min(0).max(1),
  nw: z.number().min(0).max(1),
  nh: z.number().min(0).max(1),
  fontSize: z.number().optional(),
})

export const layoutSchema = z.object({
  artboard: z.object({ width: z.number().optional(), height: z.number().optional() }).optional(),
  nodes: z.array(nodeSchema),
})

export type Layout = z.infer<typeof layoutSchema>
