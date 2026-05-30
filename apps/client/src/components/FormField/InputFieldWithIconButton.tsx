import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from '@/ui/input-group'
import { type InputHTMLAttributes } from 'react'
import { Field, FieldLabel, FieldError } from '@/ui/field'
import { useFieldContext } from '@/form'

type InputFieldWithIconButtonProps = {
  label?: string
  type?: InputHTMLAttributes<HTMLInputElement>['type']
  placeholder?: string
  autoComplete?: string
  onClickButton?: React.MouseEventHandler<HTMLButtonElement>
  icon?: React.ReactNode
}

const InputFieldWithIconButton = ({
  label,
  type = 'text',
  placeholder,
  autoComplete,
  onClickButton,
  icon,
}: InputFieldWithIconButtonProps) => {
  const field = useFieldContext<string>()

  const isInvalid =
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid}>
      {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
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
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            type="button"
            variant="ghost"
            onClick={onClickButton}
          >
            {icon}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default InputFieldWithIconButton
