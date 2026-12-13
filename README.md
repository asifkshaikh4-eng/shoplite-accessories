# ShopLite — Everyday Tech

A responsive electronics-accessory storefront built using HTML, CSS and vanilla JavaScript. This is an AI-assisted learning project with fictional products and prices, designed to practice frontend fundamentals.

## Live demo

[Open ShopLite](https://asifkshaikh4-eng.github.io/shoplite-accessories/) (available once GitHub Pages is enabled).

## Features

- Six sample products with two local, AI-generated product photos per product and three original promotional banner images.
- Individual product pages with descriptions, specifications, image galleries and quantity controls.
- Dynamic homepage with an full-width promotional carousel with new hero artwork, five-second autoplay and no manual controls, clickable collection cards, header search and a budget filter.
- Demo login and logout using sessionStorage.
- Dedicated profile page with editable sample name, contact email, optional phone and delivery address. Changes are saved locally and prefilled during checkout. Includes cart count and local demo order history.
- Buy now and checkout pages with a simulated order confirmation; demo order history is saved in localStorage (up to 25 orders).
- Category filters, text search and price sorting.
- Shopping cart with quantity controls, remove and clear actions.
- Calculated subtotal, delivery and total.
- Cart saved in browser localStorage.
- Simulated checkout; no payments, customer tracking or backend.

## Run the project

Open `index.html` using Chrome, or open the project folder in VS Code and use Live Server.

For GitHub Pages: upload the contents of this folder into a public repository named `shoplite-accessories`. Go to Settings → Pages → Deploy from a branch → main → /(root) → Save. Once deployed, the website URL will be shown on the Pages screen.

## Files

- `index.html`: page structure and controls.
- `style.css`: layout, colours and responsive media queries.
- `products.js`: sample product information and specifications.
- `shop.js`: shared cart, calculations and demo session logic.
- `script.js`: product list, filters and cart interface.
- `home.js`: automatic promotional banners and header search.
- `home.css`: homepage layout, banner transitions and responsive storefront styles.
- `product.html` and `product.js`: product details.
- `login.html` and `login.js`: demo sign-in.
- `profile.html` and `profile.js`: demo account and order history.
- `checkout.html` and `checkout.js`: checkout and confirmation.
- `images/`: local product photos.

## Scope

This is not a real ecommerce business. Prices and products are fictional and the checkout is a demonstration.

## Demo account

Email: `demo@shoplite.example`

Password: `demo123`

These are fixed public test credentials for a client-side simulation, not secure authentication. A session flag is stored for sign-in, and fictional profile and order details are saved locally in this browser; the password is not saved. Do not enter real credentials or personal details. The editable sample contact email does not change the fixed demo login credentials. No payments, addresses or bookings are transmitted.
