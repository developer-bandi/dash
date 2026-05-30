import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import mergeClassnames from '@/utils/mergeClassnames'
import badgeVariants from './variants'

function Badge({
  className,
  variant = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={mergeClassnames(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export default Badge
export { badgeVariants }
