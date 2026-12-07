# MostOS — Mostafa Magdy portfolio

A static site in plain HTML, CSS and JavaScript. It has no build step and no dependencies.

```
index.html   page structure
styles.css   all styling and animations
script.js    content (projects, jobs, skills) + phone interactions
```

## Deploy

Pushing to `main` deploys to production on Vercel. `vercel.json` tells Vercel this is a static site, so it skips the install and build steps.

## Editing content (top of `script.js`)

- `CONFIG.cvUrl`: path to your CV PDF (`assets/Mostafa-Magdy-CV.pdf`). The CV buttons are hidden when it is empty.
- `CONFIG.photoUrl`: your photo (`assets/me.jpg`), shown in the About app. Empty shows "MM".
- Each project: `icon` (`assets/icons/`), `shots` (`assets/shots/`), and `play` / `appStore` / `github` links. Anything left empty is hidden.
- `CONFIG.skipBoot: true` skips the startup animation and opens straight on the lock screen.

To change the main colour, edit `--accent` in `styles.css`.
