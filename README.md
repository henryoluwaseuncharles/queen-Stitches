# Quen Stitches — Website & Order System

A colourful, multi-page web app for **Quen Stitches / Queen Stitches**, a fashion designer and bespoke tailoring studio.

> **No payment section:** online payments (Paystack, deposits, balances) have been removed. Orders are confirmed when the customer accepts the studio's quote.

## Logo & site icon

- **Logo:** `public/images/logo.png` (from `tp logo.png`), displayed in the header and footer instead of a text wordmark.
- **Site icon / favicon:** `public/images/icon.png` (512×512 dark charcoal square with the gold QS monogram, from the supplied icon image), linked as the browser tab icon in `index.html`.
- **Shared-link preview:** `public/images/og-image.png` (1200×630 card featuring the logo and a short write-up), wired up with Open Graph / Twitter card tags in `index.html` so a rich preview appears when the site URL is sent.

## Pages (each menu section is its own page)

| Page | Route | What's on it |
| --- | --- | --- |
| Home | `/` | Clean hero only (using `unnamed (3).webp` as the first image), no buttons or menu box |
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

- **Header:** the logo on the left, then `Home`, `Services`, `Portfolio`, `Track Order` inline in a straight line with the `Place an Order` button on the right. No menu icon or dropdown.
- **Buttons:** pill-shaped, gradient-plum/berry primary buttons with an arrow and light sweep on hover; frosted-glass outline buttons; gold gradient buttons; and a light cream/gold treatment on the CTA band.
- **Spacing:** page headers sit close to the sticky header on every page except Home (no `Home / Section` breadcrumbs, compact top padding).
- **Footer:** the centered `Orders` column sits beside `Studio` on the same row at every screen size; the bottom bar is centered.
- **Look & feel:** dark plum glassy display applied across every section — deep plum/berry ambient background, frosted-glass header, cards, forms, badges, tables and footer, plus a glassy hero copy panel.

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

> Dependencies are installed with `npm install` (Node 24 / npm 11 skips the esbuild postinstall script by default with an `allow-scripts` notice; `npm run build` still works cleanly).

## Demo admin access

`/admin` → password `quen2026`. This is a demo-only local gate; production should use Firebase Authentication with admin-only access.

## Demo data & production notes

- Orders, enquiries and settings are saved in browser `localStorage` so the full workflow works without a backend.
- Business contact details in `src/data/siteData.js` are placeholders — replace with the studio's real phone, WhatsApp number, email, address and social links.
- For production, connect Firebase (Auth, Firestore, private Storage, Cloud Functions, security rules) as described in the original workflow brief, keeping payments out.

## Deploy to Vercel

`vercel.json` includes the SPA rewrite. Build command: `npm run build`, output: `dist`.
