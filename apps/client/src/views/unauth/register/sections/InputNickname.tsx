import { z } from 'zod'
import { trpcBasicClient } from '@/utils/trpc'
import useInputNickname from '../hooks/useInputNickname'
import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'
import { zodRequiredValidNickname } from '@/utils/zod'

const InputNickname = () => {
  const form = useInputNickname()

  return (
    <form.AppForm>
      <UnauthFormLayout
        title={
          <>
            커뮤니티에서 사용할
            <br />
            닉네임을 입력해주세요
          </>
        }
      >
        <form.AppField
          name="nickname"
          validators={{
            onChange: zodRequiredValidNickname(),
            onChangeAsync: z.string().refine(
              async (value) => {
                const result = zodRequiredValidNickname().safeParse(value)
                if (!result.success) return true

                const checkResult =
                  await trpcBasicClient.auth.checkNickname.query({
                    nickname: value,
                  })
                return !checkResult.isDuplicate
              },
              {
                message: '이미 사용 중인 닉네임입니다.',
              },
            ),
            onChangeAsyncDebounceMs: 500,
          }}
          children={(field) => (
            <field.InputField
              label="닉네임"
              placeholder="10자 미만, 한글·영문·숫자·_"
              autoComplete="nickname"
            />
          )}
        />
        <form.SubmitButton label="다음" />
      </UnauthFormLayout>
    </form.AppForm>
  )
}

export default InputNickname
