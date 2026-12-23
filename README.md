# NavFlow — Interactive Fixed Navigation Menu

A clean, responsive, multi-page website featuring a fixed-position navigation menu built with **HTML5**, **CSS3**, and **vanilla JavaScript**. The navigation bar stays visible across all pages and smoothly updates its background color, font color, height, shadow, and accent highlights on scroll and hover.

## Features

- **Fixed-Position Navbar**: Always visible at the top of the viewport (`position: fixed`) across all five pages.
- **Scroll-Triggered Style Change**: Scrolling past `50px` transitions the menu from a translucent dark hero header with light text to a compact frosted light surface (or dark slate in dark mode) with dark text and elevation shadow.
- **Hover Interactivity & Sliding Indicator**: Hovering over any menu item slides a JavaScript-measured highlight pill smoothly to that item and dynamically updates the menu's accent color (`--nav-accent`), CTA button, and progress bar.
- **Scroll Progress Ribbon**: Real-time scroll percentage indicator along the bottom edge of the fixed navbar.
- **Active Page Detection**: Automatically highlights the current page across `Home`, `About`, `Features`, `Portfolio`, and `Contact`.
- **Responsive Mobile Drawer**: Animated hamburger menu below `768px` with click-outside and `Escape`-key dismissal.
- **Light / Dark Theme Toggle**: Persisted in `localStorage` so the scrolled navbar contrast choice stays active across pages.
- **Interactive Page Demos**:
  - **Home**: Live navbar state telemetry card showing `Top` / `Scrolled`, `scrollY`, hovered item, and active accent hex code.
  - **Portfolio**: Client-side category filter (`All`, `Navigation`, `Motion`, `Layout`).
  - **Contact**: Client-side validated demo form with accessible feedback messages.
- **Accessibility**: Skip-to-content link, `aria-current="page"`, keyboard focus indicators, and `prefers-reduced-motion` support.

## Folder Structure

```text
Web_Dev/
├── index.html              # Home page with live navigation state monitor
├── pages/
│   ├── about.html          # Project goals & repository structure overview
│   ├── features.html       # Interactive behavior & color token breakdown
│   ├── portfolio.html      # Filterable UI mockup gallery
│   └── contact.html        # Client-side validated demo contact form
├── css/
│   └── style.css           # Fixed navbar, scroll/hover states, themes & layout
├── js/
│   └── script.js           # Scroll, hover pill, theme, drawer & form logic
├── assets/
│   └── images/
│       ├── logo.svg        # Vector brand logo
│       └── favicon.svg     # Browser tab icon
├── .gitignore              # Ignores OS, editor & temp files
└── README.md               # Project documentation & Git upload steps
```

## Run Locally

No build step or dependencies are required.

1. Open `index.html` directly in any modern browser, **or**
2. Use a local server (for example, VS Code Live Server or `python -m http.server 8000`) and visit `http://localhost:8000`.

## Upload to Git / GitHub

From inside this folder:

```bash
git init
git add .
git commit -m "Add interactive fixed navigation menu"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

To publish live with **GitHub Pages**: go to your repository's **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
