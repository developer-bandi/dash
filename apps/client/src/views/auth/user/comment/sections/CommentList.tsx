import useMyComments from '../hooks/useMyComments'
import useIntersectionObserver from '../../post/hooks/useIntersectionObserver'
import useGoToPost from '../../post/hooks/useGoToPost'
import Badge from '@/ui/Badge/Badge'
import Title from '@/ui/Typography/Title'
import { Spinner } from '@/ui/spinner'

const CommentList = () => {
  const { data, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useMyComments()

  const sentinelRef = useIntersectionObserver({
    enabled: hasNextPage && !isFetchingNextPage,
    onIntersect: () => void fetchNextPage(),
  })

  const goTo = useGoToPost()
  const comments = data?.pages.flatMap((page) => page.items) ?? []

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
            onClick={() => goTo(c.post.id)}
          >
            <Badge variant="secondary">{c.post.board}</Badge>
            <Title level={4}>{c.post.title}</Title>
            <p className="line-clamp-3 break-words w-full">{c.content}</p>
            <div className="text-sm text-muted-foreground">
              좋아요: {c._count.likes} • 작성일:{' '}
              {new Date(c.createdAt).toLocaleString()}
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
