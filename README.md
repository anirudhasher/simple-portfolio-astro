# Simple Portfolio

A personal portfolio site with project pages, a blog and a résumé section. Built with Astro and generated as static HTML.

Based on [Astro Simple Portfolio](https://github.com/vito8916/simple-portfolio) by Victor Alvarado.

## Stack

| Tool | Version | Used for |
|---|---|---|
| [Astro](https://astro.build) | 7 | Pages, content, build |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [React](https://react.dev) with [shadcn/ui](https://ui.shadcn.com) | 19 | Homepage tabs, button and badge |
| [TypeScript](https://www.typescriptlang.org) | 6 | Type checking |
| Node.js / npm | 26 / 12 | Tooling |

TypeScript stays on 6 until `@astrojs/check` supports 7.

## Getting started

With [nvm](https://github.com/nvm-sh/nvm) installed:

```sh
git clone https://github.com/anirudhasher/simple-portfolio-astro.git
cd simple-portfolio-astro
nvm install                  # uses the version in .nvmrc
npm install -g npm@latest    # Node 26 ships with npm 11
npm install
npm run dev
```

Then open <http://localhost:4321>.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server |
| `npm run build` | Type-checks, then builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

The dev server may keep running in the background. Use `npx astro dev status` to find it and `npx astro dev stop` to stop it.

## Make it yours

| To change | Edit |
|---|---|
| Name, job title, bio, stats, email, LinkedIn | `ME` in `src/config.ts` |
| Domain, default title and description, logo text | `SITE` in `src/config.ts` |
| Social links | `SOCIALS` in `src/config.ts` |
| Work history | `src/data/Jobs.ts` |
| Education | `src/data/education.ts` |
| Skills | `src/data/hardSkills.ts`, `src/data/softSkills.ts` |
| Languages | `src/data/languages.ts` |
| Navigation menu | `src/data/menu.ts` |
| Profile photo | Add it to `src/assets/`, then set `ME.profileImage` to the file name |
| CV | Replace `public/resume.pdf` |
| Browser tab titles | The `title` in `src/pages/index.astro`, `src/pages/projects/index.astro` and `src/pages/blog/index.astro` |
| Footer | `src/components/Footer.astro` |
| Favicon and default share image | `public/favicon.png`, `public/og-image.webp` |

Set `SITE.website` to your real domain before deploying. The sitemap, canonical links and share images all use it.

**Icons** are SVG files in `src/icons/`, referenced by file name without `.svg`. Before showing a social link, check that its icon exists there: the hidden Facebook entry has no icon file, and the hidden TikTok entry should use `tiktok-fill`.

**Dates** in `src/data/` are `"YYYY-MM-DD"` strings. For a current role or course, set `currentJob` or `currentUni` to `true` to show "Present".

## Adding content

The file name becomes the URL: `src/content/projects/my-app.mdx` is served at `/projects/my-app`. Image paths are relative to the content file, and the build fails if a required field or image is missing.

### Projects

Add an `.mdx` file to `src/content/projects/`. All of these fields are required:

```yaml
---
title: My App
summary: One or two sentences about the project.
tags:
  - React
  - Tailwind
startDate: 2026-01-15
endDate: 2026-03-01
url: https://example.com
cover: './images/my-app/cover.webp'
ogImage: './images/my-app/cover.webp' # shown when the page is shared
---
```

### Blog posts

Add an `.md` or `.mdx` file to `src/content/posts/`:

```yaml
---
title: My first post
description: A short summary for the blog list and search results.
publishDate: 2026-01-15T09:00:00Z
tags:
  - general
cover:
  src: './images/my-first-post/cover.webp'
  alt: 'Describe the image' # optional
---
```

The fields are defined in `src/content.config.ts`.

## Styling

Tailwind 4 is configured in CSS, so there is no `tailwind.config` file. Colors are in the `@theme` block of `src/styles/globals.css`:

| Color | Used for |
|---|---|
| `light-theme`, `dark-theme` | Page background |
| `primary-light`, `primary-dark` | Accent color |
| `primary-hover-light`, `primary-hover-dark` | Accent color on hover |
| `n200`, `n500`, `n700`, `n900` | Text and surfaces |

Each one becomes a set of utility classes, such as `bg-primary-light` or `text-n700`. Dark mode follows the visitor's system setting.

If you use `@apply` in an Astro `<style>` block, start the block with `@reference "../styles/globals.css";` (adjust the path to the file).

## Project structure

```text
public/              Files served as they are (CV, favicon, share image)
src/
  assets/            Images optimized at build time
  components/        Astro and React components
  content/           Projects and blog posts
  data/              Work history, education, skills, menu
  icons/             SVG icons
  layouts/           Shared page layout and meta tags
  lib/               Helper functions
  pages/             Routes
  styles/            Global styles and theme colors
  config.ts          Site and profile settings
  content.config.ts  Content fields
```

## Deployment

Run `npm run build` and upload `dist/` to any static host. On Netlify, Vercel or similar, use:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 26

The site expects to be served from the root of a domain, not a subfolder.

## Dependency overrides

`package.json` has an `overrides` section that applies security fixes to packages used by SVGO and `@tailwindcss/typography`. When updating dependencies, try removing it and running `npm install` and `npm audit`. If the audit is clean, it is no longer needed.

Avoid `npm audit fix --force`, which can downgrade Astro.

## Changelog

### 2.0.0

- Upgraded to Astro 7, Tailwind CSS 4, React 19 and Node 26.
- Moved the Tailwind configuration into `src/styles/globals.css`.
- Fixed the navigation highlight, back button, CV download, contents links, share images and résumé dates.

### 1.1.0

- Added the blog, with two example posts.
- Refactored the layout and pages.

### 1.0.0

- Initial release with Astro 5.

## Credits

- Original template: [Victor Alvarado](https://github.com/vito8916/simple-portfolio)
- Design: [Simple Resume Portfolio](https://www.figma.com/community/file/1213010685692032886/simple-resume-portfolio) on Figma

## License

[MIT](LICENSE)
