# Opening Showcase Templates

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