"use client";

import { forwardRef, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface PasswordInputProps extends InputProps {
  withIcon?: boolean;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, withIcon = false, ...props }, ref) => {
    const { t } = useLanguage();
    const [visible, setVisible] = useState(false);

    return (
      <div className="relative">
        {withIcon ? (
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40"
            aria-hidden
          />
        ) : null}
        <Input
          ref={ref}
          type={visible ? "text" : "password"}
          className={cn(withIcon && "pl-10", "pr-11", className)}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 h-9 w-9 -translate-y-1/2 text-krishi-ink/50 hover:text-krishi-ink dark:text-krishi-dark-text/50 dark:hover:text-krishi-dark-text"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t("auth.hidePassword") : t("auth.showPassword")}
        >
          {visible ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </Button>
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";
