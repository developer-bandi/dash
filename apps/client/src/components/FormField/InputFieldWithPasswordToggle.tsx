import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from '@/ui/InputGroup/InputGroup'
import { EyeOffIcon, EyeIcon } from 'lucide-react'
import { Field, FieldLabel, FieldError } from '@/ui/Field/Field'
import { useFieldContext } from '@/form'
import useFieldInvalid from '@/hooks/useFieldInvalid'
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
  const isInvalid = useFieldInvalid()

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
            aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOffIcon aria-hidden />
            ) : (
              <EyeIcon aria-hidden />
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default InputFieldWithPasswordToggle
