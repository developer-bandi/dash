import { createContext } from 'react'

interface FunnelContextValue {
  currentStep: string
  steps: string[]
  next: () => void
  prev: () => void
  go: (step: string) => void
}

const FunnelContext = createContext<FunnelContextValue | null>(null)

export default FunnelContext
