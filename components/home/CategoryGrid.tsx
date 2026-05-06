"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

const categories = [
  {
    title: "Starters & Sharing",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554",
    href: "/menu#starters",
  },
  {
    title: "Mains & Signatures",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    href: "/menu#mains",
  },
  {
    title: "Plant-Forward",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    href: "/menu#plant-forward",
  },
  {
    title: "Desserts & Sweet Things",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad",
    href: "/menu#desserts",
  },
];

export function CategoryGrid() {
  return (
    <section className="py-20 md:py-32 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedReveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-green mb-4">
              Explore What&apos;s On the Table
            </h2>
          </div>
        </AnimatedReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <AnimatedReveal key={category.title} delay={index * 0.1}>
              <Link href={category.href} className="group block relative">
                <motion.div
                  className="relative aspect-[16/10] rounded-xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-black/50 transition-colors group-hover:bg-brand-black/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="font-display text-2xl md:text-3xl text-brand-cream mb-2">
                        {category.title}
                      </h3>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-1 text-brand-amber opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <span className="text-sm font-medium">View Menu</span>
                        <ArrowUpRight size={18} />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
