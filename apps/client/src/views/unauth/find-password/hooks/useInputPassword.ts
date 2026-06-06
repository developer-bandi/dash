import { useAppForm } from '@/form'
import { useAuth } from '@/auth'
import { useNavigate } from '@tanstack/react-router'
import useFindPasswordStore from '../hooks/useFindPasswordStore'

const useInputPassword = () => {
  const { resetPassword } = useAuth()
  const navigate = useNavigate()
  const email = useFindPasswordStore((state) => state.email)
  const reset = useFindPasswordStore((state) => state.reset)

  return useAppForm({
    defaultValues: {
      password: '',
      passwordConfirmation: '',
    },
    onSubmit: async ({ value }) => {
      const isSuccess = await resetPassword(email, value.password)

      if (isSuccess) {
        reset()
        void navigate({ to: '/login' })
      }
    },
  })
}

export default useInputPassword
