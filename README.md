# BELLA VISTA – Italian Kitchen & Fine Dining

A complete, responsive, luxury Italian restaurant website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

> **Portfolio Demo Notice:** All reservations, contact details, customer testimonials, and map placeholders are illustrative demo features and are not connected to a live backend or real restaurant booking system.

## Features

- **Luxury Visual Identity**: Deep charcoal (`#151515`), dark background (`#1D1B19`), warm cream (`#F5F0E8`), and gold (`#C9A45C`) palette paired with *Playfair Display* & *Inter*.
- **Sticky Navigation & Mobile Menu**: Smooth scrolling, active section highlighting, responsive hamburger menu, live cart counter, and wishlist filter trigger.
- **Special Dishes & Complete Menu**: 6 signature dishes plus a filterable menu (`All`, `Starters`, `Pizza`, `Pasta`, `Main Course`, `Desserts`, `Beverages`, and `Wishlist`).
- **Shopping Cart Drawer**: Add/remove items, increment/decrement quantities, automatic subtotal + 5% demo tax calculation in INR (`₹`), toast notifications, and `LocalStorage` persistence.
- **Wishlist Persistence**: Save favorite dishes with `LocalStorage` and filter by saved favorites.
- **Table Reservation & Contact Forms**: Client-side validation including non-past date enforcement and demo confirmation messages.
- **Gallery Lightbox**: Interactive image preview modal with keyboard (`ArrowLeft`, `ArrowRight`, `Escape`) and button navigation.

## Project Structure

```text
bella-vista-restaurant/
├── index.html          # Semantic HTML5 layout & all page sections
├── css/
│   └── style.css       # Design tokens, section styles, animations & media queries
├── js/
│   ├── menu.js         # Menu dataset, category filtering & wishlist persistence
│   ├── cart.js         # Cart state, LocalStorage persistence & drawer UI
│   ├── reservation.js  # Reservation, contact & newsletter form validation
│   ├── gallery.js      # Gallery lightbox modal & keyboard navigation
│   └── main.js         # Preloader, scroll spy, mobile nav, modal & toast utilities
├── images/             # Local high-resolution food, interior & portrait images
└── README.md           # Project documentation
```

## Running Locally

1. Open a terminal inside `bella-vista-restaurant/`.
2. Start a local static server:
   ```bash
   python -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

## Customizing Menu & Images

- **Change Food Images**: Replace any image inside `images/` with your own `.jpg`/`.png` file, or update the `image` path in `js/menu.js` and `index.html`.
- **Edit Menu Items & Prices**: Open `js/menu.js` and edit the `MENU_ITEMS` array (`name`, `category`, `price`, `rating`, `dietary`, `special`, `image`, `description`).
