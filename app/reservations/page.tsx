import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Clock, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Reservations",
  description:
    "Book your table at FancyFoods Berlin. Reserve online in under 60 seconds for our casual fine-dining experience in Mitte.",
};

export default function ReservationsPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      <section className="relative py-16 md:py-24 bg-brand-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <div className="text-center mb-12">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-cream mb-4">
                Reserve Your Table
              </h1>
              <p className="text-brand-cream/80">
                We hold your table for 15 minutes. No credit card required.
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedReveal>
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h2 className="font-display text-2xl text-brand-green mb-6">
                  Booking Details
                </h2>
                <ReservationForm />
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.2}>
              <div className="space-y-8">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-display text-xl text-brand-green mb-4 flex items-center gap-2">
                    <Clock size={20} className="text-brand-amber" />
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
                  <h3 className="font-display text-xl text-brand-green mb-4 flex items-center gap-2">
                    <MapPin size={20} className="text-brand-amber" />
                    Location
                  </h3>
                  <p className="text-stone-600 mb-4">
                    Unter den Linden 42
                    <br />
                    10117 Berlin, Germany
                  </p>
                  <div className="aspect-video rounded-lg overflow-hidden bg-stone-100">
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

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-display text-xl text-brand-green mb-4 flex items-center gap-2">
                    <Phone size={20} className="text-brand-amber" />
                    Contact
                  </h3>
                  <p className="text-stone-600 mb-2">
                    For same-day reservations or parties of 10+
                  </p>
                  <a
                    href="tel:+493088724411"
                    className="text-brand-green font-semibold hover:text-brand-amber transition-colors"
                  >
                    +49 30 8872 4411
                  </a>
                </div>

                <div className="bg-brand-green/5 rounded-xl p-6 border border-brand-green/10">
                  <h3 className="font-display text-lg text-brand-green mb-3">
                    FAQ
                  </h3>
                  <div className="space-y-4 text-sm">
                    <details className="group">
                      <summary className="font-medium text-stone-700 cursor-pointer list-none flex justify-between items-center">
                        How far in advance can I book?
                        <span className="text-brand-amber">+</span>
                      </summary>
                      <p className="mt-2 text-stone-600">
                        Up to 60 days in advance for online bookings.
                      </p>
                    </details>
                    <details className="group">
                      <summary className="font-medium text-stone-700 cursor-pointer list-none flex justify-between items-center">
                        Is there a cancellation policy?
                        <span className="text-brand-amber">+</span>
                      </summary>
                      <p className="mt-2 text-stone-600">
                        Please let us know at least 24 hours in advance if you
                        need to cancel.
                      </p>
                    </details>
                    <details className="group">
                      <summary className="font-medium text-stone-700 cursor-pointer list-none flex justify-between items-center">
                        Do you accommodate dietary requirements?
                        <span className="text-brand-amber">+</span>
                      </summary>
                      <p className="mt-2 text-stone-600">
                        Absolutely! We offer vegan, vegetarian, and gluten-free
                        options. Please note any allergies in your booking.
                      </p>
                    </details>
                  </div>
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
