# 🛍️ Bechedaw — Community Buy & Sell Marketplace

A modern, community-driven marketplace in Bangladesh, built to make buying and selling pre-loved products simple, accessible, and secure.

Bechedaw connects buyers and sellers through a moderated marketplace where users can discover products, manage listings, complete secure payments, and track transactions.

This repository contains the **Next.js frontend application**, integrated with a separately deployed backend API.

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