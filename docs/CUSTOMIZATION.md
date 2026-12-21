# Customization Guide

Most portfolio content is stored in `src/data/portfolio.ts`.

## Profile

Update your email, LinkedIn URL, location, short introduction and other public profile details in `profile`.

## Skills

Keep only skills you can explain and demonstrate in an interview. Group technologies by language, frontend, backend, and database/tools.

## Projects

For each project, update:
- `name`
- `category`
- `description`
- `stack`
- `github`
- `demo` (leave as an empty string if there is no live demo)
- `status`

Use real repository URLs and screenshots. Do not present starter placeholders as completed projects.

## Education and experience

Replace college names, dates and descriptions with verified information. If you have not held an internship or job, describe academic and independent projects honestly.

## Resume

Place the current PDF at `public/assets/resume.pdf`. Keep the filename unchanged unless you also update `profile.resume`.

## Theme and design

Global colors and layout are defined in `src/styles.css`. Theme variables are at the top under `:root` and `:root[data-theme="light"]`.

## Social links

Update `profile.github` and `profile.linkedin`. The GitHub link is initially set to `https://github.com/aimzbrutalz`.
