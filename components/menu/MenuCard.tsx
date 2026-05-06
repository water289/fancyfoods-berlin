"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { MenuItem } from "@/lib/menu-data";
import { DietaryBadge } from "./DietaryBadge";
import { StarRating } from "@/components/ui/StarRating";
import { useState } from "react";

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-100">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.chef_special && (
          <div className="absolute top-3 left-3 bg-brand-green text-brand-cream px-2 py-1 text-xs font-medium rounded flex items-center gap-1">
            <span className="text-brand-amber">★</span> Chef&apos;s Special
          </div>
        )}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            size={18}
            className={
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-stone-400 hover:text-red-400"
            }
          />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-accent text-lg font-semibold text-brand-green italic">
            {item.name}
          </h3>
          <span className="font-display text-lg font-semibold text-brand-amber whitespace-nowrap">
            €{item.price.toFixed(item.price % 1 === 0 ? 0 : 1)}
          </span>
        </div>
        <p className="text-sm text-stone-600 mb-3 line-clamp-2">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {item.tags.map((tag) => (
            <DietaryBadge key={tag} tag={tag} />
          ))}
        </div>
        <div className="flex items-center justify-between text-sm text-stone-500">
          <StarRating rating={item.rating} size={14} />
          <div className="flex gap-3">
            {item.calories && <span>{item.calories} kcal</span>}
            <span>{item.prepTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
