# Opening Showcase Templates

A standalone, responsive preview gallery for the 11 original cinematic opening animations plus two imported designer invitation templates:

- **Petal Atelier — Origami Bloom**: paper-petal reveal, Lake Como invitation, story chapters, event timeline, stay details, RSVP preview, and optional music.
- **Gilded Keepsake — Secret Folio**: heirloom folio reveal, Versailles invitation, story chapters, event timeline, stay details, RSVP preview, and optional music.

## Run locally

No build step or package installation is required for the gallery and its two added template previews.

1. Extract the project ZIP.
2. Open a terminal in the extracted project root.
3. Start a local static server:

   ```bash
   python -m http.server 8080
   ```

4. Open `http://localhost:8080/opening-showcase/`.
5. Select **Petal Atelier** or **Gilded Keepsake** to preview the template.

A local server is recommended instead of opening `index.html` with `file://`, because browsers restrict local video and media loading in file mode.

## Scope of this merge

The two new template pages and their supporting artwork, posters, video, and music are contained in this `opening-showcase` folder. The original 11 gallery entries, their existing preview page, and their opening-video assets are retained. The parent application and its other directories are not changed by this merge.

RSVP submissions on the two standalone preview pages are saved only in the current browser's local storage; they are demonstration data, not a connection to a live RSVP backend.
