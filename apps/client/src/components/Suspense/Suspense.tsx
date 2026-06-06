import { Suspense as ReactSuspense, type ReactNode } from 'react'
import SuspenseFallback from './SuspenseFallback'

type SuspenseProps = {
  fallback?: ReactNode
  children: ReactNode
}

function Suspense({ fallback, children }: SuspenseProps) {
  return (
    <ReactSuspense fallback={fallback ?? <SuspenseFallback />}>
      {children}
    </ReactSuspense>
  )
}

export default Suspense
