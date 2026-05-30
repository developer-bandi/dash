import { useInfiniteQuery } from '@tanstack/react-query'
import { trpcBasicClient, trpcQueryClient } from '@/utils/trpc'

const PAGE_SIZE = 20

type PostListFilters = {
  category?: string
  keyword?: string
}

const usePostListInfinite = ({ category, keyword }: PostListFilters) => {
  const filters = {
    search: keyword || undefined,
    board: category,
    pageSize: PAGE_SIZE,
    onlyPublished: true as const,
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
