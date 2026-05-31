import { z } from 'zod'
import { router, protectedProcedure } from '../trpc/index.js'
import { Errors } from '../utils/errors.js'
import * as communityService from '../services/community.service.js'

export const userRouter = router({
  // ── 프로필 조회 ──
  getProfile: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.prisma.user.findUnique({
      where: { id: ctx.user.id },
      select: {
        id: true,
        email: true,
        nickname: true,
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
        nickname: z
          .string()
          .trim()
          .min(1, '닉네임은 필수 값입니다.')
          .max(9, '닉네임은 10자 미만이어야 합니다.')
          .regex(
            /^[a-zA-Z0-9가-힣_]+$/,
            '닉네임은 한글, 영문, 숫자, 밑줄(_)만 사용할 수 있습니다.',
          )
          .optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.nickname !== undefined) {
        const existingNickname = await ctx.prisma.user.findUnique({
          where: { nickname: input.nickname },
          select: { id: true },
        });

        if (existingNickname && existingNickname.id !== ctx.user.id) {
          throw Errors.conflict('이미 사용 중인 닉네임입니다.');
        }
      }

      const user = await ctx.prisma.user.update({
        where: { id: ctx.user.id },
        data: {
          ...(input.nickname !== undefined && { nickname: input.nickname }),
        },
        select: {
          id: true,
          email: true,
          nickname: true,
          updatedAt: true,
        },
      })

      return user
    }),

  myComments: protectedProcedure
    .input(
      z.object({
        page: z.number().optional(),
        pageSize: z.number().optional(),
      }),
    )
    .query(({ ctx, input }) =>
      communityService.listMyComments(ctx.prisma, ctx.user.id, input),
    ),

  myBookmarks: protectedProcedure
    .input(
      z.object({
        page: z.number().optional(),
        pageSize: z.number().optional(),
      }),
    )
    .query(({ ctx, input }) =>
      communityService.listMyBookmarks(ctx.prisma, ctx.user.id, input),
    ),
})
