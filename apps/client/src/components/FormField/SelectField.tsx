import { useFieldContext } from '../../form'
import { Field, FieldLabel, FieldError } from '@/ui/field'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/ui/select'

type SelectFieldProps = {
  label?: string
  placeholder?: string
  hiddenErrorText?: boolean
  items: { value: string; label: string }[]
}

function SelectField({
  label,
  placeholder,
  hiddenErrorText,
  items,
}: SelectFieldProps) {
  const field = useFieldContext<string>()

  const isInvalid =
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid}>
      {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
      <Select
        value={field.state.value}
        onValueChange={(v) => field.handleChange(v)}
      >
        <SelectTrigger size="default">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {items.map((b) => (
            <SelectItem key={b.value} value={b.value}>
              {b.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {isInvalid && !hiddenErrorText && (
        <FieldError errors={field.state.meta.errors} />
      )}
    </Field>
  )
}

export default SelectField
