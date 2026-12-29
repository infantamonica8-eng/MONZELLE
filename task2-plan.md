# MONZELLE – Week 2 (Task 2) Project Plan Draft

> **Note:** This file was created as a **new draft** so that no existing files in the repository (including your current [plan.md](plan.md), [project-brief.md](project-brief.md), `client/`, and `Server/`) were modified. Once you review this document, create your Figma wireframes, and complete the `/grill-me` questions below, you can copy/merge the approved content into `plan.md` for your Week 2 GitHub submission.

**Project:** MONZELLE – Online Beauty & Skincare E-Commerce Website  
**Tech Stack (from `project-brief.md`):** React + Vite (`client/`) • Node.js + Express (`Server/`) • MySQL  
**Assignment Guide:** Task 2 – Student Step-by-Step Implementation Notes (template name: *ShopEase*, adapted here for *MONZELLE*)  
**Currency & Categories (from `client/src/App.jsx`):** INR (`₹`) • `Makeup`, `Skincare`, `Lip Care`

---

## 1. Five UI Types

Before designing or coding screens, every page fits one (or a combination) of five common UI patterns:

| UI Type | Simple Meaning | MONZELLE Example |
|---|---|---|
| **Landing** | Introduces the website, brand message, and featured highlights. | Home page ("Discover Your Glow. Define Your Beauty.") |
| **Listing** | Displays a searchable/filterable collection of items. | Product List (beauty & skincare catalog) |
| **Detail** | Displays complete information about a single item. | Product Detail (full description, stock, price, shade/size) |
| **Form** | Collects structured information from the user. | Login, Register, Checkout |
| **Dashboard** | Shows a user's or administrator's organised records and status. | Order History / Admin product management area |

> **Combined Patterns:** A single page can combine more than one UI type. For example, **Cart** combines a **Listing** (selected items with quantity controls) and a **Summary** (subtotal, tax, and total). **Order History** acts as both a **Dashboard** and a **Listing** of past orders.

---

## 2. Page List and User Flow

MONZELLE includes the **seven core pages** required for Task 2 (consistent with your existing [plan.md](plan.md)):

| No. | Page | UI Type | Purpose |
|---|---|---|---|
| 1 | **Home** | Landing | Introduces MONZELLE and highlights featured beauty/skincare products and categories. |
| 2 | **Product List** | Listing | Shows products with search, category/price filters, and sorting. |
| 3 | **Product Detail** | Detail | Shows one product's images, price, rating/specs, stock, quantity selector, and Add to Cart. |
| 4 | **Cart** | Listing + Summary | Shows selected products, quantity controls (`-` / `+`), remove button, and price totals. |
| 5 | **Checkout** | Form | Collects delivery address and mock payment method, displays order summary, and places the order. |
| 6 | **Order History** | Dashboard / Listing | Shows the signed-in customer's previous orders and statuses (`Pending`, `Confirmed`, `Shipped`, etc.). |
| 7 | **Login / Register** | Form | Allows customers to sign in or create an account. |

### Customer User Flow

```mermaid
flowchart LR
    Home["1. Home (Landing)"] --> ProductList["2. Product List (Search & Filter)"]
    Home --> Auth["7. Login / Register"]
    ProductList --> ProductDetail["3. Product Detail"]
    ProductDetail -->|"Add to Cart"| Cart["4. Cart (Review & Update Qty)"]
    Cart -->|"Proceed to Checkout"| AuthCheck{"Logged in?"}
    AuthCheck -- "No" --> Auth
    Auth --> AuthCheck
    AuthCheck -- "Yes" --> Checkout["5. Checkout (Address & Mock Payment)"]
    Checkout -->|"Place Order"| OrderHistory["6. Order History"]
    Auth -->|"Account menu"| OrderHistory
```

---

## 3. Wireframes (Figma + Layout Blueprints)

A wireframe is a simple black-and-white layout sketch showing *where* elements sit, not final colors or real photos. Task 2 requires **three desktop wireframes** (`1280 × 800 px`):

1. **01 – Product List**
2. **02 – Product Detail**
3. **03 – Checkout**

