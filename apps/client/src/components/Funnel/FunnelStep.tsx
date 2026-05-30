import { useContext } from 'react'
import FunnelContext from './context'

export type FunnelStepProps = {
  name: string
  children: React.ReactNode
}

function FunnelStep({ name, children }: FunnelStepProps) {
  const context = useContext(FunnelContext)

  if (!context) {
    throw new Error('FunnelStep은 Funnel 내부에서만 사용가능합니다.')
  }

  if (context.currentStep !== name) {
    return null
  }

  return children
}

export default FunnelStep
