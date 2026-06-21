# Birthday Website GIF Guide

This guide explains where to add the custom animated GIFs and what filenames to use.

## Required GIFs (New)

Please place your custom GIF files inside the `images/gifs/` folder:

| Filename | Description | Location | Visual Styling |
| :--- | :--- | :--- | :--- |
| `welcome-bear.gif` | A small cute teddy bear GIF | Welcome Page (bottom-right corner) | Gentle floating and rotating animation. Auto-scales on mobile screens. |
| `birthday-surprise.gif` | Main birthday surprise GIF | Center overlay (triggered 1s after blowing out the candle) | Centered on screen, surrounded by soft sparkles and floating pink hearts. |
| `love-hearts.gif` | A small decorative hearts GIF | Final Letter Page (top-right corner) | Soft floating and scaling animation. Auto-scales on mobile screens. |

## Existing GIFs

These are the GIFs already present or referenced in other parts of the site:

| Filename | Description | Location |
| :--- | :--- | :--- |
| `loading.gif` | Loading screen GIF | Displayed while the page initialises. |
| `question.gif` | A cute question GIF | Displayed on the Yes/No relationship question card. |
| `celebration.gif` | A celebration GIF | Displayed on the positive reaction page. |
| `confetti.gif` | A confetti overlay GIF | Displayed in the final page card background. |
| `sparkles.gif` | A sparkles overlay GIF | Displayed floating near the final card title. |

## Important Notes

- **Graceful Hiding**: If any of the new GIFs are missing, the website will hide them gracefully without showing broken image icons. The layout and other text/buttons will continue to function normally.
- **Local Paths**: Make sure the files are placed directly in the `images/gifs/` subdirectory.