### 3.1 How to Create Them in Figma
1. Open [figma.com](https://www.figma.com), sign in, and click **New design file**.
2. Rename the file: **`MONZELLE - UI Wireframes`**.
3. Create three pages: `01 - Product List`, `02 - Product Detail`, `03 - Checkout`.
4. Add a desktop frame (`1280 × 800 px`) on each page.
5. Use simple rectangles, lines, text labels, and image placeholder boxes (`[IMG]`) — follow the three blueprints below.
6. Set sharing to *"Anyone with the link can view"* and paste the link below.

**Figma Share Link:** `[TODO: Paste your Figma editable/viewable share link here]`

**Optional Supporting PNGs (if exporting to `docs/`):**
- `docs/product-list-wireframe.png`
- `docs/product-detail-wireframe.png`
- `docs/checkout-wireframe.png`
- `docs/monzelle-erd.png` *(optional — Mermaid code below is required)*
- `docs/monzelle-user-flow.png` *(optional)*

---

### 3.2 Wireframe 1 – Product List (`1280 × 800`)

| Area | Elements to Include |
|---|---|
| **Header** | MONZELLE logo, Home, Products, Cart (`n`), Login |
| **Search area** | Search input (`Search beauty products...`) + Search button |
| **Filter area** | Category filter (`All`, `Makeup`, `Skincare`, `Lip Care`), price range filter, sort dropdown (`Price: Low to High`, `Newest`, etc.) |
| **Product area** | Grid of product cards: image placeholder, product name, price (`₹`), `View Details` button |
| **Footer** | Contact/help links and copyright text (`© MONZELLE`) |

```text
+------------------------------------------------------------------------+
| [MONZELLE Logo]      Home   Products   Cart (2)   Login                |
+------------------------------------------------------------------------+
|  [ Search beauty products...                     ] [ Search ]          |
+------------------------------------------------------------------------+
|  Category: (All) (Makeup) (Skincare) (Lip Care)  Price: [Min-Max]      |
|                                                  Sort: [Featured  v]   |
+------------------------------------------------------------------------+
|  +---------------+  +---------------+  +---------------+  +----------+ |
|  |   [ IMG ]     |  |   [ IMG ]     |  |   [ IMG ]     |  |  [ IMG ] | |
|  | Face Serum    |  | Luxury Lip..  |  | Makeup Kit    |  | Sunscreen| |
|  | Rs. 599       |  | Rs. 499       |  | Rs. 999       |  | Rs. 449  | |
|  | [View Details]|  | [View Details]|  | [View Details]|  | [View..] | |
|  +---------------+  +---------------+  +---------------+  +----------+ |
|  (Row 2 of product cards + pagination: < 1  2  3 >)                    |
+------------------------------------------------------------------------+
|  Contact | Help | Returns | Privacy            (c) 2026 MONZELLE       |
+------------------------------------------------------------------------+
```

**Check:** Can a customer find products, search or filter, compare product cards, and open a product?

---

### 3.3 Wireframe 2 – Product Detail (`1280 × 800`)

| Area | Elements to Include |
|---|---|
| **Header** | Same navigation bar as Product List |
| **Product image** | Large main image placeholder + small thumbnail placeholders underneath |
| **Product info** | Product name, rating/reviews placeholder *(Stretch note)*, price (`₹`), full description |
| **Options** | Available stock count (e.g., `In stock: 12`), quantity selector (`-` `1` `+`), shade/size selector if relevant |
| **Actions** | Primary **`Add to Cart`** button; optional **`Wishlist (Stretch)`** clearly labeled as optional |
| **Extra details** | Delivery information, return policy information, key specifications / ingredients |

```text
+------------------------------------------------------------------------+
| [MONZELLE Logo]      Home   Products   Cart (2)   Login                |
+------------------------------------------------------------------------+
|  < Back to Products                                                    |
|                                                                        |
|  +--------------------------+    Face Serum                            |
|  |                          |    Category: Skincare                    |
|  |      [ LARGE IMG ]       |    ***** (Reviews - Stretch)             |
|  |                          |    Rs. 599                               |
|  +--------------------------+    Description: Hydrating vitamin C...   |
|  [T1]  [T2]  [T3]  [T4]                                                |
|                                  Stock: 12 available                   |
|                                  Size: [30ml] [50ml]                   |
|                                  Quantity: [ - ]  1  [ + ]             |
|                                                                        |
|                                  [   Add to Cart   ]  [Wishlist-Opt*]  |
+------------------------------------------------------------------------+
|  Delivery Info          |  Return Policy          |  Key Specs         |
|  Ships in 2-4 days      |  7-day easy returns     |  30ml, All skin    |
+------------------------------------------------------------------------+
|  * Wishlist & Reviews are Stretch features (outside MVP).              |
+------------------------------------------------------------------------+
```

**Check:** Can the customer understand the product and choose a quantity before adding it to the cart?

---

### 3.4 Wireframe 3 – Checkout (`1280 × 800`)

| Area | Elements to Include |
|---|---|
| **Header** | MONZELLE logo + simplified checkout header (`< Back to Cart`, Secure Checkout) |
| **Delivery address** | Full name, phone, email, street address, city, state, PIN code |
| **Payment** | Mock payment radio buttons: **Cash on Delivery (COD)**, **UPI**, **Card** |
| **Order summary** | Product names, quantities, line totals, subtotal, tax (GST), grand total |
| **Final action** | **`Place Order`** button |

```text
+------------------------------------------------------------------------+
| [MONZELLE Logo]               Checkout               < Back to Cart    |
+------------------------------------------------------------------------+
|  1. DELIVERY ADDRESS                 |  ORDER SUMMARY                  |
|  Full Name:  [__________________]    |  Face Serum x 1        Rs. 599  |
|  Phone:      [__________________]    |  Lip Balm x 2          Rs. 398  |
|  Email:      [__________________]    |  ----------------------------   |
|  Address:    [__________________]    |  Subtotal              Rs. 997  |
|  City: [_______]  State: [______]    |  Tax (e.g. 5%)         Rs.  50  |
|  PIN Code:   [_______]               |  ----------------------------   |
|                                      |  TOTAL                 Rs.1047  |
|  2. PAYMENT METHOD (Mock Payment)    |                                 |
|  (o) Cash on Delivery                |  [      PLACE ORDER       ]     |
|  ( ) UPI                             |                                 |
|  ( ) Card                            |  (Validates stock & creates     |
|                                      |   Order + OrderItems in MySQL)  |
+------------------------------------------------------------------------+
```

**Check:** Can the customer enter an address, select a payment method, review the total, and place an order?

---

## 4. Mermaid ERD-lite (Five MVP Tables)

This Entity Relationship Diagram (ERD) shows the **exact five MVP tables**, their Primary Keys (`PK`), Foreign Keys (`FK`), and **five one-to-many relationships**. **Wishlist** and **Review** are intentionally **excluded** because they are Stretch features.

```mermaid
erDiagram
    User {
        int id PK
        string name
        string email UK
        string passwordHash
        string role
        datetime createdAt
    }
    Product {
        int id PK
        string name
        string slug UK
        text description
        decimal price
        int stock
        string category
        string imageUrl
        datetime createdAt
    }
    CartItem {
        int id PK
        int userId FK
        int productId FK
        int quantity
    }
    Order {
        int id PK
        int userId FK
        decimal total
        string status
        text address
        datetime createdAt
    }
    OrderItem {
        int id PK
        int orderId FK
        int productId FK
        int quantity
        decimal priceAtPurchase
    }

    User ||--o{ Order : "places"
    User ||--o{ CartItem : "has"
    Product ||--o{ CartItem : "added to"
    Order ||--o{ OrderItem : "contains"
    Product ||--o{ OrderItem : "included in"
```

### Simple Explanation of the Five Tables & Relationships

- **`User`** stores customer and admin accounts. `passwordHash` stores a hashed password (never plain text). `role` distinguishes `"customer"` from `"admin"`.
- **`Product`** stores the MONZELLE beauty & skincare catalog (name, unique URL `slug`, description, `price`, available `stock`, `category`, `imageUrl`).
- **`CartItem`** links a `User` to a `Product` with a `quantity`. This replaces the temporary in-memory React cart with a database cart that persists across refreshes.
- **`Order`** stores a completed checkout (who placed it, `total`, order `status`, delivery `address`, and timestamp).
- **`OrderItem`** stores each individual product inside an `Order`, along with `quantity` and **`priceAtPurchase`** (so if a product's price changes later, old order receipts stay accurate!).

**The Five One-to-Many Relationships (`||--o{` means "one to zero or many"):**
1. **`User` → `Order`**: One user can place many orders.
2. **`User` → `CartItem`**: One user can have many cart items.
3. **`Product` → `CartItem`**: One product can appear in many users' carts.
4. **`Order` → `OrderItem`**: One order can contain many order items.
5. **`Product` → `OrderItem`**: One product can appear in many order items.

> **MySQL Tip for Later (Week 3+):** `ORDER` is a reserved keyword in MySQL. When writing SQL `CREATE TABLE` statements, wrap it in backticks (`` `Order` ``) or name the physical SQL table `orders` while mapping it to the `Order` concept shown above. Also add a `UNIQUE(userId, productId)` constraint on `CartItem` so the same product isn't duplicated as two rows in one user's cart.

**ERD Verification Checklist:**
- [x] Output begins with `erDiagram`
- [x] Exact 5 table names present: `User`, `Product`, `CartItem`, `Order`, `OrderItem`
- [x] PK and FK fields marked accurately
- [x] All 5 one-to-many relationships shown
- [x] `Wishlist` and `Review` excluded from MVP ERD

---

## 5. REST API Plan

The REST API lets the React frontend (`client/`) communicate with the Express + MySQL backend (`Server/`).

> **Already in `Server/server.js`:** `GET /` (welcome text), `GET /api/health` (server health check), and a starter `GET /api/products` (`SELECT * FROM products`, without search/filter/sort/pagination yet).

### HTTP Methods Cheat Sheet
| Method | Purpose | MONZELLE Example |
|---|---|---|
| `GET` | Read information | Get products or order history |
| `POST` | Create / submit information | Register, add to cart, place order |
| `PATCH` | Update part of an existing record | Change cart quantity, update product |
| `DELETE` | Remove a record | Remove a cart item, delete a product |

### 5.1 Auth Endpoints
| Method | Path | Login Needed | Request Body | Response | Purpose / Notes |
|---|---|---|---|---|---|
| `POST` | `/api/auth/register` | No | `{ "name", "email", "password" }` | `201`: `{ "user": { "id", "name", "email", "role" } }` (+ auth cookie/token) | Create a customer account; reject duplicate emails (`409`). |
| `POST` | `/api/auth/login` | No | `{ "email", "password" }` | `200`: `{ "user": { "id", "name", "email", "role" } }` (+ auth cookie/token) | Sign in; `401` on invalid credentials. |
| `POST` | `/api/auth/logout` | Yes | None | `200`: `{ "message": "Logged out" }` | Sign out and clear session cookie/token. |
| `GET` | `/api/auth/me` | Yes | None | `200`: `{ "user": { "id", "name", "email", "role" } }` | Get the currently signed-in user (`401` if not logged in). |

### 5.2 Products Endpoints
| Method | Path | Login Needed | Request Body | Response | Purpose / Notes |
|---|---|---|---|---|---|
| `GET` | `/api/products` | No | None *(Query params: `?search=&category=&minPrice=&maxPrice=&sort=&page=&limit=`)* | `200`: `{ "products": [...], "total", "page", "totalPages" }` | List products with search, filter, sort, and pagination. *(Starter route exists in `Server/server.js`.)* |
| `GET` | `/api/products/:id` | No | None | `200`: `{ "id", "name", "slug", "description", "price", "stock", "category", "imageUrl" }` | Get one product's details (`404` if not found). |
| `POST` | `/api/products` | Yes (Admin) | `{ "name", "slug", "description", "price", "stock", "category", "imageUrl" }` | `201`: created product object | Create a product (`403` for non-admin). |
| `PATCH` | `/api/products/:id` | Yes (Admin) | Any subset of product fields (e.g., `{ "price", "stock" }`) | `200`: updated product object | Update a product (`403` for non-admin). |
| `DELETE` | `/api/products/:id` | Yes (Admin) | None | `200`: `{ "message": "Product deleted" }` | Delete a product (`403` for non-admin). |

### 5.3 Cart Endpoints
| Method | Path | Login Needed | Request Body | Response | Purpose / Notes |
|---|---|---|---|---|---|
| `GET` | `/api/cart` | Yes | None | `200`: `{ "items": [{ "id", "productId", "name", "price", "imageUrl", "quantity", "stock" }], "subtotal" }` | View the signed-in user's database cart. |
| `POST` | `/api/cart` | Yes | `{ "productId", "quantity" }` | `201`: created/updated cart item | Add a product to the cart (or increment quantity if already present). Validate `quantity >= 1` and stock. |
| `PATCH` | `/api/cart/:id` | Yes | `{ "quantity" }` | `200`: updated cart item | Change cart item quantity (owner only; reject if `> stock` or `<= 0`). |
| `DELETE` | `/api/cart/:id` | Yes | None | `200`: `{ "message": "Item removed from cart" }` | Remove a cart item (owner only). |

### 5.4 Orders Endpoints
| Method | Path | Login Needed | Request Body | Response | Purpose / Notes |
|---|---|---|---|---|---|
| `POST` | `/api/orders` | Yes | `{ "address", "paymentMethod" }` *(where `paymentMethod` is `"COD"`, `"UPI"`, or `"CARD"`)* | `201`: `{ "order": { "id", "total", "status", "address", "createdAt", "items": [...] } }` | Place an order using a **database transaction**: check stock, lock/copy `priceAtPurchase`, decrement stock, create `Order` + `OrderItem` rows, clear `CartItem` rows. Return `400`/`409` if cart empty or out of stock. |
| `GET` | `/api/orders` | Yes | None | `200`: `{ "orders": [{ "id", "total", "status", "createdAt", "itemCount" }] }` | View the signed-in user's order history (newest first). |
| `GET` | `/api/orders/:id` | Yes | None | `200`: full order object including `items[]` with `priceAtPurchase` | View one order (must belong to signed-in user, or admin). |

---

## 6. MVP vs Stretch Scope

**MVP (Minimum Viable Product)** = essential features that must work reliably for this semester.  
**Stretch** = optional enhancements attempted *only after* the MVP is complete and tested.

| Priority | Features |
|---|---|
| **MVP (Must Have)** | • 7 pages with clean React navigation<br>• Product List (search, category/price filter, sort, pagination)<br>• Product Detail (info, stock check, quantity selector)<br>• Register / Login / Logout with hashed passwords (`bcrypt`) & session/JWT<br>• Persistent MySQL Cart (`GET/POST/PATCH/DELETE /api/cart`)<br>• Checkout form (delivery address + mock COD/UPI/Card payment)<br>• Order creation with **stock validation & decrement** inside a DB transaction<br>• Order History & single Order Detail (using `priceAtPurchase`)<br>• Basic Admin product CRUD (`POST/PATCH/DELETE /api/products`) |
| **Stretch (Optional)** | • **Wishlist** *(Note: your current `client/src/App.jsx` has a local React Wishlist prototype — keep it labeled as Stretch, outside the 5-table MVP ERD!)*<br>• **Product Reviews & Ratings**<br>• **3D Product Viewer**<br>• **Product Image Upload** (e.g. Multer / Cloudinary instead of image URLs)<br>• **Guest Cart** merged on login (unless chosen in `/grill-me`)<br>• **Cloud Deployment / Extra Sales Statistics Dashboard** |

---

## 7. Decisions and Risks (`/grill-me` Log)

> **Status:** Pending your answers to the 8 `/grill-me` questions (we will go through them **one at a time** in chat and record your final decisions here).

### Core Questions to Resolve (from Task 2 Section 8.3)
| # | Question | Status / Decision to Record |
|---|---|---|
| 1 | What if two customers buy the last item at the same time? | *Pending — e.g., MySQL transaction + conditional `UPDATE Product SET stock = stock - ? WHERE id = ? AND stock >= ?` to prevent negative stock.* |
| 2 | What if a product price changes after it is added to the cart? | *Pending — decide when final price is verified & shown, and confirm `priceAtPurchase` locks historical order totals.* |
| 3 | Should guests be allowed to use the cart? | *Pending — choose login-required cart (simplest MVP), guest cart merged on login, or a hybrid rule.* |
| 4 | What features are too big for one semester? | *Pending — confirm exact MVP cutline vs Stretch.* |
| 5–8 | Additional `/grill-me` edge cases (auth strategy, admin seeding, mock payment & order cancellation, stock restoration / pagination / validation). | *Pending your answers one at a time.* |

---

## 8. Task 2 Submission Checklist

- [x] Seven MONZELLE pages listed (drafted above & in existing `plan.md`)
- [x] Five UI types understood and documented
- [ ] Product List wireframe created in Figma *(layout blueprint ready above)*
- [ ] Product Detail wireframe created in Figma *(layout blueprint ready above)*
- [ ] Checkout wireframe created in Figma *(layout blueprint ready above)*
- [x] Five-table Mermaid ERD created (`User`, `Product`, `CartItem`, `Order`, `OrderItem`)
- [x] All five one-to-many relationships shown
- [x] `Wishlist` and `Review` excluded from MVP ERD
- [x] REST API plan completed for auth, products, cart, and orders
- [x] `/plan` drafted and ready for your review
- [ ] `/grill-me` (8 questions) completed and decisions recorded
- [x] MVP and Stretch features identified
- [ ] Final content merged into `plan.md` in repository root *(kept untouched per your request)*
- [ ] `plan.md` (and optional `docs/` PNGs) committed and pushed to GitHub
