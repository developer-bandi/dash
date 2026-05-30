import InputEmail from './sections/InputEmail'
import VerifyEmail from './sections/VerifyEmail'
import InputPassword from './sections/InputPassword'
import Funnel from '@/components/Funnel/Funnel'
import FunnelStep from '@/components/Funnel/FunnelStep'

const Page = () => {
  // const [step, setStep] = useState<
  //   'EMAIL_INPUT' | 'EMAIL_VERIFICATION' | 'PASSWORD_INPUT'
  // >('EMAIL_INPUT')
  // const [data, setData] = useState({
  //   email: '',
  //   password: '',
  // })

  // if (step === 'EMAIL_INPUT')
  //   return (
  //     <InputEmail
  //       moveNextStep={() => setStep('EMAIL_VERIFICATION')}
  //       setEmail={(email: string) => setData({ ...data, email })}
  //     />
  //   )
  // if (step === 'EMAIL_VERIFICATION')
  //   return (
  //     <VerifyEmail
  //       email={data.email}
  //       moveNextStep={() => setStep('PASSWORD_INPUT')}
  //     />
  //   )
  // return <InputPassword email={data.email} />

  return (
    <Funnel initialStep="EMAIL_INPUT">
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
  )
}

export default Page
