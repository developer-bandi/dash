import { cva } from 'class-variance-authority'

const chipVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full border px-3 py-1.5 text-sm whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      selected: {
        true: 'border-primary bg-primary/10 font-medium text-primary',
        false:
          'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary',
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
)

export default chipVariants
