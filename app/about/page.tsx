import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Leaf, Recycle, Heart, TreePine } from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Learn about FancyFoods Berlin's story, values, and the team behind our modern European cuisine.",
};

const values = [
  {
    icon: Leaf,
    title: "Seasonally Sourced",
    description: "85% of ingredients from within 200km of Berlin",
  },
  {
    icon: Recycle,
    title: "Zero Waste Kitchen",
    description: "Nose-to-tail, root-to-stem cooking philosophy",
  },
  {
    icon: Heart,
    title: "Living Wage Employer",
    description: "All staff paid above Berlin minimum wage",
  },
  {
    icon: TreePine,
    title: "Carbon Neutral by 2026",
    description: "Partnered with Berlin's Klimaneutral program",
  },
];

const team = [
  {
    name: "Florian Berger",
    role: "Executive Chef",
    bio: "Trained in Paris and Amsterdam, returned to Berlin to create seasonal, soulful cuisine.",
    image: "https://images.unsplash.com/photo-1577106263724-2e8e03bfe9dd",
  },
  {
    name: "Katarina Weiss",
    role: "Head Sommelier",
    bio: "Curator of our natural wine selection. Former sommelier at Nobelhart & Schmutzig.",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548",
  },
  {
    name: "Marcus Hoffmann",
    role: "Head of Hospitality",
    bio: "Ensures every guest feels at home. 15 years in Berlin's finest restaurants.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedReveal>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-green mb-6">
                Our Story
              </h1>
              <blockquote className="font-accent text-xl md:text-2xl italic text-brand-green/80 mb-6 border-l-4 border-brand-amber pl-6">
                We cook the way Berlin lives: bold, open, and never boring.
              </blockquote>
              <p className="text-stone-600 mb-4 leading-relaxed">
                Founded in 2021 by Executive Chef Florian Berger, FancyFoods was
                born from a simple belief — that Berliners deserve world-class
                cuisine that doesn&apos;t take itself too seriously.
              </p>
              <p className="text-stone-600 mb-4 leading-relaxed">
                Trained in Paris and Amsterdam, Florian returned to his hometown
                to create a menu rooted in Brandenburg&apos;s seasonal produce. Every
                dish tells a story of the land, the farmers, and the craft of
                cooking.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Today, FancyFoods has become a destination for locals and visitors
                alike — a place where exceptional food meets warm hospitality in
                the heart of Mitte.
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={0.2}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1577106263724-2e8e03bfe9dd"
                  alt="Chef Florian Berger in the kitchen"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl text-brand-cream mb-4">
                Our Values
              </h2>
              <p className="text-brand-cream/80 max-w-2xl mx-auto">
                The principles that guide every decision we make, from sourcing
                to service.
              </p>
            </div>
          </AnimatedReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <AnimatedReveal key={value.title} delay={index * 0.1}>
                <div className="bg-brand-cream/10 backdrop-blur-sm rounded-xl p-6 border border-brand-cream/20 text-center">
                  <value.icon
                    size={40}
                    className="mx-auto mb-4 text-brand-amber"
                  />
                  <h3 className="font-display text-xl text-brand-cream mb-2">
                    {value.title}
                  </h3>
                  <p className="text-brand-cream/70 text-sm">
                    {value.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl text-brand-green mb-4">
                Meet the Team
              </h2>
              <p className="text-stone-600">
                The passionate people behind your dining experience
              </p>
            </div>
          </AnimatedReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <AnimatedReveal key={member.name} delay={index * 0.15}>
                <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                  <div className="relative aspect-square">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-brand-green mb-1">
                      {member.name}
                    </h3>
                    <p className="text-brand-amber text-sm font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-stone-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl text-brand-green mb-4">
                Press & Recognition
              </h2>
            </div>
          </AnimatedReveal>

          <div className="bg-white rounded-xl p-8 md:p-12 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div className="text-center">
                <p className="font-display text-lg text-stone-400">
                  Michelin Recommended
                </p>
              </div>
              <div className="text-center">
                <p className="font-display text-lg text-stone-400">
                  Berliner Morgenpost
                </p>
              </div>
              <div className="text-center">
                <p className="font-display text-lg text-stone-400">Visit Berlin</p>
              </div>
              <div className="text-center">
                <p className="font-display text-lg text-stone-400">Zeit Magazin</p>
              </div>
            </div>

            <AnimatedReveal delay={0.2}>
              <blockquote className="text-center max-w-3xl mx-auto">
                <p className="font-accent text-xl md:text-2xl italic text-brand-green mb-4">
                  &ldquo;FancyFoods represents the best of new Berlin dining —
                  confident, sustainable, and genuinely welcoming.&rdquo;
                </p>
                <cite className="text-stone-500 not-italic">
                  — Berliner Morgenpost, 2024
                </cite>
              </blockquote>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
