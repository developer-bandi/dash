import usePostListInfinite from '../hooks/usePostListInfinite'
import useIntersectionObserver from '../hooks/useIntersectionObserver'
import useGoToPost from '../hooks/useGoToPost'
import PostCard from '@/components/PostCard/PostCard'
import { Spinner } from '@/ui/Spinner/Spinner'

const Items = () => {
  const { data, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } =
    usePostListInfinite()
  const sentinelRef = useIntersectionObserver({
    enabled: hasNextPage && !isFetchingNextPage,
    onIntersect: () => void fetchNextPage(),
  })
  const goTo = useGoToPost()

  const posts = data?.pages.flatMap((page) => page.items) ?? []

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
          <PostCard
            key={p.id}
            board={p.board}
            title={p.title}
            content={p.content}
            views={p.views}
            createdAt={p.createdAt}
            onClick={() => goTo(p.id)}
          />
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
