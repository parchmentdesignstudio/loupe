import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Code, withoutNotes } from '../src/Code.js';
import { codeToHtml } from 'shiki';
import { type CodeLanguage, type HighlightOptions, codeTheme, highlight, transformerLineNumbers } from '../src/shiki.js';
import { expectAccessible } from './accessible.js';

// Shiki gives up on a line once Date.now() is 500ms past its start, and leaves the rest of it as one token, which can
// carry a comment on into the next line and hide the note there. The first line in a language builds that language's
// patterns too, which a busy machine can take that long over, so the clock stands still while Shiki reads
async function highlightInFull(code: string, options?: HighlightOptions) {
	const clock = vi.spyOn(Date, 'now').mockReturnValue(Date.now());
	try {
		return await highlight(code, options);
	} finally {
		clock.mockRestore();
	}
}

describe('Code', () => {
	it('shows the code as text until it is highlighted, under its title', async () => {
		const { container } = render(<Code code={'const a = 1;\n'} title="a.ts" />);
		expect(container.querySelector('figcaption')?.textContent).toContain('a.ts');
		expect(container.querySelector('pre')?.textContent).toBe('const a = 1;');
		await expectAccessible(container);
	});

	it('copies the code, and says so', async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
		render(<Code code="pnpm add shiki" />);
		await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
		expect(writeText).toHaveBeenCalledWith('pnpm add shiki');
		expect(await screen.findByRole('button', { name: 'Copied' })).toBeTruthy();
	});

	it('shows a path’s folders apart from its file, and what a diff changes', async () => {
		const html = await highlightInFull('a // [!code --]\nb // [!code ++]\nc // [!code ++]', { language: 'js' });
		const { container } = render(<Code code="a" html={html} title="src/lib/a.ts" isCopyable={false} />);
		const caption = container.querySelector('figcaption');
		expect(caption?.textContent).toContain('src / lib / a.ts');
		expect(screen.getByText('1 line removed, 2 added')).toBeTruthy();
		expect(caption?.textContent).toContain('−1+2');
		await expectAccessible(container);
	});

	it('counts a diff’s lines when the meta highlights them too', async () => {
		const html = await highlightInFull('a // [!code --]\nb // [!code ++]\nc // [!code ++]', { language: 'js', meta: '{1-3}', lineNumbers: true });
		render(<Code code="a" html={html} title="a.ts" isCopyable={false} />);
		expect(screen.getByText('1 line removed, 2 added')).toBeTruthy();
	});

	it('copies with an icon, named in a tooltip, and fades it for the copied one once copied', async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
		render(<Code code="a" title="a.ts" copyIcon={<svg data-testid="copy" />} copiedIcon={<svg data-testid="copied" />} />);
		expect(screen.getByTestId('copied').parentElement?.className).toContain('opacity-0');
		await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
		expect(await screen.findByRole('button', { name: 'Copied' })).toBeTruthy();
		expect(screen.getByTestId('copy').parentElement?.className).toContain('opacity-0');
		expect(screen.getByTestId('copied').parentElement?.className).not.toContain('opacity-0');
	});

	it('takes another site’s colours by name', () => {
		const { container } = render(<Code code="a" theme="iamsteve" isCopyable={false} />);
		expect(container.querySelector('figure')?.dataset.codeTheme).toBe('iamsteve');
		expect(screen.queryByRole('button')).toBeNull();
	});
});

