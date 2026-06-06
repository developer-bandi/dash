import { useAuth } from '@/auth'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { useAppForm } from '@/form'
import {
  getLocalStorageItem,
  hasLocalStorageItem,
  removeLocalStorageItem,
  setLocalStorageItem,
} from '@/utils/localStorage'

const SAVED_EMAIL_KEY = 'savedEmail'

const useLoginForm = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { redirect } = useSearch({ from: '/_unauth/login' })

  return useAppForm({
    defaultValues: {
      email: getLocalStorageItem(SAVED_EMAIL_KEY) ?? '',
      password: '',
      saveEmail: hasLocalStorageItem(SAVED_EMAIL_KEY),
    },
    onSubmit: async ({ value }) => {
      const isSuccess = await login(value.email, value.password)

      if (isSuccess) {
        if (value.saveEmail) {
          setLocalStorageItem(SAVED_EMAIL_KEY, value.email)
        } else {
          removeLocalStorageItem(SAVED_EMAIL_KEY)
        }

        void navigate({ href: redirect ?? '/' })
      }
    },
  })
}

export default useLoginForm
