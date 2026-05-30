import React, { useEffect, useState } from 'react'
import Button from '@/ui'
import { Textarea } from '@/ui'
import { trpcBasicClient } from '@/utils/trpc'
import { useParams } from '@tanstack/react-router'

type Post = {
  id: string
  authorId: string
  title: string
  content: string
  board?: string
  views: number
  createdAt: string
  updatedAt: string
}

const Page = () => {
  let params: any
  try {
    params = useParams() as any
  } catch (e) {
    // Fallback when Router context is missing (prevents `from` undefined errors)
    const match =
      typeof window !== 'undefined'
        ? window.location.pathname.match(/\/post\/([^\/\?#]+)/)
        : null
    params = { id: match ? decodeURIComponent(match[1]) : undefined }
  }
  const postId = params.id as string
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState<any[]>([])
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)

  async function fetchPost() {
    if (!postId) return
    setLoading(true)
    try {
      const p = await trpcBasicClient.community.get.query({ id: postId })
      setPost(p)
      const cs = await trpcBasicClient.community.listComments.query({ postId })
      setComments(cs)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!postId) return
    // increment view (fire-and-forget)
    trpcBasicClient.community.incrementView
      .mutate({ postId })
      .catch(console.error)
    fetchPost()
  }, [postId])

  const handleToggleLike = async () => {
    try {
      const res = await trpcBasicClient.community.togglePostLike.mutate({
        postId,
      })
      setLiked(res.liked)
      // refresh counts
      fetchPost()
    } catch (err) {
      console.error(err)
    }
  }

  const handleToggleBookmark = async () => {
    try {
      const res = await trpcBasicClient.community.toggleBookmark.mutate({
        postId,
      })
      setBookmarked(res.bookmarked)
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim()) return
    try {
      await trpcBasicClient.community.createComment.mutate({
        postId,
        content: commentText.trim(),
      })
      setCommentText('')
      fetchPost()
      const cs = await trpcBasicClient.community.listComments.query({ postId })
      setComments(cs)
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <div className="p-8">로딩중...</div>
  if (!post) return <div className="p-8">게시글을 찾을 수 없습니다.</div>

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-muted-foreground mb-4">
        [{post.board ?? 'GENERAL'}] 작성일:{' '}
        {new Date(post.createdAt).toLocaleString()} • 조회수: {post.views}
      </div>

      <div
        className="prose mb-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="flex gap-2 mb-6">
        <Button onClick={handleToggleLike}>
          {liked ? '좋아요 취소' : '좋아요'}
        </Button>
        <Button onClick={handleToggleBookmark}>
          {bookmarked ? '북마크 취소' : '북마크'}
        </Button>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-2">댓글</h2>
        <form onSubmit={handleAddComment} className="mb-4">
          <Textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <div className="mt-2">
            <Button type="submit">댓글 등록</Button>
          </div>
        </form>

        <ul className="space-y-3">
          {comments.map((c) => (
            <li key={c.id} className="p-3 border rounded">
              <div className="text-sm text-muted-foreground">
                {c.user?.email ?? '익명'} •{' '}
                {new Date(c.createdAt).toLocaleString()}
              </div>
              <div className="mt-1">{c.content}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Page
