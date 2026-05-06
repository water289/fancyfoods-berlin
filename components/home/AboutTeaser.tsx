"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { ArrowRight } from "lucide-react";

export function AboutTeaser() {
  return (
    <section className="py-20 md:py-32 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedReveal>
            <blockquote className="relative">
              <span className="absolute -top-8 -left-4 text-8xl text-brand-green/10 font-display">
                &ldquo;
              </span>
              <p className="font-accent text-2xl md:text-3xl lg:text-4xl italic text-brand-green leading-relaxed relative z-10">
                At FancyFoods, we believe a great meal is a conversation between
                the land, the cook, and the guest. Every dish on our menu begins
                at a Brandenburg farm or a Berliner Markthalle.
              </p>
              <footer className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center">
                  <span className="font-display text-brand-green font-semibold">
                    FB
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-brand-green">
                    Florian Berger
                  </p>
                  <p className="text-sm text-stone-600">Executive Chef</p>
                </div>
              </footer>
            </blockquote>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-brand-green font-medium hover:text-brand-amber transition-colors group"
            >
              Our Story
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </AnimatedReveal>

          <AnimatedReveal delay={0.2}>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1577106263724-2e8e03bfe9dd"
                  alt="Chef preparing food in kitchen"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-green text-brand-cream p-6 rounded-lg shadow-xl">
                <p className="font-display text-3xl font-semibold">Since</p>
                <p className="font-display text-5xl font-bold text-brand-amber">
                  2021
                </p>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
