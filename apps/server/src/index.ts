import type { Application } from 'express'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { createExpressMiddleware } from '@trpc/server/adapters/express'
import { env } from './env.js'
import { appRouter } from './routers/index.js'
import { createContext } from './trpc/context.js'

const app: Application = express()

// ── 미들웨어 ──
const allowedOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173']
app.use(
  cors({
    origin: (origin, callback) => {
      console.log('[CORS] request origin:', origin)
      if (!origin) return callback(null, true) // allow non-browser requests (curl, server-to-server)
      if (allowedOrigins.includes(origin)) return callback(null, true)
      return callback(null, false)
    },
    credentials: true,
  }),
)
app.use(express.json())
app.use(cookieParser())

// ── 헬스 체크 ──
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ── tRPC ──
app.use(
  '/trpc',
  createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
)

// ── 서버 시작 ──
app.listen(env.PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${env.PORT}`)
  console.log(`📡 tRPC endpoint: http://localhost:${env.PORT}/trpc`)
})

export { app }
