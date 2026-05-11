import { Button } from "@/components"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/ui/select"
import { useState } from "react"
import { Input } from "@/components"
import { uuid } from "@tanstack/react-form"
import { trpcQueryClient } from "@/utils/trpc"
import { useMutation } from "@tanstack/react-query"

type Question = {
    type: "short-text" | "long-text" | "checkbox" | "radio" | "select"
    id: string;
    title: string
    description: string
    options?: string[]
}


const Page = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [questions, setQuestions] = useState<Question[]>([])
    const createMutation = useMutation(trpcQueryClient.form.create.mutationOptions())

    const submit = () => {
        createMutation.mutate({
            title,
            description,
            sections: questions.map((q) => {
                return {
                    type: q.type,
                    title: q.title,
                    description: q.description,
                    options: q.options
                }
            })
        })
    }

    return (
        <div className='p-8 flex flex-col gap-8'>
            <div className="p-4 rounded-b-md border-t-8 border-black bg-white">
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="설문 제목 입력" variant="underline" />
                <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="설문 설명 입력" variant="underline" />
            </div>
            {questions.map((question) => <div className="rounded-md p-4 bg-white" key={question.id}>
                <Select value={question.type} onValueChange={(value) => setQuestions((prev) => prev.map((q) => {
                    if (q.id === question.id) return {
                        ...q,
                        type: value as Question["type"]
                    }
                    return q
                }))}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                        position={"popper"}
                    >
                        <SelectGroup>
                            <SelectItem value="short-text">단문</SelectItem>
                            <SelectItem value="long-text">장문</SelectItem>
                            <SelectItem value="checkbox">체크박스</SelectItem>
                            <SelectItem value="radio">라디오</SelectItem>
                            <SelectItem value="select">선택</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Input
                    placeholder="질문 입력"
                    variant="underline"
                    value={question.title}
                    onChange={(e) => setQuestions(prev => prev.map((q) =>
                        q.id === question.id ? { ...q, title: e.target.value } : q
                    ))}
                />
                <Input
                    placeholder="설명 입력"
                    variant="underline"
                    value={question.description}
                    onChange={(e) => setQuestions(prev => prev.map((q) =>
                        q.id === question.id ? { ...q, description: e.target.value } : q
                    ))}
                />
                {(question.type === "radio" || question.type === "select" || question.type === "checkbox") && <div>
                    {question.options?.map((option, index) => (
                        <Input key={index} variant="underline" value={option} onChange={(e) => setQuestions(questions => questions.map((q) => {
                            if (q.id === question.id) return {
                                ...q,
                                options: q.options?.map((opt, optIdx) => optIdx === index ? e.target.value : opt)
                            }
                            return q
                        }))} />
                    ))}
                    <Button onClick={() => setQuestions(prev => prev.map((q) => {
                        if (q.id === question.id) return {
                            ...q,
                            options: [...(q.options ?? []), ""]
                        }
                        return q
                    }))}>add option</Button>
                </div>}
            </div>
            )}
            <div className="flex gap-2">
                <Button onClick={() => setQuestions([...questions, { type: "short-text", id: uuid(), title: "", description: "" }])}>질문 추가</Button>
                <Button>페이지 추가</Button>
                <Button onClick={() => submit()}>저장하기</Button>
            </div>
        </div>
    )
}

export default Page