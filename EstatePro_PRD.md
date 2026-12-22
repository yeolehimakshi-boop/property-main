# Product Requirements Document (PRD)
## EstatePro — Real Estate Business & Property Management Platform

**Version:** 1.0  
**Date:** 22 December 2026  
**Status:** Development blueprint  
**Primary stack:** React.js, Vite, Tailwind CSS, Firebase Firestore

---

## 1. Product overview

EstatePro is a responsive real-estate business website and property-management platform. It connects prospective buyers or renters with the business while giving authorized administrators one place to manage property listings and customer inquiries.

This is more than a static landing page. It has three connected experiences:

1. **Public website:** visitors discover the business, browse available properties, filter listings and view property details.
2. **Customer inquiry experience:** visitors submit an inquiry about a specific property or contact the business generally. An account is not required for the initial inquiry flow.
3. **Admin portal:** authenticated administrators create and maintain property listings, review and update inquiries, and manage customer records.

The public website and admin portal use the same Firebase project. Firestore is the source of truth. Changes to published property records should appear on the public website without manually editing page content.

### Product vision

Provide a polished, trustworthy and easy-to-use digital storefront for a real-estate business, backed by a practical administration system that keeps listings and inquiries organized.

### Goals

- Present the real-estate brand professionally on desktop, tablet and mobile.
- Make it easy to find properties by location, type, price and status.
- Give each property a clear, shareable detail page.
- Let visitors submit inquiries with minimal friction.
- Let admins securely create, edit, publish, archive and delete property listings.
- Let admins review, assign, track and update inquiries.
- Store property data, inquiry data and relevant customer details centrally in Firestore.
- Keep the code modular, maintainable and suitable for future expansion.

### Out of scope for the first release

- Online payments, booking deposits or rent collection.
- Legal document generation or e-signatures.
- Mortgage or loan processing.
- Live maps, route planning or geospatial search.
- Automated WhatsApp/SMS campaigns.
- Multi-company / multi-tenant subscriptions.
- Customer self-service accounts and saved-property syncing.
- AI property recommendations.

These may be considered in later versions.

---

## 2. User roles and permissions

### 2.1 Visitor / prospective customer

A visitor can:
- Open the public website.
- Browse published and available properties.
- Search and filter listings.
- Open a property detail page.
- Share a property link using the device share function or copy-link fallback.
- Submit a property-specific inquiry.
- Submit a general contact inquiry.
- See a confirmation after successful submission.

A visitor cannot:
- Access admin routes or admin data.
- Create, edit or delete property records.
- Read other customers' inquiries.

### 2.2 Administrator

An authenticated administrator can:
- Sign in and sign out.
- View an overview dashboard.
- Create property listings.
- Edit property information and images.
- Save a property as draft or publish it.
- Mark a property as available, under offer, sold or rented, as applicable.
- Feature or unfeature a listing.
- Archive or delete a listing, subject to confirmation.
- View, search and filter inquiries.
- Update inquiry status and priority.
- Add internal notes and assign an inquiry to a team member (optional for MVP).
- View customer contact details associated with inquiries.
- Update business profile details (optional for MVP).

Admin authorization must be enforced by Firebase security rules, not only by hiding UI elements.

### 2.3 Future roles

A future release may introduce agents or staff with restricted access. Do not build complex role management into the MVP, but keep authorization logic centralized so it can be extended.

---

## 3. Information architecture and routes

### Public routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Brand introduction, hero search, featured properties and calls to action |
| `/properties` | Properties | Searchable and filterable property catalogue |
| `/properties/:propertyId` | Property details | Full information, gallery and inquiry form |
| `/about` | About | Business story, values and trust information |
| `/services` | Services | Services offered by the real-estate business |
| `/contact` | Contact | Contact details and general inquiry form |

### Admin routes

