import { Suspense, lazy } from 'react';

// Compose's panel in every state it has, side by side, to design it as a whole. Fetched only when this page is opened,
// as the panel brings its own set-up of React Aria with it
const States = lazy(() => import('../../../compose/src/gallery.js').then((module) => ({ default: module.ComposeStates })));

export function ComposeScreen() {
	return (
		<main className="min-h-dvh bg-ground p-8 font-sans text-body text-ink">
			<h1 className="mb-8 text-title">Compose</h1>
			<Suspense fallback={null}>
				<States />
			</Suspense>
		</main>
	);
}
