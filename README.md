# Betnalal Woodcraft — Diamond Tier Website

Premium 4-page React/Next.js site built by PentStack Technologies.
Pages: Home (cinematic scroll hero), Modular Kitchens (finish lab), Portfolio (filterable), Contact (form).

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy (free)
- **Vercel:** push to GitHub → import at vercel.com → deploy. Zero config.
- **Netlify:** drag the folder in, or connect the repo.

## Import into design tools
- **v0 / Lovable:** paste any component file as a starting prompt.
- **Figma:** use the "HTML to Figma" / "Builder.io" plugin on the running site to pull editable layers.

## Structure
- `app/page.tsx` — Home
- `app/kitchens/page.tsx` — Modular Kitchens
- `app/portfolio/page.tsx` — Portfolio
- `app/contact/page.tsx` — Contact
- `app/components/` — Nav, Footer, CinematicHero, shared UI
- `app/theme.js` — colors & fonts (edit brand here)
