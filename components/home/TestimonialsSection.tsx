"use client";

import { Star } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

const testimonials = [
  {
    id: 1,
    name: "Marcus T.",
    location: "Berlin",
    rating: 5.0,
    text: "Hands-down the best dining experience I've had in Mitte. The lamb shoulder was a revelation.",
    source: "Google",
  },
  {
    id: 2,
    name: "Lena K.",
    location: "Prenzlauer Berg",
    rating: 5.0,
    text: "As a vegetarian, I finally feel like I'm not an afterthought. The plant-forward tasting menu is stunning.",
    source: "TripAdvisor",
  },
  {
    id: 3,
    name: "Sophie M.",
    location: "Hamburg (visiting)",
    rating: 4.9,
    text: "The ambiance, the service, the wine list — everything is curated to perfection. Came for a birthday, stayed for dessert twice.",
    source: "Google",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-brand-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedReveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-cream mb-4">
              What Berlin Is Saying
            </h2>
          </div>
        </AnimatedReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedReveal key={testimonial.id} delay={index * 0.15}>
              <div className="bg-brand-cream/10 backdrop-blur-sm rounded-xl p-6 border border-brand-cream/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-brand-cream/20 flex items-center justify-center">
                    <span className="font-display text-brand-cream font-semibold">
                      {getInitials(testimonial.name)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-cream">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-brand-cream/60">
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.floor(testimonial.rating)
                          ? "fill-brand-amber text-brand-amber"
                          : "fill-brand-cream/20 text-brand-cream/20"
                      }
                    />
                  ))}
                  <span className="ml-1 text-sm text-brand-cream/80">
                    {testimonial.rating.toFixed(1)}
                  </span>
                </div>

                <p className="text-brand-cream/90 italic leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <p className="mt-4 text-xs text-brand-cream/50 uppercase tracking-wide">
                  via {testimonial.source}
                </p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