| Route | Page | Purpose |
|---|---|---|
| `/admin/login` | Admin login | Secure administrator sign-in |
| `/admin` | Dashboard | Overview metrics and recent activity |
| `/admin/properties` | Property management | Listing table, filters and actions |
| `/admin/properties/new` | Add property | Create a listing |
| `/admin/properties/:id/edit` | Edit property | Update an existing listing |
| `/admin/inquiries` | Inquiry management | Review and process customer inquiries |
| `/admin/inquiries/:id` | Inquiry details | Full inquiry details, notes and status |
| `/admin/customers` | Customers | Customer list derived from inquiry records |
| `/admin/settings` | Settings | Business details and admin profile (MVP-light) |

Unknown routes should show a helpful 404 page. Admin routes must be protected and redirect unauthenticated users to `/admin/login`.

---

## 4. Public website requirements

### 4.1 Global navigation

- Brand logo and name.
- Links: Home, Properties, About, Services and Contact.
- Primary CTA: “Explore Properties” or “Get in Touch”.
- Mobile menu with accessible open/close controls.
- Active navigation state.
- Header remains readable over the hero and on scroll.

### 4.2 Home page

Recommended section order:

1. Header / navigation.
2. Hero section with a strong real-estate headline, supporting text and property-search panel.
3. Featured properties.
4. Property categories: Residential, Commercial, Apartments and Villas.
5. About / why choose us.
6. Services overview.
7. Testimonials (only use genuine approved testimonials; otherwise omit or label sample content clearly).
8. Contact CTA.
9. Footer with navigation and business contact information.

Hero search should allow a visitor to enter a location, choose a property type and optionally set a budget. Submitting the search should navigate to `/properties` with filter values reflected in the URL query string.

### 4.3 Properties catalogue

Each property card should show:
- Primary image.
- Property title.
- Location.
- Price and price unit (for example, total price or monthly rent).
- Property type.
- Status badge.
- Key facts such as bedrooms, bathrooms and area, where applicable.
- “View Details” link.

Catalogue functionality:
- Search by title or location.
- Filter by property type.
- Filter by listing purpose (sale / rent).
- Filter by minimum and maximum price.
- Filter by status where appropriate; public visitors should only see publicly listed statuses.
- Sort by newest, price low-to-high and price high-to-low.
- Clear all filters.
- Pagination or “Load more” for larger datasets.
- Loading, empty and error states.

Only properties with `visibility: "published"` and a public-eligible status should appear in public queries.

### 4.4 Property detail page

Display:
- Property image gallery.
- Title, location and price.
- Listing purpose and status.
- Description.
- Property facts: bedrooms, bathrooms, area, furnishing and other relevant fields.
- Amenities and features.
- Address display according to the business's privacy policy; do not expose sensitive owner details.
- Inquiry form.
- Share action.
- Related properties (optional MVP enhancement).

The share action should use `navigator.share` when supported and otherwise copy the current URL to the clipboard, with visible success/failure feedback.

### 4.5 Inquiry form

Fields:
- Full name (required).
- Email (required, valid format).
- Phone number (required; validate sensibly for the target market).
- Message (required).
- Property reference (automatically attached on a property page).
- Preferred contact method (optional).

Requirements:
- Validate on the client for usability.
- Validate again in a trusted backend path where practical.
- Show field-level errors.
- Disable the submit button while sending.
- Prevent accidental duplicate submissions.
- Show a clear success state after Firestore confirms the write.
- Never expose admin-only fields in the public form.
- Protect against spam with Firebase App Check and/or a later CAPTCHA / rate-limited callable function. Do not rely on client validation alone.

---

## 5. Admin portal requirements

### 5.1 Admin authentication and route protection

- Use Firebase Authentication email/password for the MVP.
- Admin accounts are provisioned by the project owner; do not provide public admin registration.
- Store authorization in trusted custom claims or a tightly controlled admin allowlist document.
- On app load, resolve the authenticated user's role before rendering protected pages.
- Show a loading screen while authentication and authorization are being checked.
- Sign out must clear the Firebase session and return to the login page.
- Security rules must independently reject non-admin writes and reads of private inquiry data.

### 5.2 Admin layout

