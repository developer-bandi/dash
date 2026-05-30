import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'
import useLoginForm from '../hooks/useLoginForm'
import { zodRequiredValidEmail, zodRequiredString } from '@/utils/zod'

const Main = () => {
  const form = useLoginForm()

  return (
    <form.AppForm>
      <UnauthFormLayout
        title={
          <>
            이메일로
            <br />
            로그인해 주세요
          </>
        }
      >
        <form.AppField
          name="email"
          validators={{
            onChange: zodRequiredValidEmail(),
          }}
          children={(field) => (
            <field.InputField
              label="이메일"
              placeholder="이메일을 입력하세요"
              autoComplete="email"
            />
          )}
        />
        <form.AppField
          name="password"
          validators={{
            onChange: zodRequiredString('비밀번호'),
          }}
          children={(field) => (
            <field.InputFieldWithPasswordToggle
              label="비밀번호"
              placeholder="비밀번호를 입력하세요"
              autoComplete="current-password"
            />
          )}
        />
        <form.AppField
          name="saveEmail"
          children={(field) => <field.CheckBoxField label="이메일 저장하기" />}
        />
        <form.SubmitButton label="로그인" />
      </UnauthFormLayout>
    </form.AppForm>
  )
}

export default Main
