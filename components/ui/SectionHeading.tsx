"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = false,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-5xl font-semibold",
          light ? "text-brand-cream" : "text-brand-green"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-lg font-body",
            light ? "text-brand-cream/80" : "text-brand-black/70"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
