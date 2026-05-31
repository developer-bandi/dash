import { Checkbox } from '@/ui/Checkbox/Checkbox'
import { Field, FieldError, FieldLabel } from '@/ui/Field/Field'
import { useFieldContext } from '../../form'
import useFieldInvalid from '@/hooks/useFieldInvalid'

type CheckBoxFieldProps = {
  label?: string
}

const CheckBoxField = ({ label }: CheckBoxFieldProps) => {
  const field = useFieldContext<boolean>()
  const isInvalid = useFieldInvalid()

  return (
    <Field orientation="horizontal">
      <Checkbox
        id={field.name}
        name={field.name}
        checked={field.state.value}
        onBlur={field.handleBlur}
        onClick={() => field.handleChange(!field.state.value)}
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
