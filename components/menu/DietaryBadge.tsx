"use client";

import { cn } from "@/lib/utils";
import { Leaf, Wheat, Star, Fish } from "lucide-react";

const badgeConfig = {
  vegan: {
    label: "Vegan",
    icon: Leaf,
    className: "bg-green-100 text-green-800 border-green-200",
  },
  vegetarian: {
    label: "Vegetarian",
    icon: Leaf,
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  "gluten-free": {
    label: "Gluten-Free",
    icon: Wheat,
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  "chef_special": {
    label: "Chef's Special",
    icon: Star,
    className: "bg-brand-green text-brand-cream border-brand-green",
  },
  fish: {
    label: "Contains Fish",
    icon: Fish,
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
};

interface DietaryBadgeProps {
  tag: string;
}

export function DietaryBadge({ tag }: DietaryBadgeProps) {
  const config = badgeConfig[tag as keyof typeof badgeConfig];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full border",
        config.className
      )}
    >
      <Icon size={12} />
      {config.label}
    </span>
  );
}
