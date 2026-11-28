# Opening Showcase Templates

<<<<<<< HEAD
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
=======
This is the standalone repository for the opening showcase and the two added designs. It is separate from the main `invitation-web-app` repository.

## Import the prepared project ZIP

The repository currently contains this setup README. To add all showcase source files and media assets, extract the prepared ZIP into this repository root using the PowerShell commands below.

```powershell
git clone https://github.com/Naveen06-A/opening-showcase-templates.git
cd opening-showcase-templates

# Assumes you downloaded opening-showcase-standalone-repo.zip to Downloads.
Expand-Archive -LiteralPath "$HOME\Downloads\opening-showcase-standalone-repo.zip" -DestinationPath "$env:TEMP\opening-showcase-import" -Force
robocopy "$env:TEMP\opening-showcase-import\opening-showcase-repo" "." /E

git add -A
git commit -m "Add opening showcase and two invitation templates"
git push origin main
```

The ZIP contains only the contents prepared from the original `opening-showcase/` folder, with the second ZIP two-template app kept under `templates-two/`.

## Run the opening showcase gallery

Open the repository folder in VS Code and run:

```powershell
npx serve .
```

Open the local URL printed in the terminal.

## Run the bundled Petal Atelier and Gilded Keepsake app

```powershell
cd templates-two
npm install
npm run dev
```

Open the Vite URL printed in the terminal (the app is configured for port 3000).

## Scope

Do not copy this repository into the main invitation app. It is intended to stay separate, and all integrated template files remain inside this repository.
>>>>>>> d3e8f003c4528fb8364cd5253bc4139def74c060
