import { useState, Children, isValidElement } from 'react'
import FunnelContext from './context'

type FunnelProps = {
  initialStep?: string
  children: React.ReactNode
}

function Funnel({ initialStep, children }: FunnelProps) {
  const stepElements = Children.toArray(children)
  const steps = stepElements
    .filter(isValidElement<{ name: string }>)
    .map((child) => child.props.name)

  const [currentStep, setCurrentStep] = useState(initialStep ?? steps[0])

  const currentIndex = steps.indexOf(currentStep)

  const next = () => {
    const nextStep = steps[currentIndex + 1]

    if (!nextStep) {
      return
    }

    setCurrentStep(nextStep)
  }

  const prev = () => {
    const prevStep = steps[currentIndex - 1]

    if (!prevStep) {
      return
    }

    setCurrentStep(prevStep)
  }

  const go = (step: string) => {
    if (!steps.includes(step)) {
      throw new Error(`존재하지 않는 step: ${step}`)
    }

    setCurrentStep(step)
  }

  return (
    <FunnelContext.Provider
      value={{
        currentStep,
        steps,
        next,
        prev,
        go,
      }}
    >
      {children}
    </FunnelContext.Provider>
  )
}

export default Funnel
