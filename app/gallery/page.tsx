"use client";

import { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    category: "food",
    alt: "Gourmet dish plating",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    category: "interior",
    alt: "Restaurant interior",
  },
  {
    src: "https://images.unsplash.com/photo-1547592180-85f173990554",
    category: "food",
    alt: "Fresh appetizer",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    category: "interior",
    alt: "Dining area",
  },
  {
    src: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e",
    category: "food",
    alt: "Dessert presentation",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    category: "food",
    alt: "Main course dish",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c",
    category: "interior",
    alt: "Bar area",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e",
    category: "food",
    alt: "Steak dish",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c",
    category: "interior",
    alt: "Private dining room",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    category: "events",
    alt: "Special event setup",
  },
  {
    src: "https://images.unsplash.com/photo-1577106263724-2e8e03bfe9dd",
    category: "food",
    alt: "Chef at work",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c",
    category: "events",
    alt: "Wedding reception",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "interior", label: "Interior" },
  { id: "events", label: "Events" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedReveal>
            <SectionHeading
              title="Gallery"
              subtitle="A visual journey through our food, space, and events"
              centered
            />
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-brand-green text-brand-cream"
                      : "bg-white text-stone-600 hover:bg-brand-green/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredImages.map((image, index) => (
              <AnimatedReveal key={image.src} delay={index * 0.05}>
                <div
                  className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
                  onClick={() => openLightbox(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/30 transition-colors duration-300" />
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={filteredImages.map((img) => ({ src: img.src }))}
      />
    </main>
  );
}
