# SCR — Simple Cross Reference Bible

A lightweight, responsive Bible reader starter project for GitHub Pages.

## Included in this starter

- Navigation across all 66 Bible books and chapters
- King James Version (KJV) chapter reading
- Curated cross-reference panel for selected verses
- Reference search (for example, `John 3:16`)
- Keyword search within the currently open chapter
- Bookmarks saved in the browser
- Verse highlighting saved in the browser
- Dark mode saved in the browser
- Mobile-friendly layout

## Important data and translation notes

### KJV
The app loads KJV chapter text from the public `bible-api.com` service. This means the site needs an internet connection and depends on that service being available. The KJV is public domain.

### NASB
NASB is deliberately not bundled or fetched in this starter. It is copyrighted by The Lockman Foundation. Obtain the appropriate permission/licence before adding its full text or an electronic retrieval database. The disabled translation option is a placeholder, not a working NASB edition.

### Cross-references
The first release includes a small, manually curated set in `script.js` under `CROSS_REFERENCES`. Add entries using the same format:

```js
"John 3:16": [
  ["Romans 5:8", "God demonstrates his love through Christ's death."],
  ["1 John 4:9-10", "God's love is revealed in sending his Son."]
]
```

The reference must use the same spelling as the Bible book selector. The linked verse range can be opened by clicking the reference.

## Run locally

Because the app calls an external Bible text service, run it from a local web server rather than opening `index.html` as a file.

With Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public repository** named `scr-simple-cross-reference-bible` (or another name).
2. Upload the contents of this project folder to the repository root. `index.html` must be at the root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish the site. The URL will look like:
   `https://YOUR-USERNAME.github.io/scr-simple-cross-reference-bible/`

For updates, edit the files in GitHub and commit the changes. Pages will publish the updated site automatically.

## Where to edit

- `index.html` — page structure and labels
- `style.css` — colors, typography, spacing and responsive layout
- `script.js` — navigation, verse actions, curated cross-references and search
- `data/cross-references.json` — an example data file for a future move of reference data out of the main script

## Current limitations / sensible next steps

1. Keyword search searches only the chapter currently loaded. A full-Bible keyword search needs a local indexed KJV dataset or a dedicated search service.
2. Cross-references are intentionally curated starter examples, not a complete reference corpus.
3. Bookmarks and highlights are stored in the current browser using `localStorage`; they do not sync between devices.
4. NASB comparison should be enabled only after the appropriate permission and licensed text source are in place.
5. Consider adding an offline KJV dataset and automated tests once the first version is deployed.
