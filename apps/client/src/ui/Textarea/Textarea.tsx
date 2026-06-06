import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'
import mergeClassnames from '@/utils/mergeClassnames'
import variants from './variants'

function Textarea({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<'textarea'> & VariantProps<typeof variants>) {
  return (
    <textarea
      data-slot="textarea"
      className={mergeClassnames(variants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Textarea }
