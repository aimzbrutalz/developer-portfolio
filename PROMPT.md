# Final AI Implementation Prompt — Manimaran K.

Act as a senior frontend engineer, UI/UX designer, accessibility specialist and DevOps engineer. Build and maintain a complete, recruiter-ready portfolio for **Manimaran K.**, an MCA student specializing in **Java Full-Stack Development**.

## Identity
- Name: Manimaran K.
- Role: MCA Student & Java Full-Stack Developer
- GitHub: https://github.com/aimzbrutalz
- Repository: developer-portfolio
- Hosting: GitHub Pages
- Target URL: https://aimzbrutalz.github.io/developer-portfolio/
- Visual system: premium dark and light themes

## Goal
Present the owner professionally for Java Full-Stack Developer, Junior Software Developer, Backend Developer, Web Developer, Graduate Software Engineer, and software development internship opportunities. Make technical projects, practical skills, education and contact details easy for recruiters to assess.

## Required design
Build a premium, polished, responsive interface with a refined dark theme as the default and a complete light theme. Use restrained gradients, excellent typography, strong hierarchy, accessible contrast, subtle transitions, clean cards and mobile-first navigation. Avoid clutter, excessive motion and generic template styling.

## Sections
1. Hero: name, Java Full-Stack Developer title, concise introduction, opportunity status, project CTA, resume link and social links.
2. About: MCA background, software interests, development focus and honest career summary.
3. Skills: Java, Spring Boot, REST APIs, SQL, MySQL/PostgreSQL, React, JavaScript/TypeScript, Git/GitHub and other verified technologies. Do not imply proficiency in a technology unless the owner confirms it.
4. Projects: searchable/filterable project cards with description, stack, problem solved, features, GitHub URL and optional live demo.
5. Education: MCA and prior qualifications with editable institution, dates and relevant coursework.
6. Experience: internships, training and practical work. If formal experience is absent, emphasize genuine academic and personal projects without inventing employment.
7. Certifications: only completed and verifiable credentials.
8. Resume: view/download PDF.
9. Contact: email, GitHub, LinkedIn and optional properly configured contact form.
10. Footer: quick navigation, social links and current year.

## Engineering requirements
Use React, TypeScript and Vite. Use reusable components, accessible semantic HTML, responsive CSS, maintainable data-driven content, working links, dark/light theme persistence, project filtering, SEO metadata, Open Graph tags, favicon, reduced-motion support and optimized assets. Do not add secrets to client-side code.

## GitHub Pages
Configure Vite with base path `/developer-portfolio/` in CI and `/` locally. Add a GitHub Actions workflow that installs dependencies, runs the production build and deploys `dist/` using the official GitHub Pages artifact and deployment actions. Use GitHub Actions as the Pages source. Document the repository setup and deployment URL.

## Documentation deliverables
Maintain README.md, docs/INSTALLATION.md, docs/DEPLOYMENT.md, docs/CUSTOMIZATION.md, docs/PROJECT_STRUCTURE.md, docs/CONTACT_FORM.md, docs/CONTRIBUTING.md, LICENSE and .gitignore. Documentation must match the actual implementation.

## Quality gates
Run the production build; verify all navigation, theme toggle, project filters, resume link, social links, responsive layouts, accessibility basics, metadata and deployment base path. Never leave fake buttons, invented content or broken links. Report any remaining setup steps clearly.

## Owner content integrity
Use editable placeholders for unknown email, LinkedIn, college, dates, resume and projects. Do not fabricate work experience, achievements, grades, certifications, project completion, testimonials or statistics. Keep all content easy to update in `src/data/portfolio.ts`.

Deliver the complete source project, documentation and exact beginner-friendly GitHub Pages publishing steps.