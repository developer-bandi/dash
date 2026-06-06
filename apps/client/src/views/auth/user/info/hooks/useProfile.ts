import { useSuspenseQuery } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'

const useProfile = () => {
  return useSuspenseQuery({
    ...trpcQueryClient.user.getProfile.queryOptions(),
    staleTime: 1000 * 60 * 60 * 24 * 1,
    gcTime: 1000 * 60 * 60 * 24 * 2,
    select: (data) => ({
      ...data,
      createdAt: new Date(data?.createdAt ?? '').toLocaleDateString(),
    }),
  })
}

export default useProfile
