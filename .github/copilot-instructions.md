# Copilot Instructions — N Accounts & Tax Consultancy

Static marketing site for a tax/GST consultancy (Thiruchengodu, Tamil Nadu). Live at https://naccountstax.in.

## Stack
- Astro 5 (`output: 'static'`), Tailwind CSS 3, TypeScript, `lucide-astro` icons, `@fontsource/*` fonts.
- Content lives in `src/data/` (`services.ts`, `faqs.ts`, `navigation.ts`, `contact.ts`, `reviews.json`). Edit data there, not in components.
- Languages: English + Tamil via `src/i18n/{en,ta}.json` and a client-side toggle (`localStorage` key `nacctax_lang`). There is no `/ta/` routing. The toggle is currently commented out in `Header.astro`.

## Size snapshot (check before and after changes)
| Item | Size |
|---|---|
| `dist/` total | ~3.0 MB |
| `dist/_astro/` (CSS + font files) | ~1.5 MB |
| Home page HTML (built) | ~184 KB |
| Home page HTML (dev server) | ~478 KB (dev adds `data-astro-source-file` attributes, toolbar and Vite scripts) |
| `public/og-image.jpg` | ~83 KB |
| Pages | 27 (`.astro` + guide `.md`) |
| Dev server, warm, per page | ~1.3 s (first load ~4 s) |
| `node_modules/lucide-astro` | 7.6 MB, ~1,880 icon components |

Judge real performance with `npm run build && npm run preview`, not `npm run dev`.

## Imports
- **Icons: import per icon file, never from the barrel.**
  - Do: `import Phone from 'lucide-astro/Phone'`
  - Don't: `import { Phone } from 'lucide-astro'` (forces dev to resolve ~1,880 components, which is the main cause of slow dev renders).
- Fonts are imported once, in `BaseLayout.astro`. Add only the weights actually used. Tamil weights are the heaviest, so add one only if a page needs it.
- Use `import.meta.env.PUBLIC_*` for env values (for example `PUBLIC_WEB3FORMS_KEY`). Never hardcode IDs or secrets.
- Import shared data from `src/data/`; don't duplicate phone, email or URLs in markup.

## Images
- Put images that the site processes in `src/assets/` and use `<Image />` / `<Picture />` from `astro:assets`. Astro then resizes, converts to WebP/AVIF and sets width and height.
- `public/` is for files that need a fixed URL only (favicons, `og-image.jpg`, `robots.txt`). Files there are not optimised.
- Always set `alt` (empty `alt=""` only for decorative images), plus `width` and `height` to avoid layout shift.
- Hero or above-the-fold image: `loading="eager"` and `fetchpriority="high"`. Everything else: `loading="lazy"` and `decoding="async"`.
- Target under ~100 KB per content image and under ~200 KB for a hero. Prefer SVG for logos and icons.
- Open Graph image stays at 1200×630 JPG in `public/`.

## CSS
- **Tailwind utilities first.** Use the tokens in `tailwind.config.mjs` (`navy`, `amber`, `text-dark`, `text-mid`, `bg-light`, `rounded-card`, `shadow-cta`, `font-heading`, `font-body`, `font-tamil`). Don't use raw hex values in markup.
- Design tokens (CSS variables) live in `src/styles/global.css`; scroll-reveal and motion in `src/styles/animations.css`. Change a theme colour in one place.
- Component-level styles go in a scoped `<style>` block in the component. Use `is:global` only in `BaseLayout.astro`.
- Keep `content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}']` accurate; don't build class names dynamically (`bg-${x}`), because Tailwind can't see them.
- Respect `prefers-reduced-motion` (scroll reveal already does).
- Breakpoints: `xs 375`, `sm 414`, `md 768`, `lg 1024`, `xl 1280`. Design mobile-first.

## Scripts and third-party
- Keep client JS small and inline (`is:inline`) or as Astro `<script>` blocks. Don't add a UI framework for simple interactions.
- Analytics (GA4 via `gtag`, no GTM; send events with `window.gtag?.('event', name, params)`) runs under Consent Mode (default denied until the cookie banner is accepted). Don't load new trackers without going through the consent flow.
- Links: use trailing slashes (`/services/`), matching the sitemap and canonical URLs.

## SEO
- Every page goes through `BaseLayout` with `title` and `description` (canonical, OG, Twitter and JSON-LD are generated there).
- New pages are picked up by `@astrojs/sitemap` automatically. Removing a page also removes it from the sitemap, so remove internal links too.

## Before committing
1. `npm run build` passes.
2. `dist/_astro` and home HTML sizes haven't grown noticeably.
3. No barrel icon imports, no unoptimised images, no raw hex colours.
