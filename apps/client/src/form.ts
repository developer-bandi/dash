import { createFormHook } from '@tanstack/react-form'
import InputField from '@/components/FormField/InputField'
import CheckBoxField from '@/components/FormField/CheckBoxField'
import InputFieldWithPasswordToggle from '@/components/FormField/InputFieldWithPasswordToggle'
import SubmitButton from '@/components/FormField/SubmitButton'
import SelectField from '@/components/FormField/SelectField'
import { createFormHookContexts } from '@tanstack/react-form'
import InputFieldWithIconButton from '@/components/FormField/InputFieldWithIconButton'
import InputFieldWithTextButton from '@/components/FormField/InputFieldWithTextButton'
import TextFieldWithTextButton from '@/components/FormField/TextFieldWithTextButton'
import TextareaField from '@/components/FormField/TextareaField'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    InputField,
    CheckBoxField,
    SelectField,
    InputFieldWithPasswordToggle,
    InputFieldWithIconButton,
    InputFieldWithTextButton,
    TextFieldWithTextButton,
    TextareaField,
  },
  formComponents: { SubmitButton },
})
