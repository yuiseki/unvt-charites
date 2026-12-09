# charites-docs

This is the documentation website for charites, published at https://unvt.github.io/charites/. It is built with [Astro Starlight](https://starlight.astro.build/).

## Install

Node.js 24 is recommended (Astro requires Node.js 22.12 or later).

```bash
cd docs
npm install
```

## Write

Pages are Markdown files in `src/content/docs/`. The sidebar is configured in `astro.config.mjs`.

```bash
npm run dev
```

Open http://localhost:4321/charites/ to preview your changes.

## Build

```bash
npm run build
npm test
```

`npm run build` writes the site to `dist/`. `npm test` checks the built site: every page URL of the former Sphinx site (listed in `tests/legacy-urls.txt`) must still exist, and every redirect and internal link must point to an existing page.

## Translations

The documentation is available in English, Japanese (`src/content/docs/ja/`) and French (`src/content/docs/fr/`).

To translate a page, copy the English Markdown file to the same path under the language folder and translate it. Pages that are not translated yet are shown in English with a notice.

To add a language, add it to `locales` in `astro.config.mjs` and create its folder.
