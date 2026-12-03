# Learn Beyond Books — Current Website Status

**Last updated:** December 3, 2026  
**Project name:** Learn Beyond Books  
**Previous name:** Brain Hacks Math  
**Goal:** A combined maths and science learning platform with digital learning products.

## 1. Technology Stack

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Lucide React
- JavaScript ES modules
- Hand-drawn visual design system

## 2. Main Commands

- `npm run dev` — start the development server
- `npm run build` — generate the production build
- `npm run lint` — run Oxlint checks
- `npm run preview` — preview the production build

## 3. Important Files

### Application

- `src/main.jsx` — React entry point.
- `src/App.jsx` — Shared layout and route registration.
- `src/index.css` — Global styles and design tokens.
- `index.html` — Base HTML metadata and React mount point.
- `vite.config.js` — Vite and React/Tailwind configuration.

### Shared Components

- `src/components/Navbar.jsx` — Responsive navigation with a single prominent Purchase button.
- `src/components/Footer.jsx` — Learn, Store and Read links plus legal page links.
- `src/components/SEO.jsx` — Page title, description, canonical URL, Open Graph and Twitter card metadata.
- `src/components/ScrollReveal.jsx` — Page reveal behaviour.
- `src/components/YouTubeVideo.jsx` — YouTube embed component.
- `src/components/ui/Badge.jsx` — Badge UI.
- `src/components/ui/Button.jsx` — Shared link/button component.
- `src/components/ui/Card.jsx` — Hand-drawn card component.

### Pages

- `src/pages/Home.jsx` — Landing page, maths series, Science Spotlight, resources and blog previews.
- `src/pages/Tricks.jsx` — Maths trick series index.
- `src/pages/TrickDetail.jsx` — Detailed maths trick lessons.
- `src/pages/Science.jsx` — Physics, Chemistry and Biology catalogue.
- `src/pages/Cheatsheets.jsx` — Cheatsheet catalogue.
- `src/pages/HandwrittenPdfs.jsx` — Handwritten PDF catalogue.
- `src/pages/Blog.jsx` — Blog article index.
- `src/pages/BlogPost.jsx` — Individual blog article.
- `src/pages/Purchase.jsx` — Digital product catalogue with category filtering.
- `src/pages/ProductDetail.jsx` — Individual product information and Razorpay checkout UI.
- `src/pages/About.jsx` — About the website.
- `src/pages/Contact.jsx` — Contact information.
- `src/pages/Privacy.jsx` — Privacy and payment-data disclosure.
- `src/pages/Terms.jsx` — Terms of use and digital-purchase terms.
- `src/pages/RefundPolicy.jsx` — Digital product refund policy.
- `src/pages/NotFound.jsx` — 404 fallback.

The old `src/pages/Quiz.jsx` file is removed and no `/quiz` route is registered.

### Data

- `src/data/tricks.js` — Maths categories and detailed trick content.
- `src/data/science.js` — Introductory Physics, Chemistry and Biology topics.
- `src/data/products.js` — Product catalogue and product detail content.
- `src/data/blog.js` — Blog articles and related links.
- `src/data/resources.js` — Cheatsheet and handwritten PDF references.

### Secure Payment and Delivery Files

- `api/create-order.js` — Creates a Razorpay order from a server-validated product slug.
- `api/verify-payment.js` — Verifies Razorpay signatures and creates a signed download token.
- `api/download.js` — Serves private files only for valid, unexpired download tokens.
- `api/README.md` — API implementation notes.
- `private-products/` — Intended location for paid digital files outside `public/`.
- `private-products/README.md` — Private-file handling instructions.
- `.env.example` — Server environment variable template.

### Hosting and SEO Files

- `public/sitemap.xml` — Search engine sitemap.
- `public/robots.txt` — Crawling rules and sitemap location.
- `public/_redirects` — Netlify SPA fallback.
- `netlify.toml` — Netlify routing configuration.
- `vercel.json` — Vercel SPA and API rewrites.
- `.gitignore` — Excludes `.env` files and private-product contents.

## 4. Pages and Their Purpose

### `/`

Landing page for the Learn Beyond Books brand. Includes the hero, maths series, Science Spotlight, cheatsheet preview, handwritten PDF preview and blog preview.

### `/tricks`

Lists maths series and tricks.

Current series:

- Multiplication Mastery
- Squares & Cubes
- Fast Arithmetic
- Exam Maths

### `/tricks/:category/:trick`

Displays detailed instructions for one maths trick: summary, steps, examples, extensions, mistakes and FAQs.

### `/science`

Displays introductory science categories:

- Physics
- Chemistry
- Biology

### `/cheatsheets`

Displays quick-reference maths resources.

### `/handwritten-pdfs`

Displays handwritten PDF resources.

### `/blog`

Displays article cards and links to full blog posts.

### `/blog/:slug`

Displays an individual article.

### `/purchase`

Digital product catalogue with category filters and product cover, price and badge information.

### `/purchase/:slug`

Displays product details and supports Razorpay checkout plus a verified download link.

Examples:

