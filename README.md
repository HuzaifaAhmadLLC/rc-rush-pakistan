# RC Rush Pakistan (Local Test Store)

Pakistan-focused RC car ecommerce demo website (local testing build).

## Niche
- Only **RC cars** (off-road crawlers, drift/racing, monster trucks, stunt cars)
- Target market: **Pakistan**
- Payment methods: **Cash on Delivery (COD)** + **Bank Transfer**

## What is included
- Storefront pages: Home, Shop, Product Detail, Cart, Checkout, About, Contact, Track Order
- PKR pricing
- Cart + checkout flow (localStorage)
- COD / Bank Transfer selection
- Bank transfer details shown on checkout
- WhatsApp order handoff link
- Local admin dashboard (demo)
  - Login: `admin` / `rcrush123`
  - View orders, update status, export JSON, clear test orders
  - View product catalog
  - Save local payment settings (demo)

## Run locally
Open `index.html` in browser, or run a static server:

```powershell
cd "C:\Users\HM Traders\Desktop\Website Creation automation 1\Projects\rc-rush-pakistan"
python -m http.server 8090
```

Then open: `http://localhost:8090`

## Notes
- This is a **local test/demo** build (no real backend).
- Orders are stored in browser `localStorage`.
- Replace placeholder bank details / WhatsApp number before going live.
- Before production: add real backend, order DB, admin auth, payment verification workflow, and legal/policy pages.
