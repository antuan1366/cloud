# ShopSphere storefront

A responsive, static e-commerce storefront built for the AWS learning project.

## Features
- Responsive storefront landing page and product collection.
- Product category filters and price sorting.
- Client-side shopping bag with quantity controls and subtotal.
- Demo newsletter form with no data collection.
- No backend, database, payment processing, or customer-data storage.

## Run locally
Open `index.html` in a modern browser, or serve this directory with any static web server.

## Deployment
The site is designed to be served as static files by the existing Apache HTTP server container on the ShopSphere EC2 lab instance. The deployment process will be documented in the AWS lab notes.

## Important limitations
This is a frontend learning demo, not a production commerce platform. Checkout is intentionally disabled. Product data and cart state exist only in the browser and reset when the page is refreshed. Do not enter real customer information.

## Files
- `index.html` — page structure and content.
- `styles.css` — responsive layout and visual styling.
- `app.js` — product filtering, sorting, cart, and demo form interactions.
