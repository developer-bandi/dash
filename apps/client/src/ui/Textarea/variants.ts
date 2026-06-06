import { cva } from 'class-variance-authority'

const variants = cva(
  'flex field-sizing-content w-full min-w-0 bg-transparent px-2.5 transition-colors outline-none resize-none',
  {
    variants: {
      variant: {
        default:
          'min-h-16 rounded-lg border border-input py-2 text-base placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        outline:
          'min-h-16 rounded-lg border border-input placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        underline:
          'min-h-12 border-b border-transparent placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
      },
      size: {
        s: 'text-sm font-normal py-0.5',
        m: 'text-base font-medium py-0.5',
        l: 'text-2xl font-bold py-0.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'm',
    },
  },
)

export default variants
