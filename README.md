# Biomedical Informatics Portfolio

A static, accessible portfolio built with Astro and Markdown content. Project entries are validated at build time and generate both home-page cards and dedicated detail pages.

## Getting started

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

The homepage defaults to dark mode and has a CSS-only light-mode switch. The homepage uses the details and project history supplied in Edgar Flores's CV, with GitHub and LinkedIn links from the supplied profiles. Add an ORCID profile URL in `src/pages/index.astro` if you have one, and add public repository URLs to each project's Markdown frontmatter when available. The supplied CV is at `public/cv.pdf`.

## Adding a project

Add one Markdown file to `src/content/projects/`:

```md
---
title: "Project title"
summary: "One-sentence summary."
repository: "https://github.com/your-username/your-project"
technologies:
  - Python
featured: true
---

## Problem
Describe the question or need.

## Architecture
Explain the data and implementation.

## Tech stack
Describe the tools and methods.

## Outcomes
Share verified results and limitations.
```

The frontmatter is type-checked against `src/content.config.ts`. `repository` is optional until you have a public repository URL; add it to display a direct GitHub link. Set `featured: true` to place the project first.

## Deploying to GitHub Pages

Push this repository to GitHub with a `main` branch, then in **Settings → Pages** select **GitHub Actions** as the build and deployment source. The workflow in `.github/workflows/deploy.yml` builds and deploys on each push to `main`.

The workflow configures project-site paths automatically. For a user or organization site, name the repository `<owner>.github.io`. Update the `site` value in `astro.config.mjs` if you use a custom domain.
