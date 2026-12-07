# Aftertaste Coffee Bar — Website

An independent, botanical, and interactive digital experience for **Aftertaste Coffee Bar** in BTM Layout, Bengaluru.

## Running Locally

1. **Direct open:** Double-click `index.html` to open directly in your browser.
2. **Local web server (recommended for full video & HTTP testing):**
   - PowerShell (no Node or Python required):
     ```powershell
     powershell -ExecutionPolicy Bypass -File .\serve.ps1
     ```
     Then open `http://localhost:4173`.
   - Or with Node (`npx serve .`) or Python (`python -m http.server 4173`).

## Central Content & Asset Editing

- **13 Gallery Photos:** Replace files in `assets/gallery/` (`gallery-01` through `gallery-13`) and edit captions, order, or day/night tags in `data/gallery.js`.
- **7 Menu Pages:** Replace images in `assets/menu/` (`menu-01.jpg` through `menu-07.jpg`) or edit page titles in `data/menu.js`.
- **Customer Reviews:** Replace placeholder memory slots in `data/reviews.js` (`isPlaceholder: false`) with verified guest notes.
- **Our Story & Space Copy:** Edit `data/story.js` and `data/space.js`.
- **Business Info & Contact Form Endpoint:** Edit `data/business.js`. Add your Formspree / Web3Forms / backend URL to `contactForm.endpoint` to enable live email delivery.
- **Optional Light Natural Wood Photo:** Drop `light-wood-texture.jpg` into `assets/backgrounds/` and uncomment `--bg-light-wood-image` in `styles/tokens.css`.
