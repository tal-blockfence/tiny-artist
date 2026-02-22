# 🎨 Tiny Artist

A drawing app for kids, built with React + Vite.

## Features

### Home Screen
- **Category browser** — pick a drawing reference from themed categories (Animals, Space)
- **My Paintings** — view, resume, or delete saved paintings, with a count badge
- **Language picker** — switch between English and Hebrew (with full RTL layout support)

### Drawing Canvas
- **Freehand drawing** — smooth brush strokes with mouse and touch support
- **Color palette** — 9 colors to choose from
- **Brush sizes** — 4 sizes (thin to thick)
- **Fill tool** — flood-fill any area with the selected color
- **Undo** — step back through up to 50 actions
- **Clear** — wipe the canvas and start fresh (also undoable)
- **Reference image** — the chosen drawing is shown in the corner as a guide; can be toggled on/off
- **Save** — saves the painting to local storage with a thumbnail
- **Back prompt** — reminds the user to save before leaving if there are unsaved changes (skipped if already saved)

### Persistence
- Paintings are stored in `localStorage` — they survive page refreshes
- Resuming a painting restores the exact canvas state

## Tech Stack

- **React 19** with hooks
- **Vite 7** for bundling and dev server
- **HTML5 Canvas API** for drawing and flood fill
- **localStorage** for persistence
- No external UI libraries

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── App.jsx            # Drawing canvas + navigation
├── HomeScreen.jsx     # Category browser + My Paintings
├── LangPicker.jsx     # EN / Hebrew language toggle
├── LangContext.jsx    # Language React context
├── i18n.js            # English + Hebrew translations
├── storage.js         # localStorage helpers
└── data/
    └── drawings.js    # SVG reference illustrations + categories
```
