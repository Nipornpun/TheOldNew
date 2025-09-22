# The Old New Resource — Next.js

A simple Next.js 14 App Router + Tailwind CSS landing site for a Thai guesthouse. Includes bilingual content (TH/EN), SEO metadata, JSON-LD schema, and a contact form UI.

## Tech Stack
- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Google Font via `next/font` (Sarabun)

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Run the development server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure
- `app/layout.jsx` — Global layout, metadata, and font.
- `app/page.jsx` — Main landing page (client component with language toggle).
- `app/globals.css` — Tailwind layers and base styles.
- `tailwind.config.js` — Tailwind config with custom colors (`primary`, `secondary`, `cream`).

## Customize
- Replace phone and links in `CONTACT_INFO` inside `app/page.jsx`.
- Swap placeholder gallery images in `galleryImages` with your own URLs. For local images, add files under `public/` and reference them as `/your-image.jpg`.
- Update SEO details in `app/layout.jsx` metadata.

## Production Build
```bash
npm run build
npm start
```

## Notes
- This template uses inline SVG icons to avoid build-time icon package issues.
- To use a Google Maps embed, the demo `<iframe>` in the Location section is already set; replace with your own place if needed.
# TheOldNew
