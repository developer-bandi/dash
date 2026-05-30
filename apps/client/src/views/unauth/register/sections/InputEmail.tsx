import { z } from 'zod'
import { trpcBasicClient } from '@/utils/trpc'
import useInputEmail from '../hooks/useInputEmail'
import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'
import { zodRequiredValidEmail } from '@/utils/zod'

const InputEmail = () => {
  const form = useInputEmail()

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
          name="email"
          validators={{
            onChange: zodRequiredValidEmail(),
            onChangeAsync: z.string().refine(
              async (value) => {
                const result = await trpcBasicClient.auth.checkEmail.query({
                  email: value,
                })
                return !result.isDuplicate
              },
              {
                message: '이미 사용 중인 이메일 입니다.',
              },
            ),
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
