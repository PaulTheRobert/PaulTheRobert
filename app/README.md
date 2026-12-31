# Portfolio v2

A React + TypeScript single-page portfolio for Paul Robert Davis. This is the current GitHub Pages application; legacy files are preserved separately.

## Develop

From this directory:

```sh
npm ci
npm run dev
```

## Build and test

```sh
npm run build
npx playwright install chromium
npm test
```

The production build is written to `../web/`. GitHub Pages can serve that directory from the repository root; the root `index.html` redirects to it after merging. Relative asset paths and hash-based routes support the repository's GitHub Pages project URL without server rewrites.

To use an existing Chromium installation for tests, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

## Structure

- `src/App.tsx` — layout, routing and page components
- `src/content.ts` — editable content for case studies, career, workshop and field notes
- `src/Lab.tsx` — synthetic, interactive pitch-location demo
- `src/MatchingLab.tsx`, `src/matching.ts` — synthetic customer identity matching demo and pure Levenshtein scoring functions
- `src/styles.css` — responsive design system
- `public/` — site assets
- `tests/` — browser smoke and interaction tests

The previous React/Webpack application remains intact outside this directory (`src/`, `dist/`, etc.). The footer links to the original website.

## Publication review

The career details and documented accomplishments are drawn from the original résumé and a preliminary current-role summary; verify the exact current role, title and employment dates before treating this as an updated résumé. The original employment-project screenshots are not included in the new site. Use only approved, anonymized or synthetic data and examples for public case studies. The baseball lab contains clearly labeled synthetic data and is not connected to a live MLB source. The customer matching lab uses fictional banking and insurance records with deliberately labeled mock customers, not real personal information or the original employer project. The Bay-inspired hero image is AI-generated editorial imagery, not a personal photograph. Workshop and field-note sections provide a foundation for Paul’s real photography and future entries. The public profile links are carried over from the old website; the old phone and email are deliberately not repeated.

## Review screenshots

[Desktop homepage](docs/preview-home.webp) · [Mobile homepage](docs/preview-mobile.webp) · [Career](docs/preview-career.webp) · [MLB Lab](docs/preview-lab.webp) · [Customer matching lab](docs/preview-matching.webp)
