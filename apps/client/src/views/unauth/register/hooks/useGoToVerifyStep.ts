import useFunnel from '@/hooks/useFunnel'
import useRegisterStore from './useRegisterStore'

const useGoToVerifyStep = () => {
  const { next } = useFunnel()
  const setEmail = useRegisterStore((state) => state.setEmail)

  return (email: string) => {
    setEmail(email)
    next()
  }
}

export default useGoToVerifyStep
