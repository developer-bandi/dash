import { useInfiniteQuery } from '@tanstack/react-query'
import { trpcBasicClient, trpcQueryClient } from '@/utils/trpc'
import { Route } from '@/routes/_authenticated.post.list'

const PAGE_SIZE = 10

const usePostListInfinite = () => {
  const { category, keyword } = Route.useSearch()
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
