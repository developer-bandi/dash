import Button from '@/ui/Button/Button'
import { useFormContext } from '@/form'
import { Spinner } from '@/ui/Spinner/Spinner'

type SubmitButtonProps = {
  label: string
}

function SubmitButton({ label }: SubmitButtonProps) {
  const form = useFormContext()

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button type="submit" size="lg">
          {isSubmitting ? <Spinner data-icon="inline-start" /> : label}
        </Button>
      )}
    </form.Subscribe>
  )
}

export default SubmitButton
