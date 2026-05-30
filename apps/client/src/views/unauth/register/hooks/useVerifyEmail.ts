import { useEffect } from 'react'
import { useAppForm } from '@/form'
import { trpcQueryClient } from '@/utils/trpc'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import useRegisterStore from './useRegisterStore'
import useFunnel from '@/hooks/useFunnel'

const useVerifyEmail = () => {
  const confirmEmailVerificationMutaion = useMutation(
    trpcQueryClient.auth.confirmEmailVerification.mutationOptions(),
  )
  const email = useRegisterStore((state) => state.email)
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
            const errorMessage =
              error.data?.httpStatus === 500
                ? '서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요'
                : error.message

            return toast.error(errorMessage)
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

export default useVerifyEmail
