import { useFieldContext } from '@/form'

const useFieldInvalid = () => {
  const field = useFieldContext()

  return (
    field.state.meta.isTouched &&
    (field.state.meta.isBlurred || field.form.state.submissionAttempts > 0) &&
    !field.state.meta.isValid
  )
}

export default useFieldInvalid
