# Content guide

## Add or edit a project and case study

Create or update one Markdown file in `src/content/projects/`.

- Frontmatter (`category`, `title`, `summary`, `technologies`, optional `repository`, and `featured`) controls the project card.
- The Markdown body becomes the project's case-study page. Use headings such as Problem, Architecture, Tech stack, and Outcomes.
- `repository` is optional. Add the real public repository URL to show a GitHub link.

## Edit certifications

Update the `certifications` array in `src/data/site.ts`. Each item has a `title`, `relevance`, `issuer`, and `year`.

## Update bio, education, or coursework

Edit `description`, `hero`, `about`, or `education` in `src/data/site.ts`. Profile URLs and contact details are in `site.links` in the same file. Set `orcid` to your profile URL when you have one.

## Replace the CV

Replace `public/cv.pdf` with the updated PDF, keeping the same filename.
