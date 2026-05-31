import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'
import mergeClassnames from '@/utils/mergeClassnames'
import variants from './variants'

function Input({
  className,
  type,
  variant,
  size,
  startButton,
  endButton,
  ...props
}: Omit<React.ComponentProps<'input'>, 'size'> &
  VariantProps<typeof variants>) {
  if (!startButton && !endButton) {
    return (
      <input
        type={type}
        data-slot="input"
        className={mergeClassnames(variants({ variant, size }), className)}
        {...props}
      />
    )
  }

  return (
    <div data-slot="input-wrapper" className="inline-flex items-center gap-2">
      {startButton ? (
        <div data-slot="input-start" className="flex items-center">
          {startButton}
        </div>
      ) : null}

      <input
        type={type}
        data-slot="input"
        className={mergeClassnames(
          variants({ variant, size }),
          'flex-1',
          className,
        )}
        {...props}
      />

      {endButton ? (
        <div data-slot="input-end" className="flex items-center">
          {endButton}
        </div>
      ) : null}
    </div>
  )
}

export { Input }
