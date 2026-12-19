import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        destructive: 'bg-destructive/12 text-destructive dark:bg-destructive/20',
        outline: 'border-border text-foreground bg-background',
        success:
          'bg-[#e8f6ee] text-[#1f5f42] dark:bg-[#1c392b] dark:text-[#96ddb7]',
        warning:
          'bg-[#fdf3e2] text-[#7a4f12] dark:bg-[#3e311d] dark:text-[#f2cb84]',
        info:
          'bg-[#eaf3fc] text-[#1f4f80] dark:bg-[#1c3147] dark:text-[#98c7f5]',
        danger:
          'bg-[#fcebec] text-[#8c2d35] dark:bg-[#412125] dark:text-[#f5a6ac]',
        violet:
          'bg-[#f1eefe] text-[#4c3b9e] dark:bg-[#2d2747] dark:text-[#cabfff]',
        neutral:
          'bg-[#f1f3f6] text-[#444d5c] dark:bg-[#2c3340] dark:text-[#c7cedb]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({
  className,
  variant = 'default',
  render,
  ...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: 'badge',
      variant,
    },
  })
}

export { Badge, badgeVariants }
