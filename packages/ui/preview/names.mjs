// Which name each component goes by, for the JSX a playground copies (code.ts). Each of the preview's modules tells
// code.ts the components it imports, by the name each is exported as, so naming them doesn't mean loading the whole
// library and React Aria with every page
import { join } from 'node:path';
import { parseAst } from 'vite';

// Where a component can come from. Of the icons only Icon, as a moving icon is drawn by the preview's own wrappers
const sources = [
	{ test: /\/src\/index\.js$/, from: 'ui' },
	{ test: /^react-aria-components$/, from: 'aria' },
	{ test: /^@parchment\/icons\/react$/, from: 'icons', only: ['Icon'] },
];

export function componentNames() {
	let preview = '';
	let registry = '';
	return {
		name: 'component-names',
		configResolved(config) {
			preview = config.root;
			registry = join(config.root, 'names.ts');
		},
		transform(code, id) {
			if (!id.startsWith(preview) || id === registry || !/\.tsx?$/.test(id) || id.includes('/node_modules/')) return;
			if (!['src/index.js', 'react-aria-components', '@parchment/icons/react'].some((source) => code.includes(source))) return;
			let ast;
			try {
				ast = parseAst(code, { lang: id.endsWith('.tsx') ? 'tsx' : 'ts' });
			} catch {
				return;
			}
			const found = new Map();
			for (const statement of ast.body) {
				if (statement.type !== 'ImportDeclaration' || statement.importKind === 'type') continue;
				const source = sources.find(({ test }) => test.test(statement.source.value));
				if (!source) continue;
				const { from, only } = source;
				for (const specifier of statement.specifiers) {
					if (specifier.type !== 'ImportSpecifier' || specifier.importKind === 'type') continue;
					const name = specifier.imported.type === 'Identifier' ? specifier.imported.name : specifier.imported.value;
					if (!/^[A-Z]/.test(name) || (only && !only.includes(name))) continue;
					found.set(specifier.local.name, { name, from });
				}
			}
			if (!found.size) return;
			const groups = Map.groupBy([...found], ([, { from }]) => from);
			const calls = [...groups].map(([from, entries]) => `__named({ ${entries.map(([local, { name }]) => `${JSON.stringify(name)}: ${local}`).join(', ')} }, ${JSON.stringify(from)});`);
			return { code: `${code}\nimport { named as __named } from ${JSON.stringify(registry)};\n${calls.join('\n')}\n`, map: null };
		},
	};
}
