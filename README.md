# Opening Showcase Templates

This repository brings together the original 11 cinematic opening previews and the two complete designer templates from [tempaltes-design](https://github.com/Naveen06-A/tempaltes-design).

## Gallery order

1. **Petal Atelier — Origami Bloom** (full React/TypeScript template)
2. **Gilded Keepsake — Secret Folio** (full React/TypeScript template)
3. Palace Doors
4. Royal Curtain
5. Courtyard
6. Flower Stage
7. Golden Burst
8. Champagne Celebration
9. Theatre Curtains
10. French Envelope
11. Ivory Doors
12. Royal Palace
13. Blooming Roses

The two designer templates are in `templates-app/`. Their original component architecture, design artwork, chapter components, translations, editor, RSVP UI, and active opening-video assets are retained.

## Run everything locally (Windows PowerShell)

From the repository root:

```powershell
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173/`). The first two gallery cards open the full React templates directly on the same server.

## Build for deployment

```powershell
npm run build
npm run preview
```

The build includes both the main gallery and the nested designer-template page, plus static video and image assets.

## Direct designer preview routes

- Petal Atelier: `/templates-app/?template=petal-atelier-origami-bloom&standalone=1`
- Gilded Keepsake: `/templates-app/?template=gilded-keepsake-secret-folio&standalone=1`

## Opening behavior

Both designer templates use the original source-app opening interaction and the same centered portrait stage in the showcase. The poster and Tap to Open control appear first; the video starts from that user gesture, uses the original muted/audio fallback and playback-rate synchronization, and hands off to the original animated invitation at the end. Replay starts the same sequence again.

## Scope

The original 11 opening animation previews, their media, and their shared invitation behavior are retained. The two older static preview pages remain available as fallback routes. RSVP storage in the designer React app is local browser preview data, not a production RSVP backend.

The source repository contains an extra unused generated clip and two large reference-only AI Studio screenshots that are not required by either active template. The two active opening videos, all design-critical artwork, final frames, posters, and music used by the templates are included.
