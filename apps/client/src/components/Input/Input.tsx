import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import mergeClassnames from "@/utils/mergeClassnames"
import variants from "./variants"

function Input({ className, type, variant, ...props }: React.ComponentProps<"input"> & VariantProps<typeof variants>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={mergeClassnames(
        variants({ variant }),
        className
      )}
      {...props}
    />
  )
}

export { Input }
