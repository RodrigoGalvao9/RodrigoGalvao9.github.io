# Updating the content

Nothing about the text of the site lives in the components. Everything is data in
`src/content/`, and each visible string has an English and a Portuguese version
(`{ en: '…', pt: '…' }`). The tests fail if a language is missing, if a list has a
different length in each language, or if a link is not a valid `https` URL, so a
half-finished edit is caught before it ships.

| File          | What it holds                                                          |
| ------------- | ---------------------------------------------------------------------- |
| `profile.ts`  | Name, title, hero tagline, quote and summary, About, location, contact |
| `stack.ts`    | Groups of technologies                                                 |
| `projects.ts` | Every project: summary, technologies, facets, links, status, image     |
| `experience.ts` | Jobs, education, certifications, spoken languages                   |
| `world.ts`    | The names and notes of the four regions in the hero scene              |
| `ui.ts`       | Interface strings: navigation, buttons, labels                         |
| `site.ts`     | Page title and description, derived from the profile                   |

## Add or edit a project

Add an entry to `projects` in `src/content/projects.ts`.

- `id` must be unique and is also used for the heading `id`.
- `featured: true` shows it in the main list; the first featured project is shown
  larger. Projects without it appear under "Other projects".
- `status` is optional and shown next to the name (for example "In development").
- `repositories` takes one or more `{ label, url }`; `demo` is optional.

## Add a project image

1. Export the image as WebP or AVIF, about 1600 × 1000 px (16:10). The first
   featured project crops it to 2:1, so keep the subject near the center.
2. Put it in `public/projects/`, for example `public/projects/ocean.webp`.
3. Reference it in the project:

   ```ts
   image: {
     src: '/projects/ocean.webp',
     alt: { en: 'The Ocean chat answering a tide question', pt: 'O chat do Ocean respondendo sobre marés' },
   },
   ```

The "Screenshot coming soon" frame disappears on its own. Describe what the image
shows in `alt`, in both languages.

## Add or update the résumé

Drop the files in `src/assets/resume/` with these names; the site finds them at
build time and nothing else needs editing:

- `resume.en.pdf`: shown when the site is in English.
- `resume.pt.pdf`: shown when the site is in Portuguese.

`.docx` works too (`resume.en.docx`); a PDF wins if both exist. If only one language
has a file, the other language's visitors get it with a note saying so. With no
files the whole block stays hidden. Downloads are named
`Rodrigo_Galvao_Resume_EN` and `Rodrigo_Galvao_Curriculo_PT` (change them in
`src/content/resume.ts`). The repository is public, so publish a version without
private details such as a home address.

## Change the contact e-mail or links

Edit `links` in `src/content/profile.ts`. The Contact section and the links in the hero
read from there. Two other places repeat the public data for crawlers and link
previews and must be updated by hand; a test fails if they drift from the profile:

- `index.html`: the `<title>`, `description`, Open Graph and Twitter tags, and the
  JSON-LD `Person` block.
- `public/sitemap.xml` and `public/robots.txt`, only if the site address changes
  (also `SITE_URL` in `src/content/site.ts`).
- `public/humans.txt`, the credits file, and `src/lib/consoleGreeting.ts`, the browser console message

## Change the hero scene

- The notes shown when a place is selected, and the labels, are in
  `src/content/world.ts`.
- The artwork is drawn in code in `src/components/world/scene.ts` on a 192 × 96
  pixel grid. Colors come from `src/styles/world.css`: every fill needs a
  `--w-<name>` value in the night block and in the day block, and a `.w-<name>`
  class. A test checks both.

## Share image and icons

`public/og-image.png` (1200 × 630) is the preview shown when the link is shared;
`public/favicon.svg` and `public/apple-touch-icon.png` are the icons. They are
plain files: replace them and keep the sizes. Social networks cache previews, so
after changing the image, refresh the cache with the LinkedIn Post Inspector or
the Facebook Sharing Debugger.
