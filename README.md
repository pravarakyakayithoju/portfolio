# Kayithoju Pravarakya — Portfolio

Editorial, cinematic portfolio built with React + Vite, GSAP (ScrollTrigger) and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

Requires Node 20.19+.

## Deploying on Render (Static Site)

The site now has a build step, so update the existing Render service:

- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`

## Where things live

| What | File |
| --- | --- |
| Every fact, link and project on the site | `src/data/content.js` |
| Portrait | `public/portrait.jpg` (portrait orientation, ~1200×1500). Until it exists, a monogram plate is shown. |
| Résumé linked from the site | `public/resume.pdf` |
| Reusable flashlight reveal | `src/components/Flashlight.jsx` |
| “Let’s collaborate” hand, strings and glossy button | `src/components/Collaborate.jsx`, `src/components/Hand.jsx` |
| Contact dialog | `src/components/ContactOverlay.jsx` |
| Styles | `src/styles/global.css` |

## Motion split

- **GSAP + ScrollTrigger**: opening timeline, scroll reveals, aperture masks, parallax, pinned horizontal IPL story, string drawing.
- **Framer Motion**: buttons, nav pill and menu, glossy button tilt and light sweep, contact dialog (grows out of the button through a shared `layoutId`).
- The two never animate the same property on the same element; the pull/sway of the strings runs in its own `requestAnimationFrame` loop.
- `prefers-reduced-motion` turns off the intro, scrubs, drift and sway; the flashlight becomes a still beam that moves only where you tap.
