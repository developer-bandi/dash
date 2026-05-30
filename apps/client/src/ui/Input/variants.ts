import { cva } from 'class-variance-authority'

const variants = cva(
  'w-full min-w-0 bg-transparent px-2.5 transition-colors outline-none',
  {
    variants: {
      variant: {
        outline:
          'rounded-lg border border-input file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        underline:
          'border-b border-input pl-0 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
      },
      size: {
        s: 'text-sm font-normal py-0.5',
        m: 'text-base font-medium py-1',
        l: 'text-2xl font-bold py-2',
      },
    },
    defaultVariants: {
      variant: 'underline',
      size: 'm',
    },
  },
)

export default variants
