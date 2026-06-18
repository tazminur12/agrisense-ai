"use client";

import { forwardRef } from "react";
import type { LucideIcon } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AuthInputFieldProps extends InputProps {
  icon?: LucideIcon;
}

export const AuthInputField = forwardRef<HTMLInputElement, AuthInputFieldProps>(
  ({ icon: Icon, className, ...props }, ref) => {
    return (
      <div className="relative">
        {Icon ? (
          <Icon
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40"
            aria-hidden
          />
        ) : null}
        <Input
          ref={ref}
          className={cn(Icon && "pl-10", className)}
          {...props}
        />
      </div>
    );
  }
);
AuthInputField.displayName = "AuthInputField";