Use a consistent dashboard shell:
- Fixed or sticky left sidebar on desktop.
- Top bar with page title, admin profile and sign-out action.
- Main content area with responsive width.
- On mobile, sidebar becomes a drawer.
- Sidebar links: Overview, Properties, Inquiries, Customers and Settings.
- Active route state and clear hover/focus states.
- Avoid making the entire page horizontally scroll. Tables may have their own horizontal overflow on small screens.

### 5.3 Dashboard overview

Show live or query-derived metrics:
- Total published properties.
- Draft properties.
- Sold / rented / unavailable properties.
- New inquiries.
- In-progress inquiries.
- Recently added properties.
- Latest inquiries.

Metrics must be computed from Firestore data or maintained aggregates. Do not hardcode production dashboard counts.

### 5.4 Property management

#### Property form fields

**Core information**
- Property title (required).
- URL slug (generated from title; editable only if needed).
- Description (required).
- Listing purpose: sale or rent.
- Property type: apartment, house, villa, plot, commercial or other.
- Status: available, under offer, sold, rented or archived.
- Visibility: draft or published.
- Featured: true / false.

**Price**
- Amount (required, positive number).
- Currency (default INR).
- Price unit: total price, per month or other relevant unit.

**Location**
- City (required).
- Locality / area (required).
- State (default Maharashtra, editable).
- Postal code (optional).
- Public display address (required or optional based on business policy).
- Full private address should not be exposed publicly unless approved.

**Property specifications**
- Built-up area and unit.
- Bedrooms.
- Bathrooms.
- Balconies.
- Furnishing status.
- Parking.
- Floor / total floors (where relevant).
- Amenities (multi-select or tag input).

**Media**
- Cover image (required before publishing).
- Additional gallery images.
- Image alt text.
- Image order.

**Internal fields**
- Owner / agent reference (optional).
- Internal notes (admin only).

#### Property actions

- Create: validate and save a new record.
- Save draft: store incomplete but valid-enough draft data.
- Publish: require all public-required fields and a cover image.
- Edit: load current data into the form and update only intended fields.
- Archive: remove from public listings without deleting history.
- Delete: require a confirmation dialog; consider soft delete by default.
- Feature / unfeature: update featured state.

#### Image handling

Use Firebase Storage for image files and Firestore for their metadata and download URLs. Validate file type and size, show upload progress, support removing/reordering images, and handle failed uploads. Do not store large base64 image strings in Firestore.

### 5.5 Inquiry management

Inquiry list columns:
- Customer name.
- Phone / email.
- Related property.
- Submitted date.
- Status.
- Priority.
- Assigned staff member (optional).

Inquiry statuses:
- `new`
- `contacted`
- `follow_up`
- `closed`
- `spam`

Priority:
- `low`
- `normal`
- `high`

Admin actions:
- Search by customer, phone, email or property.
- Filter by status, priority and date range.
- Open full inquiry details.
- Update status and priority.
- Add internal notes.
- Record last contacted date.
- Archive or mark spam.
- Open email or phone action using `mailto:` / `tel:` links.

Status changes must update Firestore and show success or error feedback. Maintain timestamps and, if practical, a status history.

### 5.6 Customer management

For the MVP, customers can be derived from inquiry submissions rather than requiring a separate customer registration flow.

- Show name, email, phone and inquiry count.
- Link a customer to their inquiries.
- Avoid creating duplicate customer records where possible.
- Use normalized email / phone carefully; do not assume that two people sharing a phone number are the same person.
- Keep private customer information admin-only.

---

## 6. Firestore data model

Use a clear, predictable schema. Suggested collections:

### `properties/{propertyId}`

