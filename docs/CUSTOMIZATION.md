# Customize your portfolio

Edit `index.html` for all portfolio text, links and section content. Edit `assets/css/styles.css` for visual styling and `assets/js/main.js` for theme and navigation behavior.

## Important updates before public sharing

1. **Email:** replace both occurrences of `hello@example.com` and the visible placeholder text in the Contact section with an email address you want to publish.
2. **Projects:** add only projects you have actually built. Include a short problem statement, your contribution, technologies used and a working repository/demo link.
3. **Education:** add your institution, dates and achievements if you want to publish them.
4. **Skills:** remove any technology you cannot yet explain or use in a practical task.
5. **Resume:** if you want a resume link, add your PDF under `assets/` and create a link to that exact filename.
6. **Social profiles:** add LinkedIn or other professional profiles only after confirming the URL.

## Theme colors

At the top of `assets/css/styles.css`, edit the CSS custom properties in `:root` (dark theme) and `:root[data-theme="light"]` (light theme).

## Browser title and search preview

Update the `<title>`, meta description and Open Graph metadata in the `<head>` of `index.html`.

## Keep the site working

Keep asset links relative:

- `./assets/css/styles.css`
- `./assets/js/main.js`
- `./assets/favicon.svg`

This makes the site work from a repository subpath and from a custom-domain root.
