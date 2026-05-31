import { useEffect, useRef } from 'react'
import { useNavigate } from '@tanstack/react-router'
import useMyComments from '../hooks/useMyComments'
import Badge from '@/ui/Badge/Badge'
import { Spinner } from '@/ui/spinner'

const CommentList = () => {
  const { data, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useMyComments()
  const navigate = useNavigate()
  const sentinelRef = useRef<HTMLDivElement>(null)
  const comments = data?.pages.flatMap((page) => page.items) ?? []

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void fetchNextPage()
    })

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  if (isPending) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    )
  }

  if (comments.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        작성한 댓글이 없습니다.
      </p>
    )
  }

  return (
    <div>
      <ul className="space-y-4">
        {comments.map((c) => (
          <li
            key={c.id}
            className="flex flex-col gap-2 border-b cursor-pointer py-4"
            onClick={() =>
              void navigate({
                to: '/post/$id',
                params: { id: c.post.id },
              })
            }
          >
            <Badge variant="secondary">{c.post.board}</Badge>
            <span className="text-sm text-muted-foreground">
              {c.post.title}
            </span>
            <p className="line-clamp-2 break-words">{c.content}</p>
            <div className="text-sm text-muted-foreground">
              작성일: {new Date(c.createdAt).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
      <div ref={sentinelRef} className="h-1" />
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner className="size-6" />
        </div>
      )}
    </div>
  )
}

export default CommentList
