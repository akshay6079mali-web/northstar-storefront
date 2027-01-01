# Northstar — Considered Goods Storefront

[![CI](https://github.com/akshay6079mali-web/northstar-storefront/actions/workflows/ci.yml/badge.svg)](https://github.com/akshay6079mali-web/northstar-storefront/actions/workflows/ci.yml)
[![Netlify Status](https://api.netlify.com/api/v1/badges/3832af84-f9e1-409b-9ac2-58fe7d33ab6a/deploy-status)](https://app.netlify.com/projects/northstar-storefront/deploys)

A production-style e-commerce storefront built with **React, TypeScript and Vite**. It covers the full shopping journey — discover, search, add to bag, sign in, check out and track orders — on top of a typed service layer that can switch from mock data to a real REST backend with a single environment variable.

**Live demo:** https://northstar-storefront.netlify.app

**GitHub Pages mirror:** https://akshay6079mali-web.github.io/northstar-storefront/

**Demo account:** `demo@northstar.co` · `demo1234` (or create a new account — everything persists in `localStorage`)

---

## Highlights

- **Storefront** — editorial home page with hero, category tiles, featured products and new arrivals.
- **Catalogue** — search, category filter, price bands, sorting (newest, price, rating) and pagination, all driven by URL query params so views are shareable and survive refresh.
- **Product detail** — gallery, highlights, pricing with discount, rating, stock state, related products and quantity picker.
- **Cart** — slide-over cart drawer plus full cart page, quantity controls, line totals, 18% GST and free shipping over ₹999 (flat ₹99 below the threshold).
- **Auth** — login / register with schema validation, persisted session, and protected routes (`RequireAuth`) that redirect back after sign-in.
- **Checkout** — two-step flow (address → payment) validated with Zod, order placement with loading state, and an order confirmation page.
- **Account & orders** — order history with seeded demo orders for the demo user, order detail view and profile page.
- **Polish** — skeleton loaders, empty/error states with retry, toast notifications, toast + cart drawers, error boundary, skip-to-content link, responsive layout and route-level code splitting.
- **Mock ↔ HTTP switch** — UI talks only to typed service contracts. Flip `VITE_USE_MOCK=false` and point `VITE_API_BASE_URL` at a backend; the HTTP adapters are already scaffolded.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 18, TypeScript 5, Tailwind CSS 3, lucide-react |
| Build | Vite 5 |
| Routing | React Router 6 |
| Server state | TanStack Query 5 |
| Client state | Zustand 4 (`persist` middleware for cart, auth, orders) |
| Forms | React Hook Form + Zod |
| Testing | Vitest + jsdom |
| Quality | ESLint, Prettier, TypeScript strict mode |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your local env file (defaults to mock mode)
cp .env.example .env

# 3. Start the dev server
npm run dev
```

Open <http://localhost:5173>.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc --noEmit`) and produce a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | ESLint with zero warnings allowed |
| `npm run format` | Format the codebase with Prettier |

### Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_USE_MOCK` | `true` | Use the in-browser mock services. Set to `false` to call a real API |
| `VITE_API_BASE_URL` | _(empty)_ | Base URL of the backend when `VITE_USE_MOCK=false` |
| `VITE_GOOGLE_CLIENT_ID` | _(empty)_ | Google OAuth client ID (unused while mock mode is on) |

### Enabling real Google login

The "Continue with Google" button currently signs in a demo Google user via the mock service. To wire up real Google OAuth:

1. Create an OAuth 2.0 client ID (Web application) in the [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Add your authorized JavaScript origins (e.g. `http://localhost:5173` and your production domain).
3. Set `VITE_GOOGLE_CLIENT_ID` in your environment, implement the Google Identity Services token flow in the UI, and set `VITE_USE_MOCK=false`.
4. On your backend, implement `POST /auth/google`: verify the received `idToken` with Google and return the app's session/JWT (`{ user, token }`).

## Project structure

```text
src/
├── app/            # App shell, routes, layout, error boundary, auth guard
├── components/     # Design-system pieces (ui/), layout, cart, product
├── features/       # Feature hooks & components (auth, cart, checkout, orders, products)
├── hooks/          # Shared hooks (page title, UI store helpers)
├── lib/            # Pure helpers: cart math, image helpers, formatting, redirects
├── pages/          # Route-level screens (lazy-loaded except Home)
├── services/
│   ├── contracts.ts        # Shared domain types
│   ├── index.ts            # Integration seam: picks mock or HTTP adapter
│   ├── api/                # REST adapters + fetch client (auth header, errors)
│   └── mock/               # In-browser mock API backed by JSON seed data
├── store/          # Zustand stores (cart, auth, UI)
└── test/           # Vitest setup
```

### Architecture notes

- **One integration seam.** Components and hooks import services from `@/services` only. `services/index.ts` returns either the mock adapter or the HTTP adapter based on `VITE_USE_MOCK`, so migrating to a real backend never touches UI code.
- **Server state vs. client state.** Remote data (products, categories, orders) is fetched and cached with TanStack Query; local session state (cart, auth, UI toasts/drawers) lives in Zustand and survives refresh via `persist`.
- **Resilient images.** `ProductImage` keeps a fixed aspect ratio, retries a failed image once with a cache-busting param, then shows a neutral text fallback — no layout shift, no broken image icons.
- **Performance.** Only the home route ships in the initial bundle; every other page is split into its own chunk and wrapped in a `Suspense` skeleton inside the layout, so the header and footer stay put while a route loads.

## Testing

```bash
npm test
```

The suite covers cart totals (subtotal, 18% GST, free-shipping threshold, ₹99 shipping, line totals), INR price formatting and cart store behaviour (add, increment, remove, clear, persistence).

## Deployment

The repository is ready to deploy as a static SPA. Every push to `main` auto-deploys the live demo to Netlify and publishes a mirror to GitHub Pages.

### Netlify (live demo)

- URL: <https://northstar-storefront.netlify.app>
- The Netlify project is linked directly to this GitHub repository (`main` branch) using a Netlify deploy key plus a repository webhook. Every push to `main` triggers a production build on Netlify — no CI secrets or deploy workflow required.
- `netlify.toml` sets the build command, publish directory, Node version and SPA redirect, so deep links such as `/products/grove-floor-lamp` work on refresh.
- Manual redeploy: `npm run build && npx netlify-cli deploy --prod --dir=dist --site 3832af84-f9e1-409b-9ac2-58fe7d33ab6a`.

### GitHub Pages (automatic mirror)

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the app for the `/northstar-storefront/` sub-path, adds a `404.html` SPA fallback for deep links, and publishes `dist/` to GitHub Pages.

- URL: <https://akshay6079mali-web.github.io/northstar-storefront/>
- GitHub Pages has no server-side rewrites, so `index.html` is copied to `404.html` — deep links like `/products/grove-floor-lamp` still open correctly.
- Sub-path support lives in code: `vite.config.ts` reads `BASE_PATH`, `ProductImage` resolves asset paths through `assetUrl()` in `src/lib/images.ts`, and `BrowserRouter` takes its `basename` from `import.meta.env.BASE_URL`. With `BASE_PATH` unset the build targets `/` (Netlify/Vercel/local).

`netlify.toml` sets the build command, publish directory, Node version and SPA redirect. Drag-and-drop deploys of `dist/` also work because `public/_redirects` is copied into the build.

### Vercel

1. Push the repo to GitHub and import it at <https://vercel.com/new>.
2. Vercel detects Vite automatically — build `npm run build`, output `dist`.
3. Add environment variable `VITE_USE_MOCK=true` (Project → Settings → Environment Variables).
4. Deploy. `vercel.json` already rewrites every route to `/index.html`, so deep links such as `/products/grove-floor-lamp` work on refresh.

Or from the CLI: `npx vercel --prod`.

### CI

`.github/workflows/ci.yml` runs lint, tests and a production build on every push to `main` and on pull requests, alongside the GitHub Pages deployment workflow (`deploy-pages.yml`).

## Roadmap

- [ ] **Real backend** — implement the scaffolded HTTP services against Supabase (Auth + Postgres + RLS) or a Node/Express + Prisma API, then set `VITE_USE_MOCK=false`.
- [ ] **Payments** — Stripe test-mode checkout with server-side payment intents.
- [ ] **End-to-end tests** — Playwright coverage for the browse → cart → login → checkout flow.
- [ ] **Content** — consistent high-resolution product photography (WebP/AVIF), Open Graph image and sitemap.
- [ ] **Wishlist & reviews** — persisted per user once the backend is live.
