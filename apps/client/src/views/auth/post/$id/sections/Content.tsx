import { Route } from '@/routes/_authenticated.post.$id'
import { trpcQueryClient } from '@/utils/trpc'
import { useQuery } from '@tanstack/react-query'
import { Spinner } from '@/ui/spinner'

const Content = () => {
  const { id } = Route.useParams()
  const {
    data: post,
    isPending,
    isError,
  } = useQuery(trpcQueryClient.community.get.queryOptions({ id }))

  if (isPending) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    )
  }

  if (isError || !post) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        게시글을 찾을 수 없습니다.
      </p>
    )
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-muted-foreground mb-4">
        [{post.board ?? 'GENERAL'}] 작성일:{' '}
        {new Date(post.createdAt).toLocaleString()} • 조회수: {post.views}
      </div>

      <div
        className="prose mb-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </>
  )
}

export default Content