- `/purchase/mental-maths-workbook`
- `/purchase/science-concept-notes`
- `/purchase/exam-maths-speed-kit`
- `/purchase/study-planner-pack`

### `/about`

Explains the purpose and learning approach of Learn Beyond Books.

### `/contact`

Provides the public contact email and feedback information.

### `/privacy`

Explains information handling, cookies and payment/download data.

### `/terms`

Defines educational content, acceptable use, accuracy and digital-purchase terms.

### `/refund-policy`

Defines digital product replacement/refund rules.

### `*`

Displays the custom 404 page.

## 5. Routes

| Route | Page | Status |
|---|---|---|
| `/` | Home | Active |
| `/tricks` | Maths catalogue | Active |
| `/tricks/:category/:trick` | Maths trick detail | Active |
| `/science` | Science catalogue | Active |
| `/cheatsheets` | Cheatsheets | Active |
| `/handwritten-pdfs` | Handwritten PDFs | Active |
| `/blog` | Blog index | Active |
| `/blog/:slug` | Blog detail | Active |
| `/purchase` | Product catalogue | Active |
| `/purchase/:slug` | Product detail | Active |
| `/about` | About | Active |
| `/contact` | Contact | Active |
| `/privacy` | Privacy | Active |
| `/terms` | Terms | Active |
| `/refund-policy` | Refund policy | Active |
| `*` | Not Found | Active |
| `/quiz` | Quiz | Removed; no route |

Server endpoints:

| Endpoint | Purpose |
|---|---|
| `POST /api/create-order` | Create a Razorpay order |
| `POST /api/verify-payment` | Verify payment signature and issue download token |
| `GET /api/download/:token` | Download a private paid file using an expiring token |

## 6. Current Features

- Learn Beyond Books branding.
- Maths and Science subject areas.
- One prominent Purchase button in the navbar.
- Hand-drawn notebook visual style.
- Responsive cards and mobile navigation.
- Detailed maths trick content.
- Introductory Physics, Chemistry and Biology content.
- Science Spotlight on the home page.
- Cheatsheet and handwritten-PDF catalogue sections.
- Blog catalogue and article pages.
- Digital product catalogue with category filtering.
- Individual product detail pages.
- Razorpay checkout UI.
- Payment signature verification scaffolding.
- Expiring signed download links.
- Refund, Privacy and Terms pages.
- Canonical, Open Graph and Twitter card metadata.
- XML sitemap and robots sitemap reference.
- Vercel and Netlify SPA fallback routing.
- Normal browser copy, right-click, drag and keyboard behavior.
- Custom 404 page.

## 7. Product Data Structure

Each product in `src/data/products.js` can contain:

- `slug`
- `title`
- `category`
- `price`
- `originalPrice`
- `format`
- `pages`
- `image`
- `badge`
- `accent`
- `shortDescription`
- `description`
- `highlights`
- `includes`
- `suitableFor`

Original prices are currently `null` until real MRP values are confirmed. Strikethrough prices are only displayed when `originalPrice` is a genuine value higher than `price`.

## 8. Payment and Private Delivery Status

The Razorpay implementation is structurally complete but requires deployment configuration.

Required server environment variables:

- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `DOWNLOAD_TOKEN_SECRET`
- `APP_URL` when required by hosting configuration

Before live sales:

1. Configure Razorpay API credentials on the server.
2. Add real paid PDFs or ZIP files to `private-products/`.
3. Deploy `api/` serverless functions.
4. Never place paid files or secrets in `public/` or Git.
5. Test order creation and payment in Razorpay test mode.
6. Test signature verification and private downloads.
7. Configure email/payment-reconciliation handling if needed.

Download tokens currently expire after 30 minutes.

## 9. SEO and SPA Hosting Status

- Dynamic SEO metadata updates page title, description, canonical URL and social preview fields.
- Product pages provide product cover images for social previews.
- `public/sitemap.xml` contains public pages and products.
- `public/robots.txt` references the sitemap.
- Vercel rewrite rules support direct dynamic-route refreshes.
- Netlify redirect rules support direct dynamic-route refreshes.

The production domain in sitemap and robots files must match the actual live domain before launch.

## 10. Known Remaining Work

- Upload real product cover images.
- Upload actual paid PDF/ZIP files into `private-products/`.
- Configure live Razorpay credentials and serverless hosting.
- Add real order records and fulfilment history.
- Add email delivery or account-based download history if required.
- Replace introductory Science topics with full lesson pages.
- Add topic-level Science routes and detailed content.
- Expand cheatsheets and handwritten PDFs.
- Replace placeholder resource cards with real assets.
- Add automated tests for routes, products and payment verification.
- Complete mobile visual testing across devices.
- Complete accessibility testing with keyboard and screen readers.
- Add analytics and advertising only after privacy-compliant consent configuration.
- Update the sitemap as new blog posts and product URLs are added.

## 11. Validation Status

Latest validation completed successfully:

- `npm run lint` — passed with no reported lint warnings.
- `npm run build` — passed.
- Latest build transformed 1885 modules.
- Production assets were generated in `dist/`.

This document should be updated after major route, payment, file-security, content or deployment changes.
