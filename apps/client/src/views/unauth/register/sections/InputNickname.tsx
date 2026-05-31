import useInputNickname from '../hooks/useInputNickname'
import { checkNicknameValidator } from '../utils/checkNicknameValidator'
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
            onChangeAsync: checkNicknameValidator,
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
