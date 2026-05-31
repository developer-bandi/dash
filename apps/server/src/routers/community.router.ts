import { z } from 'zod'
import { router, publicProcedure, protectedProcedure } from '../trpc/index.js'
import * as communityService from '../services/community.service.js'

export const communityRouter = router({
  list: publicProcedure
    .input(
      z.object({
        search: z.string().optional(),
        authorId: z.string().optional(),
        board: z.string().optional(),
        page: z.number().optional(),
        pageSize: z.number().optional(),
        onlyPublished: z.boolean().optional(),
      }),
    )
    .query(({ ctx, input }) => {
      return communityService.listPosts(ctx.prisma, input)
    }),

  get: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ ctx, input }) =>
      communityService.getPostById(ctx.prisma, input.id),
    ),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        isDraft: z.boolean().optional(),
        board: z.string().optional(),
      }),
    )
    .mutation(({ ctx, input }) =>
      communityService.createPost(
        ctx.prisma,
        ctx.user!.id,
        input.title,
        input.content,
        input.isDraft,
        input.board,
      ),
    ),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().optional(),
        content: z.string().optional(),
        isDraft: z.boolean().optional(),
      }),
    )
    .mutation(({ ctx, input }) =>
      communityService.updatePost(ctx.prisma, input.id, ctx.user!.id, {
        title: input.title,
        content: input.content,
        isDraft: input.isDraft,
      }),
    ),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) =>
      communityService.deletePost(ctx.prisma, input.id, ctx.user!.id),
    ),

  createComment: protectedProcedure
    .input(z.object({ postId: z.string(), content: z.string().min(1) }))
    .mutation(({ ctx, input }) =>
      communityService.createComment(
        ctx.prisma,
        ctx.user!.id,
        input.postId,
        input.content,
      ),
    ),

  listComments: publicProcedure
    .input(z.object({ postId: z.string() }))
    .query(({ ctx, input }) =>
      communityService.listComments(ctx.prisma, input.postId),
    ),

  togglePostLike: protectedProcedure
    .input(z.object({ postId: z.string() }))
    .mutation(({ ctx, input }) =>
      communityService.togglePostLike(ctx.prisma, ctx.user!.id, input.postId),
    ),

  getPostEngagement: protectedProcedure
    .input(z.object({ postId: z.string() }))
    .query(({ ctx, input }) =>
      communityService.getUserPostEngagement(
        ctx.prisma,
        ctx.user!.id,
        input.postId,
      ),
    ),

  toggleCommentLike: protectedProcedure
    .input(z.object({ commentId: z.string() }))
    .mutation(({ ctx, input }) =>
      communityService.toggleCommentLike(
        ctx.prisma,
        ctx.user!.id,
        input.commentId,
      ),
    ),

  // 조회수 증가 (공개)
  incrementView: publicProcedure
    .input(z.object({ postId: z.string() }))
    .mutation(({ ctx, input }) =>
      communityService.incrementPostViews(ctx.prisma, input.postId),
    ),
  // Boards/categories
  boards: publicProcedure.query(() => communityService.getBoards()),
})

export default communityRouter
