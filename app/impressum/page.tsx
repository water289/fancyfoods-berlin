import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

export const metadata = {
  title: "Impressum",
  description: "Legal notice and imprint for FancyFoods Berlin restaurant.",
};

export default function ImpressumPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <h1 className="font-display text-3xl md:text-4xl text-brand-green mb-8">
              Impressum (Legal Notice)
            </h1>

            <div className="space-y-8 text-stone-700">
              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Company Information
                </h2>
                <p className="mb-2">
                  <strong>FancyFoods Berlin GmbH</strong>
                </p>
                <p>Unter den Linden 42</p>
                <p>10117 Berlin</p>
                <p>Germany</p>
              </section>

              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Contact
                </h2>
                <p>
                  Phone: <a href="tel:+493088724411" className="text-brand-green hover:underline">+49 30 8872 4411</a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:hello@fancyfoods.berlin" className="text-brand-green hover:underline">
                    hello@fancyfoods.berlin
                  </a>
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Managing Director
                </h2>
                <p>Florian Berger</p>
              </section>

              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Commercial Register
                </h2>
                <p>Amtsgericht Charlottenburg</p>
                <p>HRB 123456 B</p>
                <p>VAT ID: DE123456789</p>
              </section>

              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Responsible for Content
                </h2>
                <p>Florian Berger</p>
                <p>FancyFoods Berlin GmbH</p>
                <p>Unter den Linden 42</p>
                <p>10117 Berlin</p>
              </section>

              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Disclaimer
                </h2>
                <p className="mb-4">
                  The contents of our pages have been created with the utmost care. However,
                  we cannot guarantee the contents&apos; accuracy, completeness, or topicality.
                  According to statutory provisions, we are furthermore responsible for our
                  own content on these web pages.
                </p>
                <p className="mb-4">
                  Our web pages contain links to external websites. As the content of
                  these websites is not under our control, we cannot accept any liability
                  for such external content. The respective provider or operator of the
                  linked sites is always responsible for the content of the linked sites.
                </p>
                <p>
                  The linked sites were checked for possible legal violations at the time
                  of linking. Illegal contents were not recognizable at the time of linking.
                </p>
              </section>

              <section>
                <h2 className="font-display text-xl text-brand-green mb-3">
                  Copyright
                </h2>
                <p>
                  The content and works published on this website are governed by the
                  copyright laws of Germany. Any duplication, processing, distribution, or
                  any form of commercialization of such material beyond the scope of the
                  copyright law shall require the prior written consent of its respective
                  author or creator.
                </p>
              </section>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
