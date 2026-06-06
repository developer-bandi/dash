import useVerifyEmailMutation from '../hooks/useVerifyEmailMutation'
import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'
import { zodRequiredValidLength } from '@/utils/zod'
import useSendVerifyNumberMutation from '../hooks/useSendVerifyNumberMutation'

const Page = () => {
  const form = useVerifyEmailMutation()
  const { send } = useSendVerifyNumberMutation()

  return (
    <form.AppForm>
      <UnauthFormLayout
        title={
          <>
            이메일로 받은
            <br />
            인증번호를 입력해 주세요
          </>
        }
      >
        <form.AppField
          name="email"
          children={(field) => (
            <field.InputField
              label="이메일"
              placeholder="이메일을 입력하세요"
              autoComplete="email"
              disabled
            />
          )}
        />
        <form.AppField
          name="code"
          validators={{
            onChange: zodRequiredValidLength('인증번호', 6),
          }}
          children={(field) => (
            <field.InputFieldWithTextButton
              label="인증번호"
              placeholder="6자리 입력"
              buttonText="재요청"
              onClickButton={() => void send(form.state.values.email)}
            />
          )}
        />
        <form.SubmitButton label="인증번호 확인하기" />
      </UnauthFormLayout>
    </form.AppForm>
  )
}

export default Page
