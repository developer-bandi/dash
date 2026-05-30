import { router } from '../trpc/index.js';
import { authRouter } from './auth.router.js';
import { userRouter } from './user.router.js';
// form/section/response/result routers removed
import { communityRouter } from './community.router.js';

export const appRouter = router({
  auth: authRouter,
  user: userRouter,
  community: communityRouter,
});

// 클라이언트에서 사용할 타입 export
export type AppRouter = typeof appRouter;
