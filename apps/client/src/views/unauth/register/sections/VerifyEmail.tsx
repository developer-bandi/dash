import { Field, FieldLabel, FieldError } from '@/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from '@/ui/input-group'
import useVerifyEmail from '../hooks/useVerifyEmail'
import UnauthFormLayout from '@/layout/UnauthLayout/UnauthFormLayout'
import { zodRequiredValidLength } from '@/utils/zod'
import useResendVerifyNumberMutaion from '../hooks/useResendVerifyNumberMutation'

const Page = () => {
  const form = useVerifyEmail()
  const resendVerifyNumberMutaion = useResendVerifyNumberMutaion()

  return (
    <form.AppForm>
      <UnauthFormLayout
        title={
          <>
            이메일로 받은
            <br />
            인증번호를 입력해주세요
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
            />
          )}
        />
        <form.Field
          name="code"
          validators={{
            onChange: zodRequiredValidLength('인증번호', 6),
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched &&
              (field.state.meta.isBlurred ||
                form.state.submissionAttempts > 0) &&
              !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>인증번호</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    placeholder="6자리 입력"
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      variant={'ghost'}
                      type="button"
                      className="underline"
                      onClick={() =>
                        resendVerifyNumberMutaion(form.state.values.email)
                      }
                    >
                      재요청
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
        <form.SubmitButton label="인증번호 요청하기" />
      </UnauthFormLayout>
    </form.AppForm>
  )
}

export default Page
