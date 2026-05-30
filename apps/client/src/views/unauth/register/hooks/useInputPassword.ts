import { useAppForm } from '@/form'
import { useAuth } from '@/auth'
import { useNavigate } from '@tanstack/react-router'
import useRegisterStore from '../hooks/useRegisterStore'

const useInputPassword = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const email = useRegisterStore((state) => state.email)
  const nickname = useRegisterStore((state) => state.nickname)

  return useAppForm({
    defaultValues: {
      password: '',
      passwordConfirmation: '',
    },
    onSubmit: async ({ value }) => {
      try {
        await register(email, nickname, value.password)
        await navigate({ to: '/' })
      } catch (error) {
        console.error('Registration failed:', error)
      }
    },
  })
}

export default useInputPassword
