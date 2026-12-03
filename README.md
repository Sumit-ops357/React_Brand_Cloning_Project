# React Projects

This repository contains two independent React applications built with Vite.

## Projects

### [React Project 1](./react-project)

A footwear-brand landing page with navigation, a hero section, shopping buttons, and retailer links.

### [React Project 2](./react-project2)

A contact page with navigation, contact information, and a form with support-chat, call, and email actions.

## Project structure

### React Project 1

```text
react-project/
├── public/
│   ├── images/                 # Brand, shoe, and retailer images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Hero.jsx
│   │   └── Navigation.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### React Project 2

```text
react-project2/
├── public/
│   ├── images/                 # Contact page images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── ContactForm.jsx
│   │   ├── ContactHeader.jsx
│   │   └── Navigation.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting started

Each project has its own dependencies and development server. Open a terminal in the project directory you want to run, then install dependencies and start Vite:

```bash
npm install
npm run dev
```

For example:

```bash
cd react-project2
npm install
npm run dev
```

Both projects provide the following scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |
