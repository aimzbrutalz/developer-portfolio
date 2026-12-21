# Project Structure

```text
developer-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Build and deploy to GitHub Pages
├── docs/
│   ├── INSTALLATION.md
│   ├── DEPLOYMENT.md
│   ├── CUSTOMIZATION.md
│   ├── PROJECT_STRUCTURE.md
│   ├── CONTACT_FORM.md
│   └── CONTRIBUTING.md
├── public/
│   ├── assets/
│   │   └── resume.pdf          # Add your own resume here
│   ├── favicon.svg
│   └── 404.html
├── src/
│   ├── components/
│   │   └── SectionTitle.tsx
│   ├── data/
│   │   └── portfolio.ts        # Editable profile, skills and project content
│   ├── App.tsx                 # Main page sections and interactions
│   ├── main.tsx                # React entry point
│   └── styles.css              # Responsive styling and themes
├── .gitignore
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts
└── README.md
```

## Architecture notes

- Content is separated from presentation in `src/data/portfolio.ts`.
- `App.tsx` composes the page sections and local interactions.
- `SectionTitle.tsx` is a reusable presentation component.
- `styles.css` owns responsive layouts and dark/light theme tokens.
- GitHub Actions builds `dist/` and publishes it to GitHub Pages.
