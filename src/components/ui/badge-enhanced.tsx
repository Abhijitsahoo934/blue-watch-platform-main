import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-danger text-danger-foreground hover:bg-danger/80",
        outline: "text-foreground",
        // Enhanced ocean-themed variants
        success: "border-transparent bg-success text-success-foreground",
        warning: "border-transparent bg-warning text-warning-foreground",
        danger: "border-transparent bg-danger text-danger-foreground",
        info: "border-transparent bg-primary text-primary-foreground",
        ocean: "border-transparent bg-gradient-ocean text-primary-foreground",
        wave: "border-transparent bg-gradient-wave text-primary-foreground",
        glass: "border-primary/20 bg-primary/10 text-primary backdrop-blur-sm",
        pulse: "border-transparent bg-primary text-primary-foreground pulse-glow",
        // Status variants
        verified: "border-transparent bg-success text-success-foreground",
        pending: "border-transparent bg-warning text-warning-foreground",
        rejected: "border-transparent bg-danger text-danger-foreground",
        active: "border-transparent bg-primary text-primary-foreground pulse-glow",
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        sm: "px-2 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
        xl: "px-4 py-1.5 text-base",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge, badgeVariants }