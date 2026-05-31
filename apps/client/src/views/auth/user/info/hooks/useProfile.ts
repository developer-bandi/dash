import { useQuery } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'

const useProfile = () => {
  return useQuery(trpcQueryClient.user.getProfile.queryOptions())
}

export default useProfile
