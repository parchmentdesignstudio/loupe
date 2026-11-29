import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { details } from './preview/details.mjs';

export default defineConfig({
	// details, so the generative UI's catalogue is tested against the source's own variants
	plugins: [react(), details()],
	test: {
		environment: 'jsdom',
		include: ['test/**/*.test.tsx'],
		setupFiles: ['test/setup.ts'],
		// So a test can read a sheet with ?raw, as tokens.test.tsx does, rather than Vitest emptying it
		css: { include: [/\/styles\//] },
		// Each file in a VM context and a jsdom of its own, so no file sees another's DOM, globals or modules, without
		// starting a process for each as the default does. Sharing one, with isolate: false, isn't safe: Vitest then
		// skips the setup file for all but a worker's first file under --changed, and @react-aria/test-utils deletes
		// jsdom's PointerEvent once a file that installs its own is done
		pool: 'vmThreads',
		// It ships ES modules in a CommonJS package, which Node's own loader allows and a VM context doesn't
		server: { deps: { inline: ['@react-aria/test-utils'] } },
	},
});
