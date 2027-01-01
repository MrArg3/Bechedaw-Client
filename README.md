# 🛍️ Bechedaw — Community Buy & Sell Marketplace

A modern, community-driven marketplace in Bangladesh, built to make buying and selling pre-loved products simple, accessible, and secure.

Bechedaw connects buyers and sellers through a moderated marketplace where users can discover products, manage listings, complete secure payments, and track transactions.

This repository contains the **Next.js frontend application**, integrated with a separately deployed backend API.

## 🌐 About the Website

Bechedaw is a full-featured second-hand marketplace designed for buyers and sellers in Bangladesh.

### Main user journeys

- **Browse and search:** Visitors can explore featured listings, categories, listing details, and search results.
- **Buy:** Registered users can add products to a wishlist, place orders, complete Stripe Checkout, and review completed purchases.
- **Sell:** Users can apply to become sellers, submit listing details and images, create listings, and manage sales after admin approval.
- **Administer:** Administrators can manage users, seller applications, listings, categories, orders, transactions, and reviews.
- **Get assistance:** Authenticated users can use the AI shopping assistant to describe what they need and receive relevant listing suggestions.

The marketplace includes role-based buyer, seller, and administrator dashboards. Listing and seller moderation are represented in the frontend through approval, status, and management workflows.

## 🧱 Technology and Code Used

### Frontend stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Page routing, layouts, server/client rendering, metadata, and production builds |
| React 19 | Interactive components and client-side application state |
| TypeScript 5 | Static typing and safer component/API code |
| Tailwind CSS 4 | Responsive styling and utility-based UI design |
| ESLint | Static code quality and framework checks |
| Stripe.js / Stripe Checkout | Redirect-based secure payment experience |
| REST API with `fetch` | Communication with the separate backend |

### Application structure

```text
src/
  app/                  Routes and page-level features
    dashboard/
      admin/            Administrator pages
      seller/           Seller pages
      user/             Buyer pages
    listings/           Listing browsing and details
    checkout/           Stripe success and cancellation pages
  components/           Reusable marketplace, dashboard, form, and UI components
  lib/
    api.ts              API URL configuration, request helper, session storage, and payment verification
    auth.tsx            Authentication context, user state, login/register/logout, and role helpers
public/                 Static public assets
```

### Important implementation choices

- **API-first frontend:** The client communicates with a separate backend and does not contain the database or business API implementation.
- **Central request helper:** [src/lib/api.ts](src/lib/api.ts) builds API URLs, adds bearer authentication, unwraps API payloads, handles request errors, and provides payment verification.
- **Context-based authentication:** [src/lib/auth.tsx](src/lib/auth.tsx) manages the current user and exposes login, registration, logout, and session refresh actions.
- **Role-based dashboards:** Buyer, seller, and administrator views are separated under `src/app/dashboard/`, with shared dashboard navigation and route guards.
- **Reusable components:** Forms, cards, dashboard shells, navigation, notifications, assistant UI, and common controls are divided into reusable components.
- **Responsive interface:** Tailwind CSS utility classes support desktop and mobile layouts.
- **Browser storage:** The JWT and cached user are stored in `localStorage`; protected backend operations should always re-check authorization on the server.
- **Server-side payment verification:** The frontend sends Stripe session details to the backend, rather than trusting a browser-side payment response.
- **Optional image upload:** Image files can be uploaded through ImgBB when the optional public ImgBB key is configured.

## 🚀 Making the Project More Professional

The project already has a useful feature set and a clear frontend/backend separation. The following improvements would make it more production-ready and easier to maintain:

### High priority

1. **Add automated tests**
   - Use React Testing Library or Vitest for components and user flows.
   - Add Playwright tests for login, browsing, wishlist, checkout redirect, and dashboard access.
   - Test role guards and API error handling.

2. **Add a CI/CD pipeline**
   - Run lint, type checking, tests, and production builds on every pull request.
   - Add preview deployments for pull requests and protected production deployments.

3. **Improve environment validation**
   - Validate required public variables at startup or build time.
   - Fail clearly when `NEXT_PUBLIC_API_URL` or required payment settings are missing.
   - Avoid silently falling back to a localhost API in a production build.

