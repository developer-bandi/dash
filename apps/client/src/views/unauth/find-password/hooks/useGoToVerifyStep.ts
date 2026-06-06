import useFunnel from '@/hooks/useFunnel'
import useFindPasswordStore from './useFindPasswordStore'

const useGoToVerifyStep = () => {
  const { next } = useFunnel()
  const setEmail = useFindPasswordStore((state) => state.setEmail)

  return (email: string) => {
    setEmail(email)
    next()
  }
}

export default useGoToVerifyStep
