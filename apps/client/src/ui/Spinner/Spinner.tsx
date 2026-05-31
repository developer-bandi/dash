import mergeClassnames from '@/utils/mergeClassnames'
import { Loader2Icon } from 'lucide-react'

function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={mergeClassnames('size-4 animate-spin', className)}
      {...props}
    />
  )
}

export { Spinner }
