# EstatePro — Real Estate Business & Property Management Platform

Built directly from [EstatePro_PRD.md](./EstatePro_PRD.md) using **React 19, Vite, Tailwind CSS v4, React Router v7, Firebase (Auth, Firestore, Storage), React Hook Form, Zod, Lucide React, Sonner, date-fns, and Recharts**.

---

## Features Implemented

### Public Website
- **Home (`/`)**: Hero search bar synced to catalogue query params, featured listings, property categories, value proposition, services overview, and contact CTA.
- **Properties Catalogue (`/properties`)**: Live search, filter by purpose/type/status/min-max price, sort options, URL-synced filters, clear all, loading skeletons, and "Load more" pagination. Only `visibility: "published"` listings with public-eligible statuses are shown.
- **Property Details (`/properties/:propertyId`)**: Multi-image gallery with thumbnails and keyboard controls, property facts, amenities, native Web Share / clipboard fallback, related properties, and attached inquiry form.
- **About (`/about`)**, **Services (`/services`)**, **Contact (`/contact`)**, and **404 Page**.

### Admin Portal (Protected)
- **Admin Login (`/admin/login`)**: Firebase email/password authentication with admin claim / `admins/{uid}` allowlist verification.
- **Overview Dashboard (`/admin`)**: Live query-derived KPI counts, Recharts visualizations for property status & inquiry pipeline, recent listings, and latest inquiries.
- **Property Management (`/admin/properties`)**: Search/filter table, featured star toggle, live view link, edit, archive (soft remove from public catalogue), and confirmed delete.
- **Add / Edit Property (`/admin/properties/new`, `/admin/properties/:id/edit`)**: Full PRD schema form, separate **Save as Draft** vs **Publish Listing** Zod validation, multi-image upload with progress bar, reordering, cover indicator, alt text editing, amenity multi-select + custom tags, and private internal notes.
- **Inquiry Management (`/admin/inquiries`, `/admin/inquiries/:id`)**: Search and filter by status/priority, quick `tel:` / `mailto:` links, update status/priority/assignee, mark contacted timestamp, internal team notes log, and deletion confirmation.
- **Customers (`/admin/customers`)**: Deduplicated directory derived from inquiries grouped by normalized email with expandable inquiry history.
- **Settings (`/admin/settings`)**: Manage public business contact details displayed in the footer and contact page, plus Firebase connection status overview.

---

## Local Development

```bash
npm install
npm run dev
```

Build & lint:

```bash
npm run lint
npm run build
```

### Dual-Mode Data Layer (Demo vs Live Firebase)

1. **Out-of-the-box Demo Mode**: If `.env.local` is not configured with live Firebase keys, EstatePro automatically persists sample listings, inquiries, settings, and an admin session in `localStorage` so every public and admin workflow works immediately.
   - Demo Admin Login: `admin@estatepro.in` / `Password@123`
2. **Live Firebase Mode**: Copy `.env.example` to `.env.local` and fill in your Firebase web config values:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

---

## Firebase Security & Admin Provisioning

Security artifacts live in `firebase/`:
- `firebase/firestore.rules` — Public read only on published non-archived listings; validated create-only inquiries; admin-only reads/writes elsewhere.
- `firebase/storage.rules` — Public image reads; admin-only image uploads (JPG/PNG/WebP/AVIF, max 8 MB).
- `firebase/firestore.indexes.json` — Composite indexes for catalogue and inquiry queries.

Provision an admin account using either:
1. **Preferred**: Firebase custom claim `{ admin: true }` set from a trusted server/Admin SDK script.
2. **Alternative**: Create a document at `admins/{uid}` with:
   ```json
   {
     "displayName": "Administrator",
     "email": "admin@estatepro.in",
     "role": "admin",
     "active": true
   }
   ```
   (Never allow client writes to `admins/{uid}` — already blocked in `firestore.rules`.)
