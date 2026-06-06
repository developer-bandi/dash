import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from '@/ui/InputGroup/InputGroup'
import { type InputHTMLAttributes } from 'react'
import { Field, FieldLabel, FieldError } from '@/ui/Field/Field'
import { useFieldContext } from '@/form'
import useFieldInvalid from '@/hooks/useFieldInvalid'

type InputFieldWithIconButtonProps = {
  label?: string
  type?: InputHTMLAttributes<HTMLInputElement>['type']
  placeholder?: string
  autoComplete?: string
  onClickButton?: React.MouseEventHandler<HTMLButtonElement>
  buttonAriaLabel?: string
  icon?: React.ReactNode
}

const InputFieldWithIconButton = ({
  label,
  type = 'text',
  placeholder,
  autoComplete,
  onClickButton,
  buttonAriaLabel,
  icon,
}: InputFieldWithIconButtonProps) => {
  const field = useFieldContext<string>()
  const isInvalid = useFieldInvalid()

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
            aria-label={buttonAriaLabel}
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
