# DEVELOPMENT_PLAN.md — Pakshi Jewellery E-Commerce Platform

**Date:** 2026-12-13  
**Phase:** Phase 0 — Project Audit and Planning

---

## Phase-by-Phase Implementation Roadmap

### Phase 1 — Foundation
- Initialize Git repository and Next.js (JavaScript, App Router) + Tailwind CSS.
- Verify latest compatible versions of `next`, `react`, `prisma`, `@prisma/client`, `better-auth`, `zod`, `lucide-react`, `vitest`, `@playwright/test`.
- Configure `.env.example` and Prisma with PostgreSQL (Neon-compatible).
- Implement core `prisma/schema.prisma` (Users, Roles, Sessions, Accounts, Addresses, Categories, Products, Variants, Inventory, Orders, Payments, Campaigns, AuditLog, StoreSettings).
- Set up Better Auth + RBAC (`OWNER`, `ADMIN`, `STAFF`, `CUSTOMER`) and route/API protection.
- Build shared UI primitives (`Button`, `Input`, `Card`, `Badge`, `Skeleton`, `Modal`), structured logger, and global error handling.
- **Testing Gate:** `npm.cmd run build` passes, DB connection verified, Auth & RBAC unit/integration tests pass.

### Phase 2 — Customer Storefront
- Build luxury Pakshi storefront layout (Ivory `#FAF8F5`, Champagne Gold `#C9A96E`, Soft Beige `#EFEAE2`, Charcoal `#1E1E1E`).
- Implement Homepage (announcement bar, nav, hero, shop by category, best-sellers, new arrivals, trending, testimonials, newsletter, footer).
- Implement Category & Product Listing pages (search, price/category/availability filters, sorting, pagination).
- Implement Product Details page (multi-image zoom, variants, stock status, PIN code delivery estimate, related & recently viewed).
- Implement Wishlist and Customer Account pages (profile, addresses, orders, tracking).
- **Testing Gate:** Browsing, search, filters, mobile responsiveness, and UI consistency verified.

### Phase 3 — Admin Dashboard
- Build protected `/admin` layout with RBAC guards.
- Implement Dashboard Overview (real DB metrics: revenue, orders, customers, low-stock alerts, charts).
- Implement Product, Variant, Category, Inventory (with movement history), Coupon, Customer, and Order management.
- Implement Settings (store info, shipping policy, free-shipping threshold, tax, SEO).
- Implement Festival & Seasonal Campaign Manager (create, edit, preview, schedule in `Asia/Kolkata`, overlap priority).
- **Testing Gate:** Admin CRUD tests, RBAC authorization tests, inventory race-condition/stock tests, dashboard data validation.

### Phase 4 – Cart & Checkout
- Implement Cart (browsing/adding in UI) with **Mandatory Customer Login/Signup before Checkout & Payment** (no guest checkout).
- Implement server-side pricing engine (subtotal, coupon/campaign discounts, shipping, tax, final payable).
- Implement Prepaid-only Checkout (address validation, PIN serviceability, order summary, no COD).
- **Testing Gate:** Cart, coupon, pricing validation, and checkout validation tests pass.

### Phase 5 — Payment Integration (Razorpay)
- Implement Razorpay test-mode order creation, Checkout modal, server-side signature verification, idempotent webhook handler, payment retries, and refund workflow.
- **Testing Gate:** Success, failure, retry, signature verification, duplicate webhook, and refund tests pass.

### Phase 6 — Shipping Integration (Shiprocket)
- Implement Shiprocket API client (with isolated mock/test mode if live credentials are absent).
- Implement PIN serviceability, rate fetching, shipment creation, courier selection, AWB & label generation, pickup scheduling, and tracking webhooks.
- **Testing Gate:** Serviceability, rate retrieval, shipment creation, AWB, and tracking update tests pass.

### Phase 7 — Email & Notifications (Resend)
- Implement Resend client with responsive transactional templates (welcome, password reset, order, payment, shipping, refund) and delivery logging.
- **Testing Gate:** Email trigger tests and non-blocking failure handling tests pass.

### Phase 7A — Campaign Management & Business Operations
- Complete campaign scheduling/timezone boundaries, stacking rules, abandoned cart recovery (consent-aware), verified reviews, returns/exchanges, CSV import/export, and audit logs.
- **Testing Gate:** Campaign boundary/overlap/stacking tests, review/return/CSV/audit tests pass.

### Phase 8 — Complete Quality Assurance
- Run full Vitest unit & integration suite and Playwright E2E scenarios (Scenarios 1–10).
- Perform OWASP Top 10 security review, performance/SEO checks, and accessibility checks.
- **Deliverables:** `TEST_REPORT.md`, `SECURITY_AUDIT.md`.

### Phase 9 — Production Deployment
- Prepare production env vars, Neon migrations, Vercel deployment, webhook & domain setup, backups.
- **Deliverables:** `DEPLOYMENT_GUIDE.md`, `PRODUCTION_CHECKLIST.md`.