```js
{
  title: "Modern 3 BHK Apartment",
  slug: "modern-3-bhk-apartment",
  description: "A spacious apartment ...",
  purpose: "sale", // sale | rent
  propertyType: "apartment",
  status: "available", // available | under_offer | sold | rented | archived
  visibility: "published", // draft | published
  featured: true,

  price: {
    amount: 8500000,
    currency: "INR",
    unit: "total"
  },

  location: {
    city: "Pune",
    locality: "Baner",
    state: "Maharashtra",
    postalCode: "411045",
    displayAddress: "Baner, Pune"
  },

  specifications: {
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    area: 1450,
    areaUnit: "sqft",
    furnishing: "semi_furnished",
    parking: 1
  },

  amenities: ["Lift", "Security", "Gym"],
  images: [
    {
      url: "https://...",
      storagePath: "properties/propertyId/image1.jpg",
      alt: "Living room",
      order: 0
    }
  ],

  internalNotes: "",
  createdBy: "adminUid",
  updatedBy: "adminUid",
  createdAt: "Firestore Timestamp",
  updatedAt: "Firestore Timestamp",
  publishedAt: "Firestore Timestamp or null"
}
```

Use Firestore `Timestamp` values, not timestamp strings, in actual implementation. The example is illustrative.

### `inquiries/{inquiryId}`

```js
{
  propertyId: "propertyDocumentId",
  propertyTitleSnapshot: "Modern 3 BHK Apartment",
  customer: {
    name: "Example Customer",
    email: "customer@example.com",
    phone: "+91XXXXXXXXXX"
  },
  message: "I would like to know more.",
  preferredContactMethod: "phone",
  status: "new",
  priority: "normal",
  assignedTo: null,
  internalNotes: [],
  lastContactedAt: null,
  source: "property_detail",
  createdAt: "Firestore Timestamp",
  updatedAt: "Firestore Timestamp"
}
```

Store a property title snapshot so the inquiry remains understandable if the property is later renamed or archived. Do not store unnecessary sensitive data.

### `admins/{uid}` (only if not using custom claims)

```js
{
  displayName: "Administrator",
  email: "admin@example.com",
  role: "admin",
  active: true,
  createdAt: "Firestore Timestamp"
}
```

The admin allowlist must not be writable by public clients. Prefer Firebase custom claims set by a trusted Admin SDK environment. If using an `admins` collection, security rules must prevent users from granting themselves admin access.

### Optional `businessSettings/{documentId}`

Contains public business name, logo URL, phone, email, address, social links and opening hours. Keep private settings separate from public settings.

---

## 7. Firebase architecture and security

### Firebase services

- **Firebase Authentication:** admin sign-in.
- **Cloud Firestore:** property, inquiry, admin and settings data.
- **Firebase Storage:** property images and business media.
- **Firebase App Check:** reduce abuse of public Firebase endpoints.
- **Cloud Functions (recommended for production):** trusted inquiry submission, validation, notification and privileged operations where required.

### Security requirements

- Public users can read only published, publicly eligible properties.
- Public users cannot read inquiry documents.
- Public users cannot create or modify property documents.
- Public inquiry creation must be narrowly scoped and validated; a callable Cloud Function is preferable for production to reduce direct client abuse.
- Only authorized admins can read inquiries and perform admin operations.
- Only trusted server-side code can grant admin claims or modify the admin allowlist.
- Storage rules should restrict uploads to admins, validate content type and file size, and prevent public upload abuse.
- Never place Firebase service-account credentials or Admin SDK secrets in frontend environment variables.
- Firebase web configuration is not a service-account secret, but access must still be protected by security rules and App Check.
- Test rules with the Firebase Emulator Suite before production deployment.

A security-rules implementation is a development task and must be tested against the actual schema. Do not treat UI route protection as database security.

---

## 8. Recommended technology and dependencies

| Area | Technology | Responsibility |
|---|---|---|
| Build tool | Vite | Fast React development and production build |
| UI | React.js | Component-based frontend |
| Styling | Tailwind CSS | Responsive design system |
| Routing | React Router DOM | Public and admin routes |
| Backend database | Firebase Firestore | Listings and inquiries |
| Authentication | Firebase Auth | Admin login |
| Media | Firebase Storage | Property image uploads |
| Icons | Lucide React | Consistent interface icons |
| Forms | React Hook Form | Form state and validation |
| Schema validation | Zod | Reusable validation schemas |
| Notifications | Sonner or React Hot Toast | Toast feedback |
| Date formatting | date-fns | Human-readable dates |
| Charts | Recharts (optional) | Admin dashboard analytics |
| Deployment | Vercel | Frontend hosting |
| Quality | ESLint | Code quality checks |

