import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[100px] w-full rounded-xl border border-krishi-mist bg-white px-3 py-2 text-sm",
      "placeholder:text-krishi-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text dark:placeholder:text-krishi-dark-text/50 dark:focus-visible:ring-offset-krishi-dark-bg",
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
