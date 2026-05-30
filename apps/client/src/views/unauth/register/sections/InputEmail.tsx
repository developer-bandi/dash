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
            onChangeAsync: z.string().superRefine(async (value, ctx) => {
              const parsed = zodRequiredValidEmail().safeParse(value)
              if (!parsed.success) return

              try {
                const result = await trpcBasicClient.auth.checkEmail.query({
                  email: value,
                })

                if (result.isDuplicate) {
                  ctx.addIssue({
                    code: 'custom',
                    message: '이미 사용 중인 이메일 입니다.',
                  })
                }
              } catch {
                ctx.addIssue({
                  code: 'custom',
                  message:
                    '이메일 확인에 실패했습니다. 잠시 후 다시 시도해 주세요.',
                })
              }
            }),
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
