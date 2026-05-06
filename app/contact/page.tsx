import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with FancyFoods Berlin. Find our location, hours, and contact information.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <SectionHeading
              title="Contact Us"
              subtitle="We'd love to hear from you"
              centered
            />
          </AnimatedReveal>

          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedReveal delay={0.1}>
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h2 className="font-display text-2xl text-brand-green mb-6">
                  Send us a message
                </h2>
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-brand-green mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-green mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-green mb-1">
                      Subject
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all bg-white">
                      <option>General Inquiry</option>
                      <option>Reservation Question</option>
                      <option>Private Event</option>
                      <option>Feedback</option>
                      <option>Press</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-green mb-1">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-brand-green text-brand-cream py-3 rounded-lg font-medium hover:bg-brand-green/90 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.2}>
              <div className="space-y-8">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-display text-xl text-brand-green mb-4">
                    Visit Us
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-brand-amber mt-0.5" />
                      <div>
                        <p className="font-medium">FancyFoods Berlin</p>
                        <p className="text-stone-600">
                          Unter den Linden 42
                          <br />
                          10117 Berlin, Germany
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-brand-amber" />
                      <a
                        href="tel:+493088724411"
                        className="text-brand-green hover:text-brand-amber transition-colors"
                      >
                        +49 30 8872 4411
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-brand-amber" />
                      <a
                        href="mailto:hello@fancyfoods.berlin"
                        className="text-brand-green hover:text-brand-amber transition-colors"
                      >
                        hello@fancyfoods.berlin
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-display text-xl text-brand-green mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-brand-amber" />
                    Opening Hours
                  </h3>
                  <div className="space-y-2 text-stone-600">
                    <div className="flex justify-between">
                      <span>Monday – Thursday</span>
                      <span>12:00 – 22:30</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday – Saturday</span>
                      <span>12:00 – 23:30</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>12:00 – 21:00</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-display text-xl text-brand-green mb-4">
                    Follow Us
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-stone-600 hover:text-brand-green transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                      Instagram
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-stone-600 hover:text-brand-green transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                      Facebook
                    </a>
                  </div>
                </div>

                <div className="bg-brand-green/5 rounded-xl p-6 border border-brand-green/10">
                  <p className="text-stone-600">
                    <strong>Press inquiries:</strong>{" "}
                    <a
                      href="mailto:press@fancyfoods.berlin"
                      className="text-brand-green hover:underline"
                    >
                      press@fancyfoods.berlin
                    </a>
                  </p>
                </div>

                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2426.542869791017!2d13.3918!3d52.5170!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a851d06b9cde6f%3A0x1f0!2sUnter%20den%20Linden%2042%2C%2010117%20Berlin%2C%20Germany!5e0!3m2!1sen!2sde!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="FancyFoods Location"
                  />
                </div>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
