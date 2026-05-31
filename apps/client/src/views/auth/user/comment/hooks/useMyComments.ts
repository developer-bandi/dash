import { useInfiniteQuery } from '@tanstack/react-query'
import { trpcBasicClient, trpcQueryClient } from '@/utils/trpc'

const PAGE_SIZE = 20

const useMyComments = () => {
  const filters = {
    pageSize: PAGE_SIZE,
  }

  return useInfiniteQuery({
    queryKey: trpcQueryClient.user.myComments.queryKey(filters),
    queryFn: ({ pageParam }) =>
      trpcBasicClient.user.myComments.query({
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

export default useMyComments
