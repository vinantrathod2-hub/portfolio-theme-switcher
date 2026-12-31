# Portfolio Light-Dark Theme Switcher

A responsive portfolio website featuring a light-dark theme switcher built with **DOM class toggling** and **CSS custom properties (variables)**.

## Features

- Toggle button in the header with dynamic sun/moon SVG icons and label (`Dark` / `Light`)
- CSS variables for light (`:root, html.light`) and dark (`html.dark`) color palettes
- Root element (`<html>`) class switching between `light` and `dark` on button click
- Persistent theme preference saved in `localStorage`
- Respects system preference via `prefers-color-scheme` on first visit
- Accessible controls (`aria-label`, `aria-pressed`, and focus-visible outlines)
- Smooth color transitions and responsive layout

## Implementation Steps

1. **Header Toggle Button** — Added `#theme-toggle` inside `.site-header` in `index.html`.
2. **CSS Theme Variables** — Defined light and dark color tokens in `styles.css` under `:root, html.light` and `html.dark`.
3. **DOM Class Toggling Script** — Added `script.js` to toggle `light` and `dark` classes on `document.documentElement` when the button is clicked.

## Project Structure

```text
.
├── index.html   # Portfolio markup and header theme toggle button
├── styles.css   # Light/dark CSS variables and responsive styles
├── script.js    # DOM class toggling and theme persistence logic
└── README.md    # Project documentation
```

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/vinantrathod2-hub/portfolio-theme-switcher.git
   ```
2. Open `index.html` in your web browser.
3. Click the **Dark / Light** toggle button in the top-right header to switch themes.
