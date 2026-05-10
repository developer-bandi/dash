import { useState } from "react"
import { Input } from "@/ui/input"
import { Button } from "@/components"

interface CheckboxProps {
    options: string[]
    setOptions: (options: string[]) => void
}
const Checkbox = () => {
    const [options, setOptions] = useState<string[]>([""])

    return <div>
        {options.map((option, index) => (
            <Input key={index} value={option} onChange={(e) => setOptions([...options.slice(0, index), e.target.value, ...options.slice(index + 1)])} />
        ))}
        <Button onClick={() => setOptions([...options, ""])}>add option</Button>
    </div>
}

export default Checkbox