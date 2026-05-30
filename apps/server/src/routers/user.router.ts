import { z } from 'zod'
import { router, protectedProcedure } from '../trpc/index.js'

export const userRouter = router({
  // ── 프로필 조회 ──
  getProfile: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.prisma.user.findUnique({
      where: { id: ctx.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    return user
  }),

  // ── 프로필 수정 ──
  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).max(50).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.prisma.user.update({
        where: { id: ctx.user.id },
        data: {
          ...(input.name !== undefined && { name: input.name }),
        },
        select: {
          id: true,
          email: true,
          name: true,
          updatedAt: true,
        },
      })

      return user
    }),
})
