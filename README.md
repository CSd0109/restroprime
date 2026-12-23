# VOLTA — Turn the Olive-Wood Board

Zero-library, zero-build-step interactive restaurant website built in plain HTML, CSS, and JavaScript.

## Project Structure

```
volta-pasta/
├─ index.html            # Full page structure
├─ css/
│  └─ style.css          # Registered @property palettes, board, stacking panels, LA SALA, LA TAVOLA, cobalt footer
├─ js/
│  ├─ data.js            # All 6 dishes, saturated color themes, ingredients, stats, hours & copy
│  └─ app.js             # 2D-projected plate ring, drag/fling/snap, olive-oil pour canvas, rolling word, scroll scenes
├─ assets/img/           # 6 transparent WebP pasta plates, olive-wood board & candlelit dining room
└─ _tools/prep.py        # Pillow utility to cut circular transparent WebP plates from overhead PNG/JPGs
```

## Run Locally

Open `index.html` directly in a browser, or run:

```bash
npx serve .
```

Disable hero autoplay (useful for screen recordings) with `?autoplay=0`.
