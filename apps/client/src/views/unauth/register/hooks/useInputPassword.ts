import { useAppForm } from '@/form'
import { useAuth } from '@/auth'
import { useNavigate } from '@tanstack/react-router'
import useRegisterStore from '../hooks/useRegisterStore'

const useInputPassword = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const email = useRegisterStore((state) => state.email)
  const nickname = useRegisterStore((state) => state.nickname)
  const reset = useRegisterStore((state) => state.reset)

  return useAppForm({
    defaultValues: {
      password: '',
      passwordConfirmation: '',
    },
    onSubmit: async ({ value }) => {
      const isSuccess = await register(email, nickname, value.password)

      if (isSuccess) {
        reset()
        void navigate({ to: '/' })
      }
    },
  })
}

export default useInputPassword
