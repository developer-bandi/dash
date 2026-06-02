import { useAppForm } from '@/form'
import { useAuth } from '@/auth'
import { useNavigate } from '@tanstack/react-router'
import useFindPasswordStore from '../hooks/useFindPasswordStore'

const useInputPassword = () => {
  const { resetPassword } = useAuth()
  const navigate = useNavigate()
  const email = useFindPasswordStore((state) => state.email)

  return useAppForm({
    defaultValues: {
      password: '',
      passwordConfirmation: '',
    },
    onSubmit: async ({ value }) => {
      const isSuccess = await resetPassword(email, value.password)

      if (isSuccess) {
        void navigate({ to: '/login' })
      }
    },
  })
}

export default useInputPassword
