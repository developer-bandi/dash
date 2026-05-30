import { useContext } from 'react'
import FunnelContext from './context'

export type StepProps = {
  name: string
  children: React.ReactNode
}

function FunnelStep({ name, children }: StepProps) {
  const context = useContext(FunnelContext)

  if (!context) {
    throw new Error('Funnel.Step only inside Funnel')
  }

  if (context.currentStep !== name) {
    return null
  }

  return children
}

export default FunnelStep
