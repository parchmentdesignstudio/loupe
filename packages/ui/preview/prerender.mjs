// Every page of the preview drawn as HTML as it builds, so a page comes up before any of its script has run, and is
// brought to life from that drawing (main.tsx). vite build builds the browser's script, then server.tsx for Node, and
// draws each page with that into the browser's build, by the files server.tsx names. A page fetches the modules its
// stories come from alongside its own script, rather than once that has run, by the browser build's manifest. The Node
// build and the manifest are thrown away once it has. The dev server draws every page in the browser, as it always has
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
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
				client: { build: { manifest: true } },
				ssr: { build: { outDir: resolve(config.root ?? '.', '../node_modules/.prerender'), emptyOutDir: true, rolldownOptions: { input: { server: resolve(config.root ?? '.', 'server.tsx') } } } },
			},
		}),
		configResolved(config) {
			root = config.root;
		},
		// As it draws, the Node build notes where each module fetched for a page is, as the manifest names it
		async transform(code, id) {
			if (this.environment.name !== 'ssr' || !id.startsWith(root) || !code.includes('lazily(')) return;
			let changed = code;
			for (const [call, quote, source] of code.matchAll(/lazily\(\(\) => import\((['"])([^'"]+)\1\)\)/g)) {
				const resolved = await this.resolve(source, id);
				if (resolved) changed = changed.replace(call, `lazily(() => import(${quote}${source}${quote}), ${JSON.stringify(relative(root, resolved.id))})`);
			}
			return changed === code ? undefined : { code: changed, map: null };
		},
		async buildApp(builder) {
			const { client, ssr } = builder.environments;
			await builder.build(client);
			await builder.build(ssr);
			const clientDir = resolve(root, client.config.build.outDir);
			const serverDir = resolve(root, ssr.config.build.outDir);
			const { pages, render } = await import(pathToFileURL(join(serverDir, 'server.js')).href);
			const template = await readFile(join(clientDir, 'index.html'), 'utf8');
			// Each module's file and the files it imports, from the browser build's manifest, less what every page fetches
			const manifest = JSON.parse(await readFile(join(clientDir, '.vite/manifest.json'), 'utf8'));
			const filesOf = (source, into = new Set()) => {
				const chunk = manifest[source];
				if (!chunk || into.has(chunk.file)) return into;
				into.add(chunk.file);
				for (const imported of chunk.imports ?? []) filesOf(imported, into);
				return into;
			};
			const everyPage = filesOf('index.html');
			const started = performance.now();
			for (const { address, file } of pages()) {
				const { html, title, drawn, fetched } = await render(address);
				const own = new Set(fetched.flatMap((source) => [...filesOf(source)]).filter((chunk) => !everyPage.has(chunk)));
				// The address the page was drawn for, so the browser brings to life only a drawing of the page it's at
				const page = template
					.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
					.replace('</head>', `${[...own].map((chunk) => `\t<link rel="modulepreload" crossorigin href="/${chunk}">\n\t`).join('')}</head>`)
					.replace('<div id="root"></div>', `<div id="root" data-address="${escape(address)}">${html}</div>${drawn ? `\n\t\t<script type="application/json" id="drawn">${script(drawn)}</script>` : ''}`);
				const path = join(clientDir, file);
				await mkdir(dirname(path), { recursive: true });
				await writeFile(path, page);
			}
			await rm(serverDir, { recursive: true, force: true });
			await rm(join(clientDir, '.vite'), { recursive: true, force: true });
			builder.config.logger.info(`Drew ${pages().length} pages in ${Math.round(performance.now() - started)}ms`);
		},
	};
}
