# Installation and local preview

This is a static HTML, CSS and JavaScript website. Node.js, npm and a bundler are not required.

## Requirements

- A modern browser
- Optional: Python 3 for a local HTTP server
- Git, if you want to clone the repository

## Preview

### Option A: Open the file

Open `index.html` in a browser. Most features work without a server.

### Option B: Start a local server (recommended)

From the repository root:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

On Windows, if `python3` is unavailable, try:

```powershell
py -m http.server 8000
```

Press Ctrl+C in the terminal to stop the server.

## Troubleshooting

- If styles are missing, confirm that `assets/css/styles.css` exists and that the link in `index.html` is unchanged.
- If the theme button does nothing, check that `assets/js/main.js` exists and that the browser console has no JavaScript errors.
- Avoid opening a source file inside `assets` as if it were the homepage; open the root `index.html`.
