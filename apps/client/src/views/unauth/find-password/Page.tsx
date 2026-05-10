import { useState } from "react"
import InputEmail from "./sections/1_InputEmail"
import VerifyEmail from "./sections/2_VerifyEmail"
import InputPassword from "./sections/3_InputPassword"

const Page = () => {
    const [step, setStep] = useState<"EMAIL_INPUT" | "EMAIL_VERIFICATION" | "PASSWORD_INPUT">("EMAIL_INPUT")
    const [data, setData] = useState({
        email: "",
        password: "",
    })

    if (step === "EMAIL_INPUT") return <InputEmail moveNextStep={() => setStep("EMAIL_VERIFICATION")} setEmail={(email: string) => setData({ ...data, email })} />
    if (step === "EMAIL_VERIFICATION") return <VerifyEmail email={data.email} moveNextStep={() => setStep("PASSWORD_INPUT")} />
    return <InputPassword email={data.email} />
}

export default Page