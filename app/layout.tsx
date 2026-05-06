import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FancyFoods Berlin — Modern European Restaurant in Mitte",
    template: "%s | FancyFoods Berlin",
  },
  description:
    "FancyFoods is a modern casual fine-dining restaurant at Unter den Linden 42, Berlin. Seasonal European cuisine, sustainably sourced, with plant-forward options.",
  keywords: [
    "restaurant berlin",
    "fine dining mitte",
    "modern european cuisine berlin",
    "plant based restaurant berlin",
    "berlin reservation",
  ],
  openGraph: {
    title: "FancyFoods Berlin",
    description:
      "Seasonal craft cooking, sustainably sourced, served with soul — Unter den Linden 42, Mitte.",
    url: "https://fancyfoods.berlin",
    siteName: "FancyFoods",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_DE",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "FancyFoods",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Unter den Linden 42",
                addressLocality: "Berlin",
                postalCode: "10117",
                addressCountry: "DE",
              },
              telephone: "+493088724411",
              url: "https://fancyfoods.berlin",
              servesCuisine: "Modern European",
              priceRange: "€€€",
              openingHours: [
                "Mo-Th 12:00-22:30",
                "Fr-Sa 12:00-23:30",
                "Su 12:00-21:00",
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "1247",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
