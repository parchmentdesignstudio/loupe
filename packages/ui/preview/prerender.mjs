// Every page of the preview drawn as HTML as it builds, so a page comes up before any of its script has run, and is
// brought to life from that drawing (main.tsx). vite build builds the browser's script, then server.tsx for Node, and
// draws each page with that into the browser's build, by the files server.tsx names. The Node build is thrown away
// once it has. The dev server draws every page in the browser, as it always has
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// JSON in a <script>, where </script> or <!-- in a string would end it early
const script = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');

export function prerender() {
	let root = '';
	return {
		name: 'prerender',
		apply: 'build',
		config: (config) => ({
			// A builder builds every environment, through buildApp below
			builder: {},
			environments: {
				ssr: { build: { outDir: resolve(config.root ?? '.', '../node_modules/.prerender'), emptyOutDir: true, rolldownOptions: { input: { server: resolve(config.root ?? '.', 'server.tsx') } } } },
			},
		}),
		configResolved(config) {
			root = config.root;
		},
		async buildApp(builder) {
			const { client, ssr } = builder.environments;
			await builder.build(client);
			await builder.build(ssr);
			const clientDir = resolve(root, client.config.build.outDir);
			const serverDir = resolve(root, ssr.config.build.outDir);
			const { pages, render } = await import(pathToFileURL(join(serverDir, 'server.js')).href);
			const template = await readFile(join(clientDir, 'index.html'), 'utf8');
			const started = performance.now();
			for (const { address, file } of pages()) {
				const { html, title, drawn } = await render(address);
				// The address the page was drawn for, so the browser brings to life only a drawing of the page it's at
				const page = template
					.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
					.replace('<div id="root"></div>', `<div id="root" data-address="${escape(address)}">${html}</div>${drawn ? `\n\t\t<script type="application/json" id="drawn">${script(drawn)}</script>` : ''}`);
				const path = join(clientDir, file);
				await mkdir(dirname(path), { recursive: true });
				await writeFile(path, page);
			}
			await rm(serverDir, { recursive: true, force: true });
			builder.config.logger.info(`Drew ${pages().length} pages in ${Math.round(performance.now() - started)}ms`);
		},
	};
}
