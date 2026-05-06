"use client";

import { useState, useEffect } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { Zap, Clock } from "lucide-react";
import Link from "next/link";

function getNextSundayMidnight() {
  const now = new Date();
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + (7 - now.getDay()) % 7);
  nextSunday.setHours(23, 59, 59, 0);
  if (nextSunday <= now) {
    nextSunday.setDate(nextSunday.getDate() + 7);
  }
  return nextSunday;
}

function formatTime(ms: number) {
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

export function FlashDeals() {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const target = getNextSundayMidnight();
    const updateTimer = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      setTimeLeft(Math.max(0, diff));
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const { days, hours, minutes, seconds } = formatTime(timeLeft);

  return (
    <section className="py-16 bg-brand-amber">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedReveal>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Zap className="w-6 h-6 text-brand-green" />
            <h2 className="font-display text-2xl md:text-3xl text-brand-green">
              Flash Deals — This Week Only
            </h2>
          </div>
        </AnimatedReveal>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <AnimatedReveal delay={0.1}>
            <div className="bg-brand-cream rounded-xl p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-sm font-medium text-brand-amber uppercase tracking-wide">
                    Weekend Special
                  </span>
                  <h3 className="font-display text-xl text-brand-green mt-1">
                    Weekend Brunch Set
                  </h3>
                </div>
                <span className="font-display text-2xl font-bold text-brand-green">
                  €24
                </span>
              </div>
              <p className="text-stone-600 mb-4">
                2 courses + drink — perfect way to start your Saturday or
                Sunday
              </p>
              <Link href="/reservations">
                <Button variant="primary" size="sm" className="w-full">
                  Claim Offer
                </Button>
              </Link>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.2}>
            <div className="bg-brand-cream rounded-xl p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-sm font-medium text-brand-amber uppercase tracking-wide">
                    Plant Paradise
                  </span>
                  <h3 className="font-display text-xl text-brand-green mt-1">
                    Vegan Tasting Menu
                  </h3>
                </div>
                <span className="font-display text-2xl font-bold text-brand-green">
                  €34
                </span>
              </div>
              <p className="text-stone-600 mb-4">
                3-course plant-forward menu — changes weekly based on market
                availability
              </p>
              <Link href="/reservations">
                <Button variant="primary" size="sm" className="w-full">
                  Claim Offer
                </Button>
              </Link>
            </div>
          </AnimatedReveal>
        </div>

        <AnimatedReveal delay={0.3}>
          <div className="flex items-center justify-center gap-2 text-brand-green/80">
            <Clock size={18} />
            <span className="text-sm">Offer ends in:</span>
            <div className="flex gap-2 font-mono text-lg font-semibold">
              <span>{days}d</span>
              <span>{hours.toString().padStart(2, "0")}h</span>
              <span>{minutes.toString().padStart(2, "0")}m</span>
              <span>{seconds.toString().padStart(2, "0")}s</span>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
