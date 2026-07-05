import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-medium transition-all duration-200',
  {
    variants: {
      variant: {
        purple: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
        green: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
        amber: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
        blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
        red: 'border-red-500/30 bg-red-500/10 text-red-300',
        outline: 'border-[#2a2a4a] text-zinc-400',
        muted: 'border-transparent bg-[#1a1a3e] text-zinc-400',
      },
    },
    defaultVariants: {
      variant: 'muted',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
