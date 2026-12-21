# Manimaran K. — Developer Portfolio

A responsive, accessible personal portfolio for **Manimaran K.**, focused on Java Full-Stack Development.

**Live site:** [https://manimaran.dev ](https://aimzbrutalz.github.io/developer-portfolio/) 
**GitHub:** https://github.com/aimzbrutalz

## Highlights

- Responsive layout for desktop, tablet and mobile
- Dark and light themes with a saved preference
- Mobile navigation
- About, skills, projects, education and contact sections
- Semantic HTML and keyboard-visible focus states
- Reduced-motion support
- No framework, package manager or build step required
- GitHub Actions deployment to GitHub Pages

## Deploy

This repository is configured for GitHub Pages using GitHub Actions.

1. Open **Settings → Pages** in the repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push changes to the `main` branch, or manually run the workflow from **Actions**.
4. Open the deployed URL after the workflow succeeds.

The workflow publishes the repository root as a static site. Relative asset paths allow the site to work at both the repository URL and a custom-domain root.

## Run locally

You can open `index.html` directly in a browser, or start a local server from the repository folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Customize before sharing

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for the content that should be personalized. In particular:

- Replace the example email address in `index.html`.
- Add verified project descriptions and repository links.
- Update education details if you want to show your institution and dates.
- Add a real resume PDF only after placing it in the assets folder and linking it.
- Update skills to reflect tools you can confidently discuss.

## Project documentation

- [Installation and local preview](docs/INSTALLATION.md)
- [GitHub Pages deployment](docs/DEPLOYMENT.md)
- [Content customization](docs/CUSTOMIZATION.md)
- [Project structure](docs/PROJECT_STRUCTURE.md)
- [Contact section](docs/CONTACT.md)
- [Contributing](CONTRIBUTING.md)

## License

MIT — see [LICENSE](LICENSE).
