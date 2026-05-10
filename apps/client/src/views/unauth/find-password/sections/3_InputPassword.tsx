
import { Input } from "@/ui/input"
import { Button } from "@/components"
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { useAuth } from "@/auth"
import { useNavigate } from "@tanstack/react-router"
import { trpcQueryClient } from "@/utils/trpc"
import { useMutation } from "@tanstack/react-query"
import { Field, FieldLabel, FieldError, FieldGroup, FieldSet } from "@/ui/field"
import { Spinner } from "@/ui/spinner"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/ui/input-group"
import { EyeOffIcon, EyeIcon } from "lucide-react";
import { useState } from "react";

const InputPassword = ({ moveNextStep, email }: { moveNextStep: () => void, email: string }) => {
    const { resetPassword } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
    // const registerMutation = useMutation(trpcQueryClient.auth.register.mutationOptions());
    const form = useForm({
        defaultValues: {
            password: '',
            passwordConfirmation: '',
        },
        onSubmit: async ({ value }) => {
            try {
                await resetPassword(email, value.password);
                navigate({ to: '/' });
            } catch (error) {
                console.error('Password reset failed:', error);
            }
        },
    })

    return <FieldSet className="w-[400px] mx-auto my-[120px]" disabled={form.state.isSubmitting}>
        <h1 className="text-center text-3xl font-bold mb-10">새로운 비밀번호를 입력해주세요</h1>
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
                    name="password"
                    validators={{
                        onChange: z.string()
                            .trim()
                            .min(1, '비밀번호는 필수 값입니다.')
                            .pipe(
                                z.string()
                                    .regex(
                                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/,
                                        '8~16자의 영문 대/소문자, 숫자, 특수문자를 사용해 주세요.'
                                    )
                            ),
                    }}
                    children={(field) => {
                        const isInvalid = field.state.meta.isTouched && (field.state.meta.isBlurred || form.state.submissionAttempts > 0) && !field.state.meta.isValid

                        return (
                            <Field data-invalid={isInvalid}>
                                <FieldLabel htmlFor={field.name}>비밀번호</FieldLabel>
                                <InputGroup>
                                    <InputGroupInput
                                        id={field.name}
                                        name={field.name}
                                        type={showPassword ? "text" : "password"}
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        aria-invalid={isInvalid}
                                        placeholder="비밀번호를 입력하세요"
                                        autoComplete="new-password"
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                        </Button>
                                    </InputGroupAddon>
                                </InputGroup>
                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </Field>
                        )
                    }}
                />
                <form.Field
                    name="passwordConfirmation"
                    validators={{
                        onChangeListenTo: ['password'],
                        onChange: ({ value, fieldApi }) => {
                            const password = fieldApi.form.getFieldValue('password');
                            if (!value) return { message: '비밀번호 확인은 필수 값입니다.' };
                            if (value !== password) return { message: '비밀번호가 일치하지 않습니다.' };
                            return undefined;
                        },
                    }}
                    children={(field) => {
                        const isInvalid = field.state.meta.isTouched && (field.state.meta.isBlurred || form.state.submissionAttempts > 0) && !field.state.meta.isValid

                        return (
                            <Field data-invalid={isInvalid}>
                                <FieldLabel htmlFor={field.name}>비밀번호 확인</FieldLabel>

                                <InputGroup>
                                    <InputGroupInput
                                        id={field.name}
                                        name={field.name}
                                        type={showPasswordConfirmation ? "text" : "password"}
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        aria-invalid={isInvalid}
                                        placeholder="비밀번호를 다시 입력하세요"
                                        autoComplete="new-password"
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                        >
                                            {showPasswordConfirmation ? <EyeOffIcon /> : <EyeIcon />}
                                        </Button>
                                    </InputGroupAddon>
                                </InputGroup>
                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </Field>
                        )
                    }}
                />
                <Button type="submit" className="h-12 text-base font-bold cursor-pointer" >비밀번호 변경 완료
                    {form.state.isSubmitting && <Spinner data-icon="inline-start" />}
                </Button>
            </FieldGroup>
        </form>
    </FieldSet >
}

export default InputPassword