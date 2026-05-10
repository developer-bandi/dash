import { Input } from "@/ui/input"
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
import Checkbox from "./sections/CheckBox"

const Page = () => {
    const [questionType, setQuestionType] = useState(["short-text"])

    return (
        <div className='p-8 flex flex-col gap-8'>
            <div className="border-1 p-6">
                <Input placeholder="설문 제목" />
                <Input placeholder="설문 설명" />
            </div>
            {questionType.map((type, index) => <div className="border-1 p-6">
                <Select value={type} onValueChange={(value) => setQuestionType([...questionType.slice(0, index), value, ...questionType.slice(index + 1)])}>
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
                <Input placeholder="설문 제목" />
                <Input placeholder="설문 설명" />
                {(type === "radio" || type === "select" || type === "checkbox") && <Checkbox />}
            </div>
            )}
            <div className="flex gap-2">
                <Button onClick={() => setQuestionType([...questionType, "short-text"])}>질문 추가</Button>
                <Button>페이지 추가</Button>
            </div>
        </div>
    )
}

export default Page