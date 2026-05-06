import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MenuCard } from "@/components/menu/MenuCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { menuData } from "@/lib/menu-data";

export const metadata = {
  title: "Menu",
  description:
    "Explore FancyFoods Berlin's seasonal menu featuring modern European cuisine, plant-forward options, and locally-sourced ingredients.",
};

export default function MenuPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <SectionHeading
              title="Our Menu"
              subtitle="Seasonal, locally sourced, crafted with care"
              centered
            />
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a
                href="#starters"
                className="px-4 py-2 rounded-full bg-brand-green text-brand-cream text-sm font-medium hover:bg-brand-green/90 transition-colors"
              >
                Starters
              </a>
              <a
                href="#mains"
                className="px-4 py-2 rounded-full bg-white text-brand-green border border-brand-green/20 text-sm font-medium hover:bg-brand-green hover:text-brand-cream transition-colors"
              >
                Mains
              </a>
              <a
                href="#plant-forward"
                className="px-4 py-2 rounded-full bg-white text-brand-green border border-brand-green/20 text-sm font-medium hover:bg-brand-green hover:text-brand-cream transition-colors"
              >
                Plant-Forward
              </a>
              <a
                href="#desserts"
                className="px-4 py-2 rounded-full bg-white text-brand-green border border-brand-green/20 text-sm font-medium hover:bg-brand-green hover:text-brand-cream transition-colors"
              >
                Desserts
              </a>
              <a
                href="#drinks"
                className="px-4 py-2 rounded-full bg-white text-brand-green border border-brand-green/20 text-sm font-medium hover:bg-brand-green hover:text-brand-cream transition-colors"
              >
                Drinks
              </a>
            </div>
          </AnimatedReveal>

          <section id="starters" className="mb-16">
            <AnimatedReveal>
              <h2 className="font-display text-2xl md:text-3xl text-brand-green mb-8 pb-4 border-b border-brand-green/10">
                Starters & Sharing
              </h2>
            </AnimatedReveal>
            <div className="grid md:grid-cols-2 gap-6">
              {menuData.starters.map((item, index) => (
                <AnimatedReveal key={item.id} delay={index * 0.05}>
                  <MenuCard item={item} />
                </AnimatedReveal>
              ))}
            </div>
          </section>

          <section id="mains" className="mb-16">
            <AnimatedReveal>
              <h2 className="font-display text-2xl md:text-3xl text-brand-green mb-8 pb-4 border-b border-brand-green/10">
                Mains & Signatures
              </h2>
            </AnimatedReveal>
            <div className="grid md:grid-cols-2 gap-6">
              {menuData.mains.map((item, index) => (
                <AnimatedReveal key={item.id} delay={index * 0.05}>
                  <MenuCard item={item} />
                </AnimatedReveal>
              ))}
            </div>
          </section>

          <section id="plant-forward" className="mb-16">
            <AnimatedReveal>
              <h2 className="font-display text-2xl md:text-3xl text-brand-green mb-8 pb-4 border-b border-brand-green/10">
                Plant-Forward
              </h2>
            </AnimatedReveal>
            <div className="grid md:grid-cols-2 gap-6">
              {menuData.plantForward.map((item, index) => (
                <AnimatedReveal key={item.id} delay={index * 0.05}>
                  <MenuCard item={item} />
                </AnimatedReveal>
              ))}
            </div>
          </section>

          <section id="desserts" className="mb-16">
            <AnimatedReveal>
              <h2 className="font-display text-2xl md:text-3xl text-brand-green mb-8 pb-4 border-b border-brand-green/10">
                Desserts & Sweet Things
              </h2>
            </AnimatedReveal>
            <div className="grid md:grid-cols-2 gap-6">
              {menuData.desserts.map((item, index) => (
                <AnimatedReveal key={item.id} delay={index * 0.05}>
                  <MenuCard item={item} />
                </AnimatedReveal>
              ))}
            </div>
          </section>

          <section id="drinks" className="mb-16">
            <AnimatedReveal>
              <h2 className="font-display text-2xl md:text-3xl text-brand-green mb-8 pb-4 border-b border-brand-green/10">
                Drinks
              </h2>
            </AnimatedReveal>
            <div className="bg-white rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-4">
                {menuData.drinks.map((item, index) => (
                  <AnimatedReveal key={item.id} delay={index * 0.03}>
                    <div className="flex justify-between items-center py-3 border-b border-stone-100 last:border-0">
                      <span className="text-stone-800">{item.name}</span>
                      <span className="font-semibold text-brand-green">
                        €{item.price.toFixed(item.price % 1 === 0 ? 0 : 1)}
                      </span>
                    </div>
                  </AnimatedReveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </main>
  );
}
