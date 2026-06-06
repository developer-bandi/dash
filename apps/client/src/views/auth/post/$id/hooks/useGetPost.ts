import { useSuspenseQuery } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.$id'

const useGetPost = () => {
  const { id } = Route.useParams()
  return useSuspenseQuery(trpcQueryClient.community.get.queryOptions({ id }))
}

export default useGetPost
