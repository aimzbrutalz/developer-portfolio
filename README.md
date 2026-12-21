# Manimaran K. — Java Full-Stack Developer Portfolio

A responsive personal portfolio starter for **Manimaran K.**, an MCA student focused on Java Full-Stack Development. Built with React, TypeScript and Vite; deployed for free with GitHub Pages.

> Important: Replace all sample/placeholder details in `src/data/portfolio.ts` before sharing this portfolio with recruiters. Only list skills, projects, certifications and experience that are accurate.

## Features

- Premium dark and light themes (theme preference is saved in the browser)
- Responsive desktop, tablet and mobile layout
- About, skills, projects, education, experience and contact sections
- Project category filtering
- GitHub, LinkedIn, email and resume links
- SEO metadata and custom favicon
- GitHub Actions deployment to GitHub Pages
- Reduced-motion accessibility support

## Technology stack

- React 18
- TypeScript
- Vite
- CSS
- Lucide React icons
- GitHub Actions and GitHub Pages

## Requirements

- Node.js 20 or later
- npm 10 or later
- Git
- A GitHub account

## Run locally

```bash
git clone https://github.com/aimzbrutalz/developer-portfolio.git
cd developer-portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in the `dist/` directory.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named `developer-portfolio` under `aimzbrutalz`.
2. Push this project to the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` will build and deploy the site whenever you push to `main`.
6. Open the **Actions** tab and wait for the `Deploy portfolio to GitHub Pages` workflow to finish successfully.
7. Your site URL will be `https://aimzbrutalz.github.io/developer-portfolio/`.

The Vite base path is configured for this exact repository name. If you rename the repository, update `base` in `vite.config.ts` to `"/NEW-REPOSITORY-NAME/"`.

## Personalize your portfolio

Edit `src/data/portfolio.ts`:

- `profile`: name, professional summary, location, email, GitHub, LinkedIn and resume path
- `skills`: skill categories and technologies you can confidently discuss
- `projects`: project names, descriptions, stacks, GitHub URLs and optional live demos
- `education`: college, qualification, dates and coursework
- `experience`: internships, training and practical project experience
- `certifications`: completed, verifiable certifications only

## Add your resume

1. Export your resume as a PDF.
2. Save it as `public/assets/resume.pdf`.
3. The Resume button links to that file automatically.
4. Commit and push the file.

Do not commit private information that you do not want publicly available.

## Contact links

The current contact section uses a `mailto:` link; it does not submit data to a server. Update `profile.email` and `profile.linkedin` in `src/data/portfolio.ts`.

If you later add a contact form, use a provider such as Formspree or your own backend. Follow `docs/CONTACT_FORM.md`. Never put secret API keys in frontend code or a public repository.

## Documentation

- [Installation](docs/INSTALLATION.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Customization](docs/CUSTOMIZATION.md)
- [Project structure](docs/PROJECT_STRUCTURE.md)
- [Contact form](docs/CONTACT_FORM.md)
- [Contributing](docs/CONTRIBUTING.md)

## Troubleshooting

- **404 after deployment:** Confirm Pages source is set to GitHub Actions and check the Actions workflow.
- **Blank page/assets missing:** Verify `base` in `vite.config.ts` matches the repository name and use relative asset references or `import.meta.env.BASE_URL`.
- **Workflow dependency installation fails:** Check the Node.js version and dependency versions, then rerun the workflow. You can generate and commit `package-lock.json` locally with `npm install` for reproducible installs.
- **Resume link fails:** Confirm the file exists at `public/assets/resume.pdf` and the filename is exactly `resume.pdf`.
- **Changes are not visible:** Wait for the workflow to finish, then hard-refresh the browser.

## License

MIT. See [LICENSE](LICENSE).

## Author

**Manimaran K.**  
GitHub: https://github.com/aimzbrutalz
