import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { trpcBasicClient, trpcQueryClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.$id'
import { isTRPCClientError } from '@trpc/client'
import { toast } from 'sonner'

const useToggleLike = () => {
  const { id: postId } = Route.useParams()
  const queryClient = useQueryClient()

  const engagementQueryKey =
    trpcQueryClient.community.getPostEngagement.queryKey({ postId })
  const postQueryKey = trpcQueryClient.community.get.queryKey({ id: postId })

  const { data: engagement } = useQuery(
    trpcQueryClient.community.getPostEngagement.queryOptions({ postId }),
  )

  const { data: post } = useQuery(
    trpcQueryClient.community.get.queryOptions({ id: postId }),
  )

  const mutation = useMutation({
    mutationFn: (variables: { postId: string }) =>
      trpcBasicClient.community.togglePostLike.mutate(variables),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: engagementQueryKey })
      await queryClient.cancelQueries({ queryKey: postQueryKey })

      const previousEngagement = queryClient.getQueryData(engagementQueryKey)

      queryClient.setQueryData(
        engagementQueryKey,
        (old: typeof previousEngagement) =>
          old ? { ...old, liked: !old.liked } : old,
      )
      queryClient.setQueryData(postQueryKey, (old) =>
        old
          ? {
              ...old,
              _count: {
                ...old._count,
                likes: old._count.likes + (previousEngagement?.liked ? -1 : 1),
              },
            }
          : old,
      )
    },
    onError: (error) => {
      if (!isTRPCClientError(error) || !error.data) {
        return toast.error('네트워크 연결을 확인해 주세요.')
      }

      const { requestId, httpStatus } = error.data as {
        requestId?: string
        httpStatus?: number
      }

      if (
        httpStatus === 408 ||
        httpStatus === 429 ||
        httpStatus === 502 ||
        httpStatus === 503 ||
        httpStatus === 504
      ) {
        return toast.error(
          `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요.\n(문의 코드: ${requestId})`,
        )
      }

      toast.error(
        `오류가 발생했습니다. 문제가 지속되면 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
      )
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: engagementQueryKey })
      void queryClient.invalidateQueries({ queryKey: postQueryKey })
    },
  })

  return {
    liked: engagement?.liked ?? false,
    likeCount: post?._count.likes ?? 0,
    toggle: () => mutation.mutate({ postId }),
  }
}

export default useToggleLike
