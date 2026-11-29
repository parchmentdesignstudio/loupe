/** Whether the user asks for less motion. Safe during SSR and in environments without matchMedia */
export declare const reducesMotion: () => boolean;
/** Tracks a CSS media query, falling back to `fallback` during SSR or when matchMedia is unavailable */
export declare function useMediaQuery(query: string, fallback: boolean): boolean;
