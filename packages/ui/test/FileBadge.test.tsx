import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Chip, FileBadge, fileExtension, fileKind } from '../src/index.js';
import { expectAccessible } from './accessible.js';

describe('FileBadge', () => {
	it('reads the extension from a name, a dotted extension or a bare one', () => {
		expect(fileExtension('Report.PDF')).toBe('pdf');
		expect(fileExtension('.csv')).toBe('csv');
		expect(fileExtension('json')).toBe('json');
		expect(fileExtension('archive.tar.gz')).toBe('gz');
	});

	it('knows the kind of file, and takes any other as text', () => {
		expect(fileKind('ledger.csv')).toBe('sheet');
		expect(fileKind('report.pdf')).toBe('pdf');
		expect(fileKind('tokens.json')).toBe('data');
		expect(fileKind('Button.tsx')).toBe('code');
		expect(fileKind('theme.css')).toBe('design');
		expect(fileKind('photo.png')).toBe('media');
		expect(fileKind('notes.md')).toBe('text');
		expect(fileKind('thing.xyz')).toBe('text');
	});

	it('shows the extension, coloured by its kind', () => {
		render(<FileBadge name="ledger.csv" data-testid="badge" />);
		const badge = screen.getByTestId('badge');
		expect(badge.firstChild?.textContent).toBe('csv');
		expect(badge.className).toContain('--file-badge-sheet-fill');
		expect(badge.className.split(' ')).toContain('uppercase');
	});

	it('takes a kind over the one the extension gives', () => {
		render(<FileBadge name="brief.txt" kind="pdf" data-testid="badge" />);
		expect(screen.getByTestId('badge').className).toContain('--file-badge-pdf-fill');
	});

	it('cuts an extension past six letters to four', () => {
		render(
			<>
				<FileBadge name="logo.sketch" data-testid="six" />
				<FileBadge name="notes.markdown" data-testid="eight" />
			</>,
		);
		expect(screen.getByTestId('six').firstChild?.textContent).toBe('sketch');
		expect(screen.getByTestId('eight').firstChild?.textContent).toBe('mark');
	});

	it('names a chip along with its label', () => {
		render(
			<Chip size="small">
				<FileBadge name="pdf" />
				Annual report
			</Chip>,
		);
		expect(screen.getByRole('button', { name: /^pdf\s*file:\s*Annual report$/ })).toBeTruthy();
	});

	it('has nothing for axe to flag', async () => {
		const { container } = render(
			<Chip size="small">
				<FileBadge name="report.pdf" />
				Annual report
			</Chip>,
		);
		await expectAccessible(container);
	});
});
