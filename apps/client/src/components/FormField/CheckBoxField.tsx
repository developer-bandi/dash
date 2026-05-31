import { Checkbox } from '@/ui/checkbox'
import { Field, FieldError, FieldLabel } from '@/ui/Field'
import { useFieldContext } from '../../form'
import { uuid } from '@tanstack/react-form'

type CheckBoxFieldProps = {
  label?: string
}

const CheckBoxField = ({ label }: CheckBoxFieldProps) => {
  const field = useFieldContext<boolean>()

  const id = uuid()
  const isInvalid =
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid

  return (
    <Field orientation="horizontal">
      <Checkbox
        id={id}
        name={field.name}
        checked={field.state.value}
        onBlur={field.handleBlur}
        onClick={() => field.handleChange(!field.state.value)}
      />
      {label && (
        <FieldLabel htmlFor={id} className="font-normal">
          {label}
        </FieldLabel>
      )}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}

export default CheckBoxField
