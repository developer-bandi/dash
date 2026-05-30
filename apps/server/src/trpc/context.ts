import type { CreateExpressContextOptions } from '@trpc/server/adapters/express';
import jwt from 'jsonwebtoken';
import { env } from '../env.js';
import { prisma } from '../prisma.js';

export interface ContextUser {
  id: string;
  email: string;
}

export interface Context {
  user: ContextUser | null;
  prisma: typeof prisma;
  req: CreateExpressContextOptions['req'];
  res: CreateExpressContextOptions['res'];
}

export async function createContext({
  req,
  res,
}: CreateExpressContextOptions): Promise<Context> {
  let user: ContextUser | null = null;

  const authHeader = req.headers.authorization;
  const reqId = Math.random().toString(36).slice(2, 8);
  console.log(`[Context][${reqId}] Auth Header:`, authHeader);

  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    console.log(`[Context][${reqId}] Token found, verifying...`);

    try {
      const payload = jwt.verify(token, env.JWT_SECRET) as {
        userId: string;
      };

      const dbUser = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: { id: true, email: true },
      });

      if (dbUser) {
        user = dbUser;
        console.log(`[Context][${reqId}] User authenticated:`, dbUser.email);
      }
    } catch (err) {
      console.log(`[Context][${reqId}] JWT Verification failed:`, err instanceof Error ? err.message : err);
      // 유효하지 않은 토큰 → user = null (인증 없이 계속)
    }
  }

  return { user, prisma, req, res };
}
