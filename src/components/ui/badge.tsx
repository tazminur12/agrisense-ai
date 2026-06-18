import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg",
        secondary:
          "border-transparent bg-krishi-mist text-krishi-ink dark:bg-krishi-dark-border dark:text-krishi-dark-text",
        success:
          "border-transparent bg-krishi-sprout/25 text-krishi-canopy dark:text-krishi-sprout",
        warning:
          "border-transparent bg-krishi-sun/25 text-krishi-soil dark:text-krishi-sun",
        danger:
          "border-transparent bg-krishi-danger/15 text-krishi-danger",
        outline:
          "border-krishi-mist text-krishi-ink dark:border-krishi-dark-border dark:text-krishi-dark-text",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
