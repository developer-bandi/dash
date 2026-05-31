import { useFieldContext } from '../../form'
import { Field, FieldLabel, FieldError } from '@/ui/Field'
import { Input } from '@/ui/Input'
import { type VariantProps } from 'class-variance-authority'
import variants from '@/ui/Input/variants'

type InputFieldProps = {
  label?: string
  placeholder?: string
  autoComplete?: string
  size?: VariantProps<typeof variants>['size']
}

function InputField({
  label,
  placeholder,
  autoComplete,
  size,
}: InputFieldProps) {
  const field = useFieldContext<string>()

  const isInvalid =
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid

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
      />
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default InputField
