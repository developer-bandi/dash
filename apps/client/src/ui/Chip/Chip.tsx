import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'

import mergeClassnames from '@/utils/mergeClassnames'
import chipVariants from './variants'

function Chip({
  className,
  selected = false,
  type = 'button',
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof chipVariants> & {
    selected?: boolean
  }) {
  return (
    <button
      type={type}
      data-slot="chip"
      data-selected={selected}
      aria-pressed={selected}
      className={mergeClassnames(chipVariants({ selected, className }))}
      {...props}
    />
  )
}

export default Chip
