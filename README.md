## Cancer Awareness & Support

A simple, responsive React + Vite web app for raising cancer awareness and offering a friendly way to reach out for support. Includes a hero banner, intro section, contact form (no backend), and a real‑time inspirational quotes widget powered by a public API.

### Features
- Hero landing section with banner image and overlay message
- Contact form (Name, Email, Message) — client‑only
- Real‑time inspirational quotes (auto‑refresh every 15s + manual refresh)
- Responsive layout and accessible form labels
- Works out of the box with Vite

### Tech Stack
- React 19
- Vite 7
- CSS (responsive, mobile-first)

### Getting Started
1) Install dependencies
```bash
npm install
```
2) Start the dev server
```bash
npm run dev
```
3) Build for production
```bash
npm run build
```
4) Preview the production build
```bash
npm run preview


### Quotes API
- Source: Quotable
- Endpoint: `https://api.quotable.io/random?tags=inspirational`
- No API key required for this demo.
- To change the source or tags, edit the fetch URL in `src/App.jsx`.

### Customization
- Banner image: update the `src` for `.hero-image` in `src/App.jsx`.
  - Local file: put an image in `public/` and reference it via `/your-image.jpg`.
- Colors / spacing / typography: adjust in `src/App.css` and `src/index.css`.
- Form behavior: currently alerts and resets; connect to your backend, Formspree, or Netlify Forms as needed.

### Accessibility
- Semantic headings and labeled inputs
- Focus states on inputs
- Clear button labels and ARIA for the quote refresh

### Deployment
- Any static host works (Vercel, Netlify, GitHub Pages)
- Build: `npm run build`
- Deploy the `dist/` directory

### Acknowledgements
- Quotes by [Quotable](https://github.com/lukePeavey/quotable)
- Banner image: replace with your own or credit its source (demo uses an Unsplash URL)

### License
MIT