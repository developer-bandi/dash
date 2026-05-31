import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'
import { toast } from 'sonner'

const useGetCategories = () => {
  const query = useQuery({
    ...trpcQueryClient.community.boards.queryOptions(),
    staleTime: 1000 * 60 * 60 * 24 * 7,
    gcTime: 1000 * 60 * 60 * 24 * 14,
  })

  useEffect(() => {
    if (query.isError) {
      toast.error('서버 오류로 인해 카테고리를 불러오는데 실패했습니다.')
    }
  }, [query.isError])

  return query
}

export default useGetCategories
