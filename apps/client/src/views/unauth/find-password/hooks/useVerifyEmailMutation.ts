import { useEffect } from 'react'
import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import useFindPasswordStore from './useFindPasswordStore'
import useFunnel from '@/hooks/useFunnel'

const useVerifyEmailMutation = () => {
  const confirmEmailVerificationMutaion = useMutation(
    trpcQueryClient.auth.confirmEmailVerification.mutationOptions(),
  )
  const email = useFindPasswordStore((state) => state.email)
  const { next } = useFunnel()

  const form = useAppForm({
    defaultValues: {
      email: '',
      code: '',
    },
    onSubmit: ({ value }) => {
      return confirmEmailVerificationMutaion.mutateAsync(
        {
          email: value.email,
          code: value.code,
        },
        {
          onSuccess: () => {
            next()
          },
          onError: (error) => {
            if (!error.data) {
              return toast.error('네트워크 연결을 확인해 주세요.')
            }

            const { requestId, appCode } = error.data ?? {}

            if (error.data?.httpStatus === 400) {
              if (appCode === 'ALREADY_VERIFIED') {
                return next()
              }

              if (
                appCode === 'VERIFICATION_CODE_EXPIRED' ||
                appCode === 'VERIFICATION_NOT_FOUND'
              ) {
                return toast.error(
                  '인증번호가 만료되었습니다. 인증번호를 다시 요청해 주세요.',
                )
              }

              if (appCode === 'VERIFICATION_CODE_MISMATCH') {
                return toast.error(
                  '인증 번호가 일치하지 않습니다. 다시 확인해 주세요.',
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
                `서버 에러가 발생하였습니다. 잠시 후 다시 시도해 주세요. \n 문제가 지속되면 고객센터로 문의해 주세요. (문의 코드: ${requestId})`,
              )
            }

            toast.error(
              `오류가 발생했습니다. 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`,
            )
          },
        },
      )
    },
  })

  useEffect(() => {
    if (email) {
      form.setFieldValue('email', email)
    }
  }, [form, email])

  return form
}

export default useVerifyEmailMutation
