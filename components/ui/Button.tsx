"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-brand-amber text-white hover:bg-[#b86d08] focus:ring-brand-amber":
              variant === "primary",
            "border-2 border-brand-cream text-brand-cream hover:bg-brand-cream/10 focus:ring-brand-cream":
              variant === "outline",
            "text-brand-cream hover:bg-brand-cream/10": variant === "ghost",
          },
          {
            "px-4 py-2 text-sm rounded": size === "sm",
            "px-6 py-3 text-base rounded-md": size === "md",
            "px-8 py-4 text-lg rounded-md": size === "lg",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
