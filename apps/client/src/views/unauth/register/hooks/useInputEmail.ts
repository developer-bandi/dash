import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import useFunnel from '@/hooks/useFunnel'
import useRegisterStore from '../hooks/useRegisterStore'

const useInputEmail = () => {
  const { next } = useFunnel()
  const setEmail = useRegisterStore((state) => state.setEmail)
  const requestEmailVerificationMutaion = useMutation(
    trpcQueryClient.auth.requestEmailVerification.mutationOptions(),
  )

  return useAppForm({
    defaultValues: {
      email: '',
    },
    onSubmit: ({ value }) => {
      return requestEmailVerificationMutaion.mutateAsync(
        {
          email: value.email,
        },
        {
          onSuccess: () => {
            setEmail(value.email)
            next()
          },
          onError: (error) => {
            if (error.data?.httpStatus === 400) {
              return toast.error(error.message)
            }

            if (error.data?.httpStatus === 500) {
              return toast.error(
                '서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요',
              )
            }

            if (
              error.data?.httpStatus === 502 ||
              error.data?.httpStatus === 503 ||
              error.data?.httpStatus === 504
            ) {
              return toast.error(
                '서버 에러가 발생하였습니다. 인증 문자를 받았더라도 잠시 후 다시 시도해 주세요.',
              )
            }
          },
        },
      )
    },
  })
}

export default useInputEmail
