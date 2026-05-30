import * as React from 'react'
import { Checkbox as CheckboxPrimitive } from 'radix-ui'

import mergeClassnames from '@/utils/mergeClassnames'
import { CheckIcon } from 'lucide-react'
import checkboxVariants from './variants'

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={mergeClassnames(checkboxVariants(), className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
