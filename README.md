# Opening Showcase Templates

A single Vite project containing the 16-opening showcase and five full React invitation templates.

## Project structure

```text
.
├── assets/
│   ├── showcase/
│   │   └── thumbnails/          # Gallery card thumbnails
│   └── designer-templates/
│       ├── openings/             # Petal Atelier and Gilded Keepsake videos
│       ├── posters/              # Opening poster images
│       ├── frames/               # Final invitation artwork
│       ├── audio/                # Invitation music
│       └── images/               # Story, venue, and dress-code artwork
├── invite/                      # Original 11 cinematic previews and media
├── petal-atelier/                # Legacy standalone fallback page
├── gilded-keepsake/              # Legacy standalone fallback page
├── templates-app/                # The only React/TypeScript application
│   └── src/
├── index.html                    # Main 13-design gallery
├── vite.config.ts                # Single Vite configuration
├── package.json                  # Single dependency manifest
└── README.md
```

All shared static media lives in the single root `assets/` directory. The React app keeps its components and TypeScript source in `templates-app/src/`; it does not contain another copy of the media or its own Vite/package configuration.

## Run locally (Windows PowerShell)

From the repository root:

```powershell
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173/`).

## Build and type-check

```powershell
npm run typecheck
npm run build
npm run preview
```

The root Vite configuration builds both the gallery and the React designer page, and copies the single root asset tree into the production output.

## Direct designer preview routes

- Petal Atelier: `/templates-app/?template=petal-atelier-origami-bloom&standalone=1`
- Gilded Keepsake: `/templates-app/?template=gilded-keepsake-secret-folio&standalone=1`

## Gallery

The first five cards open the full React templates. The remaining eleven cards open the original cinematic previews. The two standalone HTML pages remain available as legacy fallback pages.

RSVP submissions in the designer preview are stored locally in the browser; they are not connected to a production RSVP backend.


## Import Dove Dispatch and Lilac Lumière media

The complete React components and editor integrations live under `templates-app/src/templates/dove-dispatch/` and `templates-app/src/templates/lilac-lumiere/`. Their original binary opening videos, posters, final frames, and artwork images are imported from the private `Naveen06-A/tempaltes-design` source repository by the **Import private source template media** GitHub Actions workflow.

To run the media import, add a fine-grained GitHub token with **Contents: Read-only** access to `Naveen06-A/tempaltes-design` as the `SOURCE_REPO_READ_TOKEN` Actions secret in this repository. Then open **Actions → Import private source template media → Run workflow**. The workflow places the media in the shared `assets/designer-templates/openings/`, `posters/`, `frames/`, and `images/` folders.
