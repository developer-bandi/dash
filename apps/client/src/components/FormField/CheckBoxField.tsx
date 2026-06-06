import { Checkbox } from '@/ui/Checkbox/Checkbox'
import { Field, FieldError, FieldLabel } from '@/ui/Field/Field'
import { useFieldContext } from '@/form'
import useFieldInvalid from '@/hooks/useFieldInvalid'

type CheckBoxFieldProps = {
  label?: string
}

const CheckBoxField = ({ label }: CheckBoxFieldProps) => {
  const field = useFieldContext<boolean>()
  const isInvalid = useFieldInvalid()

  return (
    <Field orientation="horizontal" data-invalid={isInvalid}>
      <Checkbox
        id={field.name}
        name={field.name}
        checked={field.state.value}
        onBlur={field.handleBlur}
        onCheckedChange={(checked) => {
          if (checked === 'indeterminate') return
          field.handleChange(checked)
        }}
        aria-invalid={isInvalid}
      />
      {label && (
        <FieldLabel htmlFor={field.name} className="font-normal">
          {label}
        </FieldLabel>
      )}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default CheckBoxField
