# Mubeen Magdum — Portfolio

A dark, animated one-page portfolio for **Mubeen Magdum, Web Developer**.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Run it locally

```bash
npm install
npm run dev
```

Then open **http://localhost:5100**.

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## What's on the page

1. **Hero** — big gradient name heading + magnetic 3D portrait.
2. **Marquee** — two rows of website previews that scroll as you scroll.
3. **About** — animated intro text + floating 3D decor.
4. **Services** — Web Development, Web Design, SEO, E-Commerce, Branding.
5. **Projects** — sticky-stacking cards for the 5 real client sites.
6. **Contact** — WhatsApp, call, and email links.

## Editing your content

Everything you'd want to change lives in **`src/data.ts`**:

- `PERSON` — your name, tagline, phone, WhatsApp, email.
- `SERVICES` — the list of services you offer.
- `PROJECTS` — your projects (name, category, live link, and the 3 preview
  images per card).

Project screenshots are stored in **`public/projects/`**. To refresh a
screenshot, just replace the matching PNG (keep the same filename).

## Deploying

This is a standard Vite app — deploy the `dist/` folder to Vercel, Netlify,
or any static host. On Vercel, just import the folder and it works with no
config (build command `npm run build`, output `dist`).
