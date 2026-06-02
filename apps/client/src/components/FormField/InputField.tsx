import { useFieldContext } from '../../form'
import useFieldInvalid from '@/hooks/useFieldInvalid'
import { Field, FieldLabel, FieldError } from '@/ui/Field/Field'
import { Input } from '@/ui/Input/Input'
import { type VariantProps } from 'class-variance-authority'
import variants from '@/ui/Input/variants'

type InputFieldProps = {
  label?: string
  placeholder?: string
  autoComplete?: string
  size?: VariantProps<typeof variants>['size']
  disabled?: boolean
}

function InputField({
  label,
  placeholder,
  autoComplete,
  size,
  disabled,
}: InputFieldProps) {
  const field = useFieldContext<string>()
  const isInvalid = useFieldInvalid()

  return (
    <Field data-invalid={isInvalid}>
      {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
      <Input
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        aria-invalid={isInvalid}
        placeholder={placeholder}
        autoComplete={autoComplete}
        size={size}
        disabled={disabled}
      />
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default InputField
