import { useMutation, useQueryClient } from '@tanstack/react-query'
import { trpcQueryClient } from '@/utils/trpc'
import { toast } from 'sonner'

const useUpdateProfile = () => {
  const queryClient = useQueryClient()

  return useMutation({
    ...trpcQueryClient.user.updateProfile.mutationOptions(),
    onSuccess: () => {
      toast.success('프로필이 수정되었습니다.')
      void queryClient.invalidateQueries({
        queryKey: trpcQueryClient.user.getProfile.queryKey(),
      })
    },
    onError: () => {
      toast.error('프로필 수정에 실패했습니다.')
    },
  })
}

export default useUpdateProfile