describe('withoutNotes', () => {
	it('drops Shiki’s notes that end a line, the comments they leave empty, and lines that were only a note', () => {
		const code = ['a(); // [!code ++]', 'b(); // keep [!code --]', '// [!code highlight:2]', 'c { color: red } /* [!code focus] */', '<p>{/* [!code error] */}</p>', '<b /> {/* [!code ++] */}'].join('\n');
		expect(withoutNotes(code)).toBe(['a();', 'b(); // keep', 'c { color: red }', '<p>{/* [!code error] */}</p>', '<b />'].join('\n'));
	});

	it('leaves the code as Shiki shows it, wherever the notes are in the comment that ends a line', async () => {
		const cases: [CodeLanguage, string[]][] = [
			['ts', ['foo() // [!code focus] after', 'a = 1 // [!code ++] // [!code highlight]', "s = '// [!code ++]'", 'a;//[!code ++]', '// a; [!code ++]', '/// [!code ++]', 'b = 2 // [!code foo]', 'c = 3 // [!CODE ++]', 'd = 4 // [!code word:a] [!code word:b]', ' * [!code ++]', 'e()']],
			['tsx', ['<b /> {/* keep [!code ++] */}', '\t{/* [!code ++] */}', '<i />']],
			['html', ['<p>Hi</p> <!-- keep [!code ++] -->', '<!-- [!code highlight] -->', '<b>Bye</b>']],
			['bash', ['pnpm add a#b # [!code --] [!code word:#b:1]', "echo 'a # [!code ++]'", '## [!code ++]', 'ls']],
		];
		for (const [language, lines] of cases) {
			const code = lines.join('\n');
			const shown = new DOMParser().parseFromString(await highlightInFull(code, { language }), 'text/html').querySelectorAll('.line');
			expect(withoutNotes(code).split('\n'), language).toEqual([...shown].map((line) => line.textContent));
		}
	});
});

describe('highlight', () => {
	it('colours code with the role tokens', async () => {
		const html = await highlightInFull('const a = "b";', { language: 'ts' });
		expect(html).toContain('var(--color-code-keyword)');
		expect(html).toContain('var(--color-code-string)');
	});

	it('highlights a line inline, as spans without a <pre>', async () => {
		const html = await highlightInFull("import { a } from 'b'", { isInline: true });
		expect(html).not.toContain('<pre');
		expect(html).toContain('var(--color-code-keyword)');
	});

	it('reads Tailwind’s @theme and bare custom properties as CSS', async () => {
		const theme = await highlightInFull('@theme {\n\t--color-a: red;\n}', { language: 'css' });
		expect(theme).toContain('@theme');
		expect(theme).toContain('var(--color-code-type)');
		const bare = await highlightInFull('--size: 4px;', { language: 'css' });
		expect(bare).not.toContain(':root');
		expect(bare).toContain('var(--color-code-constant)');
	});

	it('numbers the lines from where it’s told', async () => {
		const html = await highlightInFull('a\nb', { language: 'text', lineNumbers: 9 });
		const page = new DOMParser().parseFromString(html, 'text/html');
		expect([...page.querySelectorAll('[data-line-number]')].map((each) => each.textContent)).toEqual(['9', '10']);
		expect(page.querySelector('code')?.style.getPropertyValue('--line-number-digits')).toBe('2');
	});

	it('marks a line’s number as its line is marked, such as highlighted', async () => {
		const html = await codeToHtml('a\nb\nc', {
			lang: 'text',
			theme: codeTheme,
			meta: { __raw: 'showLineNumbers' },
			transformers: [
				transformerLineNumbers(),
				{
					line(node, line) {
						if (line === 2) this.addClassToHast(node, 'highlighted');
					},
				},
			],
		});
		const page = new DOMParser().parseFromString(html, 'text/html');
		expect([...page.querySelectorAll('[data-line-number].highlighted')].map((each) => each.textContent)).toEqual(['2']);
	});

	it('marks lines from the meta and from notes in the code, and their numbers with them', async () => {
		const html = await highlightInFull('a\nb // [!code ++]\nc // [!code --]\nd', { language: 'js', lineNumbers: true, meta: '{1}' });
		const page = new DOMParser().parseFromString(html, 'text/html');
		const marked = (selector: string) => [...page.querySelectorAll(`[data-line-number]${selector}`)].map((each) => each.textContent);
		expect(marked('.highlighted')).toEqual(['1']);
		expect(marked('.add')).toEqual(['2']);
		expect(marked('.remove')).toEqual(['3']);
		expect(page.body.textContent).not.toContain('[!code');
	});
});
