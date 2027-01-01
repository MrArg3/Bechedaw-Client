# 🛍️ Bechedaw — Community Buy & Sell Marketplace

A modern, community-driven marketplace in Bangladesh, built to make buying and selling pre-loved products simple, accessible, and secure.

Bechedaw connects buyers and sellers through a moderated marketplace where users can discover products, manage listings, complete secure payments, and track their transactions.

This repository contains the **Next.js frontend application**, integrated with a separate Bechedaw backend API to power the complete marketplace experience.

---

## 🌐 Live Demo

| Resource | Link |
|---|---|
| 🌍 Live Website | [Bechedaw.com](https://bechedaw-oldmart.vercel.app/) |
| ⚡ Backend API | [Bechedaw API](https://bechedaw-oldmart-api.vercel.app/) |
| 💻 Backend Repository | [GitHub Repository](https://github.com/MrArg3/Bechedaw-Server) |

---

## 🔑 Environment Variables

Create a `.env.local` file in your project root.

```env
NEXT_PUBLIC_API_URL=https://bechedaw-oldmart-api.vercel.app/api
NEXT_PUBLIC_SERVER_URL=https://bechedaw-oldmart-api.vercel.app
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_replace_me
NEXT_PUBLIC_IMGBB_API_KEY=
```

### Configuration Notes

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Production backend API endpoint. |
| `NEXT_PUBLIC_SERVER_URL` | Backend server origin. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key for checkout. |
| `NEXT_PUBLIC_IMGBB_API_KEY` | Optional ImgBB image upload integration. |

**Note:** `NEXT_PUBLIC_API_URL` takes precedence over `NEXT_PUBLIC_SERVER_URL` when configuring API communication.

---

## ✨ Key Features

### 🛒 Marketplace & Shopping
- Browse approved pre-loved product listings.
- Search products and explore categories.
- View detailed product information.
- Filter, sort, and paginate marketplace listings.
- Add products to a personal wishlist.

### 👤 Buyer Experience
- Secure registration and login with JWT authentication.
- Manage personal profiles.
- Track order history and payment status.
- Submit and manage product reviews.
- Receive marketplace notifications.

### 🏪 Seller Management
- Apply to become an authorized seller.
- Submit seller applications with document details.
- Create, edit, and manage product listings.
- Track listing moderation and approval status.
- Manage sales, purchases, and seller activities.

### 🛡️ Administration
- Dedicated admin dashboard.
- Manage users and seller applications.
- Review and moderate product listings.
- Manage marketplace categories.
- Monitor orders and transactions.
- Manage customer reviews.

### 💳 Payments & Additional Features
- Stripe Checkout integration.
- Server-side payment verification.
- Role-based dashboard navigation.
- AI-powered shopping assistant for authenticated users.
- Optional ImgBB image uploads.
- Responsive interface with loading, error, empty, and toast states.

---

## 🚀 Technology Stack

| Technology | Purpose |
|---|---|
| ▲ Next.js 16 | Frontend framework |
| ⚛️ React 19 | UI development |
| 🔷 TypeScript 5 | Type safety |
| 🎨 Tailwind CSS 4 | Styling and responsive design |
| 💳 Stripe.js | Payment integration |
| 🔌 REST API | Backend communication |
| 🌐 Fetch API | HTTP requests |
| 🧹 ESLint 10 | Code quality |

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── dashboard/
│   │   ├── admin/          # Admin dashboard
│   │   ├── seller/         # Seller dashboard
│   │   └── user/           # Buyer dashboard
│   ├── listings/            # Product browsing and details
│   ├── checkout/            # Stripe checkout handling
│   ├── login/               # Authentication
│   └── register/
│
├── components/              # Reusable UI and dashboard components
│
├── lib/
│   ├── api.ts               # API requests and session helpers
│   └── auth.tsx             # Authentication context and role helpers
│
public/                      # Static assets
```

---

## ⚙️ Getting Started

Follow these instructions to run Bechedaw locally.

### 📋 Prerequisites

Make sure you have installed:

- Node.js 20 or newer
- npm
- A running Bechedaw backend API
- A Stripe account (for payment testing)
- An ImgBB API key (optional, for image uploads)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/MrArg3/Bechedaw-Client.git
cd Bechedaw-Client
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env.local` file in the project root and configure the environment variables listed above.

For local development, use:

```env
NEXT_PUBLIC_API_URL=http://localhost:7000/api
NEXT_PUBLIC_SERVER_URL=http://localhost:7000
```

### 4️⃣ Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

**http://localhost:3000**

---

## 🔌 Backend API Integration

Bechedaw communicates with a separate backend API to handle authentication, marketplace operations, payments, notifications, and other application services.

### API Endpoints

| Endpoint | Responsibility |
|---|---|
| `/auth/*` | Registration, login, profile, and session verification |
| `/listings/*` | Product listing operations |
| `/categories` | Category management |
| `/orders/*` | Orders, checkout, and payment verification |
| `/users/*` | User information and wishlist |
| `/users/wishlist/*` | Wishlist management |
| `/seller-applications/*` | Seller applications and reviews |
| `/reviews/*` | Product reviews |
| `/dashboard/*` | Role-specific dashboard data |
| `/notifications/*` | Notifications and read status |
| `/ai/chat` | AI shopping assistant |
| `/contact` | Contact form submissions |

**Important:**
- The backend API is maintained separately.
- Configure backend CORS to allow requests from the frontend origin.
- Authentication requests use bearer tokens stored in browser `localStorage`.

**Backend Repository:** [Bechedaw Server](https://github.com/MrArg3/Bechedaw-Server)

---

## 🔐 Authentication & Authorization

Bechedaw uses JWT-based authentication to manage user sessions.

### Authentication Workflow

1. Users register or log in through the frontend.
2. The backend returns a JWT token and user information.
3. The frontend stores the session in browser `localStorage`.
4. Authenticated API requests include the bearer token.
5. `/auth/me` verifies and refreshes the current user session.

### Browser Storage

| Key | Description |
|---|---|
| `bechedaw_token` | Authentication token |
| `bechedaw_user` | Cached user information |

### Authorization & Security

- Role-based dashboards for buyers, sellers, and administrators.
- Client-side route guards for dashboard navigation.
- Explicit `401` session verification responses clear the local session.
- Network and server errors do not automatically remove a valid cached session.

**Security Notice:** Client-side route guards are not a security boundary. The backend must independently verify authentication, permissions, and ownership for every protected operation.

---

## 💳 Stripe Payment Integration

Bechedaw integrates Stripe Checkout to provide a secure payment experience.

### Payment Workflow

1. The frontend initiates a checkout request through the backend.
2. The backend creates a Stripe Checkout Session.
3. The frontend redirects the buyer to Stripe Checkout.
4. Stripe redirects the buyer to the success or cancellation page.
5. The success page requests payment verification through `/orders/verify-payment`.
6. The backend verifies the Stripe session before the frontend displays the confirmed payment status.

### Checkout Routes

| Route | Purpose |
|---|---|
| `/checkout/success` | Payment verification and success handling |
| `/checkout/cancelled` | Cancelled checkout handling |

**Security Notice:** Stripe secret keys, Checkout Session creation, and payment verification must remain on the backend. Never expose secret credentials through frontend environment variables.

---

## 🖼️ Image Upload Integration

Bechedaw supports image URLs for product listings, user profiles, and seller applications.

Optional ImgBB integration allows users to upload image files directly.

Configure:

```env
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Without an ImgBB API key, users can still provide image URLs.

**Security Notice:** Never expose private image-storage credentials through `NEXT_PUBLIC_*` environment variables.

---

## 📍 Main Application Routes

| Route | Description |
|---|---|
| `/` | Marketplace homepage |
| `/listings` | Product browsing, filtering, and pagination |
| `/listings/[id]` | Product details, wishlist, and checkout |
| `/categories` | Marketplace categories |
| `/about` | About Bechedaw |
| `/contact` | Contact form |
| `/login` | User login |
| `/register` | User registration |
| `/become-seller` | Seller application |
| `/dashboard/user` | Buyer dashboard |
| `/dashboard/seller` | Seller dashboard |
| `/dashboard/admin` | Admin dashboard |
| `/checkout/success` | Payment success and verification |
| `/checkout/cancelled` | Checkout cancellation |

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

### Production Build Check

```bash
npm run lint
npm run build
npm run start
```

---

## 🚀 Deployment

Bechedaw is deployed using **Vercel**.

### Production URLs

| Application | URL |
|---|---|
| 🌍 Frontend | [bechedaw-oldmart.vercel.app](https://bechedaw-oldmart.vercel.app/) |
| ⚡ Backend | [bechedaw-oldmart-api.vercel.app](https://bechedaw-oldmart-api.vercel.app/) |

### Deployment Checklist

1. Configure production environment variables.
2. Set the correct production backend API URL.
3. Configure backend CORS to allow the frontend domain.
4. Configure Stripe success and cancellation redirect URLs.
5. Deploy the Next.js application.
6. Verify authentication, listings, dashboards, and payment workflows.
7. Check API communication and error handling.

**Important:** All `NEXT_PUBLIC_*` variables are exposed to browser-side code. Never store private credentials or secret API keys in them.

---

## 🧰 Development Notes

- API helpers and shared types are centralized in `src/lib/api.ts`.
- Authentication state and role helpers are maintained in `src/lib/auth.tsx`.
- Dashboard navigation and route guards are implemented in `src/components/DashboardShell.tsx`.
- Shared toast and form utilities handle application errors.
- API responses may contain direct payloads or payloads wrapped inside `data`.
- The API helper unwraps `data` and preserves pagination information attached to array responses.

---

## 🔧 Troubleshooting

### Listings or Dashboard Data Not Loading

- Ensure the backend server is running.
- Verify `NEXT_PUBLIC_API_URL`.
- Check browser developer tools for CORS, `404`, or `401` errors.
- Restart the development server after changing environment variables.

### Login Works but Session Is Not Retained

- Check whether browser storage is available.
- Verify that `/auth/login` returns both `token` and `user`.
- Confirm `/auth/me` accepts the bearer token.

### Stripe Checkout Is Not Working

- Verify your Stripe publishable test key.
- Ensure the backend has valid Stripe secret configuration.
- Check the success and cancellation redirect URLs.
- Confirm payment verification is performed through `/orders/verify-payment`.

### Image Upload Is Not Working

- Verify your ImgBB API key.
- Alternatively, use a direct image URL.
- Check browser network requests for upload errors.

---

## 📄 License

This project is currently private unless a license is added to the repository.

---

## 👨‍💻 Developer

**Bechedaw — Community Buy & Sell Marketplace**

Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS.

**Explore. Buy. Sell. Reuse. ♻️**
