import { useState, Children, isValidElement } from 'react'
import FunnelContext from './context'
import Step, { type StepProps } from './FunnelStep'

type FunnelProps = {
  initialStep?: string
  children: React.ReactNode
}

function Funnel({ initialStep, children }: FunnelProps) {
  const stepElements = Children.toArray(children)

  const steps = stepElements
    .filter(isValidElement<{ name: string }>)
    .map((child) => child.props.name)

  const firstStep = initialStep ?? steps[0]

  const [currentStep, setCurrentStep] = useState(firstStep)

  /**
   * 현재 인덱스 계산
   */
  const currentIndex = steps.indexOf(currentStep)

  /**
   * 다음 스탭
   */
  const next = () => {
    const nextStep = steps[currentIndex + 1]

    if (!nextStep) {
      return
    }

    setCurrentStep(nextStep)
  }

  /**
   * 이전 스탭
   */
  const prev = () => {
    const prevStep = steps[currentIndex - 1]

    if (!prevStep) {
      return
    }

    setCurrentStep(prevStep)
  }

  /**
   * 특정 스탭 이동
   */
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
      {stepElements.map((child) => {
        if (!isValidElement<StepProps>(child)) {
          return null
        }

        /**
         * 현재 step만 렌더링
         */
        if (child.props.name !== currentStep) {
          return null
        }

        return child
      })}
    </FunnelContext.Provider>
  )
}

export default Funnel
