import { z } from 'zod'
import useInputPassword from '../hooks/useInputPassword'
import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'

const InputPassword = () => {
  const form = useInputPassword()

  return (
    <form.AppForm>
      <UnauthFormLayout
        title={
          <>
            로그인에 사용할
            <br />
            이메일을 입력해주세요
          </>
        }
      >
        <form.AppField
          name="password"
          validators={{
            onChange: z
              .string()
              .trim()
              .min(1, '비밀번호는 필수 값입니다.')
              .pipe(
                z
                  .string()
                  .regex(
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/,
                    '8~16자의 영문 대/소문자, 숫자, 특수문자를 사용해 주세요.',
                  ),
              ),
          }}
          children={(field) => (
            <field.InputFieldWithPasswordToggle
              label="비밀번호"
              placeholder="비밀번호를 입력하세요"
              autoComplete="new-password"
            />
          )}
        />
        <form.AppField
          name="passwordConfirmation"
          validators={{
            onChangeListenTo: ['password'],
            onChange: ({ value, fieldApi }) => {
              const password = fieldApi.form.getFieldValue('password')
              if (!value) return { message: '비밀번호 확인은 필수 값입니다.' }
              if (value !== password)
                return { message: '비밀번호가 일치하지 않습니다.' }
              return undefined
            },
          }}
          children={(field) => (
            <field.InputFieldWithPasswordToggle
              label="비밀번호 확인"
              placeholder="비밀번호를 다시 입력하세요"
              autoComplete="new-password"
            />
          )}
        />
        <form.SubmitButton label="인증번호 요청하기" />
      </UnauthFormLayout>
    </form.AppForm>
  )
}

export default InputPassword
