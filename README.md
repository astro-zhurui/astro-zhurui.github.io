# astro-zhurui.github.io

Personal academic and photography website for Rui Zhu (朱睿), Postdoctoral Researcher at the National Astronomical Observatories, Chinese Academy of Sciences (NAOC).

Live site: https://astro-zhurui.github.io/

## Tech Stack

- [Astro](https://astro.build/) static site with TypeScript
- Bilingual routes (`/en/`, `/zh/`) with English default at `/`
- Unified day/night theme and self-hosted fonts (`Manrope`, `Newsreader`)
- Automated build validation and Playwright end-to-end / accessibility tests
- Deployed to GitHub Pages via GitHub Actions

## Local Development

Requires Node.js ≥ 22.12:

```sh
cd website
npm ci
npm run dev
```

Build and validate:

```sh
cd website
npm run check
npm run build
```

Optional environment variables are documented in `website/.env.example`.

## License

Website content, text, and photographs © Rui Zhu. All rights reserved.
