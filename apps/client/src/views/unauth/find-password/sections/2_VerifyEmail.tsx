import { useEffect } from "react"
import { Input } from "@/ui/input"
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { trpcQueryClient } from "@/utils/trpc"
import { useMutation } from "@tanstack/react-query"
import { Field, FieldLabel, FieldError, FieldGroup, FieldSet } from "@/ui/field"
import { Button } from '@/components'
import { Spinner } from '@/ui/spinner'
import { toast } from 'sonner'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupButton,
} from "@/ui/input-group"

const Page = ({ moveNextStep, email }: { moveNextStep: () => void, email: string }) => {
    const confirmEmailVerificationMutaion = useMutation(trpcQueryClient.auth.confirmEmailVerification.mutationOptions());
    const requestEmailVerificationMutaion = useMutation(trpcQueryClient.auth.requestEmailVerification.mutationOptions());

    const form = useForm({
        defaultValues: {
            email: '',
            code: '',
        },
        onSubmit: ({ value }) => {
            return confirmEmailVerificationMutaion.mutateAsync({
                email: value.email,
                code: value.code
            }, {
                onSuccess: () => {
                    moveNextStep();
                },
                onError: (error) => {
                    if (error.data?.httpStatus === 500) {
                        return toast.error("서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요")
                    }

                    form.setFieldMeta('code', (prev) => ({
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

    useEffect(() => {
        if (email) {
            form.setFieldValue('email', email)
        }
    }, [email])

    return <FieldSet className="w-[400px] mx-auto my-[150px]" disabled={form.state.isSubmitting}>
        <h1 className="text-center text-3xl font-bold mb-10">이메일로 받은<br />인증번호를 입력해주세요</h1>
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
                                    disabled
                                />
                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </Field>
                        )
                    }}
                />
                <form.Field
                    name="code"
                    validators={{
                        onChange: z.string()
                            .trim()
                            .min(1, '인증 번호는 필수 값입니다.')
                            .pipe(
                                z.string()
                                    .min(6, "인증번호는 6자리 입니다.")
                                    .max(6, "인증번호는 6자리 입니다."),
                            ),
                    }}
                    children={(field) => {
                        const isInvalid = field.state.meta.isTouched && (field.state.meta.isBlurred || form.state.submissionAttempts > 0) && !field.state.meta.isValid

                        return (
                            <Field data-invalid={isInvalid}>
                                <FieldLabel htmlFor={field.name}>인증번호</FieldLabel>
                                <InputGroup>
                                    <InputGroupInput id={field.name}
                                        name={field.name}
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        aria-invalid={isInvalid}
                                        placeholder="6자리 입력" />
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton variant={"ghost"} type="button" className="underline" onClick={() => {
                                            requestEmailVerificationMutaion.mutate({
                                                email: email,
                                            }, {
                                                onSuccess: () => {
                                                    toast.success("인증번호가 재발송되었습니다.")
                                                },
                                                onError: (error) => {
                                                    if (error.data?.httpStatus === 500) {
                                                        return toast.error("서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요")
                                                    }
                                                    toast.error(error.message)
                                                }
                                            })
                                        }}>
                                            재요청</InputGroupButton>
                                    </InputGroupAddon>
                                </InputGroup>
                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </Field>
                        )
                    }}
                />
                <Button type="submit" className="h-12 text-base font-bold cursor-pointer" >
                    인증번호 확인하기
                    {form.state.isSubmitting && <Spinner data-icon="inline-start" />}
                </Button>
            </FieldGroup>
        </form>
    </FieldSet >
}

export default Page