import { initTRPC, TRPCError } from '@trpc/server';
import type { Context } from './context.js';

export const t = initTRPC.context<Context>().create();

export const isAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.user) {
    console.log('[Middleware] isAuthed: FAILED - user is null');
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: '인증이 필요합니다. 로그인 후 다시 시도해주세요.',
    });
  }

  console.log('[Middleware] isAuthed: SUCCESS - user:', ctx.user.email);

  return next({
    ctx: {
      ...ctx,
      user: ctx.user, // 이제 user는 non-null로 보장
    },
  });
});

export const router = t.router;
export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthed);
