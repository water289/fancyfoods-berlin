"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MenuCard } from "@/components/menu/MenuCard";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { allMenuItems } from "@/lib/menu-data";

export function MenuTeaser() {
  const topPicks = allMenuItems.slice(0, 6);

  return (
    <section className="py-20 md:py-32 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedReveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-green mb-4">
              Our Top Picks
            </h2>
            <p className="text-lg text-stone-600">
              Crowd favourites, chef-approved
            </p>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {topPicks.map((item, index) => (
            <AnimatedReveal key={item.id} delay={index * 0.1}>
              <MenuCard item={item} />
            </AnimatedReveal>
          ))}
        </div>

        <AnimatedReveal delay={0.6}>
          <div className="text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-brand-green font-medium hover:text-brand-amber transition-colors group"
            >
              View Full Menu
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
