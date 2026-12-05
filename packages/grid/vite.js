// Puts Grid on every page a Vite dev server serves, and in a build only when asked, as for a preview of a pull request
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { middleware } from './server.js'

const lib = fileURLToPath(new URL('./lib', import.meta.url))

/**
 * `launcher: false` leaves out Grid's own button, for a site that opens it by its shortcut or from its own menu.
 * `shortcut` changes the keys from alt+g, or is false for none. `build: true` puts it in a build too, at /__grid/,
 * where it works as it does in development but has no file to keep the changes in. `presets` is the address of a
 * JSON file of the site's own presets for a new section, such as '/grid-presets.json' from its public folder
 */
export function grid({ launcher = true, shortcut = 'alt+g', presets, build = false } = {}) {
  return {
    name: 'grid',
    apply: (_, { command }) => (command === 'serve' || build) && !process.env.VITEST,
    generateBundle() {
      for (const name of readdirSync(lib)) if (name.endsWith('.js')) this.emitFile({ type: 'asset', fileName: `__grid/${name}`, source: readFileSync(`${lib}/${name}`) })
    },
    configureServer: (server) => void server.middlewares.use('/__grid', middleware(server.config.root)),
    // Only the loader, a couple of kilobytes, from Grid's own middleware. It fetches the tool when it's first opened
    transformIndexHtml: () => [
      { tag: 'script', attrs: { type: 'module' }, children: `import { mount } from '/__grid/grid.js'\nmount(${JSON.stringify({ launcher, shortcut, presets })})`, injectTo: 'body' },
    ],
  }
}
