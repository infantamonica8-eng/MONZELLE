# MONZELLE – Flow 1 Alignment with the 15-Week Student Guidance Document

> **No existing files were modified.** This new companion file pairs with [task2-plan.md](task2-plan.md) and captures the exact details, API contracts, database choices, MVP/Stretch rules, and 15-week build order from the **Integrated FE+FSD Student Guidance Document (25 pages)**. Your original [plan.md](plan.md), [project-brief.md](project-brief.md), `client/`, and `Server/` remain untouched.

---

## 1. Where Your Repo & the Two PDFs Differ (Decide Before Week 6)

| Area | Current MONZELLE Repo | Task 2 Notes PDF | 15-Week Guidance Doc | Recommendation |
|---|---|---|---|---|
| **Project Name** | `MONZELLE` (Beauty & Skincare) | `ShopEase` | `ShopEase` | Keep **MONZELLE** and note it follows Flow 1 (`ShopEase`). |
| **Database Layer** | **MySQL** (`mysql2/promise` in `Server/db.js`) | Generic 5-table ERD | **Prisma + SQLite** (Weeks 6–12), optional Postgres in Week 14 | Confirm with your mentor: **(A)** Keep MySQL + `mysql2`, **(B)** Add Prisma with MySQL, or **(C)** Switch to Prisma + SQLite. |
| **Server Folder** | `Server/` (`server.js`, `db.js`) | `server/` | `server/src/index.js`, `routes/`, `middleware/`, `validators/` | Plan gradual cleanup in Week 3+ (no need to move files during Week 2). |
| **`GET /api/health`** | `{ status, message }` | Not specified | Wk 1: `{ ok: true }`<br>Wk 6: `{ ok: true, db: 'connected' }` | Standardize on `{ ok: true, db: 'connected' }` when DB check is added. |
| **`GET /api/products`** | `SELECT * FROM products` (array) | Search/filter/sort/pagination | `?q=&category=&sort=&page=&limit=` (`sort`: `price_asc`, `price_desc`, `newest`) → `{ items, total, page, pages }` | Adopt the exact query params and `{ items, total, page, pages }` contract in Week 7. |
| **`DELETE /api/products/:id`** | Not built yet | Listed (no code specified) | **`204 No Content`** | Use `204` (and `404` if missing, `403` if non-admin). |
| **Cart Item Route Param** | In-memory React state only | `PATCH/DELETE /api/cart/:id` | **`PATCH/DELETE /api/cart/:productId`** (quantity ≥ 1, ≤ stock) | Follow `:productId` (cleanly matches unique `(userId, productId)`). |
| **User Role Values** | Not built yet | `role` column | Default `'USER'`, Admin `'ADMIN'` | Use `'USER'` / `'ADMIN'` consistently. |
| **Auth Strategy** | Not built yet | Auth endpoints listed | **`bcrypt` + `httpOnly` JWT cookie** (`cookie-parser`, `cors({ origin, credentials: true })`, `credentials: 'include'`) | Use `httpOnly` JWT cookies — avoids exposing tokens to JS (`localStorage`). |
| **Validation** | None yet | Not specified | **Zod** returning **`400` field errors** (`name` ≥ 3 chars, `price` > 0, `stock` int ≥ 0, `category` required) | Add Zod validators in `validators/` starting Week 8. |
| **Checkout Flow** | None yet | Address, COD/UPI/Card, summary | **3-step Checkout**: **Address → Payment (mock card, never real data) → Review**, atomic transaction, `409` on short stock | Build as 3 clear steps; show **5% tax** in Cart summary. |
| **Wishlist** | Local React UI in `client/src/App.jsx` | Stretch (outside MVP ERD) | Stretch (only **after** Weeks 1–12 are done) | Keep out of MVP ERD and Week 2–12 core scope. |

> **Small Repo Finding (Week 1 housekeeping note):** `.agents/rules/monzelle.md` currently exists as an **empty directory** rather than a Markdown file. Do not touch it now unless you want to fix it during Week 1/2 cleanup (rules recommended by the Guidance Doc: *small prompts, REST naming, Zod validation, never commit secrets*).

---

## 2. Canonical MVP vs Stretch (Flow 1 – Guidance Doc p.3)

| MVP (Required for Full Marks) | Stretch (Optional – Only After Weeks 1–12 Complete) |
|---|---|
| • Product list with **server-side** search, filter, sort, pagination<br>• Product detail page<br>• Register / Login / Logout with **JWT `httpOnly` cookie** (`bcrypt`)<br>• **Admin-only** product management (`POST`, `PATCH`, `DELETE`)<br>• **Database cart** (`CartItem`, unique `(userId, productId)`)<br>• **3-step checkout** inside an atomic **transaction** (stock check, decrement, `priceAtPurchase`, clear cart, `409` if short)<br>• Order history & order detail<br>• **Tests** (≥ 8 Vitest + Supertest integration tests on separate test DB)<br>• **Complete `README.md`** (ERD, API table, screenshots, setup, Lighthouse score, AI usage) | • Wishlist<br>• Product reviews & ratings<br>• Multer product image upload<br>• 3D product viewer<br>• `/api/stats` dashboard<br>• Free cloud deployment (Vercel + Render + Neon/Supabase Postgres) |

