import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from '@/ui/input-group'
import { type InputHTMLAttributes } from 'react'
import { Field, FieldLabel, FieldError } from '@/ui/field'
import { useFieldContext } from '@/form'

type InputFieldProps = {
  label: string
  type?: InputHTMLAttributes<HTMLInputElement>['type']
  placeholder?: string
  autoComplete?: string
  onClickButton?: React.MouseEventHandler<HTMLButtonElement>
  buttonText?: string
}

const InputFieldWithTextButton = ({
  label,
  type = 'text',
  placeholder,
  autoComplete,
  onClickButton,
  buttonText,
}: InputFieldProps) => {
  const field = useFieldContext<string>()

  const isInvalid =
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>

      <InputGroup>
        <InputGroupInput
          id={field.name}
          name={field.name}
          type={type}
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={isInvalid}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        {buttonText && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              type="button"
              variant="ghost"
              className="underline"
              onClick={onClickButton}
            >
              {buttonText}
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default InputFieldWithTextButton
