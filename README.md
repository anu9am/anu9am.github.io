# Anupam Chatterjee

Welcome to the repository for my personal portfolio website. I am an Electronics and Communication Engineering student specializing in Robotics, Edge AI, and Embedded Systems.

🌐 **Live Website:** [anu9am.github.io](https://anu9am.github.io)

## Overview
This repository hosts the source code for my portfolio, where I document my engineering journey and showcase:

* **Research Experience:** Details of my internships at EPFL, IIT Madras, and IIT Bombay.
* **Hardware & Software Projects:** Systems I have built from scratch.
* **Competitions:** Rapid prototypes and solutions built for national and international engineering challenges.

## Local development

Use Node.js 22.12 or newer and pnpm. The GitHub Pages workflow uses Node 22 and pnpm 9.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm verify` before pushing. It checks TypeScript and TSX formatting, runs Astro diagnostics, builds the static site, and tests the generated HTML. Use `pnpm format` to apply formatting and `pnpm preview` to inspect a successful build.

Pull requests run the same checks without deploying. Pushes to `main` or `master` and manual workflow runs publish the verified `dist/` directory to GitHub Pages.

## Updating the portfolio

| Change | Where to edit |
| --- | --- |
| Profile, CV path, contact details, section order and visibility | `src/data/resume.tsx` |
| Academic profiles and research interests | `src/data/resume.tsx` |
| Paper titles, author order, related projects and arXiv IDs | `src/data/publications.ts` |
| Competition summaries, stories, photos and related projects | `src/data/achievements.ts` |
| Project cards and titles | `src/data/projects.ts` |
| Internship names, dates, supervisors and logos | `src/data/internships.ts` |
| Site URL, theme and blog settings | `src/data/config.ts` |
| Detail page content | `src/components/*Page.tsx` |
| Reusable headers, certificates, references and technology icons | `src/components/detail/` |
| Route metadata and gallery dialog | `src/pages/*.astro` |

Each preprint has a copy button and a matching BibTeX file at `/citations/<id>.bib`. Use a stable, unique ID so links to the paper and citation keep working. The citations describe the arXiv versions. Submissions listed under review have no citation download.

To add a project or internship, create a data entry, a page component, and a matching Astro route. Keep the route and asset filenames case-sensitive. Use paths relative to the site root for files in `public/`. Include `GalleryDialog` once on routes with a `PhotoGallery`.

`pnpm test` checks the existing build for broken local links, missing assets, duplicate IDs, missing image alt attributes, heading and metadata issues, and galleries without a dialog. It does not contact external sites. Rebuild after edits or use `pnpm verify` to run everything.

## Let's Connect
* **LinkedIn:** [linkedin.com/in/anu9am](https://linkedin.com/in/anu9am)
* **Email:** anupam.2327ec1095@kiet.edu
