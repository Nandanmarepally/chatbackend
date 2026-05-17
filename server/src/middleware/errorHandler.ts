import { Request, Response, NextFunction } from 'express'

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  // eslint-disable-next-line no-console
  console.error(err)
  const status = err?.status || 500
  res.status(status).json({ error: err?.message || 'Internal server error' })
}
