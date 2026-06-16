# Travel Explorer Tanzania 🌍

A modern, highly interactive **frontend-only** travel & tourism website built with
**React 19 + TypeScript + Vite** and **React Router DOM**. No backend, database,
authentication, payments or API integration — everything is self-contained.

## ✨ Features

**Pages (React Router)**
- **Home** — animated hero (Ken Burns + parallax overlay), featured destinations,
  why-choose-us, animated stat counters, testimonial carousel, marquee strip, CTA.
- **Destinations** — live search + category filters (Wildlife / Beaches / Mountains /
  Cultural Sites), animated cards with image-zoom & hover lift.
- **Tour Packages** — package cards with pricing, feature lists, "Most Popular" ribbon.
- **Contact** — validated contact form (frontend-only success state), info cards,
  FAQ accordion and an embedded map.

**Interactions & animation**
- 🖱️ **Custom low-opacity cursor** — a solid dot + an eased trailing ring that expands
  over interactive elements (auto-disabled on touch / reduced-motion). See
  `src/components/CustomCursor.tsx` and the `.cursor-*` rules in `src/index.css`.
- 🎞️ **Marquee** — seamless infinite scroll strip (`Marquee.tsx`), pauses on hover.
- 🔢 **Animated counters** that count up on scroll into view (`Counter.tsx`).
- 👀 **Scroll-reveal** transitions via `IntersectionObserver` (`Reveal.tsx`).
- 🔄 **Page-transition** animation on every route change.
- ⬆️ **Scroll-to-top** button with a circular scroll-progress ring.
- 📱 Responsive **sticky navbar** with an animated mobile drawer menu.
- ⏳ Branded **loading animation** on first paint.
- ♿ Full `prefers-reduced-motion` support.

## 🎨 Design tokens

| Token        | Value     |
| ------------ | --------- |
| Primary      | `#0F4C81` |
| Secondary    | `#F97316` |
| Accent       | `#10B981` |
| Background   | `#FFFFFF` |
| Text         | `#1F2937` |
| Headings     | Poppins   |
| Body         | Inter     |

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the Vite dev server
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

> Images are loaded from Unsplash, so an internet connection is needed for them
> to display. All other assets are local.

## 📁 Structure

```
src/
├── main.tsx              # entry + <BrowserRouter>
├── App.tsx               # layout, routes, cursor, loader, scroll-to-top
├── data.ts               # all destinations, packages, testimonials, FAQs, stats
├── index.css             # full design system + all animations
├── components/
│   ├── Navbar.tsx  Footer.tsx  CustomCursor.tsx  ScrollToTop.tsx
│   ├── Loader.tsx  Marquee.tsx  Counter.tsx  Reveal.tsx  Icons.tsx
│   ├── DestinationCard.tsx  PackageCard.tsx
│   ├── TestimonialCarousel.tsx  FAQ.tsx
└── pages/
    └── Home.tsx  Destinations.tsx  Packages.tsx  Contact.tsx
```

> **Deploying:** this is a single-page app using `BrowserRouter`, so configure your
> host to rewrite all routes to `index.html` (e.g. a SPA fallback).
