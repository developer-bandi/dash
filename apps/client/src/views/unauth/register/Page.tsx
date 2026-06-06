import { useEffect } from 'react'
import InputEmail from './sections/InputEmail'
import VerifyEmail from './sections/VerifyEmail'
import InputNickname from './sections/InputNickname'
import InputPassword from './sections/InputPassword'
import useRegisterStore from './hooks/useRegisterStore'
import Funnel from '@/components/Funnel/Funnel'
import FunnelStep from '@/components/Funnel/FunnelStep'

const Page = () => {
  const reset = useRegisterStore((state) => state.reset)

  useEffect(() => {
    return () => reset()
  }, [reset])

  return (
    <main>
      <Funnel>
        <FunnelStep name="EMAIL_INPUT">
          <InputEmail />
        </FunnelStep>
        <FunnelStep name="EMAIL_VERIFICATION">
          <VerifyEmail />
        </FunnelStep>
        <FunnelStep name="NICKNAME_INPUT">
          <InputNickname />
        </FunnelStep>
        <FunnelStep name="PASSWORD_INPUT">
          <InputPassword />
        </FunnelStep>
      </Funnel>
    </main>
  )
}

export default Page
