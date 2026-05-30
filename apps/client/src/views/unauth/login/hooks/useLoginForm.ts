import { useAuth } from '@/auth'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useAppForm } from '@/form'

const useLoginForm = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  return useAppForm({
    defaultValues: {
      email: window.localStorage.getItem('savedEmail') ?? '',
      password: '',
      saveEmail: !!window.localStorage.getItem('savedEmail'),
    },
    onSubmit: async ({ value }) => {
      try {
        await login(value.email, value.password)
      } catch (e: any) {
        toast.error(e.message)
        return
      }

      if (value.saveEmail) {
        window.localStorage.setItem('savedEmail', value.email)
      } else {
        window.localStorage.removeItem('savedEmail')
      }
      navigate({ to: '/' })
    },
  })
}

export default useLoginForm
