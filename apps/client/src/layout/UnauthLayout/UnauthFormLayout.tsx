import Title from '@/ui/Typography/Title'
import { FieldGroup, FieldSet } from '@/ui/Field/Field'
import { useFormContext } from '@/form'

type UnauthFormLayoutProps = {
  title: React.ReactNode
  children: React.ReactNode
}

const UnauthFormLayout = ({ title, children }: UnauthFormLayoutProps) => {
  const form = useFormContext()

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <FieldSet
          className="w-[400px] mx-auto mt-[150px] flex flex-col gap-10"
          disabled={isSubmitting}
        >
          <Title level={1} position="center">
            {title}
          </Title>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              void form.handleSubmit()
            }}
            className="flex flex-col gap-3"
          >
            <FieldGroup>{children}</FieldGroup>
          </form>
        </FieldSet>
      )}
    </form.Subscribe>
  )
}

export default UnauthFormLayout
