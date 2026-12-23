# Personal portfolio & blog

A personal site for showcasing my work to recruiters and engineers: a short introduction, projects (browsed as swipeable cards), a learning path, bachelor grades as star ratings, a "what I can offer" system-design view, and a separate blog of short notes. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # type and template check
npm run build     # static output in dist/
```

## Where things live

- `src/data/content.ts`: all the site's content (bio, projects, skills, grades, scenarios).
- `src/components/`: one component per home page section.
- `src/content/blog/`: blog posts as Markdown files.
- `public/projects/`: project screenshots.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which checks, builds and publishes the site to GitHub Pages. Pull requests run the checks and build only.
