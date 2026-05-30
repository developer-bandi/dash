import { useAppForm } from '@/form'
import useFunnel from '@/hooks/useFunnel'
import useRegisterStore from './useRegisterStore'

const useInputNickname = () => {
  const { next } = useFunnel()
  const setNickname = useRegisterStore((state) => state.setNickname)

  return useAppForm({
    defaultValues: {
      nickname: '',
    },
    onSubmit: ({ value }) => {
      setNickname(value.nickname)
      next()
    },
  })
}

export default useInputNickname