Use current compatible package versions at implementation time. Avoid adding a library unless it solves a real need.

---

## 9. Proposed project folder structure

```text
estatepro/
├── public/
│   ├── favicon.svg
│   └── images/
│       └── placeholders/
│
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── router.jsx
│   │   └── routeGuards/
│   │       ├── AdminRoute.jsx
│   │       └── PublicOnlyRoute.jsx
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   └── ErrorState.jsx
│   │   ├── layout/
│   │   │   ├── PublicLayout.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── AdminSidebar.jsx
│   │   │   └── AdminTopbar.jsx
│   │   ├── property/
│   │   │   ├── PropertyCard.jsx
│   │   │   ├── PropertyGrid.jsx
│   │   │   ├── PropertyFilters.jsx
│   │   │   ├── PropertyGallery.jsx
│   │   │   └── PropertyFacts.jsx
│   │   └── inquiry/
│   │       ├── InquiryForm.jsx
│   │       └── InquiryStatusBadge.jsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── authService.js
│   │   │   ├── AuthProvider.jsx
│   │   │   └── useAuth.js
│   │   ├── properties/
│   │   │   ├── propertyService.js
│   │   │   ├── propertySchema.js
│   │   │   └── propertyUtils.js
│   │   ├── inquiries/
│   │   │   ├── inquiryService.js
│   │   │   ├── inquirySchema.js
│   │   │   └── inquiryUtils.js
│   │   └── customers/
│   │       └── customerService.js
│   │
│   ├── pages/
│   │   ├── public/
│   │   │   ├── HomePage.jsx
│   │   │   ├── PropertiesPage.jsx
│   │   │   ├── PropertyDetailsPage.jsx
│   │   │   ├── AboutPage.jsx
│   │   │   ├── ServicesPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   └── admin/
│   │       ├── AdminLoginPage.jsx
│   │       ├── DashboardPage.jsx
│   │       ├── AdminPropertiesPage.jsx
│   │       ├── AddPropertyPage.jsx
│   │       ├── EditPropertyPage.jsx
│   │       ├── AdminInquiriesPage.jsx
│   │       ├── InquiryDetailsPage.jsx
│   │       ├── AdminCustomersPage.jsx
│   │       └── AdminSettingsPage.jsx
│   │
│   ├── hooks/
│   │   ├── useProperties.js
│   │   └── useInquiries.js
│   │
│   ├── lib/
│   │   ├── firebase.js
│   │   └── constants.js
│   │
│   ├── utils/
│   │   ├── formatCurrency.js
│   │   ├── formatDate.js
│   │   └── validators.js
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   └── main.jsx
│
├── firebase/
│   ├── firestore.rules
│   ├── storage.rules
│   └── firestore.indexes.json
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── PRD.md
```

Keep page components focused on page composition. Put Firestore reads and writes in service files, shared UI in components, and reusable business logic in hooks or utilities.

---

## 10. UI/UX design system

### Design direction

**Style:** premium, modern, minimal and trustworthy. The interface should feel like a professional property brand rather than a generic admin template.

### Typography

Recommended pairing:
- **Primary:** Inter — clean, compact and highly readable for navigation, forms, tables and dashboard data.
- **Display:** Manrope — refined geometric headings for hero titles and property section headings.

Use Google Fonts or self-hosted font files. Keep weights limited to 400, 500, 600 and 700 to avoid unnecessary font loading. If one family is preferred for simplicity, use Inter throughout.

### Suggested color tokens

