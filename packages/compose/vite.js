// Puts Compose on every page a Vite dev server serves, and in a build only when asked, as for a preview of a pull request
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { middleware } from './server.js'

const lib = fileURLToPath(new URL('./lib', import.meta.url))

/**
 * `launcher: false` leaves out Compose's own button, for a site that opens it by its shortcut or from its own menu.
 * `shortcut` changes the keys from alt+g, or is false for none. `build: true` puts it in a build too, at /__compose/,
 * where it works as it does in development but has no file to keep the changes in
 */
export function compose({ launcher = true, shortcut = 'alt+g', build = false } = {}) {
  return {
    name: 'compose',
    apply: (_, { command }) => (command === 'serve' || build) && !process.env.VITEST,
    generateBundle() {
      for (const name of readdirSync(lib)) if (name.endsWith('.js')) this.emitFile({ type: 'asset', fileName: `__compose/${name}`, source: readFileSync(`${lib}/${name}`) })
    },
    configureServer: (server) => void server.middlewares.use('/__compose', middleware(server.config.root)),
    // Only the loader, a couple of kilobytes, from Compose's own middleware. It fetches the tool when it's first opened
    transformIndexHtml: () => [
      { tag: 'script', attrs: { type: 'module' }, children: `import { mount } from '/__compose/compose.js'\nmount(${JSON.stringify({ launcher, shortcut })})`, injectTo: 'body' },
    ],
  }
}
