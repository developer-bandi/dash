
import { Input } from "@/ui/input"
import { Button } from "@/components"
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { Field, FieldLabel, FieldError, FieldGroup, FieldSet } from "@/ui/field"
import { Spinner } from "@/ui/spinner"
import { Checkbox } from "@/ui/checkbox"
import { Label } from "@/ui/label"
import { useAuth } from "@/auth"
import { useNavigate } from "@tanstack/react-router"

const Page = () => {
    const { login } = useAuth()
    const navigate = useNavigate()

    const form = useForm({
        defaultValues: {
            email: window.localStorage.getItem("savedEmail") ?? "",
            password: '',
            saveEmail: !!window.localStorage.getItem("savedEmail"),
        },
        onSubmit: async ({ value }) => {
            try {
                await login(value.email, value.password)
            } catch (e: any) {
                console.log(e.message)
            }

            if (value.saveEmail) {
                window.localStorage.setItem("savedEmail", value.email)
            } else {
                window.localStorage.removeItem("savedEmail")
            }
            navigate({ to: '/' })
        },
    })

    return <FieldSet className="w-[400px] mx-auto mt-[150px]" disabled={form.state.isSubmitting}>
        <h1 className="text-center text-3xl font-bold mb-10">이메일로<br />로그인해 주세요</h1>
        <form
            onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
            }}
            className="flex flex-col gap-3"
        >
            <FieldGroup>
                <form.Field
                    name="email"
                    validators={{
                        onChange: z.string()
                            .trim()
                            .min(1, '이메일을 입력해주세요')
                            .pipe(
                                z.string().email('유효하지 않은 이메일 입니다.'),
                            ),
                    }}
                    children={(field) => {
                        const isInvalid = field.state.meta.isTouched && (field.state.meta.isBlurred || form.state.submissionAttempts > 0) && !field.state.meta.isValid

                        return (
                            <Field data-invalid={isInvalid}>
                                <FieldLabel htmlFor={field.name}>이메일</FieldLabel>
                                <Input
                                    id={field.name}
                                    name={field.name}
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    aria-invalid={isInvalid}
                                    placeholder="이메일을 입력하세요"
                                    autoComplete="email"
                                />
                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </Field>
                        )
                    }}
                />
                <form.Field
                    name="password"
                    validators={{
                        onChange: z.string()
                            .trim()
                            .min(1, '비밀번호를 입력해주세요')
                    }}
                    children={(field) => {
                        const isInvalid = field.state.meta.isTouched && (field.state.meta.isBlurred || form.state.submissionAttempts > 0) && !field.state.meta.isValid

                        return (
                            <Field data-invalid={isInvalid}>
                                <FieldLabel htmlFor={field.name}>비밀번호</FieldLabel>
                                <Input
                                    id={field.name}
                                    name={field.name}
                                    type="password"
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    aria-invalid={isInvalid}
                                    placeholder="비밀번호를 입력하세요"
                                    autoComplete="new-password"
                                />
                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </Field>
                        )
                    }}
                />
                <form.Field
                    name="saveEmail"
                    children={(field) => <Field orientation="horizontal">
                        <Checkbox
                            id={field.name}
                            name={field.name}
                            checked={field.state.value}
                            onBlur={field.handleBlur}
                            onClick={() => field.handleChange(!field.state.value)}
                        />
                        <Label htmlFor={field.name}>아이디 저장</Label>
                    </Field>}
                />
                <Button type="submit" size="lg">
                    {form.state.isSubmitting ? <Spinner data-icon="inline-start" /> : "로그인"}
                </Button>
            </FieldGroup>
        </form>
    </FieldSet >
}

export default Page