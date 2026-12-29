# MONZELLE – Task 2 `/grill-me` Decisions Log

> **No existing files were modified.** This new file records all **8 `/grill-me` decisions** alongside [task2-plan.md](task2-plan.md) and [week2-roadmap-alignment.md](week2-roadmap-alignment.md). Your original [plan.md](plan.md), [project-brief.md](project-brief.md), `client/`, and `Server/` remain untouched.

**Date:** 2026-12-29  
**Project:** MONZELLE (Flow 1 – E-Commerce / *ShopEase* equivalent)

---

## Summary of All 8 Decisions

| # | Topic | Decision Locked In | Impact / Changes Needed When Updating `plan.md` |
|---|---|---|---|
| **1** | **Preventing Negative Stock (Race Condition)** | **Option A:** Atomic **Prisma `$transaction`** checks `stock >= quantity`, decrements stock, creates `Order` + `OrderItem`, clears cart; second concurrent buyer rolls back with **`409 Conflict`**. | Document `POST /api/orders` transaction steps + `409 Conflict` error response in API table & Risks section. |
| **2** | **Price Changes After Adding to Cart** | **Option B (User Choice):** Lock the price at the moment the item is added to the cart. | **⚠️ ERD / Rule Flag:** The strict 5-table MVP ERD has no `priceWhenAdded` column on `CartItem`. Either **(i)** add `priceWhenAdded` (`Decimal`) + optional expiry window to `CartItem` (and still save `priceAtPurchase` in `OrderItem`!), **or (ii)** confirm switching to *Option A* (live DB price at checkout + `priceAtPurchase` snapshot in `OrderItem`) to keep the exact Guidance Doc schema. |
| **3** | **Guest vs Logged-In Cart** | **Option A:** **Login required.** Redirect unauthenticated users clicking "Add to Cart" to `/login`; keep cart 100% database-backed in `CartItem`. | Add redirect behavior to User Flow and mark *"Guest cart merged on login"* as Stretch (not MVP). |
| **4** | **Database Stack (Week 6+)** | **Option A:** **Prisma + SQLite** (`npx prisma studio`, `npx prisma migrate dev`, `npx prisma db seed`), matching Weeks 6–14 of the Guidance Doc verbatim. | Note planned transition from current `Server/db.js` (`mysql2/promise`) to Prisma + SQLite starting in Week 6 (and optional PostgreSQL only if deploying in Week 14). |
| **5** | **Authentication & Security** | **Option A:** **`bcrypt` + `httpOnly` JWT cookie** (`cookie-parser`, `cors({ origin: clientUrl, credentials: true })`, `credentials: 'include'`), never return `passwordHash`, `requireAuth` (`401`) & `requireAdmin` (`403`), roles `'USER'` / `'ADMIN'`. | Update API table auth notes to explicitly state `httpOnly` JWT cookie + `USER`/`ADMIN` roles + `401`/`403` responses. |
| **6** | **Cart API Contract & Validation** | **Option A:** Key routes by **`:productId`** (`PATCH /api/cart/:productId`, `DELETE /api/cart/:productId`), enforce **`UNIQUE(userId, productId)`**, reject `quantity < 1` (`400`) or `quantity > stock` (`409`). | Replace `:id` with `:productId` in the Cart section of `task2-plan.md` when merging into `plan.md`. |
| **7** | **Mock Payment & Order Lifecycle** | **Option A:** **3-step mock checkout** (**Address → Mock Payment [COD / UPI / Card — never store real card numbers] → Review**); orders start with status **`PLACED`**. Order cancellation/restock is Stretch. | Add `PLACED` default status and explicit *"never store real card data"* security rule in Checkout & Risks sections. |
| **8** | **15-Week Scope Cutline (MVP vs Stretch)** | **Option A:** **Strict MVP only** (7 pages, 5-table ERD, DB cart, 3-step transactional checkout, JWT cookie auth, Admin CRUD, Vitest/Supertest tests, `README.md`). Move **Wishlist**, Reviews, Multer image upload, 3D viewer, `/api/stats`, and free cloud deployment to **Stretch**. | Ensure `Wishlist` and `Review` stay **excluded** from the MVP ERD and note the existing local Wishlist UI in `client/src/App.jsx` will be deferred/removed from MVP scope after Week 12 if pursued. |

---

## Checklist of Changes to Apply When You Merge into `plan.md`

When you're ready to update your submission `plan.md` (and push to GitHub):

- [ ] Merge Sections 1–6 & 8 from [task2-plan.md](task2-plan.md).
- [ ] Apply the **exact Guidance Doc alignments** from [week2-roadmap-alignment.md](week2-roadmap-alignment.md):
  - `GET /api/products?q=&category=&sort=&page=&limit=` → `{ items, total, page, pages }`
  - `DELETE /api/products/:id` → `204 No Content`
  - `PATCH /api/cart/:productId` and `DELETE /api/cart/:productId`
  - `GET /api/health` → `{ ok: true, db: 'connected' }` (Week 6+)
  - `Cart` summary includes **5% tax**
  - **Prisma + SQLite** noted as Week 6+ database stack
  - **15-week build order** + **Gates 1–4** included
  - **Tests (≥ 8 Vitest + Supertest)** and **`README.md`** listed under **MVP**
- [ ] Paste this **8-decision `/grill-me` log** into Section 7 (*Decisions and Risks*).
- [ ] Confirm **Q2** final choice: keep **Option B** (add `priceWhenAdded` + expiry to `CartItem`) *or* switch to **Option A** (live DB price at checkout + `priceAtPurchase` in `OrderItem`).
- [ ] Add your **Figma share link** (for `01 - Product List`, `02 - Product Detail`, `03 - Checkout`).
- [ ] Verify `.env` and `*.db` stay in `.gitignore`, commit `plan.md` (and optional `docs/` PNGs), and push to GitHub (`git commit -m "Week 2: complete MONZELLE planning"`).
