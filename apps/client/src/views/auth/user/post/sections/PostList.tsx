import usePostListInfinite from '../hooks/usePostListInfinite'
import useIntersectionObserver from '../hooks/useIntersectionObserver'
import useGoToPost from '../hooks/useGoToPost'
import Badge from '@/ui/Badge/Badge'
import Title from '@/ui/Typography/Title'
import { Spinner } from '@/ui/spinner'

const PostList = () => {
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
        작성한 게시글이 없습니다.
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

export default PostList
