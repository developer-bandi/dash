import { useEffect, useRef } from 'react'
import { Route } from '@/routes/_authenticated.post.list'
import usePostListInfinite from '../hooks/usePostListInfinite'
import Badge from '@/ui/Badge/Badge'
import Title from '@/ui/Typography/Title'
import { Spinner } from '@/ui/spinner'

const Items = () => {
  const { category, keyword } = Route.useSearch()
  const { data, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } =
    usePostListInfinite({ category, keyword })

  const sentinelRef = useRef<HTMLDivElement>(null)
  const navigate = Route.useNavigate()
  const posts = data?.pages.flatMap((page) => page.items) ?? []

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void fetchNextPage()
    })

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  const goTo = (id: string) => {
    void navigate({ to: '/post/$id', params: { id } })
  }

  if (isPending) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        게시글이 없습니다.
      </p>
    )
  }

  return (
    <div>
      <ul className="space-y-4">
        {posts.map((p) => (
          <li
            key={p.id}
            className="flex flex-col gap-2 border-b cursor-pointer py-4"
            onClick={() => goTo(p.id)}
          >
            <Badge variant="secondary">{p.board}</Badge>
            <Title level={4}>{p.title}</Title>
            <p className="line-clamp-2 break-words w-full h-13">{p.content}</p>
            <div className="text-sm text-muted-foreground">
              조회수: {p.views} • 작성일:{' '}
              {new Date(p.createdAt).toLocaleString()}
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

export default Items
