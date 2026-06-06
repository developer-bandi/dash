import { useEffect } from 'react'
import InputEmail from './sections/InputEmail'
import VerifyEmail from './sections/VerifyEmail'
import InputPassword from './sections/InputPassword'
import useFindPasswordStore from './hooks/useFindPasswordStore'
import Funnel from '@/components/Funnel/Funnel'
import FunnelStep from '@/components/Funnel/FunnelStep'

const Page = () => {
  const reset = useFindPasswordStore((state) => state.reset)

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
        <FunnelStep name="PASSWORD_INPUT">
          <InputPassword />
        </FunnelStep>
      </Funnel>
    </main>
  )
}

export default Page
