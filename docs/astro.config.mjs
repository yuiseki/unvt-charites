// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The site URL and base path default to the upstream GitHub Pages site
// (unvt/charites). CI sets them from the repository so that a fork can
// publish a preview, for example https://<owner>.github.io/<repo>/.
const site = process.env.DOCS_SITE ?? 'https://unvt.github.io';
const base = process.env.DOCS_BASE ?? '/charites';

/**
 * Redirects for the page URLs of the former Sphinx site that have no page
 * of their own here (see tests/legacy-urls.txt):
 * - `en/*` duplicated the English pages, which now live at the root.
 * - `ar/*` had no translated text.
 * - `<dir>/index.html` pages are built as `<dir>.html` by Starlight.
 */
function legacyRedirects() {
  const legacy = readFileSync(new URL('./tests/legacy-urls.txt', import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  /** @type {Record<string, string>} */
  const redirects = {};
  for (const path of legacy) {
    let target = path.replace(/^(en|ar)\//, '');
    target = target === 'index.html' ? '' : target.replace(/\/index\.html$/, '.html');
    if (target === path) continue;
    redirects[`/${path.replace(/\.html$/, '')}`] = `${base}/${target}`;
  }
  return redirects;
}

export default defineConfig({
  site,
  base,
  build: { format: 'file' },
  redirects: legacyRedirects(),
  integrations: [
    starlight({
      title: 'Charites',
      description: 'Documentation of Charites, an application to style vector tiles easily',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/unvt/charites' }],
      editLink: { baseUrl: 'https://github.com/unvt/charites/edit/main/docs/' },
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' },
        fr: { label: 'Français', lang: 'fr' },
      },
      sidebar: [
        {
          label: 'Installing Charites',
          translations: { ja: 'Charitesのインストール', fr: 'Installation de charites en cours' },
          items: [
            'install',
            'install/recommended_environment',
            'install/install',
            'install/install_on_nanban',
            'install/installation_guide_for_windows',
          ],
        },
        {
          label: 'Usage',
          translations: { ja: '使い方' },
          items: ['usage', 'usage/commandline_interface', 'usage/examples', 'usage/example2'],
        },
        'development',
      ],
    }),
  ],
});
