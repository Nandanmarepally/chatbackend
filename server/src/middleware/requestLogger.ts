import { Request, Response, NextFunction } from 'express'

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now()
  // eslint-disable-next-line no-console
  console.info(`${req.method} ${req.path} - body keys: ${Object.keys(req.body || {}).join(', ')}`)
  res.on('finish', () => {
    const ms = Date.now() - start
    // eslint-disable-next-line no-console
    console.info(`${req.method} ${req.path} -> ${res.statusCode} (${ms}ms)`)
  })
  next()
}
