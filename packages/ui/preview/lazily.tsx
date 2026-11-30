import { type ComponentType, type ReactNode, use } from 'react';

type PropsOf<T> = T extends ComponentType<infer P> ? P : never;

// The modules fetched while the build draws a page, by their source, so the page can fetch them alongside its own
// script (prerender.mjs)
let noting: Set<string> | undefined;

/** Notes, in `into`, each module fetched until it's called again with nothing */
export function noteFetched(into: Set<string> | undefined) {
	noting = into;
}

/** A component from a module fetched when it's first drawn, which `preload` fetches ahead */
export type Fetched<P = object> = ((props?: P) => ReactNode) & { preload: () => Promise<unknown> };

/**
 * A module that's fetched the first time something from it is drawn, rather than with the preview, as each page's
 * stories are. Naming an export gives a component that draws it, with any props given here, and suspends until the
 * module has arrived. Once it has, it draws at once, so a page that's fetched ahead with `preload` never waits. The
 * build passes where the module is (prerender.mjs), to note it
 */
export function lazily<M extends object>(load: () => Promise<M>, source?: string) {
	let loading: Promise<M> | undefined;
	const preload = () => {
		if (source) noting?.add(source);
		if (loading) return loading;
		const fetching: Promise<M> = load().then(
			(module) => {
				// As React marks a promise it has waited for, so use() reads the module at once rather than suspending for a
				// moment when it's already here, as it is for a page fetched ahead
				Object.assign(fetching, { status: 'fulfilled', value: module });
				return module;
			},
			(error: unknown) => {
				// So Try again fetches it again, rather than failing as it did
				loading = undefined;
				throw error;
			},
		);
		loading = fetching;
		return fetching;
	};
	const named = <K extends keyof M>(name: K, given?: Partial<PropsOf<M[K]>>): Fetched<Partial<PropsOf<M[K]>>> =>
		Object.assign(
			function Lazy(props?: Partial<PropsOf<M[K]>>): ReactNode {
				const Component = use(preload())[name] as ComponentType<Partial<PropsOf<M[K]>>>;
				return <Component {...given} {...props} />;
			},
			{ preload },
		);
	return Object.assign(named, { preload });
}
