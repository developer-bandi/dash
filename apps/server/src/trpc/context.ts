import type { CreateExpressContextOptions } from '@trpc/server/adapters/express'
import { randomUUID } from 'crypto'
import jwt from 'jsonwebtoken'
import { env } from '../env.js'
import { prisma } from '../prisma.js'

export interface ContextUser {
  id: string
  email: string
}

export interface Context {
  requestId: string
  user: ContextUser | null
  prisma: typeof prisma
  req: CreateExpressContextOptions['req']
  res: CreateExpressContextOptions['res']
}

export async function createContext({
  req,
  res,
}: CreateExpressContextOptions): Promise<Context> {
  let user: ContextUser | null = null

  const requestId = randomUUID()
  const authHeader = req.headers.authorization
  console.log(`[Context][${requestId}] Auth Header:`, authHeader)

  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7)
    console.log(`[Context][${requestId}] Token found, verifying...`)

    try {
      const payload = jwt.verify(token, env.JWT_SECRET) as {
        userId: string
      }

      const dbUser = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: { id: true, email: true },
      })

      if (dbUser) {
        user = dbUser
        console.log(`[Context][${requestId}] User authenticated:`, dbUser.email)
      }
    } catch (err) {
      console.log(
        `[Context][${requestId}] JWT Verification failed:`,
        err instanceof Error ? err.message : err,
      )
    }
  }

  return { requestId, user, prisma, req, res }
}
