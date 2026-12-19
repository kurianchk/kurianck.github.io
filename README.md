# kurianck.github.io

A short professional profile with a collapsible section of my YouTube animations, built with Vue 3. There is no build step.

## Edit the profile

The headline, summary, interests, projects and links are in `js/data/profile.js`.

## Light and dark mode

The page follows the system setting, and the button in the top bar switches modes. Both sets of colours are at the top of `css/style.css`.

## Add a video

Add an entry to `videos` in `js/data/videos.js` with the video's id, title, summary and chapters.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk won't work, because browsers block JavaScript modules there.

## Publish

Pushing to `main` deploys the page through `.github/workflows`.
