
import { Input } from "@/ui/input"
import { Button } from "@/ui/button"
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { trpcQueryClient, trpcBasicClient } from "@/utils/trpc"
import { useMutation } from "@tanstack/react-query"
import { Field, FieldLabel, FieldError, FieldGroup, FieldSet } from "@/ui/field"
import { Spinner } from "@/ui/spinner"
import { toast } from "sonner"

const InputEmail = ({ moveNextStep, setEmail }: { moveNextStep: () => void, setEmail: (email: string) => void }) => {
    const requestEmailVerificationMutaion = useMutation(trpcQueryClient.auth.requestEmailVerification.mutationOptions());
    const form = useForm({
        defaultValues: {
            email: '',
        },
        onSubmit: ({ value }) => {
            return requestEmailVerificationMutaion.mutateAsync({
                email: value.email,
            }, {
                onSuccess: () => {
                    setEmail(value.email)
                    moveNextStep();
                },
                onError: (error) => {
                    if (error.data?.httpStatus === 500) {
                        return toast.error("서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요")
                    }

                    form.setFieldMeta('email', (prev) => ({
                        ...prev,
                        errorMap: {
                            ...prev.errorMap,
                            onServer: [{ message: error.message }]
                        }
                    }));
                }
            })
        },
    })

    return <FieldSet className="w-[400px] mx-auto mt-[150px]" disabled={form.state.isSubmitting}>
        <h1 className="text-center text-3xl font-bold mb-10">로그인에 사용할 <br />이메일을 입력해주세요</h1>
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
                            .min(1, '이메일은 필수 값입니다.')
                            .pipe(
                                z.string().email('유효하지 않은 이메일 입니다.'),
                            ),
                        onChangeAsync: z.string().refine(
                            async (value) => {
                                const result = await trpcBasicClient.auth.checkEmail.query({ email: value });
                                return !result.isDuplicate
                            },
                            {
                                message: '이미 사용 중인 이메일 입니다.',
                            },
                        ),
                        onChangeAsyncDebounceMs: 500,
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

                <Button type="submit" className="h-12 text-base font-bold cursor-pointer" >
                    인증번호 요청하기
                    {form.state.isSubmitting && <Spinner data-icon="inline-start" />}
                </Button>
            </FieldGroup>
        </form>
    </FieldSet >
}

export default InputEmail