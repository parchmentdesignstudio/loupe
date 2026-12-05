import { render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Stream, settle } from '../src/Stream.js';

const reduce = (isReduced: boolean) =>
	vi.spyOn(window, 'matchMedia').mockImplementation((media) => ({ matches: isReduced && String(media).includes('reduce'), media: String(media), onchange: null, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false }));

afterEach(() => vi.restoreAllMocks());

describe('settle', () => {
	it('keeps only whole words', () => {
		expect(settle('Soften the le')).toBe('Soften the ');
		expect(settle('Soften the ')).toBe('Soften the ');
		expect(settle('Soften')).toBe('');
	});
});

describe('Stream', () => {
	it('shows text that isn’t streaming in place, a paragraph to each blank line', () => {
		reduce(false);
		const { container } = render(<Stream>{'Leeks and parsnips.\n\nRhubarb soon.'}</Stream>);
		expect([...container.querySelectorAll('p')].map((p) => p.textContent)).toEqual(['Leeks and parsnips.', 'Rhubarb soon.']);
	});

	it('holds back a word still arriving, then shows it once streaming ends', async () => {
		reduce(true);
		const { container, rerender } = render(<Stream isStreaming>Soften the le</Stream>);
		await waitFor(() => expect(container.textContent).toBe('Soften the'));
		rerender(<Stream isStreaming={false}>Soften the leeks</Stream>);
		await waitFor(() => expect(container.textContent).toBe('Soften the leeks'));
	});

	it('adds new words beside those shown, leaving them in place', async () => {
		reduce(true);
		const { container, rerender } = render(<Stream isStreaming>Soften the </Stream>);
		await waitFor(() => expect(container.textContent).toBe('Soften the'));
		const first = container.querySelector('span');
		rerender(<Stream isStreaming>Soften the leeks slowly </Stream>);
		await waitFor(() => expect(container.textContent).toBe('Soften the leeks slowly'));
		expect(container.querySelector('span')).toBe(first);
		expect(container.querySelectorAll('span')).toHaveLength(2);
	});
});
