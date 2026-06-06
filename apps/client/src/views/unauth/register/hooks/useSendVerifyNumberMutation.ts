import { trpcQueryClient } from '@/utils/trpc'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

const useSendVerifyNumberMutation = () => {
  const mutation = useMutation(
    trpcQueryClient.auth.requestEmailVerification.mutationOptions(),
  )

  const send = (email: string, options?: { onSuccess?: () => void }) =>
    mutation.mutateAsync(
      { email },
      {
        onSuccess: () => {
          options?.onSuccess?.()
        },
        onError: (error) => {
          if (!error.data) {
            return toast.error('네트워크 연결을 확인해 주세요.')
          }

          const { requestId, appCode } = error.data ?? {}

          if (error.data?.httpStatus === 409) {
            if (appCode === 'EMAIL_ALREADY_REGISTERED') {
              return toast.error(
                '이미 가입된 이메일입니다. 다른 이메일을 사용해 주세요.',
              )
            }
          }

          if (error.data?.httpStatus === 400) {
            if (appCode === 'EMAIL_SEND_FAILED') {
              return toast.error(
                '인증 메일 발송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
              )
            }
          }

          if (
            error.data?.httpStatus === 408 ||
            error.data?.httpStatus === 429 ||
            error.data?.httpStatus === 502 ||
            error.data?.httpStatus === 503 ||
            error.data?.httpStatus === 504
          ) {
            return toast.error(
              `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요.\n(문의 코드: ${requestId})`,
            )
          }

          toast.error(
            `오류가 발생했습니다. 문제가 지속되면 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
          )
        },
      },
    )

  return { send, isPending: mutation.isPending }
}

export default useSendVerifyNumberMutation
