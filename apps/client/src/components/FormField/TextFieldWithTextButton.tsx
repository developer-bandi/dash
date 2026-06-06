import {
  InputGroup,
  InputGroupTextarea,
  InputGroupAddon,
  InputGroupButton,
} from '@/ui/InputGroup/InputGroup'
import { Field, FieldLabel, FieldError } from '@/ui/Field/Field'
import { useFieldContext } from '@/form'
import useFieldInvalid from '@/hooks/useFieldInvalid'

type TextFieldWithTextButtonProps = {
  label?: string
  placeholder?: string
  rows?: number
  submitOnEnter?: boolean
  onClickButton?: React.MouseEventHandler<HTMLButtonElement>
  buttonText?: string
  disabledErrorField?: boolean
}

const TextFieldWithTextButton = ({
  label,
  placeholder,
  rows,
  submitOnEnter = true,
  onClickButton,
  buttonText,
  disabledErrorField,
}: TextFieldWithTextButtonProps) => {
  const field = useFieldContext<string>()
  const isInvalid = useFieldInvalid()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!submitOnEnter || !onClickButton) return
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    onClickButton(e as unknown as React.MouseEvent<HTMLButtonElement>)
  }

  return (
    <Field data-invalid={!disabledErrorField && isInvalid}>
      {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}

      <InputGroup>
        <InputGroupTextarea
          id={field.name}
          name={field.name}
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-invalid={!disabledErrorField && isInvalid}
          placeholder={placeholder}
          rows={rows}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            type="button"
            variant="ghost"
            className="underline"
            onClick={onClickButton}
          >
            {buttonText}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {isInvalid && !disabledErrorField && (
        <FieldError errors={field.state.meta.errors} />
      )}
    </Field>
  )
}

export default TextFieldWithTextButton
