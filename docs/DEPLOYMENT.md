# GitHub Pages deployment

The site is published directly from the repository root. There is no React build, npm install or generated `dist` folder.

## One-time setup

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Keep the workflow at `.github/workflows/deploy.yml`.

## Publish an update

1. Commit and push changes to `main`.
2. Open the **Actions** tab.
3. Open the latest **Deploy portfolio to GitHub Pages** run.
4. Confirm the Deploy job has completed successfully.
5. Visit the Pages URL and hard-refresh with Ctrl+Shift+R.

You can also run the workflow manually from Actions using **Run workflow**.

## Custom domain

The repository includes a `CNAME` file for `manimaran.dev`. In the domain registrar's DNS zone, configure GitHub Pages records:

### Apex domain

Create these A records for host `@`:

- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

### www subdomain (optional)

Create a CNAME record:

- Host: `www`
- Target: `aimzbrutalz.github.io`

Remove conflicting parking records. Do not remove email MX/TXT records. DNS changes may take time to propagate. In **Settings → Pages**, confirm the custom domain and enable **Enforce HTTPS** once GitHub makes it available.

If DNS is not configured yet, the GitHub Pages URL remains available.

## Troubleshooting

- **Workflow not running:** verify the workflow file is on `main` and Pages source is GitHub Actions.
- **404:** confirm the deployment job succeeded and the repository is public or Pages access is otherwise enabled.
- **White page / missing CSS:** inspect Network requests. This project uses relative paths such as `./assets/css/styles.css` and `./assets/js/main.js`.
- **Old content:** hard-refresh, or test in a private window.