4. **Strengthen security practices**
   - Keep Stripe, database, and other private credentials only on the backend.
   - Use secure, HTTP-only, SameSite cookies for authentication if the backend supports it instead of long-lived tokens in `localStorage`.
   - Add CSP, security headers, request rate limiting, and backend input validation.
   - Review all protected API endpoints and authorize actions again on the backend.

5. **Improve API reliability**
   - Use typed API response models instead of broad `any` types.
   - Add centralized request cancellation, retry rules for transient failures, and clearer timeout handling.
   - Standardize API error codes and response structures.

### Code quality and maintainability

- Remove unused or overly broad `any` types and enable stricter TypeScript checks.
- Separate API services by domain, such as auth, listings, orders, and users.
- Extract repeated dashboard and form logic into shared hooks/utilities.
- Add consistent loading, error, empty, and permission components.
- Document major component props and complex payment/auth flows.
- Add Storybook or a small component documentation page for reusable UI.
- Format code consistently with Prettier or an equivalent formatter.

### User experience

- Add skeletons or meaningful loading states everywhere data is fetched.
- Improve form validation with inline messages and accessible labels.
- Add confirmation dialogs for destructive actions such as deleting listings or reviews.
- Improve mobile navigation and dashboard usability.
- Add pagination/search state persistence and more useful empty states.
- Add a consistent accessibility pass: keyboard navigation, focus states, color contrast, ARIA attributes, image alternative text, and screen-reader testing.

### Performance and SEO

- Optimize remote images and avoid unnecessary unoptimized images.
- Inspect bundle size and lazy-load large or rarely used components.
- Add stronger metadata, Open Graph images, structured data, and canonical URLs for listing and category pages.
- Cache appropriate public API responses and avoid repeated requests.
- Add a production performance and Core Web Vitals review.

### Operations and monitoring

- Add structured application logging and error monitoring.
- Track failed API requests and Stripe verification failures.
- Add uptime monitoring for both frontend and backend.
- Document backup, rollback, incident-response, and support processes.
- Add release versioning and a changelog.

### Product and marketplace trust

- Add a clear moderation policy and seller verification process.
- Add fraud prevention, reporting/blocking tools, dispute handling, and an order-resolution workflow.
- Consider delivery tracking and seller/buyer rating rules.
- Add legal pages such as privacy, terms, refund policy, seller policy, and cookie consent where required.

The most valuable next steps would be tests and CI, stronger authentication security, typed API models, and reliable monitoring—followed by an accessibility and performance review.

## 🌐 Live Demo

| Resource | Link |
|---|---|
| 🌍 Live Website | [Bechedaw.com](https://bechedaw-oldmart.vercel.app/) |
| ⚡ Backend API | [Bechedaw API](https://bechedaw-oldmart-api.vercel.app/) |
| 💻 Backend Repository | [GitHub Repository](https://github.com/MrArg3/Bechedaw-Server) |

## 🔑 Environment Variables

Create a `.env.local` file in your project root.

```env
NEXT_PUBLIC_API_URL=https://bechedaw-oldmart-api.vercel.app/api
NEXT_PUBLIC_SERVER_URL=https://bechedaw-oldmart-api.vercel.app
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_replace_me
NEXT_PUBLIC_IMGBB_API_KEY=
```

**Configuration notes:**
- `NEXT_PUBLIC_API_URL` points to the deployed backend API.
- `NEXT_PUBLIC_SERVER_URL` specifies the backend origin.
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is required for Stripe Checkout.
- `NEXT_PUBLIC_IMGBB_API_KEY` is optional for image uploads.

The frontend uses `NEXT_PUBLIC_API_URL` as its primary API configuration.

## 🚀 Deployment

Bechedaw is deployed using Vercel.

### Production URLs

- **Frontend:** https://bechedaw-oldmart.vercel.app/
- **Backend:** https://bechedaw-oldmart-api.vercel.app/

### Deployment Checklist

1. Configure production environment variables.
2. Set the production backend API URL.
3. Configure backend CORS to allow the frontend domain.
4. Configure Stripe success and cancellation redirect URLs.
5. Deploy the frontend application.
6. Verify authentication, listings, dashboards, and payment workflows.

**Note:** Never expose Stripe secret keys or other private credentials through `NEXT_PUBLIC_*` environment variables.

---

## 👨‍💻 Developer

**Bechedaw — Community Buy & Sell Marketplace**

Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS.

**Explore. Buy. Sell. Reuse. ♻️**