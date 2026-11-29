import { useEffect, useSyncExternalStore } from 'react';
const key = 'loupe:on-off-labels';
const legacyKey = 'on-off-labels';
const listeners = new Set();
// Kept between visits where the browser lets it, and forgotten quietly where it doesn't
function read() {
    try {
        return (localStorage.getItem(key) ?? localStorage.getItem(legacyKey)) === 'on';
    }
    catch {
        return false;
    }
}
let current = null;
const get = () => (current ??= read());
// The on-off-labels variant reads the attribute on the root, and turns on by itself where the system asks for more contrast
const apply = () => {
    if (typeof document === 'undefined')
        return;
    document.documentElement.toggleAttribute('data-on-off-labels', get());
};
export function setOnOffLabels(isOn) {
    current = isOn;
    apply();
    try {
        localStorage.setItem(key, isOn ? 'on' : 'off');
    }
    catch { }
    for (const listener of listeners)
        listener();
}
/** A | in a switch that's on and an O in one that's off, so its state doesn't rest on colour, as iOS's On/Off Labels.
 * For the whole page, kept between visits. They show anyway where the system asks for more contrast */
export function useOnOffLabels() {
    const isOn = useSyncExternalStore((listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
    }, get, () => false);
    useEffect(() => {
        apply();
    }, []);
    return [isOn, setOnOffLabels];
}
