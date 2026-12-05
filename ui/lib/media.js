import { useSyncExternalStore } from 'react';
/** Whether the user asks for less motion. Safe during SSR and in environments without matchMedia */
export const reducesMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Tracks a CSS media query, falling back to `fallback` during SSR or when matchMedia is unavailable */
export function useMediaQuery(query, fallback) {
    return useSyncExternalStore((onChange) => {
        if (typeof matchMedia !== 'function')
            return () => { };
        const list = matchMedia(query);
        list.addEventListener('change', onChange);
        return () => list.removeEventListener('change', onChange);
    }, () => (typeof matchMedia === 'function' ? matchMedia(query).matches : fallback), () => fallback);
}
