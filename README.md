# FancyFoods Berlin

A modern, responsive restaurant website for FancyFoods — a casual fine-dining restaurant in Berlin's Mitte district.

## Tech Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Styling**: Tailwind CSS + custom CSS variables
- **Animation**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, DM Sans, Cormorant Garamond)

## Pages

- **Home** (`/`) — Hero, About teaser, Category grid, Menu preview, Flash deals, Testimonials, Reservation CTA
- **Menu** (`/menu`) — Full menu with Starters, Mains, Plant-Forward, Desserts, Drinks
- **Reservations** (`/reservations`) — Booking form with Zod validation
- **About** (`/about`) — Story, values, team
- **Gallery** (`/gallery`) — Photo gallery with lightbox
- **Contact** (`/contact`) — Contact form and location
- **Impressum** (`/impressum`) — Legal notice (German law requirement)

## Design System

**Colors:**
- Brand Green: `#1A3B2E`
- Brand Cream: `#F5EDD8`
- Brand Black: `#111111`
- Brand Amber: `#D4820A`

**Typography:**
- Display: Playfair Display
- Body: DM Sans
- Accent: Cormorant Garamond (italic)

## Development

```bash
npm install
npm run dev
```

## Deployment

```bash
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

## SEO Features

- Next.js Metadata API
- Open Graph tags
- JSON-LD Restaurant schema
- Semantic HTML structure
- Alt text for all images

## License

MIT
