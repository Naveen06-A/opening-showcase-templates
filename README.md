# Opening Showcase Templates

A single Vite project containing the 18-entry showcase and sixteen full React invitation templates.

## Project structure

```text
opening-showcase/
├── .github/workflows/
├── assets/
│   ├── archive/                 # Reference-generation material
│   ├── showcase/thumbnails/     # Gallery card images
│   └── templates/
│       ├── shared/audio/
│       ├── petal-atelier/
│       ├── gilded-keepsake/
│       ├── emerald-iris/
│       ├── dove-dispatch/
│       ├── lilac-lumiere/
│       ├── aqua-bloom/
│       └── velvet-solitaire/
├── invite/                      # Legacy cinematic opening previews
├── templates-app/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── templates/            # Seven independent React templates
│       └── types/
├── index.html                   # Showcase gallery
├── showcase.css
├── showcase.js
├── package.json
├── vite.config.ts
└── README.md
```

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

The first sixteen cards open the full React templates. The remaining eleven cards open the original cinematic previews. The two standalone HTML pages remain available as legacy fallback pages.

RSVP submissions in the designer preview are stored locally in the browser; they are not connected to a production RSVP backend.


## Import Dove Dispatch and Lilac Lumière media

The complete React components and editor integrations live under `templates-app/src/templates/dove-dispatch/` and `templates-app/src/templates/lilac-lumiere/`. Their original binary opening videos, posters, final frames, and artwork images are imported from the private `Naveen06-A/tempaltes-design` source repository by the **Import private source template media** GitHub Actions workflow.

To run the media import, add a fine-grained GitHub token with **Contents: Read-only** access to `Naveen06-A/tempaltes-design` as the `SOURCE_REPO_READ_TOKEN` Actions secret in this repository. Then open **Actions → Import private source template media → Run workflow**. The workflow places the media in the shared `assets/designer-templates/openings/`, `posters/`, `frames/`, and `images/` folders.


## Newly integrated React templates

- Arcana of Two — Celestial Tarot
- Azure Horizon — Riviera Bloom
- Château Gates — Estate Manor
- Harmonia Sonata — Music Box
- Lumière Cinema — Premiere Atelier


## Latest integrated React templates

- Grand Overture — Royal Opera & Velvet Stage
- Lantern Lotus — Sky Lanterns & Pavilion
- Riad Zellige — Moroccan Mosaic & Riad
- Sahara Solstice — Desert Boho & Macramé
\n\n## Birthday templates\n\n- Sugar Atelier — Patisserie Cake Factory\n- Retro Mixtape — Hi-Fi Vinyl & Cassette Lounge\n- Cosmic Orbit — Neon Galaxy & Hologram HUD\n- Jungle Safari — Expedition Birthday\n\n\n## Anniversary templates\n\n- Paper Boat Voyage — Sunset Sea & Keepsake Scroll\n- Stained Heart Cathedral — Prismatic Glass & Velvet Wax Seal\n