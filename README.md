# The David Caldwell Project — website

A self-contained static website about David Caldwell (1725–1824) — Presbyterian
minister, educator, self-taught physician, and patriot of Revolutionary-era North
Carolina — and his wife Rachel Craighead Caldwell.

## Running it

No build step. Open `index.html` in any web browser. All pages are linked from the
top navigation.

## Publishing on GitHub Pages

Publish the contents of this folder as the site root. In the GitHub repository, the
top level should contain `index.html`, the other `.html` pages, and the `assets`
folder side by side.

Correct:

```text
index.html
biography.html
assets/
  styles.css
  nav.js
  img/
```

If the repository instead contains another folder named `caldwell-site` and the
HTML files are inside that folder, GitHub Pages may publish the wrong root and the
visual styling/images will appear missing.

In GitHub, go to Settings > Pages and set:

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

The `.nojekyll` file is included so GitHub Pages serves the static files exactly as
they are.

## Structure

- `index.html` — Home
- `biography.html` — Full life narrative
- `timeline.html` — Dated chronology (1725–1824)
- `academy.html` — Caldwell's "Log College"
- `ministry.html` — Buffalo & Alamance churches
- `revolution.html` — Regulators, the Revolution, public life
- `people.html` — Rachel Caldwell, students, associates
- `archive.html` — Document collections (scaffold)
- `maps.html` — Places + historical maps
- `sources.html` — Citations, image & media credits
- `assets/styles.css` — Shared stylesheet (forest-green theme)
- `assets/nav.js` — Mobile nav + active-link handling
- `assets/img/` — Images (Caldwell busts, stylized map)
- `david-caldwell.master.md` — Project's central reference file

## Credits

Forensic reconstruction busts of David and Rachel Caldwell by sculptor Michiel Van
der Sommen (David Caldwell Historic Park Interpretive Center, Greensboro, NC), used
by permission. Full source and image credits are on the Sources page.
