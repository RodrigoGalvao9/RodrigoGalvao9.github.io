# Publishing and automation

## Publishing

The site is published by GitHub Actions to GitHub Pages; nothing is built or
committed by hand.

1. In the repository, open **Settings → Pages** and set **Source** to
   **GitHub Actions** (once).
2. Merge to `main`. The `Deploy to GitHub Pages` workflow installs dependencies,
   runs lint, typecheck and tests, builds, and publishes `dist/`.
3. The address is <https://rodrigogalvao9.github.io>. This is a user-site
   repository, so the site is served from the root and Vite's `base` stays `/`.

You can also run the workflow by hand from the **Actions** tab.

Addresses that do not exist show `public/404.html`, which GitHub Pages serves
automatically. It is a single self-contained file (it can be served at any depth, so
it loads nothing else), with the site's colors and both languages.

## Workflows

| Workflow            | Runs on                         | Does                                                  |
| ------------------- | ------------------------------- | ----------------------------------------------------- |
| `ci.yml`            | Pull requests to `main`         | Lint, typecheck, tests, build, audit of runtime deps  |
| `deploy.yml`        | Push to `main`, manual          | The same checks, then publishes to Pages              |
| `codeql.yml`        | Pull requests, `main`, weekly   | CodeQL scan of the code and of the workflows          |
| `dependency-review.yml` | Pull requests               | Blocks new dependencies with high-severity advisories |
| `labeler.yml`       | Pull requests                   | Adds labels from the files changed (`.github/labeler.yml`) |

Pull requests never deploy, and a new push to a pull request cancels the CI run
that is still going.

## Dependabot

`.github/dependabot.yml` opens one grouped pull request a week for npm minor and
patch updates, separate ones for major updates, and one for GitHub Actions.
TypeScript major updates are ignored until `typescript-eslint` supports them.

## One-time repository setup

- **Code security**: turn on Dependabot alerts, Dependabot security updates and
  secret scanning. If GitHub's "default setup" for code scanning is on, turn it off,
  because `codeql.yml` is the advanced setup.
- **Branch protection** for `main`: require a pull request and the checks
  `CI / Check and build` and `CodeQL / Analyze (javascript-typescript)`. The check
  names appear in the list only after the workflows have run once.
- **Labels** used by the labeler and Dependabot:

  ```sh
  for l in setup devops frontend design architecture content i18n tests seo \
           accessibility performance documentation dependencies; do
    gh label create "$l" --force
  done
  ```

## Updating a dependency by hand

Versions are pinned exactly in `package.json`, so add packages with
`npm install --save-exact <package>`. After a change, run `npm run check` and
`npm run build` before opening the pull request.
