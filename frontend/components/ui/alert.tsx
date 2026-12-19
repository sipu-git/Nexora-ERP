import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const alertVariants = cva(
  'relative flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs font-medium [&>svg]:size-4 [&>svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-border bg-card text-card-foreground',
        destructive:
          'border-destructive/30 bg-destructive/10 text-destructive dark:border-destructive/40 dark:bg-destructive/20',
        success:
          'border-[#b7e4cc] bg-[#effaf3] text-[#1f5c3e] dark:border-[#2f5b43] dark:bg-[#192d23] dark:text-[#9de0b9]',
        info:
          'border-[#bfd8f2] bg-[#f1f7fe] text-[#24517d] dark:border-[#2e4b6b] dark:bg-[#182636] dark:text-[#a4ccf5]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Alert({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn('flex-1 text-xs leading-relaxed', className)}
      {...props}
    />
  )
}

export { Alert, AlertDescription }
