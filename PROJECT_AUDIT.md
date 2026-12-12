# PROJECT_AUDIT.md — Pakshi Jewellery E-Commerce Platform

**Date:** 2026-12-13  
**Phase:** Phase 0 — Project Audit and Planning  
**Workspace:** `c:\Users\yashs\Downloads\pariksh-ecommerce`

---

## 1. Repository & Environment Inspection

| Item | Status | Notes |
| :--- | :--- | :--- |
| **Existing Source Code** | None (Greenfield) | Only `Jewellery_Ecommerce_Master_Prompt_Updated.txt` exists in the workspace root. |
| **Git Repository** | Not initialized | `git init` will be run in Phase 1. |
| **`package.json`** | Missing | No dependencies or lockfile exist yet. |
| **Database / Prisma** | Missing | PostgreSQL (Neon) + Prisma schema and migrations to be set up in Phase 1. |
| **Environment** | Node `v22.13.1`, Git `2.45.0` | Note: `npm.ps1` is blocked by PowerShell ExecutionPolicy; use `npm.cmd` / `npx.cmd` in commands. |

---

## 2. Missing Features (Full Scope)

Because this is a greenfield repository, **all** required modules must be designed and built from scratch across Phases 1–9:

1. **Foundation (Phase 1):** Next.js (App Router, JavaScript), Express/Node backend integration or API layer, Tailwind CSS, Neon PostgreSQL + Prisma, Better Auth + RBAC, Zod validation, structured logging, error handling, shared UI components.
2. **Customer Storefront (Phase 2):** Homepage (Pakshi branding, luxury Ivory/Champagne Gold/Charcoal palette), Categories, Product Listing (filters, sort, search, pagination), Product Details (variants, zoom, PIN serviceability, recently viewed), Wishlist, responsive mobile-first layouts.
3. **Admin Dashboard (Phase 3):** Overview analytics (DB-driven), Product & Variant CRUD, Category CRUD, Inventory & movement history, Coupon management, Customer management, Order management, Settings, Festival & Seasonal Campaign Manager.
4. **Cart & Checkout (Phase 4):** Cart, server-side price/discount/shipping calculation, Coupon validation, Address management, Prepaid-only Checkout (no COD).
5. **Payments (Phase 5):** Razorpay order creation, Checkout UI, server-side signature verification, idempotent webhooks, retries, refunds.
6. **Shipping (Phase 6):** Shiprocket integration (PIN serviceability, rates, shipment creation, courier selection, AWB, labels, pickup, tracking webhooks, return shipments).
7. **Email & Notifications (Phase 7):** Resend transactional emails (registration, welcome, password reset, order/payment/shipping/refund), delivery logs, non-blocking failure handling.
8. **Campaigns & Business Operations (Phase 7A):** Festival/seasonal campaign scheduling (Asia/Kolkata), overlap priority, abandoned cart recovery (consent-aware), verified-purchase reviews, returns/exchanges, CSV bulk import/export, GST/immutable order snapshots, audit logs.
9. **QA & Security (Phase 8):** Vitest + React Testing Library + Playwright E2E, OWASP Top 10 checks, `TEST_REPORT.md`, `SECURITY_AUDIT.md`.
10. **Production Deployment (Phase 9):** Vercel + Neon setup, migrations, webhooks, backups, `DEPLOYMENT_GUIDE.md`, `PRODUCTION_CHECKLIST.md`.

---

## 3. Recommended Architecture & Folder Structure

```text
pakshi-ecommerce/
├── prisma/
│   ├── schema.prisma          # Relational PostgreSQL schema (Decimal for money)
│   ├── migrations/            # Versioned Prisma migrations
│   └── seed.js                # Initial categories, roles, admin user, sample products
├── src/
│   ├── app/                   # Next.js App Router pages & API routes
│   │   ├── (storefront)/      # Public storefront routes (/, /products, /cart, /checkout, /account)
│   │   ├── admin/             # Protected Admin Dashboard routes
│   │   └── api/               # REST/Webhook endpoints (auth, cart, checkout, razorpay, shiprocket, admin)
│   ├── components/
│   │   ├── ui/                # Reusable design-system primitives (Button, Input, Modal, Skeleton, Badge)
│   │   ├── storefront/        # Header, Footer, ProductCard, CartDrawer, CampaignBanner
│   │   └── admin/             # Sidebar, DataTable, AnalyticsCharts, CampaignForm
│   ├── lib/
│   │   ├── auth.js            # Better Auth configuration & RBAC helpers
│   │   ├── db.js              # Prisma client singleton
│   │   ├── logger.js          # Structured logging
│   │   ├── pricing.js         # Server-side cart/discount/tax/shipping calculations
│   │   ├── razorpay.js        # Razorpay client & signature verification
│   │   ├── shiprocket.js      # Shiprocket API client (with isolated mock/test mode fallback)
│   │   ├── resend.js          # Resend email client & templates
│   │   └── validators/        # Zod schemas
│   └── services/              # Business logic (orders, inventory, campaigns, refunds)
├── tests/
│   ├── unit/                  # Vitest unit tests
│   ├── integration/           # API & DB integration tests
│   └── e2e/                   # Playwright end-to-end workflows
├── .env.example               # Template for required environment variables
├── next.config.mjs
├── package.json
└── vitest.config.mjs
```

---

## 4. High-Level Database ER Overview

- **Auth & Users:** `User` 1─* `Session`, `Account`, `Address`; `User` *─1 `Role`.
- **Catalog:** `Category` 1─* `Product` 1─* `ProductImage`, `ProductVariant`; `ProductVariant` 1─1 `Inventory` 1─* `InventoryMovement`.
- **Shopping:** `User` 1─1 `Cart` 1─* `CartItem`; `User` 1─1 `Wishlist` 1─* `WishlistItem`.
- **Promotions & Campaigns:** `Campaign` 1─* `CampaignAsset`, `PromotionRule`; `Campaign` *─* `Product`/`Category`; `Coupon` 1─* `CouponUsage`.
- **Orders & Fulfillment:** `User` 1─* `Order` 1─* `OrderItem` (immutable price/tax snapshot); `Order` 1─* `Payment`, `Refund`, `Shipment` 1─* `ShipmentEvent`, `ReturnRequest`.
- **Operations:** `Review`, `Notification`, `StoreSettings`, `AuditLog`.
