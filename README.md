# Trinity Shop (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what a shop / local store website is** and shows **4 sample shops**.

## Home page

- What a shop website does: your catalogue online, orders on WhatsApp
- A customer's cart turning into an order message
- WhatsApp status & Instagram vs your own shop website
- Cards for each model and what every shop site includes

## The 4 shops

| Model | Made-up shop | Special feature |
|---|---|---|
| Clothing boutique | Kavya Boutique | Sizes and colours, size guide, wishlist, "Ask on WhatsApp" |
| Grocery & supermarket | FreshCart Mart | Pack sizes and add straight from the grid, free-delivery progress, delivery slots |
| Mobile & electronics | Signal Mobiles | Compare up to 3 phones, storage options, EMI calculator |
| Furniture showroom | Teak & Tone | "Will it fit?" size checker, showroom visit booking |

Each shop has:

- Offer bar, hero, perks, categories, product grid with search, filters and sorting
- A **product page** for every product, with ratings, discounts, options and related products
- Cart drawer and checkout: delivery or store pickup, UPI or cash, and an order message ready for WhatsApp
- Reviews and store location with Google Maps directions

Shops, products, prices, brands and reviews are made up. Product photos are free-to-use images from [Unsplash](https://unsplash.com/license), credited in each shop's footer; phones and gadgets are drawn in code with made-up brand names. No order is sent and no payment is taken; carts, wishlists and bookings save only in the visitor's browser.

## Edit or add a shop

All content is in `src/shops.ts`.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:4200.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
