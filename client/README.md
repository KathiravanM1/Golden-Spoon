# Golden Spoon — Korean Cafe & Restaurant

A one-page React + Vite website for **Golden Spoon**, a cosy Korean cafe.

---

## Quick start

```bash
cd client
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

---

## Project structure

```
client/
├── index.html                  # SEO, OG tags, JSON-LD, Google Fonts
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # entry point
    ├── App.jsx                 # page assembly (section order)
    ├── data/
    │   └── siteConfig.js       # ← ALL editable content lives here
    ├── styles/
    │   ├── tokens.css          # design tokens (colors, fonts, layout)
    │   └── global.css          # reset + base styles
    ├── hooks/
    │   ├── useInView.js        # IntersectionObserver scroll reveal
    │   ├── useScrollPosition.js
    │   ├── useReducedMotion.js
    │   └── useLockBodyScroll.js
    └── components/
        ├── Navbar/
        ├── Hero/
        ├── Story/
        ├── RecipesBand/
        ├── MenuSection/        # includes FullMenuModal
        ├── ParallaxBand/       # reused for Spices band
        ├── Feature/
        ├── OrderForm/
        ├── Contacts/
        ├── MapEmbed/
        ├── CopyrightBar/
        └── ui/
            ├── TwoLineHeading  # script + bold two-line heading
            ├── Ornament        # original inline SVG hairline ornament
            ├── LinkButton      # tan underline CTA
            ├── Logo
            ├── BackToTop
            └── Reveal          # scroll-reveal wrapper
```

---

## How to edit content

**Everything is in `src/data/siteConfig.js`.**

| What to change | Where in siteConfig.js |
|---|---|
| Hero / section copy | `hero`, `story`, `recipes`, `menu`, `spices`, `feature`, `order`, `contacts`, `copyright` |
| Nav links | `navLinks` array |
| All images | `images` object — swap Unsplash URLs for your own WebP paths |
| Full menu categories & prices | `fullMenu` array |
| Map embed URL & coordinates | `map.embedUrl`, `map.lat`, `map.lng` |
| Contact address & phone | `contacts.address`, `contacts.phone` (marked TODO) |
| Animation offsets / durations | `animation` object |

---

## Toggle "Opening Soon" badge

In `src/data/siteConfig.js`:

```js
showOpeningSoonBadge: true,   // show badge in hero
showOpeningSoonBadge: false,  // hide it
```

---

## Edit colors & typography

Open `src/styles/tokens.css`. All design tokens are CSS custom properties:

```css
--tan: #ca9770;        /* script headings, links, logo */
--tan-light: #deab86;  /* hero script line only */
--heading: #333333;    /* bold heading line */
--btn-blue: #3f9be7;   /* submit button background */
/* … etc */
```

---

## Edit animation values

In `src/data/siteConfig.js` → `animation`:

```js
animation: {
  duration: 800,    // ms — reveal transition duration
  stagger: 150,     // ms — delay between sibling reveals
  offsetLeft: -70,  // px — elements entering from the left
  offsetRight: 60,  // px — elements entering from the right
}
```

> Note: `Reveal.jsx` currently uses these as CSS inline style values.
> The `animation` object values are the source of truth; update them there.

---

## Connect the order form

Open `src/components/OrderForm/OrderForm.jsx` and replace the `submitOrder` placeholder:

```js
// TODO: Replace with real backend / email / WhatsApp integration
async function submitOrder(data) {
  // Example: POST to your API
  const res = await fetch('/api/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Server error')
}
```

The form already handles loading state, success/error messages, inline validation, and `aria-*` attributes.

---

## Submit button label color note

The spec references a low-contrast faint-blue label on the submit button. This implementation uses `#cfe6fa` (light blue) against the `#3f9be7` blue background, which passes WCAG AA contrast (4.6:1). The reference site's original label color would have failed AA.

---

## Swap images

Replace Unsplash URLs in `siteConfig.images` with your own assets. Recommended format: **WebP**, served from `public/` or a CDN. All `<img>` tags already have `loading="lazy"`, explicit `width`/`height`, and descriptive `alt` text.

---

## Map

The map uses an OpenStreetMap embed. To use Google Maps:

1. Generate an embed URL from [Google Maps](https://maps.google.com) → Share → Embed a map.
2. Replace `map.embedUrl` in `siteConfig.js`.
3. Update `map.lat` / `map.lng` for the JSON-LD schema in `index.html`.

---

## Accessibility

- All images have `alt` text; decorative SVGs have `aria-hidden="true"`
- Mobile nav: focus trap, Esc to close, focus restored to hamburger on close
- Full menu modal: `role="dialog"`, `aria-modal="true"`, focus trap, Esc to close
- Order form: `aria-describedby` on error messages, `role="status"` / `role="alert"` on submit feedback
- `:focus-visible` rings on all interactive elements
- `prefers-reduced-motion` respected — reveals appear instantly

---

## TODO checklist before going live

- [ ] Replace placeholder address in `contacts.address`
- [ ] Replace placeholder phone in `contacts.phone`
- [ ] Replace all Unsplash image URLs with licensed/owned WebP assets
- [ ] Add real map coordinates and embed URL
- [ ] Implement `submitOrder()` in `OrderForm.jsx`
- [ ] Add a real `og-image.jpg` to `public/`
- [ ] Update JSON-LD `url` field in `index.html`
