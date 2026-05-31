import { useInfiniteQuery } from '@tanstack/react-query'
import { trpcBasicClient, trpcQueryClient } from '@/utils/trpc'
import { useAuth } from '@/auth'

const PAGE_SIZE = 20

const usePostListInfinite = () => {
  const { user } = useAuth()

  const filters = {
    authorId: user!.id,
    pageSize: PAGE_SIZE,
  }

  return useInfiniteQuery({
    queryKey: trpcQueryClient.community.list.queryKey(filters),
    queryFn: ({ pageParam }) =>
      trpcBasicClient.community.list.query({
        ...filters,
        page: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const loaded = lastPage.page * lastPage.pageSize
      return loaded < lastPage.total ? lastPage.page + 1 : undefined
    },
  })
}

export default usePostListInfinite
