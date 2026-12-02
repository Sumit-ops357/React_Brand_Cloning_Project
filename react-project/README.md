# React Project

A React landing page for a footwear brand, built with React and Vite. The page includes a navigation bar, a hero message, shopping buttons, and links to online retailers.

## Requirements

- Node.js (current LTS recommended)
- npm

## Getting started

From the project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. The development server supports hot module replacement.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```text
src/
  components/
    Hero.jsx
    Navigation.jsx
  App.jsx
  App.css
  main.jsx
```

The hero and navigation UI are composed in `src/App.jsx`; their styles are in `src/App.css`.

## Images

The components reference image files under `public/images/`:

- `brand_logo.png`
- `Shoe_photo.png`
- `flipkart_logo.png`
- `amazon_logo.png`

Add these files at the listed paths for the logo, shoe image, and retailer icons to display.
