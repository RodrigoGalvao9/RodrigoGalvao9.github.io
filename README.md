# Rodrigo Galvão: portfolio

Personal portfolio of Rodrigo Galvão, software engineer and AI engineer. It is a
static, bilingual (Portuguese and English) single-page site with a light and a
dark theme, published with GitHub Pages at
<https://rodrigogalvao9.github.io>.

The hero is a small pixel-art world (a library, a ringed planet, a workshop and a
campfire) painted in code; each place opens a short note. Below it: about, tech
stack, projects, experience and contact.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4, Vitest and Testing Library. There is
no backend, no router and no UI or animation library; the only runtime
dependencies are React, the self-hosted fonts and the Lucide icons.

## Run it locally

Requires Node 22 (see `.nvmrc`).

```sh
npm ci
npm run dev
```

Then open the address Vite prints (usually <http://localhost:5173>).

| Script              | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Starts the dev server with hot reload                     |
| `npm run build`     | Typechecks and builds the site into `dist/`               |
| `npm run preview`   | Serves the built site locally                             |
| `npm run lint`      | Runs ESLint                                               |
| `npm run typecheck` | Runs the TypeScript compiler without emitting             |
| `npm test`          | Runs the tests once                                       |
| `npm run check`     | Lint, typecheck and tests; the same checks the CI runs    |

## Project structure

```text
.github/            Workflows (CI, CodeQL, deploy, labeler), Dependabot, label rules
docs/               Guides: content, design decisions, deployment
public/             Files served as they are: icons, share image, robots.txt, sitemap, humans.txt, 404.html
src/
  assets/resume/    Résumé files (resume.en.pdf, resume.pt.pdf) picked up at build time
  components/
    contact/        Résumé download block
    layout/         Header, navigation, skip link, section wrapper
    sections/       Hero, About, Stack, Projects, Experience, Contact
    projects/       Pieces of the projects section
    ui/             Button and the theme and language toggles
    world/          The pixel-art scene and its interactive regions
  content/          All the text and data of the site, in both languages
  hooks/            Active-section tracking, hero parallax
  i18n/             Language detection, storage and provider
  lib/              Small helpers (date formatting)
  styles/           Color tokens and the scene palette
  theme/            Theme detection, storage and provider
  types/            Shared TypeScript types for the content
```

Tests sit next to the code they cover (`*.test.ts` and `*.test.tsx`).

## Guides

- [Updating the content](docs/content.md): text, projects, images, e-mail, links.
- [Design decisions](docs/design.md): tokens, themes, typography, motion, accessibility.
- [Publishing and automation](docs/deployment.md): GitHub Pages, workflows, security, Dependabot.

## Working on it

Changes go through a pull request to `main`. The CI runs the checks listed above,
CodeQL scans the code and Dependabot keeps dependencies current. Commit messages,
code and documentation are written in English; only the site's own content is
bilingual, and it lives in `src/content/`.

## License

[MIT](LICENSE).
