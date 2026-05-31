import type { PrismaClient } from '../generated/prisma/client.js';
import { Errors } from '../utils/errors.js';

export async function createPost(
  prisma: PrismaClient,
  authorId: string,
  title: string,
  content: string,
  isDraft = false,
  board: string | undefined = undefined,
) {
  return prisma.post.create({
    data: { authorId, title, content, isDraft, board: board as any },
  });
}

export async function getPostById(
  prisma: PrismaClient,
  postId: string,
) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: {
      author: { select: { id: true, email: true } },
      _count: { select: { comments: true, likes: true, bookmarks: true } },
    },
  });

  if (!post) throw Errors.notFound('게시글');
  return post;
}

export async function incrementPostViews(prisma: PrismaClient, postId: string) {
  const updated = await prisma.post.update({ where: { id: postId }, data: { views: { increment: 1 } } });
  if (!updated) throw Errors.notFound('게시글');
  return { id: updated.id, views: updated.views };
}

export async function updatePost(
  prisma: PrismaClient,
  postId: string,
  userId: string,
  data: { title?: string; content?: string; isDraft?: boolean },
) {
  const post = await prisma.post.findUnique({ where: { id: postId }, select: { authorId: true } });
  if (!post) throw Errors.notFound('게시글');
  if (post.authorId !== userId) throw Errors.forbidden('게시글 수정 권한이 없습니다.');

  return prisma.post.update({ where: { id: postId }, data });
}

export async function deletePost(
  prisma: PrismaClient,
  postId: string,
  userId: string,
) {
  const post = await prisma.post.findUnique({ where: { id: postId }, select: { authorId: true } });
  if (!post) throw Errors.notFound('게시글');
  if (post.authorId !== userId) throw Errors.forbidden('삭제 권한이 없습니다.');

  await prisma.post.delete({ where: { id: postId } });
  return { success: true };
}

export async function listPosts(
  prisma: PrismaClient,
  opts: {
    search?: string;
    authorId?: string;
    board?: string;
    page?: number;
    pageSize?: number;
    onlyPublished?: boolean;
  },
) {
  const page = opts.page && opts.page > 0 ? opts.page : 1;
  const pageSize = opts.pageSize && opts.pageSize > 0 ? opts.pageSize : 20;

  const where: any = {};
  if (opts.search) {
    where.OR = [
      { title: { contains: opts.search, mode: 'insensitive' } },
      { content: { contains: opts.search, mode: 'insensitive' } },
    ];
  }
  if (opts.authorId) where.authorId = opts.authorId;
  if (opts.board) where.board = opts.board as any;
  if (opts.onlyPublished) where.isDraft = false;

  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { author: { select: { id: true, email: true } }, _count: { select: { comments: true, likes: true, bookmarks: true } } },
    }),
    prisma.post.count({ where }),
  ]);

  return { items, total, page, pageSize };
}

export function getBoards() {
  // Hardcoded boards/categories. Keep in sync with Prisma `Board` enum.
  return [
    { id: 'GENERAL', key: 'general', label: '일반' },
    { id: 'NEWS', key: 'news', label: '뉴스' },
    { id: 'QNA', key: 'qna', label: '질문/답변' },
  ];
}

// Comments
export async function createComment(
  prisma: PrismaClient,
  userId: string,
  postId: string,
  content: string,
) {
  // post existence
  const post = await prisma.post.findUnique({ where: { id: postId }, select: { id: true } });
  if (!post) throw Errors.notFound('게시글');

  return prisma.comment.create({ data: { postId, userId, content } });
}

export async function listComments(
  prisma: PrismaClient,
  postId: string,
) {
  return prisma.comment.findMany({ where: { postId }, orderBy: { createdAt: 'asc' }, include: { user: { select: { id: true, email: true } }, _count: { select: { likes: true } } } });
}

// Likes & Bookmarks (toggles)
export async function getUserPostEngagement(
  prisma: PrismaClient,
  userId: string,
  postId: string,
) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true },
  })
  if (!post) throw Errors.notFound('게시글')

  const [like, bookmark] = await Promise.all([
    prisma.postLike.findUnique({
      where: { postId_userId: { postId, userId } },
    }),
    prisma.postBookmark.findUnique({
      where: { postId_userId: { postId, userId } },
    }),
  ])

  return {
    liked: !!like,
    bookmarked: !!bookmark,
  }
}

export async function togglePostLike(prisma: PrismaClient, userId: string, postId: string) {
  const existing = await prisma.postLike.findUnique({ where: { postId_userId: { postId, userId } } }).catch(() => null);
  if (existing) {
    await prisma.postLike.delete({ where: { id: existing.id } });
    return { liked: false };
  }
  await prisma.postLike.create({ data: { postId, userId } });
  return { liked: true };
}

export async function toggleCommentLike(prisma: PrismaClient, userId: string, commentId: string) {
  const existing = await prisma.commentLike.findUnique({ where: { commentId_userId: { commentId, userId } } }).catch(() => null);
  if (existing) {
    await prisma.commentLike.delete({ where: { id: existing.id } });
    return { liked: false };
  }
  await prisma.commentLike.create({ data: { commentId, userId } });
  return { liked: true };
}

export async function toggleBookmark(prisma: PrismaClient, userId: string, postId: string) {
  const existing = await prisma.postBookmark.findUnique({ where: { postId_userId: { postId, userId } } }).catch(() => null);
  if (existing) {
    await prisma.postBookmark.delete({ where: { id: existing.id } });
    return { bookmarked: false };
  }
  await prisma.postBookmark.create({ data: { postId, userId } });
  return { bookmarked: true };
}

export async function listMyComments(
  prisma: PrismaClient,
  userId: string,
  opts: { page?: number; pageSize?: number },
) {
  const page = opts.page && opts.page > 0 ? opts.page : 1;
  const pageSize = opts.pageSize && opts.pageSize > 0 ? opts.pageSize : 20;

  const [items, total] = await Promise.all([
    prisma.comment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: {
        post: { select: { id: true, title: true, board: true } },
        _count: { select: { likes: true } },
      },
    }),
    prisma.comment.count({ where: { userId } }),
  ]);

  return { items, total, page, pageSize };
}

export async function listMyBookmarks(
  prisma: PrismaClient,
  userId: string,
  opts: { page?: number; pageSize?: number },
) {
  const page = opts.page && opts.page > 0 ? opts.page : 1;
  const pageSize = opts.pageSize && opts.pageSize > 0 ? opts.pageSize : 20;

  const [items, total] = await Promise.all([
    prisma.postBookmark.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: {
        post: {
          include: {
            author: { select: { id: true, email: true } },
            _count: { select: { comments: true, likes: true, bookmarks: true } },
          },
        },
      },
    }),
    prisma.postBookmark.count({ where: { userId } }),
  ]);

  return { items, total, page, pageSize };
}
