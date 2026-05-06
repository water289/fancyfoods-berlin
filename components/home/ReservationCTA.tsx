"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function ReservationCTA() {
  return (
    <section className="py-20 md:py-0 md:min-h-[500px] relative overflow-hidden">
      <div className="grid md:grid-cols-2 h-full">
        <AnimatedReveal className="relative h-64 md:h-full">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
            alt="Elegant dining atmosphere"
            fill
            className="object-cover"
          />
        </AnimatedReveal>

        <div className="bg-brand-green flex items-center">
          <div className="px-8 py-16 md:px-16 lg:px-20 max-w-xl">
            <AnimatedReveal delay={0.1}>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-cream mb-4">
                Ready to Join Us?
              </h2>
            </AnimatedReveal>
            <AnimatedReveal delay={0.2}>
              <p className="text-brand-cream/80 mb-8">
                Book your table in under 60 seconds. Walk-ins welcome,
                reservations loved.
              </p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/reservations">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    Reserve Now
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Contact Us
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
