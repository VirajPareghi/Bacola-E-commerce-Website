# Bacola – Responsive Grocery eCommerce Website

A responsive, mobile-first grocery eCommerce frontend developed during my **Frontend Developer Internship at DIT Interactive Pvt. Ltd.** (January 2025 – April 2025) as part of my B.Tech. 8th Semester curriculum at Silver Oak College of Engineering & Technology, Ahmedabad.

The project focuses on delivering a clean, intuitive online shopping experience across desktops, tablets, and mobile devices using **HTML5, CSS3, JavaScript, jQuery, Bootstrap 5, and Owl Carousel**.

---

## Key Features

- **Responsive Mobile-First Layout:** Adapts seamlessly across screen sizes from `320px` (mobile) to `1920px+` (large desktop) using Bootstrap's grid system and custom CSS media queries.
- **Storefront Homepage (`index.html`):** Features promotional banners, hero sliders, category navigation, best-seller carousels, and trending product grids.
- **Product Cards & Interactive UI:** Includes product images, pricing (current & discounted), stock badges, ratings, and quick-action buttons.
- **Shopping Cart Functionality:** Client-side cart management powered by jQuery and `localStorage` for adding/removing items, updating quantities, and dynamically updating the cart count.
- **User Authentication UI (`login.html`):** Registration and login forms with client-side validation.
- **About Us Page (`AboutUs.html`):** Brand overview and informational layout matching the storefront design system.
- **Performance Optimized:** Includes minified assets (`index.min.html`, `style.min.css`) alongside readable source files.

---

## Performance Benchmarks

Measured via Lighthouse and cross-browser testing:

| Metric | Result |
| :--- | :--- |
| **First Contentful Paint (FCP)** | `1.2s` |
| **Time to Interactive (TTI)** | `2.8s` |
| **Lighthouse Performance Score** | `86 / 100` |
| **Responsive Breakpoints** | `320px` – `1920px+` |

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3
- **Frontend Framework:** Bootstrap 5
- **JavaScript & Libraries:** JavaScript (ES6+), jQuery (`3.7.1`), Owl Carousel
- **Version Control & Tools:** Git, GitHub, Visual Studio Code, Chrome DevTools

---

## Project Structure

```text
bacola-ecommerce/
├── index.html              # Main grocery storefront page
├── index.min.html          # Minified storefront page
├── AboutUs.html            # About Us page
├── login.html              # Login & registration UI page
└── assets/
    ├── css/
    │   ├── bootstrap.min.css
    │   ├── owl.carousel.min.css
    │   ├── style.css
    │   └── style.min.css
    ├── js/
    │   ├── bootstrap.bundle.min.js
    │   ├── jquery-3.7.1.min.js
    │   ├── main.js
    │   └── owl.carousel.min.js
    ├── fonts/
    └── images/             # Banners, logos, icons, and product images
