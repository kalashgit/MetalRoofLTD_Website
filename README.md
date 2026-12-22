# Metal Roof Ltd website

Astro-based redesign for Metal Roof Ltd, built on the `feat/astro-foundation` branch.

## Stack

- Astro 7
- React 19 for the accessible mobile navigation
- TypeScript
- Tailwind CSS 4 Vite integration
- GSAP and ScrollTrigger for restrained reveal motion

Node.js 22 is required.

## Local development

```bash
npm install
npm run dev
```

## Validation and production build

```bash
npm run check
npm run build
npm run preview
```

The production build runs `astro check` before generating the static site in `dist/`.

## Project structure

- `src/pages/` — homepage and static routes
- `src/pages/projects/[slug].astro` — generated project detail pages
- `src/pages/service-areas/[area].astro` — generated Kent, Sussex, Surrey and London landing pages
- `src/data/projects.ts` — portfolio entries, materials, systems and known completion years
- `src/data/serviceAreas.ts` — verified service-area descriptions and project references
- `src/components/` — shared header, footer, navigation, buttons and hero
- `src/layouts/BaseLayout.astro` — global metadata, canonical URLs and business structured data
- `src/styles/` — design tokens and global styles
- `public/` — favicon, robots.txt and sitemap.xml
- `scripts/copy-project-images.mjs` — copies the supplied root-level JPEG assets into `public/images` before build

## Enquiry workflow

The project enquiry form is a two-step client-side form. It validates project and contact details, preserves material and service-area query preselection, and prepares a `mailto:` draft for the visitor to review and send.

Up to five PDF and DWG files can be selected locally (15 MB each) and their filenames are added to the draft. The website does not upload or attach those files automatically; the visitor must attach them to the email before sending. A real upload endpoint is not configured. No server-side form endpoint or CRM integration is configured.

## SEO

The shared layout provides page-specific titles and descriptions, canonical URLs, Open Graph and Twitter metadata, an SVG favicon and RoofingContractor/WebSite structured data. The sitemap and robots file use the intended production domain, `https://metalroof.ltd.uk`.

When adding project pages, update `src/data/projects.ts` and `public/sitemap.xml`. Keep project locations, systems, completion years and imagery tied to verifiable company sources. Do not invent missing specifications.

## Release notes

The branch is intended to be deployed as a preview first. Review the build output and test the site on real mobile Safari and desktop browsers before replacing the production website. The enquiry form, email handoff, selected-file handling, responsive layouts and accessibility behaviour require end-to-end manual checks before launch.