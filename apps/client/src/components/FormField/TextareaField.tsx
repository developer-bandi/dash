import { useFieldContext } from '../../form'
import { Field, FieldLabel, FieldError } from '@/ui/Field'
import { Textarea } from '@/ui/Textarea'

type TextareaFieldProps = {
  label?: string
  placeholder?: string
  className?: string
  style?: React.CSSProperties
}

function TextareaField({
  label,
  placeholder,
  className,
  style,
}: TextareaFieldProps) {
  const field = useFieldContext<string>()

  const isInvalid =
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid}>
      {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
      <Textarea
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        aria-invalid={isInvalid}
        placeholder={placeholder}
        className={className}
        style={style}
      />
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default TextareaField
