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
      await resetPassword(email, value.password)
      await navigate({ to: '/' })
    },
  })
}

export default useInputPassword
