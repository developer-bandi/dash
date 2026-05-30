import { useQuery } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'

const useGetCategories = () => {
  return useQuery(trpcQueryClient.community.boards.queryOptions())
}

export default useGetCategories
