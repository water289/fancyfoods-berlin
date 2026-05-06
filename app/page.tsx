import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { MenuTeaser } from "@/components/home/MenuTeaser";
import { FlashDeals } from "@/components/home/FlashDeals";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutTeaser />
      <CategoryGrid />
      <MenuTeaser />
      <FlashDeals />
      <TestimonialsSection />
      <ReservationCTA />
      <Footer />
    </main>
  );
}
