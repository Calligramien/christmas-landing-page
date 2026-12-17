import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import preact from '@preact/preset-vite';
import { defineConfig, type Plugin } from 'vite';

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/**
 * Puts src/boot/boot.js directly inside the <head> of every page, so it runs
 * before anything is drawn (language detection, search engine links).
 * Its security hash is added to the Content Security Policy by scripts/prerender.mjs.
 */
function inlineBootScript(): Plugin {
  return {
    name: 'inline-boot-script',
    transformIndexHtml: {
      order: 'pre',
      handler: () => [
        {
          tag: 'script',
          children: readFileSync(fromRoot('./src/boot/boot.js'), 'utf8').trim(),
          injectTo: 'head-prepend',
        },
      ],
    },
  };
}

/**
 * The code is written with React (components, hooks, JSX, types), and is run by Preact,
 * a 4 KB engine that understands React code. Same code, about 20 times less JavaScript
 * for the visitor's phone to process: this is what keeps the Lighthouse scores at the top.
 * To switch back to real React one day: install react and react-dom, then replace
 * preact() below by react() from @vitejs/plugin-react and remove the aliases.
 */
/**
 * Where the site lives. Empty on a custom domain (https://noel.example.com/),
 * "/christmas-landing-page" on https://calligramien.github.io/christmas-landing-page/.
 * GitHub Actions fills it in automatically (see .github/workflows/deploy.yml).
 */
const basePath = (process.env.VITE_BASE_PATH ?? '').replace(/\/+$/, '');

export default defineConfig({
  base: `${basePath}/`,
  plugins: [preact({ prerender: { enabled: false } }), inlineBootScript()],
  resolve: {
    alias: {
      'react-dom/client': 'preact/compat/client',
      'react-dom/server': 'preact/compat/server',
    },
  },
  build: {
    target: 'es2022',
    // Two pages: the sales page and the "page not found" page served by GitHub Pages.
    rollupOptions: {
      input: {
        main: fromRoot('./index.html'),
        notFound: fromRoot('./404.html'),
      },
    },
  },
});
