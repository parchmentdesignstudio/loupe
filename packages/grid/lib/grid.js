import { a as e, i as t } from "./grid-shared.js";
// src/loader.js
var n = () => {
	try {
		return !!(sessionStorage.getItem("grid:on") || sessionStorage.getItem(e()));
	} catch {
		return !1;
	}
};
function r(e) {
	let t = () => "requestIdleCallback" in window ? requestIdleCallback(e, { timeout: 2e3 }) : setTimeout(e, 200);
	document.readyState === "complete" ? t() : addEventListener("load", t, { once: !0 });
}
function i({ launcher: e = !0, shortcut: i = "alt+g", presets: a, onToggle: o } = {}) {
	if (window.parchmentGrid) return window.parchmentGrid;
	let s = t(i), c = null, l = null, u = () => l ??= import("./grid-client.js").then(({ start: t }) => (removeEventListener("keydown", f, !0), c = t({
		launcher: e,
		shortcut: i,
		presets: a,
		onToggle: o
	}), c)), d = () => u().then(() => c.toggle(!0), (e) => {
		l = null, console.warn("Grid couldn’t be loaded", e), dispatchEvent(new CustomEvent("grid:change", { detail: { failed: !0 } }));
	});
	function f(e) {
		s?.matches(e) && (e.preventDefault(), d());
	}
	addEventListener("keydown", f, !0);
	let p = {
		toggle(e) {
			c ? c.toggle(e) : e !== !1 && d();
		},
		get active() {
			return c?.active ?? !1;
		},
		changes: () => c?.changes() ?? {
			count: 0,
			text: ""
		},
		commands: () => c?.commands() ?? [{
			id: "grid",
			name: "Open Grid",
			keys: s?.shown,
			run: () => p.toggle(!0)
		}]
	};
	return window.parchmentGrid = p, dispatchEvent(new CustomEvent("grid:change")), (e || n()) && r(() => u().catch(() => l = null)), p;
}
export { i as mount };
