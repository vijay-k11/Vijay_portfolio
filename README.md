# Vijay Kankanampati — Portfolio

A single-page portfolio built from the resume content: summary, skills, projects,
education, certifications, and activities — styled around a circuit-board /
PCB motif (fitting, given the IoT and embedded-systems background).

## Files
- `index.html` — page structure and content
- `style.css` — all styling (colors, type, layout, animation)
- `script.js` — lights up each section's "node" on the trace rail as you scroll

No build tools, no frameworks, no `npm install` needed — it's plain HTML/CSS/JS.

## How to run it in VS Code

1. Unzip the folder and open it in VS Code (`File > Open Folder…`).
2. Easiest option: install the **Live Server** extension (by Ritwick Dey) from
   the Extensions panel, then right-click `index.html` → **Open with Live Server**.
   It'll open in your browser at `http://127.0.0.1:5500` and auto-refresh on save.
3. No-extension option: just double-click `index.html` (or right-click →
   **Reveal in File Explorer** → open it) to view it directly in a browser.

## Customizing
- Swap colors in the `:root` block at the top of `style.css`.
- Add/edit projects, certifications, or skills directly in `index.html`.
- Fonts are pulled from Google Fonts (Space Grotesk, Inter, JetBrains Mono) via
  the `<link>` tags in `index.html`'s `<head>`.
