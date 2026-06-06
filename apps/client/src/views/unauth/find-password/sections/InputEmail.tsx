import { useAppForm } from '@/form'
import useSendVerifyNumberMutation from '../hooks/useSendVerifyNumberMutation'
import useGoToVerifyStep from '../hooks/useGoToVerifyStep'
import { checkEmailValidator } from '../utils/checkEmailValidator'
import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'
import { zodRequiredValidEmail } from '@/utils/zod'

const InputEmail = () => {
  const { send } = useSendVerifyNumberMutation()
  const goToVerifyStep = useGoToVerifyStep()

  const form = useAppForm({
    defaultValues: {
      email: '',
    },
    onSubmit: ({ value }) => {
      return send(value.email, {
        onSuccess: () => goToVerifyStep(value.email),
      })
    },
  })

  return (
    <form.AppForm>
      <UnauthFormLayout
        title={
          <>
            비밀번호를 변경할
            <br />
            이메일을 입력해 주세요
          </>
        }
      >
        <form.AppField
          name="email"
          validators={{
            onChange: zodRequiredValidEmail(),
            onChangeAsync: checkEmailValidator,
            onChangeAsyncDebounceMs: 500,
          }}
          children={(field) => (
            <field.InputField
              label="이메일"
              placeholder="이메일을 입력하세요"
              autoComplete="email"
            />
          )}
        />
        <form.SubmitButton label="인증번호 요청하기" />
      </UnauthFormLayout>
    </form.AppForm>
  )
}

export default InputEmail
