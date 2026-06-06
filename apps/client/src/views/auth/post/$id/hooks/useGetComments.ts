import { useQuery } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.$id'

const useGetComments = () => {
  const { id } = Route.useParams()
  return useQuery(
    trpcQueryClient.community.listComments.queryOptions({ postId: id }),
  )
}

export default useGetComments
