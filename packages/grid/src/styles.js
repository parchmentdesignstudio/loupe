// The overlay's own styles, inside its shadow root beside Loupe's sheet, so the page's don't reach it and its don't
// reach the page. The panel is Loupe's components; this is what's drawn over the page
export const styles = `
@layer reset {
  :host { all: initial; }
}
:host {
  position: fixed;
  inset: 0;
  z-index: 2147483646;
  pointer-events: none;
  color-scheme: light dark;
  --select: oklch(0.55 0.2 255);
  --grid: oklch(0.62 0.22 350);
  --space: oklch(0.6 0.14 165);
  font-family: var(--font-sans);
  color: var(--color-ink);
}
[hidden] { display: none !important; }

.layer > * { position: absolute; pointer-events: none; }
.hover { border: 1px solid var(--select); opacity: 0.6; }
.selected { border: 1.5px solid var(--select); }
.strip { background: color-mix(in oklab, var(--grid) 5%, transparent); box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 55%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 55%, transparent); }
.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 55%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 55%, transparent); }
.quiet.strip { background: none; box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 30%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 30%, transparent); }
.quiet.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 30%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 30%, transparent); }
.badge {
  pointer-events: auto;
  translate: -50% -50%;
  min-width: 16px;
  padding: 0 4px;
  border-radius: 4px;
  background: var(--grid);
  color: white;
  font: 500 10px/16px ui-monospace, Menlo, monospace;
  text-align: center;
  white-space: nowrap;
  cursor: text;
  user-select: none;
}
.handle {
  pointer-events: auto;
  translate: -50% -50%;
  width: 9px;
  height: 9px;
  border: 1.5px solid var(--select);
  border-radius: 2px;
  background: white;
}
.drop { background: var(--select); border-radius: 1px; }
.marquee { border: 1px dashed var(--select); background: color-mix(in oklab, var(--select) 6%, transparent); }
.landing { border: 1.5px dashed var(--select); border-radius: 3px; background: color-mix(in oklab, var(--select) 8%, transparent); }
.badge.add { cursor: pointer; background: var(--color-raised); color: var(--color-ink); box-shadow: var(--shadow-raised); }
.badge[data-axis='columns'] { cursor: ew-resize; }
.grip {
  pointer-events: auto;
  translate: -50% -50%;
  width: 12px;
  height: 24px;
  padding: 4px;
  border-radius: 6px;
  background: var(--space) content-box;
  cursor: ew-resize;
  touch-action: none;
  opacity: 0.75;
}
.grip.wide { width: 24px; height: 12px; cursor: ns-resize; }
.grip:hover { opacity: 1; }
.band { background: color-mix(in oklab, var(--space) 22%, transparent); }
.note { padding: 0 6px; border-radius: 4px; background: var(--space); color: white; font: 500 11px/18px ui-monospace, Menlo, monospace; }
.tag {
  translate: 0 -100%;
  padding: 0 5px;
  border-radius: 4px 4px 0 0;
  background: var(--select);
  color: white;
  font: 500 10px/16px ui-monospace, Menlo, monospace;
  white-space: nowrap;
}

.naming {
  position: fixed;
  translate: -50% -50%;
  width: 120px;
  padding: 4px 8px;
  border-radius: var(--radius-lg);
  background: var(--color-raised);
  box-shadow: var(--shadow-raised);
  font: 12px/20px var(--font-mono);
  color: var(--color-ink);
  pointer-events: auto;
}

.panel, .launcher, .floats > * { pointer-events: auto; }
.panel, .launcher { position: fixed; }
/* From the top, so the panel grows downwards as rows come and go and what's in it stays where it was */
.panel { top: max(16px, env(safe-area-inset-top)); right: max(16px, env(safe-area-inset-right)); display: flex; max-height: calc(100dvh - 32px); user-select: none; }
/* In a corner at the foot, from the bottom instead, so it grows upwards and stays in its corner */
.panel[data-corner^='bottom'] { top: auto; bottom: max(16px, env(safe-area-inset-bottom)); }
.panel[data-corner$='left'] { right: auto; left: max(16px, env(safe-area-inset-left)); }
.launcher { left: 16px; bottom: 16px; }
.handle, .badge, .grip { touch-action: none; }
/* On a touch screen each takes a finger: 44px to press, whatever its size to look at */
@media (pointer: coarse) {
  .handle { width: 18px; height: 18px; border-radius: 5px; }
  .badge { min-width: 22px; padding: 0 6px; font-size: 12px; line-height: 22px; border-radius: 6px; }
  .badge.still { pointer-events: none; min-width: 16px; padding: 0 4px; font-size: 10px; line-height: 16px; border-radius: 4px; opacity: 0.6; }
  .badge.still::after { content: none; }
  .handle::after, .grip::after, .badge::after { content: ''; position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; translate: -50% -50%; }
}
`

// The overlay's host sits on the document, at its top left, the size of the page, so what's drawn over the page
// scrolls with it. It's under the panel's
export const overlayStyles = `
:host {
  position: absolute;
  inset: auto;
  left: 0;
  top: 0;
  overflow: clip;
  z-index: 2147483645;
}
`