> **Catch-Up Cut Order (if behind schedule):** Cut (1) Stretch items, (2) polish (animations, skeletons, dark mode), (3) extra fields/pages. **Never cut** the database, login, the two core features (database cart + transactional checkout), or the tests.

---

## 3. 15-Week Build Order & Gates (Flow 1: MONZELLE)

| Week(s) | Focus | Key Deliverables | Gate / Tag | Current Status |
|---|---|---|---|---|
| **1** | Setup & Monorepo | `client/` (Vite+React), `Server/` (Express), `/api/health`, CORS, `.gitignore`, `.env.example`, `project-brief.md`, GitHub push | Checkpoint | **Mostly done** (green badge & `project-brief.md` exist) |
| **2** | **Planning (Now)** | 7 pages, 5 UI types, 3 wireframes, 5-table Mermaid ERD, API table, `/plan`, `/grill-me`, MVP vs Stretch, **`plan.md` pushed** | Checkpoint | **In progress** (drafts ready; need wireframes, `/grill-me`, merge to `plan.md`, push) |
| **3** | React & Tailwind | `Navbar`, `Footer`, `Layout`, `ProductCard` (props, responsive 1/2/4-col grid), Tailwind v4, temporary `GET /api/products` | Checkpoint | Partial (uncommitted `App.jsx`/`App.css` exists) |
| **4** | `shadcn/ui`, MCP, Fetch | `shadcn/ui` (`button`, `card`, `input`, `badge`, `select`, `dialog`), `useEffect` fetch with loading/error states, Quick View dialog, MCP | Checkpoint | Not started |
| **5** | Routing, Forms, Freeze | `react-router-dom` (`/`, `/products`, `/products/:id`, `/cart`, `/login`, `*`), `GET /api/products/:id` (404), controlled form `validate()` | **Gate 1: FE-Lite Freeze (`v1-frontend`)** | Not started |
| **6** | DB Schema, Seed, Live Data | `Product` model/table, migration, seed 12+ products, live `GET /api/products` & `/:id`, DB-checked `/api/health` | Checkpoint | Starter MySQL query exists |
| **7** | Query APIs | Server-side `?q=&category=&sort=&page=&limit=` → `{ items, total, page, pages }`, debounced search (400 ms), pagination | Checkpoint | Not started |
| **8** | CRUD + Zod + Mid-Term | Zod validator (`400` field errors), `POST` (`201`), `PATCH`, `DELETE` (`204`), `/admin/products` + `AlertDialog`, `feedback.md` | **Gate 2: Mid-Term** | Not started |
| **9** | Auth | `User` model (`USER`/`ADMIN`), `bcrypt`, `jsonwebtoken`, `cookie-parser`, `/api/auth/*`, `AuthContext`, `ProtectedRoute` | Checkpoint | Not started |
| **10** | Authorization & Relations | `requireAuth` (`401`), `requireAdmin` (`403`), protect product writes, add `CartItem`, `Order`, `OrderItem` relations, security review | Checkpoint | Not started |
| **11** | Core Feature I: Cart | Vertical slice: `GET/POST/PATCH/DELETE /api/cart` (`:productId`), Add to Cart button, Navbar badge, toast, Cart page + 5% tax summary | Checkpoint | Not started |
| **12** | Core Feature II: Checkout | 3-step checkout (**Address → Payment → Review**), `POST /api/orders` transaction (`priceAtPurchase`, stock decrement, `409`), Order Confirmation & History | **Gate 3: MVP Feature Freeze (`v2-mvp`)** | Not started |
| **13** | Hardening & UX Polish | Global error handler (no stack traces), JSON 404, `helmet()`, strict CORS, rate limit `/api/auth/*`, `ErrorBoundary`, skeletons, dark mode, Lighthouse, `@@index` | Checkpoint | Not started |
| **14** | Tests, Audit & Docs | Vitest + Supertest (≥ 8 tests on separate `.env.test` DB: auth, 400, 401, 403, CRUD, checkout stock & 409), `checklist.md`, full `README.md`, optional deploy | **Gate 4: Release Candidate** | Not started |
| **15** | Final Showcase & Viva | Fresh-clone test, 3-min demo video (UI + Network tab + DB viewer), 5 slides, practice 10 viva questions | Final Demo | Not started |

---

## 4. Planned `/grill-me` Review Topics (8 Questions, One at a Time)

1. **Negative stock / race condition** (two users buying the last unit at the exact same time — transaction + `409`).
2. **Price changes after adding to cart** (live price verification at checkout + `priceAtPurchase` snapshot).
3. **Guest vs logged-in cart** (login-required cart vs guest cart merged on login).
4. **Database choice** (keep MySQL + `mysql2`, add Prisma on MySQL, or switch to Prisma + SQLite to match Weeks 6–14 verbatim).
5. **Auth & security** (`httpOnly` JWT cookie + `CORS credentials: true` + hiding `passwordHash` + `401` vs `403` ownership checks).
6. **Cart route contract & validation** (`:productId` vs `:id`, max stock checks, zero/negative quantities, Zod field errors).
7. **Mock payment & order lifecycle** (3-step mock checkout — never real card data — initial `status`, cancellation/restock policy).
8. **15-week scope cutline** (what gets frozen as MVP vs pushed to Stretch like Wishlist, Reviews, Multer, 3D viewer, `/api/stats`, deployment).