| Token | Suggested value | Usage |
|---|---|---|
| Primary | `#173F35` | Brand green, primary actions |
| Primary hover | `#102F28` | Hover / pressed state |
| Accent | `#C7A66A` | Premium highlights |
| Page background | `#F7F8F6` | Main background |
| Surface | `#FFFFFF` | Cards and panels |
| Text | `#18221F` | Primary text |
| Muted text | `#68736E` | Secondary text |
| Border | `#E5E9E6` | Dividers and outlines |
| Success | `#21845B` | Successful state |
| Warning | `#B7791F` | Pending / warning |
| Danger | `#C24141` | Destructive / error |

Maintain accessible contrast. Do not use color alone to communicate statuses.

### Spacing and components

- Use a consistent 4px spacing scale.
- Use a centered content container with a maximum width around 1200–1280px.
- Use 12–16px card radii; avoid excessive rounded pills everywhere.
- Use subtle borders and restrained shadows.
- Property cards should have consistent image ratios and aligned content.
- Buttons should have clear primary, secondary and destructive variants.
- Forms should have visible labels, helpful validation and adequate touch targets.
- Use skeletons for loading property cards and dashboard tables.
- Provide empty states with a useful next action.
- Add keyboard focus indicators and accessible labels.

### Responsive behavior

- Mobile first.
- Header navigation collapses to a menu.
- Property grid: 1 column on small mobile, 2 on tablet, 3 on desktop where space allows.
- Admin sidebar becomes a drawer on mobile.
- Forms use one column on mobile and grouped two-column layouts on wide screens.
- Tables remain usable with responsive horizontal scrolling or a mobile card presentation.

### UX quality requirements

- Avoid dead buttons and placeholder links in the completed MVP.
- Show loading, success, empty and error states for all asynchronous operations.
- Confirm destructive actions.
- Preserve filters in URL query parameters where useful.
- Use descriptive page titles and accessible form labels.
- Ensure every important task can be completed with keyboard navigation.
- Do not show unpublished or archived properties to public visitors.

---

## 11. Key user journeys

### Journey A: Visitor finds a property

1. Visitor opens the home page.
2. Visitor searches by location or selects a property category.
3. App navigates to the properties page with filters applied.
4. Visitor opens a property card.
5. Visitor reviews images, facts, price and description.
6. Visitor submits an inquiry.
7. App validates the form and stores the inquiry through the approved submission path.
8. Visitor sees a confirmation message.

### Journey B: Admin publishes a property

1. Admin opens `/admin/login`.
2. Firebase Authentication signs in the admin.
3. App verifies admin authorization.
4. Admin opens Properties and selects Add Property.
5. Admin fills in details and uploads images.
6. Admin saves as draft or selects Publish.
7. App validates required fields and uploads media to Firebase Storage.
8. App writes the property document to Firestore.
9. The property appears in the public catalogue if published and eligible.

### Journey C: Admin processes an inquiry

1. Admin opens the dashboard.
2. Admin sees new inquiry count and recent inquiries.
3. Admin opens the inquiry list.
4. Admin filters to New inquiries.
5. Admin opens an inquiry and contacts the customer.
6. Admin updates status to Contacted or Follow-up.
7. Admin adds an internal note and saves.
8. Firestore stores the updated record and timestamps.

---

## 12. Functional acceptance criteria

### Public website

- [ ] All public routes load and navigate correctly.
- [ ] Navigation works on desktop and mobile.
- [ ] Home page displays real Firestore featured listings.
- [ ] Property catalogue only displays published, eligible listings.
- [ ] Search and filters work together and can be cleared.
- [ ] Property details load using the route ID.
- [ ] Invalid or missing property IDs show a not-found state.
- [ ] Share works with native share or clipboard fallback.
- [ ] Inquiry form validates required fields.
- [ ] Successful inquiry submission is saved and confirmed.
- [ ] Public users cannot read other inquiries or write property data.

### Admin

- [ ] Unauthenticated users cannot access admin pages.
- [ ] Authenticated non-admin users are denied by security rules.
- [ ] Admin can create and edit properties.
- [ ] Admin can save drafts and publish valid listings.
- [ ] Admin can upload, remove and reorder property images.
- [ ] Admin can archive and safely delete listings.
- [ ] Admin can search and filter inquiries.
- [ ] Admin can update inquiry status and priority.
- [ ] Admin can add internal notes.
- [ ] Dashboard counts reflect actual Firestore records.
- [ ] Sign-out ends the admin session.

