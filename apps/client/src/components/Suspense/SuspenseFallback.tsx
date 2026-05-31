import { Spinner } from '@/ui/Spinner'

function SuspenseFallback() {
  return (
    <div className="flex justify-center py-12">
      <Spinner className="size-8" />
    </div>
  )
}

export default SuspenseFallback
