import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from '@/ui/input-group'
import { EyeOffIcon, EyeIcon } from 'lucide-react'
import { Field, FieldLabel, FieldError } from '@/ui/field'
import { useFieldContext } from '@/form'
import { useState } from 'react'

type InputFieldProps = {
  label?: string
  placeholder?: string
  autoComplete?: string
}

const InputFieldWithPasswordToggle = ({
  label,
  placeholder,
  autoComplete,
}: InputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false)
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
          type={showPassword ? 'text' : 'password'}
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
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default InputFieldWithPasswordToggle
