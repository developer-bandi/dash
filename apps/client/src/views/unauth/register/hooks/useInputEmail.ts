import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'
import { APP_ERROR_CODE } from '@/constants/appErrorCode'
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
            if (error.data?.httpStatus === 500) {
              return toast.error(
                '서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요',
              )
            }

            if (error.data?.appCode === APP_ERROR_CODE.EMAIL_SEND_FAILED) {
              return toast.error(error.message)
            }

            return toast.error(error.message)
          },
        },
      )
    },
  })
}

export default useInputEmail
