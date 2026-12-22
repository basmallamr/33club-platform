# MVP Scope: E-commerce Platform (First Release)

**Status:** Draft

## 1. Objective

Enable customers to select a product variant (color and size) and place a Cash on Delivery order, and enable staff to manage products, inventory, and orders.

## 2. In Scope

### 2.1 Storefront

- Home, product listing, and product details pages
- Color and size selection with live availability
- Basic search, filtering, and sorting
- Shopping cart and guest checkout
- Cash on Delivery (COD)
- Order tracking by order number and phone number
- Arabic and English with RTL/LTR support
- Responsive design
- Store locations, contact, shipping policy, and returns policy pages

### 2.2 Admin Dashboard

- Admin authentication
- Management of products, images, variants, and SKUs
- Per-branch inventory with manual stock adjustments
- Inventory synchronization with existing branch sales systems is pending discovery
- Order review, confirmation, status updates, and cancellation
- Manual fulfillment branch assignment
- Manual entry of Instagram orders
- Shipping fees per governorate

## 3. Core Business Rules

- Stock is reserved when an order is placed and released when the order is cancelled or the reservation expires.
- COD orders are subject to configurable phone verification or manual review based on order risk.
- Monetary values are stored as decimals.
- Item prices are captured on the order at the time of purchase.
- Every order status change is logged.

## 4. Out of Scope (Deferred)

- Customer accounts, order history, and wishlist
- Online payments and shipping provider integrations
- Self-service returns and exchanges (handled manually)
- Coupons and promotions
- Automated branch allocation and stock transfers
- Role-based staff permissions
- Content management system and advanced reports
- Multi-channel notifications
- Loyalty program, abandoned cart recovery, and back-in-stock alerts
- Third-party analytics

## 5. Open Questions for the Store Owner

1. How are in-store sales currently recorded, and how is branch inventory updated afterwards?
2. Is inventory centralized or managed per branch?
3. Is COD sufficient for the first release?
4. Which shipping providers are used, and what are the rates?
5. What is the return and exchange policy?