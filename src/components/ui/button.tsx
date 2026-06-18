import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 dark:focus-visible:ring-offset-krishi-dark-bg",
  {
    variants: {
      variant: {
        default:
          "bg-krishi-canopy text-white hover:bg-krishi-leaf dark:bg-krishi-leaf dark:hover:bg-krishi-sprout dark:text-krishi-dark-bg",
        secondary:
          "bg-krishi-mist text-krishi-ink hover:bg-krishi-sprout/40 dark:bg-krishi-dark-border dark:text-krishi-dark-text dark:hover:bg-krishi-dark-border/80",
        outline:
          "border border-krishi-mist bg-transparent hover:bg-krishi-mist/50 dark:border-krishi-dark-border dark:hover:bg-krishi-dark-surface",
        ghost:
          "hover:bg-krishi-mist/60 dark:hover:bg-krishi-dark-surface",
        link: "text-krishi-leaf underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 min-h-[44px] px-5 py-2",
        sm: "h-9 rounded-lg px-3",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
