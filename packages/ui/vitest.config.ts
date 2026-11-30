import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';
import { details } from './preview/details.mjs';

// The css tests load @tailwindcss/node, which registers module hooks as it loads, and a VM context has nowhere to
// register them, so they run in a process of their own. Each project names its own files, as a project's list is added
// to what it extends rather than replacing it
const css = 'test/css.test.tsx';

export default defineConfig({
	// details, so the generative UI's catalogue is tested against the source's own variants
	plugins: [react(), details()],
	test: {
		environment: 'jsdom',
		setupFiles: ['test/setup.ts'],
		// So a test can read a sheet with ?raw, as tokens.test.tsx does, rather than Vitest emptying it
		css: { include: [/\/styles\//] },
		// It ships ES modules in a CommonJS package, which Node's own loader allows and a VM context doesn't
		server: { deps: { inline: ['@react-aria/test-utils'] } },
		projects: [
			// Each file in a VM context and a jsdom of its own, so no file sees another's DOM, globals or modules, without
			// starting a process for each as the default does. Sharing one, with isolate: false, isn't safe: Vitest then
			// skips the setup file for all but a worker's first file under --changed, and @react-aria/test-utils deletes
			// jsdom's PointerEvent once a file that installs its own is done
			{ extends: true, test: { name: 'ui', include: ['test/**/*.test.tsx'], exclude: [...configDefaults.exclude, css], pool: 'vmThreads' } },
			{ extends: true, test: { name: 'css', include: [css], pool: 'forks' } },
		],
	},
});
