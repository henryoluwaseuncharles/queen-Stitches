# Quen Stitches — Website & Order System

A colourful, multi-page web app for **Quen Stitches / Queen Stitches**, a fashion designer and bespoke tailoring studio.

> **No payment section:** online payments (Paystack, deposits, balances) have been removed. Orders are confirmed when the customer accepts the studio's quote.

## Logo & site icon

- **Logo:** `public/images/logo.png` (from `tp logo.png`), displayed in the header and footer instead of a text wordmark.
- **Site icon / favicon:** `public/images/icon.png` (from `tp icon_files/unnamed.png`, bundled with the saved `tp icon.html` page), linked in `index.html`.

## Pages (each menu section is its own page)

| Page | Route | What's on it |
| --- | --- | --- |
| Home | `/` | Hero (using `unnamed (3).webp` as the first image), links to every section |
| Services | `/services` | All 12 services with category filters and direct request links |
| Portfolio | `/portfolio` | Gallery of the studio's real photographs, with individual look pages |
| Look detail | `/portfolio/:id` | Large photo and "Request a similar design" button |
| Reviews | `/reviews` | Customer reviews (Semilore Ipadeola, Ibukun Odediwin, Ogaga Asomaku, Tosin Aremu) and the owner reply |
| About | `/about` | Studio story and values |
| Contact | `/contact` | Contact form, studio details and WhatsApp link |
| Place an Order | `/order` | Multi-step order request form |
| Track Order | `/track` | Look up by order reference + phone, and accept quotes |
| Admin | `/admin` | Demo dashboard for orders, quotes, status updates, enquiries, settings |

## Navigation & buttons

- **All-sections menu box:** the `All sections` button in the header opens a dropdown listing every section with a short description (Home, Services, Portfolio, Reviews, About, Contact, Track Order, Place an Order). The same section menu appears on the Home page so visitors immediately see what the website offers.
- **Buttons:** pill-shaped, gradient-plum/berry primary buttons with an arrow and light sweep on hover; outlined cream buttons; gold gradient buttons; and a light cream/gold treatment on the CTA band.

## Services listed

Children's fashion design, Clothing restyling, Custom clothing design, Custom wedding dress design, Delivery, Men's fashion design, Pageant wear design, Pattern making, Suit design, Tailoring, Wedding dress design, Women's fashion design.

## Photos used

All photographs are the client's own images in `public/images/`:

| File | Used as |
| --- | --- |
| `unnamed-3.webp` | **First / hero image** (`unnamed (3).webp`) |
| `pic.webp` | Services / About / Portfolio |
| `unnamed.webp` | Portfolio / Home navigation card |
| `unnamed-1.webp` | Services / Portfolio |
| `unnamed-2.webp` | Reviews / Portfolio |

## Order workflow (no payment)

1. Customer submits a request → **Pending Review**
2. Admin reviews and sends a quote → **Awaiting Customer Confirmation**
3. Customer accepts the quote → **Confirmed**
4. Admin starts work → **In Production**
5. Admin marks ready → **Ready for Collection or Dispatch**
6. Admin records handover → **Completed**

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

> Note: on this Windows machine with Node 24, `npm install` hit an esbuild postinstall error; `npm install --ignore-scripts` worked and produced a clean `vite build`. On a normal machine, plain `npm install` is fine.

## Demo admin access

`/admin` → password `quen2026`. This is a demo-only local gate; production should use Firebase Authentication with admin-only access.

## Demo data & production notes

- Orders, enquiries and settings are saved in browser `localStorage` so the full workflow works without a backend.
- Business contact details in `src/data/siteData.js` are placeholders — replace with the studio's real phone, WhatsApp number, email, address and social links.
- For production, connect Firebase (Auth, Firestore, private Storage, Cloud Functions, security rules) as described in the original workflow brief, keeping payments out.

## Deploy to Vercel

`vercel.json` includes the SPA rewrite. Build command: `npm run build`, output: `dist`.
