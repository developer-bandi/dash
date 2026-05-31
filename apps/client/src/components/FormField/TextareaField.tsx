import { useFieldContext } from '../../form'
import useFieldInvalid from '@/hooks/useFieldInvalid'
import { Field, FieldLabel, FieldError } from '@/ui/Field/Field'
import { Textarea } from '@/ui/Textarea/Textarea'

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
  const isInvalid = useFieldInvalid()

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
