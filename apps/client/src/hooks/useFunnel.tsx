import { useContext } from 'react'
import FunnelContext from '@/components/Funnel/context'

const useFunnel = () => {
  const context = useContext(FunnelContext)

  if (!context) {
    throw new Error('Funnel 내부에서만 사용 가능')
  }

  return context
}

export default useFunnel
