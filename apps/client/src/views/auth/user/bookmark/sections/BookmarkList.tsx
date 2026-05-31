import { useEffect, useRef } from 'react'
import { useNavigate } from '@tanstack/react-router'
import useMyBookmarks from '../hooks/useMyBookmarks'
import Badge from '@/ui/Badge/Badge'
import Title from '@/ui/Typography/Title'
import { Spinner } from '@/ui/spinner'

const BookmarkList = () => {
  const { data, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useMyBookmarks()
  const navigate = useNavigate()
  const sentinelRef = useRef<HTMLDivElement>(null)
  const bookmarks = data?.pages.flatMap((page) => page.items) ?? []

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

  if (bookmarks.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        북마크한 게시글이 없습니다.
      </p>
    )
  }

  return (
    <div>
      <ul className="space-y-4">
        {bookmarks.map((b) => (
          <li
            key={b.id}
            className="flex flex-col gap-2 border-b cursor-pointer py-4"
            onClick={() =>
              void navigate({
                to: '/post/$id',
                params: { id: b.post.id },
              })
            }
          >
            <Badge variant="secondary">{b.post.board}</Badge>
            <Title level={4}>{b.post.title}</Title>
            <p className="line-clamp-2 break-words w-full h-13">
              {b.post.content}
            </p>
            <div className="text-sm text-muted-foreground">
              조회수: {b.post.views} • 북마크일:{' '}
              {new Date(b.createdAt).toLocaleString()}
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

export default BookmarkList
