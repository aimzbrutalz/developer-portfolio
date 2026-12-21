# GitHub Pages Deployment

This project deploys through GitHub Actions.

## First-time setup

1. Create a public repository named `developer-portfolio` under the GitHub account `aimzbrutalz`.
2. Add this project and push the `main` branch.
3. Open repository **Settings → Pages**.
4. Set **Build and deployment → Source** to **GitHub Actions**.
5. Open **Actions** and inspect the `Deploy portfolio to GitHub Pages` workflow.
6. When deployment succeeds, visit `https://aimzbrutalz.github.io/developer-portfolio/`.

## Git commands

From the project directory:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/aimzbrutalz/developer-portfolio.git
git push -u origin main
```

If the repository already has a Git history, do not run `git init` or add a second remote. Just commit and push your changes.

## Future updates

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Each push to `main` triggers the workflow automatically.

## Repository rename

The Vite base path is set to `/developer-portfolio/` in `vite.config.ts`. If you change the repository name, update that path and redeploy.

## Custom domain (optional)

In GitHub repository **Settings → Pages**, configure the custom domain after setting up its DNS records. Enable HTTPS when GitHub makes it available. A custom domain is optional; the default GitHub Pages URL works without payment.
