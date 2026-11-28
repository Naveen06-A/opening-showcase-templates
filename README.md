# Opening Showcase Templates

A standalone, responsive gallery for **13 preview choices**:

- **11 cinematic opening variations**: Palace Doors, Royal Curtain, Courtyard, Flower Stage, Golden Burst, Champagne Celebration, Theatre Curtains, French Envelope, Ivory Doors, Royal Palace, and Blooming Roses. These use the original invitation preview page with a distinct opening animation selected by the `opening` query parameter.
- **Petal Atelier — Origami Bloom**: its own invitation page, opening video, artwork, story chapters, event timeline, RSVP preview, and optional music.
- **Gilded Keepsake — Secret Folio**: its own invitation page, opening video, artwork, story chapters, event timeline, RSVP preview, and optional music.

## Run locally on Windows

From the repository root in PowerShell:

```powershell
npx --yes serve . -l 8080
```

Open the local URL printed by the command, normally `http://localhost:8080`.

You can also run:

```powershell
npx --yes http-server . -p 8080
```

A local static server is recommended instead of opening the HTML files with `file://`, because browsers restrict local video and media loading in file mode.

## Preview routes

- Gallery: `/`
- Original 11 opening variations: `/invite/index.html?opening=doors&view=single` (replace `doors` with any of the 11 opening IDs)
- Petal Atelier: `/petal-atelier/`
- Gilded Keepsake: `/gilded-keepsake/`

The gallery cards are now present directly in `index.html`; they do not depend on JavaScript to appear. JavaScript is used only for hover prefetch and the opening-card loading effect.

## Notes

The original 11 are distinct opening-animation variants that use the shared Meera & Kabir invitation layout. Petal Atelier and Gilded Keepsake are the two separate designer invitation layouts supplied in the second ZIP.

RSVP submissions on the two designer pages are preview-only and are not connected to a production RSVP backend.
