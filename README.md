# Muharami Kapera — Personal Portfolio

Personal portfolio website for **Muharami Kapera**, Web Designer & Graphic Designer, built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**.

## Features

- Dark-gold responsive design (`#0B0B0D` obsidian, `#151519` charcoal, `#C9A45C` metallic gold, `#F5F3EF` warm ivory)
- Filterable project showcase (**Foundix**, **KaziLink**, **MuhGraphix**) with keyboard-accessible detail modal
- Six service sections with pre-filled inquiry actions linked to the contact form
- Accessible navigation bar, mobile drawer with focus management, skip link, and reduced-motion support
- Validated contact form supporting direct `POST` delivery via `VITE_CONTACT_FORM_ENDPOINT` (e.g., Formspree) with a `mailto:` email draft and copy-summary fallback
- Bundled and fingerprinted image assets via Vite ES static imports
- SEO metadata, OpenGraph tags, Twitter cards, custom `MK` SVG favicon, and `Person` JSON-LD structured data

## Project Structure

- `index.html` — Metadata, fonts (`Playfair Display`, `Plus Jakarta Sans`), SVG favicon, and JSON-LD schema
- `src/index.css` — Tailwind CSS v4 theme tokens and subtle reduced-motion-safe animations
- `src/data/portfolioData.ts` — Centralized editable content (bio, skills, projects, services, timeline, social links, image imports)
- `src/components/` — Modular page sections and UI components
- `src/hooks/useScrollReveal.ts` — IntersectionObserver reveal hook with reduced-motion fallback
- `src/assets/images/` — Local portrait and project images bundled by Vite into `dist/assets/`

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run build
npm run preview
```

`npm run build` runs strict TypeScript type checking (`tsc --noEmit`) before building with Vite.

## Optional: Direct Contact Form Delivery

1. Create a free form endpoint (for example, on [Formspree](https://formspree.io/)).
2. Copy `.env.example` to `.env` for local testing (never commit `.env`):
   ```bash
   VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your-form-id"
   ```
3. Add `VITE_CONTACT_FORM_ENDPOINT` in your hosting provider's environment variables.

If unset, the form prepares a pre-filled email draft via `mailto:muharamikapera@gmail.com` and provides a message-summary copy button.

## Updating Content & Images

- **Text, projects, services, timeline, links**: Edit `src/data/portfolioData.ts`. To publish WhatsApp, LinkedIn, or Instagram links, add their URLs and change `isPlaceholder` to `false`.
- **Images**: Replace files in `src/assets/images/` and update their imports at the top of `src/data/portfolioData.ts`.

## Deployment

Connect this repository to **Cloudflare Pages**, **Vercel**, or **Netlify**:

- **Build command**: `npm run build`
- **Output directory**: `dist`

After deploying to your final domain, add `og:url`, `og:image`, `twitter:image`, and `<link rel="canonical">` to `index.html`.
