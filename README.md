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
| Competition summaries, e-Yantra seasons, stories, photos and related projects | `src/data/achievements.ts` |
| Project cards and titles | `src/data/projects.ts` |
| Internship names, dates, supervisors and logos | `src/data/internships.ts` |
| Site URL, theme and blog settings | `src/data/config.ts` |
| Detail page content | `src/components/*Page.tsx` |
| Reusable headers, certificates, references and technology icons | `src/components/detail/` |
| Route metadata and gallery dialog | `src/pages/**/*.astro` |

Each preprint has a copy button and a matching BibTeX file at `/citations/<id>.bib`. Use a stable, unique ID so links to the paper and citation keep working. The citations describe the arXiv versions. Submissions listed under review have no citation download.

To add a project or internship, create a data entry, a page component, and a matching Astro route. Keep the route and asset filenames case-sensitive. Use paths relative to the site root for files in `public/`. Include `GalleryDialog` once on routes with a `PhotoGallery`.

`pnpm test` checks the existing build for broken local links, missing assets, duplicate IDs, missing image alt attributes, heading and metadata issues, and galleries without a dialog. It does not contact external sites. Rebuild after edits or use `pnpm verify` to run everything.

## Let's Connect
* **LinkedIn:** [linkedin.com/in/anu9am](https://linkedin.com/in/anu9am)
* **Email:** anupam.2327ec1095@kiet.edu

## Competition media and technology marks

The season pages and the TechnoXian and HMEL galleries use selected photos from Arpita Kumari’s [Balancing Builder](https://okayarpita.github.io/achievements/e-yantra/2024-25/), [Maze Solver](https://okayarpita.github.io/achievements/e-yantra/2025-26/), [TechnoXian](https://okayarpita.github.io/achievements/technoxian/) and [HMEL](https://okayarpita.github.io/achievements/hmel/) reports. The photos are served locally from `public/Photos/Competitions/`.

The two arena diagrams and CoppeliaSim preview come from the IIT Bombay e-Yantra task guides (Balancing Builder theme run and Task 2A, MazeSolver Bot theme description). See the [2024–25 finale](https://eyrc24.e-yantra.org/finale#bb) and [2025–26 themes](https://eyrc25.e-yantra.org/eyrc-themes). The season pages and robot projects share the original recordings. Update chapter times in `src/components/detail/RobotRun.tsx` if a recording changes. The Maze Solver log example is from the final seconds of the Task 6 video.

The C and Raspberry Pi marks come from [Devicon](https://github.com/devicons/devicon) under the [MIT license](public/Icons/DEVICON-LICENSE.txt). The Intel, ST and KiCad marks use [Simple Icons](https://simpleicons.org/) paths with local fills. The [MIT App Inventor bee](https://appinventor.mit.edu/landing_page_assets/logos/ai2-bee.svg) and [CoppeliaSim emblem](https://www.coppeliarobotics.com/assets/img/coppeliaSim.svg) come from their respective product sites. The CoppeliaSim icon uses only the circular emblem. OpenSCAD uses its existing PNG. Technical concepts and components without a distinct mark use inline Lucide SVGs.