### Quality

- [ ] Responsive at common mobile, tablet and desktop widths.
- [ ] No major console errors.
- [ ] Loading, empty and failure states are present.
- [ ] Forms and dialogs are keyboard accessible.
- [ ] Firestore and Storage rules are tested in the Emulator Suite.
- [ ] Production environment variables are configured securely.

---

## 13. Development phases

### Phase 1 — Project foundation
- Create Vite React project.
- Configure Tailwind CSS.
- Install routing, icons, form and validation packages.
- Set up fonts, color tokens and base styles.
- Create public and admin layouts.
- Configure Firebase project and environment variables.

**Deliverable:** application shell with working routes and responsive navigation.

### Phase 2 — Public website UI
- Build home page.
- Build properties catalogue and filters.
- Build property detail page and gallery.
- Build about, services and contact pages.
- Add loading, empty and error states.

**Deliverable:** complete public experience using temporary mock data.

### Phase 3 — Firebase integration
- Connect Firestore and Storage.
- Implement property service functions.
- Replace mock listings with Firestore data.
- Implement image uploads and metadata.
- Add Firestore indexes as required.

**Deliverable:** live property data and media management.

### Phase 4 — Admin authentication and property management
- Configure Firebase Authentication.
- Implement admin authorization and protected routes.
- Build dashboard.
- Build add/edit property forms.
- Implement draft, publish, archive and delete actions.

**Deliverable:** secure property administration.

### Phase 5 — Inquiry and customer management
- Build inquiry form submission path.
- Build admin inquiry list and details.
- Implement status, priority and internal notes.
- Build customer view from inquiry records.

**Deliverable:** end-to-end customer inquiry workflow.

### Phase 6 — Security, testing and deployment
- Write and test Firestore and Storage rules.
- Add App Check and production inquiry abuse protections.
- Test all user journeys and responsive breakpoints.
- Configure Vercel deployment and Firebase production settings.
- Document admin provisioning and environment setup.

**Deliverable:** production-ready MVP.

---

## 14. Environment configuration

Create `.env.local` for local development and never commit it. Example:

```env
VITE_FIREBASE_API_KEY=your_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Add `.env.local` to `.gitignore`. Commit `.env.example` with placeholder values only. Firebase client configuration is intended for browser use, but it does not replace database and storage security rules. Never put service-account JSON or private server credentials in Vite variables.

---

## 15. Important implementation decisions

1. **No public admin registration.** Admin identities must be provisioned by a trusted owner.
2. **Firestore is the source of truth.** Do not maintain separate hardcoded property arrays in production pages.
3. **Storage holds image files.** Firestore stores image URLs and storage paths.
4. **Draft and published states are distinct.** A draft must never leak to the public catalogue.
5. **Archive before delete.** Prefer archive for normal business operations; deletion requires confirmation.
6. **Inquiry privacy is essential.** Customers cannot read inquiries; admins can.
7. **Use URL-driven filters.** Property search links should be shareable and browser navigation should work.
8. **Use service modules.** Components should not contain scattered direct Firestore calls.
9. **Use real content.** Do not publish fabricated testimonials, office addresses, awards or property claims.
10. **Build in phases.** Complete and test one feature before starting the next.

---

## 16. MVP completion definition

EstatePro MVP is complete when:

- A visitor can browse and filter published properties.
- A visitor can open a property detail page and share its URL.
- A visitor can submit a property-specific or general inquiry.
- An authorized admin can securely sign in.
- An admin can create, edit, publish, archive and manage property listings.
- An admin can view and process inquiries.
- All property and inquiry information persists in Firebase.
- Public and admin experiences are responsive and usable.
- Firebase security rules prevent unauthorized access.
- The app is deployed and its environment configuration is documented.

**Final product outcome:** a real-estate business website connected to a secure admin management system, not merely a collection of static pages.
