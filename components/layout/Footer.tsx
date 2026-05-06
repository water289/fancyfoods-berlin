"use client";

import Link from "next/link";
import { Leaf, Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/impressum", label: "Impressum" },
];

export function Footer() {
  return (
    <footer className="bg-brand-green text-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5" strokeWidth={1.5} />
              <span className="font-display text-xl">
                <span className="font-semibold">Fancy</span>
                <span className="font-light">Foods</span>
              </span>
            </Link>
            <p className="text-brand-cream/80 text-sm mb-6 max-w-xs">
              Where Berlin&apos;s appetite meets global craft. Seasonal, sustainable,
              soulful dining in the heart of Mitte.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cream/70 hover:text-brand-cream transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cream/70 hover:text-brand-cream transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-brand-cream/70 hover:text-brand-cream text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-display text-lg mb-4">Visit Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-brand-amber" />
                <span className="text-brand-cream/80">
                  Unter den Linden 42
                  <br />
                  10117 Berlin, Germany
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-brand-amber" />
                <a
                  href="tel:+493088724411"
                  className="text-brand-cream/80 hover:text-brand-cream"
                >
                  +49 30 8872 4411
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 text-brand-amber" />
                <div className="text-brand-cream/80">
                  <p>Mon–Thu: 12:00–22:30</p>
                  <p>Fri–Sat: 12:00–23:30</p>
                  <p>Sun: 12:00–21:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-cream/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-cream/60 text-sm">
            © 2025 FancyFoods Berlin · All rights reserved
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="/impressum"
              className="text-brand-cream/60 hover:text-brand-cream transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/impressum"
              className="text-brand-cream/60 hover:text-brand-cream transition-colors"
            >
              Imprint
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
