# Vaishnavi — Personal Portfolio

A responsive, static HTML/CSS/JavaScript portfolio in a warm beige and brown editorial style. It uses no build step or framework and is ready for GitHub Pages or Cloudflare Pages.

## Included
- `index.html` — portfolio content and sections
- `styles.css` — responsive layout, beige/brown theme, custom project illustrations and animations
- `script.js` — mobile navigation, reveal-on-scroll effects and scroll progress
- `assets/vaishnavi-resume.pdf` — downloadable resume
- `resume.tex` — editable LaTeX resume source
- `_redirects` — Cloudflare Pages fallback rule

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Publish with GitHub + Cloudflare Pages
1. Create a new public GitHub repository, for example `vaishnavi-portfolio`.
2. Extract this ZIP and open a terminal in the extracted folder.
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Add personal portfolio"
   git branch -M main
   git remote add origin https://github.com/vaishbadam/vaishnavi-portfolio.git
   git push -u origin main
   ```
   If you choose a different repository name, update the remote URL accordingly.
4. Sign in to Cloudflare and open **Workers & Pages → Create → Pages → Connect to Git**.
5. Select your GitHub repository.
6. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (the repository root).
7. Select **Save and Deploy**. Cloudflare will provide a `*.pages.dev` URL.
8. Every push to the connected branch will trigger a new deployment.

## Personalize before publishing
- Replace the LinkedIn placeholder only if/when you have your public profile URL. No LinkedIn URL was supplied, so this portfolio does not invent one.
- The project links currently lead to your GitHub profile because individual repository URLs were not supplied.
- Confirm your phone number, email, education details, and resume content before making the site public.
- Add individual GitHub repository links when those repositories are published.

## Notes
- This is a static site: no server, database, npm install, or build command is required.
- The portfolio intentionally has no profile photo.
