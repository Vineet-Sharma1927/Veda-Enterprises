# Veda Enterprises — Official Business Website

A modern, responsive 2-page business website for **Veda Enterprises** (*"Connecting Quality with Reliability"*), a Gurugram-based supplier of electronic connectors, terminal blocks, pin headers, FRC & D-Sub connectors, buzzers, fuses, and allied components.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` tokens in `app/globals.css`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** `lucide-react` + inline SVG icons
- **Fonts:** `Poppins` (headings) and `Inter` (body) via `next/font/google`
- **Forms:** Web3Forms-compatible JSON POST endpoint
- **Deployment:** Vercel-ready

## Key Features

- **2-Page Architecture:**
  - **Home (`/`):** Animated Hero with floating product cards and self-drawing SVG circuit lines, category marquee, animated count-up stats strip, About Us collage, Why Choose Us, 7-category preview, 3-step How to Order, and Contact section with lazy-loaded Google Maps embed.
  - **Products (`/products`):** Sticky category filter chips (`All` + 7 categories), live search, `?category=` URL synchronization, animated Framer Motion grid, desktop 3D tilt cards, and an accessible enquiry modal with focus trap and `Esc` to close.
- **Complete Product Catalog:** 74 typed products across 7 categories in `data/products.ts`, mapped 1:1 to local images in `public/products/` with a soft beige fallback placeholder.
- **WhatsApp Enquiry Integration:** Floating WhatsApp button, per-product prefilled WhatsApp links, modal WhatsApp CTA, and a mobile-only sticky bottom action bar (`Call | WhatsApp | Enquire`).
- **Protected Contact Form:** Client-side validation (including 10-digit Indian mobile validation), hidden honeypot field, 30-second cooldown, animated success state, and direct WhatsApp/Call fallback on error.
- **SEO & Accessibility:** Per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, `LocalBusiness` JSON-LD structured data, semantic HTML, and keyboard-accessible navigation.

## Project Structure

```text
veda_enterprice/
├── .env.example
├── .env.local                  # Local environment variables (gitignored)
├── app/
│   ├── globals.css             # Tailwind v4 theme palette & utility animations
│   ├── layout.tsx              # Fonts, metadata, JSON-LD, global shell
│   ├── page.tsx                # Home page (/)
│   ├── robots.ts               # /robots.txt
│   ├── sitemap.ts              # /sitemap.xml
│   ├── template.tsx            # Page transition wrapper
│   └── products/
│       └── page.tsx            # Products catalog page (/products)
├── components/
│   ├── home/                   # Home page sections
│   ├── layout/                 # Navbar, Footer, WhatsAppButton, MobileActionBar
│   ├── products/               # ProductCard, ProductsCatalog, EnquiryModal
│   ├── seo/                    # LocalBusinessJsonLd
│   └── ui/                     # BrandLogo, ContactForm, MotionPrimitives, ProductImage, WhatsAppIcon
├── data/
│   └── products.ts             # All 74 products & 7 categories
├── lib/
│   ├── company.ts              # Company details, WhatsApp URL builders & static copy
│   └── site.ts                 # Site URL helper
└── public/
    └── products/               # 7 category folders containing 74 product PNGs
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` in the project root:

```env
# Public production URL (used for sitemap.xml, robots.txt, Open Graph & JSON-LD)
NEXT_PUBLIC_SITE_URL=https://veda-enterprises.vercel.app

# Web3Forms endpoint & access key (get a free key at https://web3forms.com)
NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit
NEXT_PUBLIC_FORM_ACCESS_KEY=your_web3forms_access_key_here
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Next.js development server |
| `npm run build` | Builds the production application |
| `npm run start` | Runs the production build locally |
| `npm run lint` | Runs ESLint across the project |

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Add the environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORM_ENDPOINT`, `NEXT_PUBLIC_FORM_ACCESS_KEY`) under **Project Settings → Environment Variables**.
4. Click **Deploy**. Once your live domain is assigned, update `NEXT_PUBLIC_SITE_URL` if needed and redeploy.

## Company Details

- **Name:** Veda Enterprises
- **Address:** Killa No. 18/02 (4-1), Vill. Kankrila, Sector 87, Near Gurugram University, Gurugram, Haryana
- **Mobile / WhatsApp:** +91 9667866623
- **Email:** vedaenterprises.com@gmail.com
- **GSTIN:** 06EYHPS2778J1ZP