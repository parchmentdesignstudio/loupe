import { a as e, i as t, n, r, t as i } from "./compose-shared.js";
// \0rolldown/runtime.js
var a = Object.create, o = Object.defineProperty, s = Object.getOwnPropertyDescriptor, c = Object.getOwnPropertyNames, l = Object.getPrototypeOf, u = Object.prototype.hasOwnProperty, d = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), f = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = c(t), a = 0, l = i.length, d; a < l; a++) d = i[a], !u.call(e, d) && d !== n && o(e, d, {
		get: ((e) => t[e]).bind(null, d),
		enumerable: !(r = s(t, d)) || r.enumerable
	});
	return e;
}, p = (e, t, n) => (n = e == null ? {} : a(l(e)), f(t || !e || !e.__esModule || !u.call(e, "default") ? o(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), m = /^calc\(var\(--spacing\) \* (\d*\.?\d+)\)$/, h = /^(\d*\.?\d+)rem$/;
function g(e, t) {
	return e.trim().split(/\s+/).map((e) => /^\d*\.?\d+$/.test(e) ? Number(e) === 0 ? "0px" : t ? `calc(var(--spacing) * ${Number(e)})` : `${Number(e) * .25}rem` : e).join(" ");
}
function _(e) {
	let t = e.trim().split(/\s+(?![^(]*\))/).map((e) => e === "0px" ? 0 : m.test(e) ? Number(m.exec(e)[1]) : h.test(e) ? Number(h.exec(e)[1]) * 4 : null);
	return e.trim() && t.every((e) => e !== null && Number.isInteger(e * 2)) ? t.join(" ") : null;
}
function v(e) {
	let t = _(e)?.split(" ");
	return !t || t.length > 2 ? null : t.length === 1 || t[0] === t[1] ? `gap-${t[0]}` : [t[0] !== "0" && `gap-y-${t[0]}`, t[1] !== "0" && `gap-x-${t[1]}`].filter(Boolean).join(" ");
}
var y = {
	padding: "p",
	"padding-inline": "px",
	"padding-block": "py",
	"padding-top": "pt",
	"padding-right": "pr",
	"padding-bottom": "pb",
	"padding-left": "pl"
};
function b(e, t) {
	if (e === "gap") return v(t);
	let n = _(t);
	return y[e] && n && !n.includes(" ") ? `${y[e]}-${n}` : null;
}
function x(e) {
	let t = new Map(e), n = (e) => t.get(`padding-${e}`), r = (e, r) => {
		let i = n(e[0]);
		if (!i || e.some((e) => n(e) !== i)) return !1;
		for (let n of e) t.delete(`padding-${n}`);
		return t.set(r, i), !0;
	};
	return r([
		"top",
		"right",
		"bottom",
		"left"
	], "padding") || (r(["left", "right"], "padding-inline"), r(["top", "bottom"], "padding-block")), t;
}
// src/changes.js
var S = (e, t) => e.length > t ? `${e.slice(0, t - 1).trimEnd()}…` : e;
function C(e) {
	let t = e.getAttribute("data-source");
	if (t) return t;
	let n = globalThis.parchmentComposeSources?.get(e) ?? {}, r = e.getAttribute("data-astro-source-file") ?? n["data-astro-source-file"], i = e.getAttribute("data-astro-source-loc") ?? n["data-astro-source-loc"];
	if (!r) return null;
	let a = globalThis.__astro_dev_toolbar__?.root ?? "";
	return `${a && r.startsWith(a) ? r.slice(a.length) : r}${i ? `:${i}` : ""}`;
}
function w(e, t) {
	let n = [];
	for (let r = e; r && r.localName !== "html" && n.length < 4; r = r.parentElement) if (!t(r)) {
		if (r.id) {
			n.unshift(`#${r.id}`);
			break;
		}
		n.unshift(r.localName + (r.classList[0] ? `.${r.classList[0]}` : ""));
	}
	return n.join(" > ");
}
function T(e, t = () => !1) {
	let n = `<${e.localName}`;
	e.id && (n += ` id="${e.id}"`);
	let r = e.getAttribute("class")?.trim();
	r && (n += ` class="${S(r, 80)}"`);
	let i = ([...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()) || e.querySelectorAll("*").length < 3) && e.textContent.replace(/\s+/g, " ").trim() || e.getAttribute("alt") || e.getAttribute("aria-label") || "";
	return `${n}>${i ? ` “${S(i, 48)}”` : ""} (${C(e) ?? w(e, t)})`;
}
var E = (e, t) => e.compareDocumentPosition(t) & 4 ? -1 : 1, D = (e) => [...x(e)].map(([e, t]) => {
	let n = b(e, t), r = e === "font-size" && /cqi$|vw$/.test(t);
	return `${e}: ${t}${n ? ` (${n})` : ""}${r ? " (sized so the text fills its width, which text-fit: grow does by itself in browsers that have it)" : ""}`;
}).join("; ");
function O(e, { path: t = "/", width: n = 0, breakpoints: r = {} } = {}) {
	let i = [...e.groups].filter((e) => e.isConnected).toSorted(E), a = [...e.copies ?? []].filter(([e]) => e.isConnected).toSorted(([e], [t]) => E(e, t)), o = (t) => e.groups.has(t) || !!e.copies?.has(t), s = (t) => {
		if (e.groups.has(t)) return `the new <div> from ${i.indexOf(t) + 1}`;
		let n = a.findIndex(([e]) => e === t);
		return n < 0 ? T(t, o) : `the copy from ${i.length + n + 1}`;
	}, c = (t) => {
		let n = e.styles.get(t);
		return [...n?.layers ?? [["base", n?.set ?? /* @__PURE__ */ new Map()]]].filter(([, e]) => e.size).toSorted(([e], [t]) => (r[e] ?? 0) - (r[t] ?? 0)).map(([e, t]) => e === "base" ? D(t) : `From ${e}${r[e] ? ` (${r[e]}px)` : ""}: ${D(t)}`).join("\n   ");
	}, l = [];
	for (let e of i) {
		let t = ["Wrap in a new <div>:", ...[...e.children].map((e) => `   - ${s(e)}`)];
		c(e) && t.push(`   On the new <div>: ${c(e)}`), l.push(t.join("\n"));
	}
	for (let [e, t] of a) {
		let n = e.nextElementSibling;
		l.push(`Duplicate ${t}, and put the copy ${n ? `before ${s(n)}` : `at the end of ${s(e.parentElement)}`}`);
	}
	for (let { element: t, parent: n, described: r } of e.deleted ?? []) !t.isConnected && n.isConnected && l.push(`Delete ${r}`);
	for (let { element: t, parent: n, described: r } of e.removed) !t.isConnected && n.isConnected && l.push(`Remove the wrapper ${r}, leaving what’s inside it in its place`);
	for (let [t, n] of e.moved) {
		if (!t.isConnected || t.nextElementSibling === n.next || t.previousElementSibling === n.previous) continue;
		let e = t.nextElementSibling;
		l.push(`Move ${s(t)} ${e ? `to before ${s(e)}` : `to the end of ${s(t.parentElement)}`}`);
	}
	let u = [...e.styles.keys()].filter((t) => t.isConnected && !e.groups.has(t) && c(t)).toSorted(E), d = Map.groupBy(u, (e) => e.parentElement);
	for (let [e, t] of d) for (let [n, r] of Map.groupBy(t, c)) if (r.length < 3) for (let e of r) l.push(`${s(e)}\n   ${n}`);
	else r.length === e.children.length ? l.push(`Every child of ${s(e)}\n   ${n}`) : l.push([
		`${r.length} children of ${s(e)}`,
		`   ${n}`,
		...r.map((e) => `   - ${s(e)}`)
	].join("\n"));
	let f = `Layout changes to ${t}, composed in the browser${n ? ` at ${n}px wide` : ""}. Make them in the source, the way the project styles things rather than as inline styles.`;
	return {
		count: l.length,
		text: [
			f,
			"",
			...l.map((e, t) => `${t + 1}. ${e}`)
		].join("\n")
	};
}
// src/grid.js
function k(e) {
	let t = [], n = 0, r = "";
	for (let i of e.trim()) (i === "(" || i === "[") && n++, (i === ")" || i === "]") && n--, /\s/.test(i) && n === 0 ? (r && t.push(r), r = "") : r += i;
	return r && t.push(r), t;
}
function A(e) {
	let t = (e ?? "").trim();
	if (!t || t === "none") return {
		sizes: [],
		names: [[]]
	};
	if (/^subgrid\b|auto-fi(ll|t)|var\(|^masonry\b/.test(t)) return null;
	let n = [], r = [[]], i = (e) => {
		for (let t of e) {
			let e = /^repeat\(\s*(\d+)\s*,\s*([\s\S]+)\)$/.exec(t);
			if (e) {
				let t = k(e[2]);
				for (let n = 0; n < Number(e[1]); n++) i(t);
			} else t.startsWith("[") ? r.at(-1).push(...t.slice(1, -1).trim().split(/\s+/).filter(Boolean)) : (n.push(t), r.push([]));
		}
	};
	return i(k(t)), {
		sizes: n,
		names: r
	};
}
function j({ sizes: e, names: t }) {
	if (!e.length) return "none";
	let n = (e) => t[e]?.length ? [`[${t[e].join(" ")}]`] : [], r = [...n(0)];
	for (let i = 0; i < e.length;) {
		let a = 1;
		for (; i + a < e.length && e[i + a] === e[i] && !t[i + a]?.length;) a++;
		r.push(a > 1 ? `repeat(${a}, ${e[i]})` : e[i]), i += a, r.push(...n(i));
	}
	return r.join(" ");
}
function M(e, t, n) {
	let r = [...e.sizes], i = e.names.map((e) => [...e]);
	for (; r.length < t;) r.push(r.at(-1) ?? n), i.splice(-1, 0, []);
	for (; r.length > Math.max(t, 1);) r.pop(), i.splice(-2, 1);
	return {
		sizes: r,
		names: i
	};
}
function N(e, { start: t, extent: n, gap: r = 0, distribute: i = "normal" }) {
	let a = e.length, o = Math.max(0, n - e.reduce((e, t) => e + t, 0) - r * Math.max(0, a - 1)), s = 0, c = r;
	/^(safe |unsafe )?(end|flex-end)$/.test(i) ? s = o : /^(safe |unsafe )?center$/.test(i) ? s = o / 2 : i === "space-between" && a > 1 ? c += o / (a - 1) : i === "space-around" && a ? (c += o / a, s = o / a / 2) : i === "space-evenly" && a && (c += o / (a + 1), s = o / (a + 1));
	let l = t + s;
	return e.map((e) => {
		let t = {
			start: l,
			end: l + e
		};
		return l += e + c, t;
	});
}
function P(e, t) {
	return e.length ? t <= 1 ? e[0].start : t > e.length ? e.at(-1).end : (e[t - 2].end + e[t - 1].start) / 2 : 0;
}
function ee(e, t, n = 0) {
	if (!e.length) return 1;
	if (n && t > e.at(-1).end + n) return e.length + 2;
	let r = 1;
	for (let n = 2; n <= e.length + 1; n++) Math.abs(P(e, n) - t) < Math.abs(P(e, r) - t) && (r = n);
	return r;
}
function F(e, t, n = 0) {
	if (!e.length) return 0;
	if (n && t > e.at(-1).end + n) return e.length;
	let r = 0, i = ({ start: e, end: n }) => t < e ? e - t : t > n ? t - n : 0;
	return e.forEach((t, n) => {
		i(t) < i(e[r]) && (r = n);
	}), r;
}
var I = (e) => /^span \d+$/.test(e) ? Number(e.slice(5)) : null;
function L(e, { start: t, end: n, from: r, to: i }) {
	let a = e.length, o = (e) => /^-?\d+$/.test(e) ? Number(e) > 0 ? Number(e) : a + 2 + Number(e) : null, s = o(t), c = o(n);
	if (s === null && c !== null && I(t) && (s = c - I(t)), s === null) {
		s = 1;
		for (let t = 2; t <= a; t++) e[t - 1].start <= r + 1 && (s = t);
	}
	if (c === null && I(n) && (c = s + I(n)), c === null) for (c = s + 1; c <= a && e[c - 2].end < i - 1;) c++;
	return s = Math.max(1, s), {
		start: s,
		end: Math.max(s + 1, c)
	};
}
function te(e, t, n) {
	let r = (t) => e[t - 1]?.find((t) => e.filter((e) => e.includes(t)).length === 1), i = r(t) ?? t;
	return r(n) ? `${i} / ${r(n)}` : n - t === 1 && typeof i == "number" ? `${i}` : `${i} / span ${n - t}`;
}
// \0virtual:compose-panel-styles
var ne = "@layer reset;/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\"}}@layer theme{:host,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:.25rem;--font-weight-medium:500;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--ease-out:cubic-bezier(0, 0, .2, 1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--text-body:.875rem;--text-body--line-height:1.25rem;--text-control:.8125rem;--text-control--line-height:1.25rem;--text-label:.75rem;--text-label--line-height:1rem;--text-title:1.25rem;--text-title--line-height:1.375rem;--text-title--font-weight:var(--weight-bold);--text-title--letter-spacing:-.0125em;--text-reading-subheading:1rem;--text-reading-subheading--line-height:1.5rem;--text-reading-subheading--font-weight:var(--weight-bold);--text-reading-heading:1.25rem;--text-reading-heading--line-height:1.75rem;--text-reading-heading--font-weight:var(--weight-bold);--text-reading-heading--letter-spacing:-.0125em;--text-reading-display:1.5rem;--text-reading-display--line-height:2rem;--text-reading-display--font-weight:var(--weight-bold);--text-reading-display--letter-spacing:-.02em;--color-bleed:var(--bleed);--shadow-raised:inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color);--shadow-button:var(--button-secondary-shadow,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-lifted:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-primary:var(--button-primary-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-primary-lifted:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-primary-bevel:var(--button-primary-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--shadow-button-quiet:var(--button-quiet-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-quiet-lifted:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-quiet-bevel:var(--button-quiet-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--shadow-button-danger:var(--button-danger-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-danger-lifted:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-danger-bevel:var(--button-danger-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--animate-enter:enter .16s cubic-bezier(.2, .9, .3, 1);--animate-exit:exit .11s ease-in forwards;--animate-fade-in:fade-in .16s ease-out;--animate-fade-out:fade-out .11s ease-in forwards;--animate-indeterminate:indeterminate 1.6s cubic-bezier(.65, 0, .35, 1) infinite}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}:host{color-scheme:light dark}@media (pointer:coarse){:host{--text-control:1rem}}[data-placement=bottom]{--enter-y:-4px}[data-placement=top]{--enter-y:4px}[data-placement=left]{--enter-x:4px}[data-placement=right]{--enter-x:-4px}:host{--button-radius:var(--radius-lg);--button-font-weight:var(--weight-medium);--button-padding-x:calc(var(--spacing) * 2);--button-padding-y:calc(var(--spacing) * 1.5);--button-small-padding-x:calc(var(--spacing) * 1.5);--button-small-padding-y:var(--spacing);--button-shadow:var(--shadow-raised-color);--button-filled-rim:.84;--button-filled-contact:67%;--button-filled-light:4%;--button-filled-depth:.02;--button-filled-depth-chroma:1.14;--button-filled-hover-light:12%;--button-filled-bevel:20%;--button-filled-highlight:.05;--button-filled-highlight-chroma:.85;--button-filled-highlight-bottom:80%;--button-filled-shade-dark:20%;--button-filled-top-line-dark:64%;--button-filled-bottom-line-dark:32%;--button-filled-bottom-line-dark-strength:80%;--button-danger-top-line-dark-strength:48%;--button-danger-bottom-line-dark-strength:36%;--button-press-scale:.975;--chip-radius:var(--radius-lg);--chip-medium-radius:var(--radius-md);--chip-small-radius:var(--radius-md);--chip-padding-x:calc(var(--spacing) * 3);--chip-padding-y:calc(var(--spacing) * 1.5);--chip-medium-padding-x:calc(var(--spacing) * 2);--chip-medium-padding-y:var(--spacing);--chip-small-padding-x:calc(var(--spacing) * 1.5);--chip-small-padding-y:calc(var(--spacing) * .5);--chip-shadow:var(--shadow-raised-color);--chip-press-scale:.97;--keyboard-radius:var(--radius-sm);--keyboard-padding-x:calc(var(--spacing) * 1.5);--keyboard-padding-y:calc(var(--spacing) * .25);--keyboard-shadow:var(--shadow-raised-color);--toggle-button-group-radius:var(--radius-lg);--toggle-button-group-inset:calc(var(--spacing) * .75);--toggle-button-group-font-weight:var(--weight-medium);--toolbar-gap:var(--spacing);--field-radius:var(--radius-lg);--field-label-font-weight:var(--weight-medium);--field-padding-x:calc(var(--spacing) * 3);--field-padding-y:calc(var(--spacing) * 1.5);--field-small-padding-x:calc(var(--spacing) * 2.5);--field-small-padding-y:var(--spacing);--field-shadow:var(--shadow-raised-color);--checkbox-radius:var(--radius-sm);--checkbox-shadow:var(--shadow-raised-color);--checkbox-press-scale:.9;--radio-shadow:var(--shadow-raised-color);--radio-press-scale:.9;--switch-radius:var(--radius-md);--switch-group-padding-y:var(--list-divided-padding-y);--calendar-day-radius:var(--radius-md);--calendar-heading-font-weight:var(--weight-medium);--color-area-radius:var(--radius-lg);--color-slider-radius:var(--radius-lg);--color-swatch-picker-item-radius:var(--radius-lg);--drop-zone-radius:var(--radius-lg);--drop-zone-padding:calc(var(--spacing) * 6);--avatar-font-weight:var(--weight-bold);--code-radius:var(--radius-xl);--grid-list-item-radius:var(--radius-lg);--grid-list-item-padding-x:calc(var(--spacing) * 3);--grid-list-item-padding-y:calc(var(--spacing) * 1.5);--swatch-radius:var(--radius-lg);--swatch-medium-radius:var(--radius-md);--swatch-field-radius:var(--radius-sm);--swatch-small-radius:3px;--table-radius:var(--radius-lg);--table-column-font-weight:var(--weight-medium);--table-cell-padding-x:calc(var(--spacing) * 3);--table-cell-padding-y:calc(var(--spacing) * 2.5);--table-compact-cell-padding-y:calc(var(--spacing) * 1.5);--tag-radius:var(--radius-lg);--tag-padding-x:calc(var(--spacing) * 2);--tag-padding-y:var(--spacing);--alert-radius:var(--radius-lg);--alert-title-font-weight:var(--weight-medium);--alert-padding:calc(var(--spacing) * 3);--card-radius:var(--radius-xl);--card-title-font-weight:var(--weight-medium);--card-figure-size:1.75rem;--card-figure-line-height:2rem;--card-figure-letter-spacing:-.02em;--card-padding:calc(var(--spacing) * 4);--card-gap:calc(var(--spacing) * 3);--card-figure-title-gap:var(--spacing);--card-figure-gap:calc(var(--spacing) * 6);--scribble-width:1.4375rem;--scribble-height:1rem;--list-item-gap:calc(var(--spacing) * 2);--list-divided-padding-y:calc(var(--spacing) * 3);--list-plain-gap:calc(var(--spacing) * 2);--empty-state-icon-radius:var(--radius-xl);--empty-state-title-font-weight:var(--weight-medium);--empty-state-padding-x:calc(var(--spacing) * 6);--empty-state-padding-y:calc(var(--spacing) * 12);--progress-bar-height:var(--spacing);--status-badge-font-weight:var(--weight-medium);--status-badge-padding-x:calc(var(--spacing) * 2);--status-badge-padding-y:calc(var(--spacing) * .5);--toast-radius:var(--radius-lg);--toast-title-font-weight:var(--weight-medium);--toast-shadow:var(--shadow-overlay-color);--aside-signpost-rule-width:2px;--aside-afterthought-rule-width:1px;--quote-font-family:var(--typeface-quote);--quote-font-size:1.5rem;--message-radius:var(--radius-lg);--message-padding-x:calc(var(--spacing) * 3);--message-padding-top:calc(var(--spacing) * 1.5);--message-padding-bottom:calc(var(--spacing) * 1.5);--message-list-gap:calc(var(--spacing) * 6);--suggestions-gap:calc(var(--spacing) * 2);--source-radius:calc(infinity * 1px);--sources-gap:calc(var(--spacing) * 1.5);--sources-row-gap:calc(var(--spacing) * 1.5);--source-gap:var(--spacing);--source-padding-x:calc(var(--spacing) * 1.5);--source-padding-y:calc(var(--spacing) * .5);--source-max-width:calc(var(--spacing) * 64);--activity-gap:calc(var(--spacing) * 2);--activity-group-gap:calc(var(--spacing) * 1.5);--activity-group-triangle-gap:var(--spacing);--activity-group-indent:calc(var(--spacing) * 3);--activity-group-padding-top:calc(var(--spacing) * 1.5);--reasoning-gap:calc(var(--spacing) * 2);--reasoning-mark-gap:calc(var(--spacing) * 2);--reasoning-triangle-gap:var(--spacing);--reasoning-indent:calc(var(--reasoning-mark-gap) + 7.5px);--reasoning-padding-top:calc(var(--activity-group-padding-top) + 3.75px);--approval-radius:var(--radius-xl);--approval-padding:calc(var(--spacing) * 3);--approval-gap:calc(var(--spacing) * 3);--option-radius:var(--radius-sm);--option-selected-font-weight:var(--weight-medium);--option-list-padding:var(--spacing);--option-padding-x:calc(var(--spacing) * 3);--option-padding-y:calc(var(--spacing) * 1.5);--dialog-padding:calc(var(--spacing) * 6);--dialog-popover-padding:calc(var(--spacing) * 4);--modal-radius:var(--radius-xl);--modal-shadow:var(--shadow-overlay-color);--popover-radius:var(--radius-lg);--popover-shadow:var(--shadow-overlay-color);--drawer-radius:var(--radius-xl);--drawer-push-width:calc(var(--spacing) * 80);--drawer-shadow:var(--shadow-overlay-color);--tooltip-radius:var(--radius-lg);--tooltip-padding-x:calc(var(--spacing) * 2.5);--tooltip-padding-y:calc(var(--spacing) * 1.5);--breadcrumbs-font-weight:var(--weight-medium);--disclosure-header-font-weight:var(--weight-medium);--disclosure-header-padding-y:calc(var(--spacing) * 4);--disclosure-header-small-padding-y:calc(var(--spacing) * 1.5);--disclosure-panel-padding-bottom:calc(var(--spacing) * 4);--navigation-width:calc(var(--spacing) * 60);--navigation-padding-x:calc(var(--spacing) * 3);--navigation-padding-y:calc(var(--spacing) * 6);--navigation-tree-item-radius:var(--radius-lg);--navigation-tree-item-font-weight:var(--weight-medium);--navigation-tree-item-padding-x:calc(var(--spacing) * 3);--navigation-tree-item-padding-y:calc(var(--spacing) * 1.5);--link-underline-offset:2px;--pagination-current-radius:var(--radius-lg);--pagination-gap:var(--spacing);--tab-list-gap:calc(var(--spacing) * 6);--tab-font-weight:var(--weight-medium)}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.static{position:static}.inset-0{inset:0}.inset-y-0{inset-block:0}.start-0\\.5{inset-inline-start:calc(var(--spacing) * .5)}.start-\\[calc\\(var\\(--field-padding-x\\)-2px\\)\\]{inset-inline-start:calc(var(--field-padding-x) - 2px)}.start-\\[calc\\(var\\(--field-small-padding-x\\)-2px\\)\\]{inset-inline-start:calc(var(--field-small-padding-x) - 2px)}.end-0\\.5{inset-inline-end:calc(var(--spacing) * .5)}.top-0{top:0}.top-full{top:100%}.right-0{right:0}.bottom-full{bottom:100%}.left-0{left:0}.isolate{isolation:isolate}.-z-10{z-index:calc(10 * -1)}.z-0{z-index:0}.col-span-full{grid-column:1/-1}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-0{margin:0}.m-auto{margin:auto}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-\\[0\\.25ch\\]{margin-inline:.25ch}.my-1\\.5{margin-block:calc(var(--spacing) * 1.5)}.my-\\[calc\\(\\(1lh-1rem\\)\\/2\\)\\]{margin-block:calc(.5lh - .5rem)}.-ms-0\\.5{margin-inline-start:calc(var(--spacing) * -.5)}.-me-0\\.5{margin-inline-end:calc(var(--spacing) * -.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.\\!grid{display:grid!important}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.table{display:table}.size-1{width:var(--spacing);height:var(--spacing)}.size-3{width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-full{width:100%;height:100%}.h-\\(--progress-bar-height\\){height:var(--progress-bar-height)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-3{height:calc(var(--spacing) * 3)}.h-\\[1cap\\]{height:1cap}.h-full{height:100%}.max-h-\\[inherit\\]{max-height:inherit}.max-h-full{max-height:100%}.min-h-0{min-height:0}.w-2{width:calc(var(--spacing) * 2)}.w-2\\/5{width:40%}.w-4{width:calc(var(--spacing) * 4)}.w-4\\.5{width:calc(var(--spacing) * 4.5)}.w-5{width:calc(var(--spacing) * 5)}.w-7{width:calc(var(--spacing) * 7)}.w-24{width:calc(var(--spacing) * 24)}.w-32{width:calc(var(--spacing) * 32)}.w-72{width:calc(var(--spacing) * 72)}.w-fit{width:fit-content}.w-full{width:100%}.w-px{width:1px}.max-w-64{max-width:calc(var(--spacing) * 64)}.max-w-\\[max\\(var\\(--trigger-width\\)\\,20rem\\)\\]{max-width:max(var(--trigger-width), 20rem)}.min-w-\\(--trigger-width\\){min-width:var(--trigger-width)}.min-w-0{min-width:0}.min-w-52{min-width:calc(var(--spacing) * 52)}.min-w-\\[calc\\(1lh\\+var\\(--keyboard-padding-y\\)\\*2\\)\\]{min-width:calc(1lh + var(--keyboard-padding-y) * 2)}.flex-1{flex:1}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.translate-x-\\[calc\\(1\\.5rem-100\\%\\)\\]{--tw-translate-x:calc(1.5rem - 100%);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-75{--tw-scale-x:75%;--tw-scale-y:75%;--tw-scale-z:75%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-\\(--checkbox-press-scale\\){scale:var(--checkbox-press-scale)}.-rotate-90{rotate:-90deg}.animate-enter{animation:var(--animate-enter)}.animate-exit{animation:var(--animate-exit)}.animate-fade-out{animation:var(--animate-fade-out)}.animate-indeterminate{animation:var(--animate-indeterminate)}.animate-spin{animation:var(--animate-spin)}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.touch-none{touch-action:none}.resize{resize:both}.resize-y{resize:vertical}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row-reverse{flex-direction:row-reverse}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-\\(--gap\\){gap:var(--gap)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-\\[round\\(1em\\*4\\/13\\,1px\\)\\]{gap:round(.307692em,1px)}.gap-x-3{column-gap:calc(var(--spacing) * 3)}.gap-x-8{column-gap:calc(var(--spacing) * 8)}.gap-y-1\\.5{row-gap:calc(var(--spacing) * 1.5)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-\\(--button-radius\\){border-radius:var(--button-radius)}.rounded-\\(--checkbox-radius\\){border-radius:var(--checkbox-radius)}.rounded-\\(--field-radius\\){border-radius:var(--field-radius)}.rounded-\\(--keyboard-radius\\){border-radius:var(--keyboard-radius)}.rounded-\\(--option-radius\\){border-radius:var(--option-radius)}.rounded-\\(--popover-radius\\){border-radius:var(--popover-radius)}.rounded-\\(--switch-radius\\){border-radius:var(--switch-radius)}.rounded-\\(--toggle-button-group-radius\\){border-radius:var(--toggle-button-group-radius)}.rounded-\\(--tooltip-radius\\){border-radius:var(--tooltip-radius)}.rounded-\\[calc\\(var\\(--button-radius\\)\\+var\\(--tray\\)\\)\\]{border-radius:calc(var(--button-radius) + var(--tray))}.rounded-\\[calc\\(var\\(--switch-radius\\)-2px\\)\\]{border-radius:calc(var(--switch-radius) - 2px)}.rounded-\\[calc\\(var\\(--toggle-button-group-radius\\)-var\\(--inset\\,0px\\)\\)\\]{border-radius:calc(var(--toggle-button-group-radius) - var(--inset,0px))}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-bleed\\/8{border-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.border-bleed\\/8{border-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.border-muted{border-color:var(--color-muted)}.bg-\\(--checkbox-fill\\,var\\(--color-raised\\)\\){background-color:var(--checkbox-fill,var(--color-raised))}.bg-\\(--chosen\\){background-color:var(--chosen)}.bg-\\(--chosen-tint\\){background-color:var(--chosen-tint)}.bg-\\(--field-fill\\,var\\(--color-raised\\)\\){background-color:var(--field-fill,var(--color-raised))}.bg-\\(--keyboard-fill\\,var\\(--color-raised\\)\\){background-color:var(--keyboard-fill,var(--color-raised))}.bg-\\(--popover-fill\\,var\\(--color-overlay\\)\\){background-color:var(--popover-fill,var(--color-overlay))}.bg-\\(--progress-bar-fill\\,var\\(--color-ink\\)\\){background-color:var(--progress-bar-fill,var(--color-ink))}.bg-\\(--switch-handle\\,var\\(--color-knob\\)\\){background-color:var(--switch-handle,var(--color-knob))}.bg-\\(--switch-on-fill\\,var\\(--color-tone-success\\)\\){background-color:var(--switch-on-fill,var(--color-tone-success))}.bg-\\(--switch-on-handle\\,var\\(--color-white\\)\\){background-color:var(--switch-on-handle,var(--color-white))}.bg-\\(--tooltip-fill\\,var\\(--color-inverse\\)\\){background-color:var(--tooltip-fill,var(--color-inverse))}.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\]{background-color:light-dark(var(--bleed),var(--color-panel))}@supports (color:color-mix(in lab, red, red)){.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\]{background-color:light-dark(color-mix(in oklab,var(--bleed) 4%,transparent),var(--color-panel))}}.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]{background-color:light-dark(var(--bleed),var(--color-raised))}@supports (color:color-mix(in lab, red, red)){.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]{background-color:light-dark(color-mix(in oklab,var(--bleed) 8%,transparent),var(--color-raised))}}.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]{background-color:light-dark(var(--bleed),var(--color-raised))}@supports (color:color-mix(in lab, red, red)){.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]{background-color:light-dark(color-mix(in oklab,var(--bleed) 16%,transparent),var(--color-raised))}}.bg-\\[light-dark\\(var\\(--color-raised\\)\\,var\\(--color-surface\\)\\)\\]{background-color:light-dark(var(--color-raised),var(--color-surface))}.bg-\\[light-dark\\(var\\(--color-white\\)\\,color-mix\\(in_oklab\\,var\\(--color-knob\\)_50\\%\\,transparent\\)\\)\\]{background-color:light-dark(var(--color-white),var(--color-knob))}@supports (color:color-mix(in lab, red, red)){.bg-\\[light-dark\\(var\\(--color-white\\)\\,color-mix\\(in_oklab\\,var\\(--color-knob\\)_50\\%\\,transparent\\)\\)\\]{background-color:light-dark(var(--color-white),color-mix(in oklab,var(--color-knob) 50%,transparent))}}.bg-bleed\\/4{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/4{background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.bg-bleed\\/8{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/8{background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.bg-bleed\\/12{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/12{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.bg-current{background-color:currentColor}.bg-inverse{background-color:var(--color-inverse)}.bg-overlay{background-color:var(--color-overlay)}.bg-raised{background-color:var(--color-raised)}.bg-transparent{background-color:#0000}.bg-linear-to-r{--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.bg-linear-to-r{--tw-gradient-position:to right in oklab}}.bg-linear-to-r{background-image:linear-gradient(var(--tw-gradient-stops))}.from-bleed\\/4{--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.from-bleed\\/4{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.from-bleed\\/4{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-bleed\\/4{--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.to-bleed\\/4{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.to-bleed\\/4{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.fill-\\(--popover-fill\\,var\\(--color-overlay\\)\\){fill:var(--popover-fill,var(--color-overlay))}.fill-current{fill:currentColor}.fill-inverse{fill:var(--color-inverse)}.fill-none{fill:none}.stroke-current{stroke:currentColor}.stroke-0{stroke-width:0}.stroke-2{stroke-width:2px}.stroke-\\[1\\.5\\]{stroke-width:1.5px}.p-\\(--inset\\){padding:var(--inset)}.p-\\(--option-list-padding\\){padding:var(--option-list-padding)}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.px-\\(--field-padding-x\\){padding-inline:var(--field-padding-x)}.px-\\(--field-small-padding-x\\){padding-inline:var(--field-small-padding-x)}.px-\\(--keyboard-padding-x\\){padding-inline:var(--keyboard-padding-x)}.px-\\(--option-padding-x\\){padding-inline:var(--option-padding-x)}.px-\\(--tooltip-padding-x\\){padding-inline:var(--tooltip-padding-x)}.px-1{padding-inline:var(--spacing)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-\\[calc\\(var\\(--button-padding-x\\)\\+var\\(--tray\\)\\)\\]{padding-inline:calc(var(--button-padding-x) + var(--tray))}.px-\\[calc\\(var\\(--button-small-padding-x\\)\\+var\\(--tray\\)\\)\\]{padding-inline:calc(var(--button-small-padding-x) + var(--tray))}.px-\\[round\\(1em\\*4\\/13\\,1px\\)\\]{padding-inline:round(.307692em,1px)}.py-\\(--field-padding-y\\){padding-block:var(--field-padding-y)}.py-\\(--field-small-padding-y\\){padding-block:var(--field-small-padding-y)}.py-\\(--keyboard-padding-y\\){padding-block:var(--keyboard-padding-y)}.py-\\(--option-padding-y\\){padding-block:var(--option-padding-y)}.py-\\(--switch-group-padding-y\\){padding-block:var(--switch-group-padding-y)}.py-\\(--tooltip-padding-y\\){padding-block:var(--tooltip-padding-y)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-\\[calc\\(var\\(--button-padding-y\\)\\+var\\(--tray\\)\\)\\]{padding-block:calc(var(--button-padding-y) + var(--tray))}.py-\\[calc\\(var\\(--button-small-padding-y\\)\\+var\\(--tray\\)\\)\\]{padding-block:calc(var(--button-small-padding-y) + var(--tray))}.ps-\\(--field-padding-x\\){padding-inline-start:var(--field-padding-x)}.ps-\\(--field-small-padding-x\\){padding-inline-start:var(--field-small-padding-x)}.ps-1\\.5{padding-inline-start:calc(var(--spacing) * 1.5)}.ps-\\[calc\\(var\\(--field-padding-x\\)\\+1\\.25rem\\)\\]{padding-inline-start:calc(var(--field-padding-x) + 1.25rem)}.ps-\\[calc\\(var\\(--field-padding-x\\)-2px\\)\\]{padding-inline-start:calc(var(--field-padding-x) - 2px)}.ps-\\[calc\\(var\\(--field-small-padding-x\\)\\+1\\.125rem\\)\\]{padding-inline-start:calc(var(--field-small-padding-x) + 1.125rem)}.ps-\\[calc\\(var\\(--field-small-padding-x\\)-2px\\)\\]{padding-inline-start:calc(var(--field-small-padding-x) - 2px)}.pe-1{padding-inline-end:var(--spacing)}.pt-1{padding-top:var(--spacing)}.pr-1\\.5{padding-right:calc(var(--spacing) * 1.5)}.pr-2{padding-right:calc(var(--spacing) * 2)}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pl-\\(--field-padding-x\\){padding-left:var(--field-padding-x)}.pl-\\(--field-small-padding-x\\){padding-left:var(--field-small-padding-x)}.pl-1{padding-left:var(--spacing)}.text-center{text-align:center}.text-left{text-align:left}.align-baseline{vertical-align:baseline}.font-\\(family-name\\:--typeface-body\\){font-family:var(--typeface-body)}.text-body{font-size:var(--text-body);line-height:var(--tw-leading,var(--text-body--line-height))}.text-control{font-size:var(--text-control);line-height:var(--tw-leading,var(--text-control--line-height))}.text-label{font-size:var(--text-label);line-height:var(--tw-leading,var(--text-label--line-height))}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.font-\\(--button-font-weight\\){--tw-font-weight:var(--button-font-weight);font-weight:var(--button-font-weight)}.font-\\(--field-label-font-weight\\){--tw-font-weight:var(--field-label-font-weight);font-weight:var(--field-label-font-weight)}.font-\\(--toggle-button-group-font-weight\\){--tw-font-weight:var(--toggle-button-group-font-weight);font-weight:var(--toggle-button-group-font-weight)}.font-\\(--weight-medium\\){--tw-font-weight:var(--weight-medium);font-weight:var(--weight-medium)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.whitespace-nowrap{white-space:nowrap}.text-\\(color\\:--button-danger-text\\,var\\(--color-on-danger-fill\\)\\){color:var(--button-danger-text,var(--color-on-danger-fill))}.text-\\(color\\:--button-primary-text\\,var\\(--color-on-primary\\)\\){color:var(--button-primary-text,var(--color-on-primary))}.text-\\(color\\:--button-quiet-text\\,var\\(--color-on-quiet\\)\\){color:var(--button-quiet-text,var(--color-on-quiet))}.text-\\(color\\:--checkbox-mark\\,var\\(--color-ink\\)\\){color:var(--checkbox-mark,var(--color-ink))}.text-\\(color\\:--field-text\\,var\\(--color-ink\\)\\){color:var(--field-text,var(--color-ink))}.text-\\(color\\:--keyboard-text\\,var\\(--color-ink\\)\\){color:var(--keyboard-text,var(--color-ink))}.text-\\(color\\:--option-text\\,var\\(--color-ink\\)\\){color:var(--option-text,var(--color-ink))}.text-\\(color\\:--popover-text\\,var\\(--color-ink\\)\\){color:var(--popover-text,var(--color-ink))}.text-\\(color\\:--toggle-button-group-raised-chosen-text\\,var\\(--color-on-chosen-tint\\)\\){color:var(--toggle-button-group-raised-chosen-text,var(--color-on-chosen-tint))}.text-\\(color\\:--tooltip-text\\,var\\(--color-paper\\)\\){color:var(--tooltip-text,var(--color-paper))}.text-current\\/64{color:currentColor}@supports (color:color-mix(in lab, red, red)){.text-current\\/64{color:color-mix(in oklab, currentcolor 64%, transparent)}}.text-danger{color:var(--color-danger)}.text-ink{color:var(--color-ink)}.text-muted{color:var(--color-muted)}.text-paper{color:var(--color-paper)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.opacity-0{opacity:0}.opacity-16{opacity:.16}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_var\\(--edge\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button{--tw-shadow:var(--button-secondary-shadow,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-danger{--tw-shadow:var(--button-danger-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-danger-lifted{--tw-shadow:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-lifted{--tw-shadow:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-primary{--tw-shadow:var(--button-primary-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-primary-lifted{--tw-shadow:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-quiet{--tw-shadow:var(--button-quiet-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-quiet-lifted{--tw-shadow:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-field{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--field-fine-edge,transparent)), 0 0 0 1px var(--tw-shadow-color,var(--field-edge,var(--edge))), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-floating{--tw-shadow:inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-floating-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-floating-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-floating-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-floating-color)), 0 6px 12px -6px var(--tw-shadow-color,var(--shadow-floating-color)), 0 12px 24px -12px var(--tw-shadow-color,var(--shadow-floating-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-handle{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-handle-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-handle-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-handle-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-handle-color)), 0 6px 12px -6px var(--tw-shadow-color,var(--shadow-handle-color)), 0 12px 24px -12px var(--tw-shadow-color,var(--shadow-handle-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-invalid{--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-overlay{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 8px 16px -12px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 12px 32px -24px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 12px 24px -6px var(--tw-shadow-color,var(--shadow-deep-color)), 0 24px 48px -12px var(--tw-shadow-color,var(--shadow-deep-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-raised{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-shadow-none{--tw-inset-shadow:inset 0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-shadow-well{--tw-inset-shadow:inset 0 1px 1px -.5px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 1px 3px -1px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 0 0 .5px var(--tw-inset-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-0{outline-style:var(--tw-outline-style);outline-width:0}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-2{outline-offset:2px}.outline-\\(color\\:--field-focus-ring\\,var\\(--color-ink\\)\\){outline-color:var(--field-focus-ring,var(--color-ink))}.outline-danger{outline-color:var(--color-danger)}.outline-ink{outline-color:var(--color-ink)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.blur-\\[3px\\]{--tw-blur:blur(3px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_1px_0_var\\(--edge\\)\\]{--tw-drop-shadow-size:drop-shadow(0 1px 0 var(--tw-drop-shadow-color,var(--edge)));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,box-shadow\\,opacity\\]{transition-property:background-color,box-shadow,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[color\\,background-color\\]{transition-property:color,background-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[scale\\,opacity\\,filter\\]{transition-property:scale,opacity,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[scale\\]{transition-property:scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[stroke-dashoffset\\]{transition-property:stroke-dashoffset;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\,width\\,height\\]{transition-property:translate,width,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-100{--tw-duration:.1s;transition-duration:.1s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-base{--tw-duration:var(--duration-base);transition-duration:var(--duration-base)}.duration-fast{--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}.ease-exit{--tw-ease:var(--ease-exit);transition-timing-function:var(--ease-exit)}.ease-move{--tw-ease:var(--ease-move);transition-timing-function:var(--ease-move)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.ease-standard{--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.forced-color-adjust-none{forced-color-adjust:none}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[--bevel-line\\:light-dark\\(var\\(--bevel\\)\\,transparent\\)\\]{--bevel-line:light-dark(var(--bevel),transparent)}.\\[--bevel\\:color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bevel\\)\\)\\]{--bevel:var(--fill)}@supports (color:color-mix(in lab, red, red)){.\\[--bevel\\:color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bevel\\)\\)\\]{--bevel:color-mix(in oklab,var(--fill),white var(--button-filled-bevel))}}.\\[--bleed\\:var\\(--overlay-bleed\\)\\]{--bleed:var(--overlay-bleed)}.\\[--bleed\\:var\\(--raised-bleed\\)\\]{--bleed:var(--raised-bleed)}.\\[--bottom-line-strength\\:var\\(--button-danger-bottom-line-dark-strength\\)\\]{--bottom-line-strength:var(--button-danger-bottom-line-dark-strength)}.\\[--bottom-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bottom-line-dark\\)\\)_var\\(--bottom-line-strength\\,var\\(--button-filled-bottom-line-dark-strength\\)\\)\\,transparent\\)\\)\\]{--bottom-line:light-dark(transparent,var(--fill))}@supports (color:color-mix(in lab, red, red)){.\\[--bottom-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bottom-line-dark\\)\\)_var\\(--bottom-line-strength\\,var\\(--button-filled-bottom-line-dark-strength\\)\\)\\,transparent\\)\\)\\]{--bottom-line:light-dark(transparent,color-mix(in oklab,color-mix(in oklab,var(--fill),white var(--button-filled-bottom-line-dark)) var(--bottom-line-strength,var(--button-filled-bottom-line-dark-strength)),transparent))}}.\\[--chosen-edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--chosen-edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.\\[--chosen-edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--chosen-edge:light-dark(color-mix(in oklab,var(--bleed) 16%,transparent),var(--dark-edge))}}.\\[--chosen-tint\\:var\\(--toggle-button-group-raised-chosen-fill\\,var\\(--color-chosen-tint\\)\\)\\]{--chosen-tint:var(--toggle-button-group-raised-chosen-fill,var(--color-chosen-tint))}.\\[--chosen\\:var\\(--toggle-button-group-chosen-fill\\,var\\(--color-chosen\\)\\)\\]{--chosen:var(--toggle-button-group-chosen-fill,var(--color-chosen))}.\\[--close\\:light-dark\\(transparent\\,var\\(--shadow-raised-color\\)\\)\\]{--close:light-dark(transparent,var(--shadow-raised-color))}.\\[--contact\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--shadow-raised-color\\)_var\\(--button-filled-contact\\)\\,transparent\\)\\,transparent\\)\\]{--contact:light-dark(var(--shadow-raised-color),transparent)}@supports (color:color-mix(in lab, red, red)){.\\[--contact\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--shadow-raised-color\\)_var\\(--button-filled-contact\\)\\,transparent\\)\\,transparent\\)\\]{--contact:light-dark(color-mix(in oklab,var(--shadow-raised-color) var(--button-filled-contact),transparent),transparent)}}.\\[--divider\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_14\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,white_10\\%\\,transparent\\)\\)\\]{--divider:light-dark(var(--bleed),#ffffff1a)}@supports (color:color-mix(in lab, red, red)){.\\[--divider\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_14\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,white_10\\%\\,transparent\\)\\)\\]{--divider:light-dark(color-mix(in oklab,var(--bleed) 14%,transparent),oklab(100% 0 5.96046e-8/.1))}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\)\\]{--edge:light-dark(var(--bleed),var(--bleed))}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),color-mix(in oklab,var(--bleed) 8%,transparent))}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,transparent\\)\\]{--edge:light-dark(var(--bleed),transparent)}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,transparent\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),transparent)}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),var(--dark-edge))}}.\\[--edge\\:light-dark\\(var\\(--rim\\)\\,transparent\\)\\]{--edge:light-dark(var(--rim),transparent)}.\\[--edge\\:var\\(--chosen-edge\\)\\]{--edge:var(--chosen-edge)}.\\[--fill-bottom\\:light-dark\\(oklch\\(from_var\\(--fill\\)_calc\\(l_-_var\\(--button-filled-depth\\)\\)_calc\\(c\\*var\\(--button-filled-depth-chroma\\)\\)_h\\)\\,var\\(--fill\\)\\)\\]{--fill-bottom:light-dark(oklch(from var(--fill) calc(l - var(--button-filled-depth)) calc(c*var(--button-filled-depth-chroma)) h),var(--fill))}.\\[--fill\\:var\\(--button-danger-fill\\,var\\(--color-danger-fill\\)\\)\\]{--fill:var(--button-danger-fill,var(--color-danger-fill))}.\\[--fill\\:var\\(--button-primary-fill\\,var\\(--color-primary\\)\\)\\]{--fill:var(--button-primary-fill,var(--color-primary))}.\\[--fill\\:var\\(--button-quiet-fill\\,var\\(--color-quiet\\)\\)\\]{--fill:var(--button-quiet-fill,var(--color-quiet))}.\\[--fine-edge\\:light-dark\\(transparent\\,var\\(--dark-edge\\)\\)\\]{--fine-edge:light-dark(transparent,var(--dark-edge))}.\\[--gap\\:0px\\]{--gap:0px}.\\[--gap\\:1px\\]{--gap:1px}.\\[--gap\\:2px\\]{--gap:2px}.\\[--gap\\:4px\\]{--gap:4px}.\\[--highlight-bottom\\:color-mix\\(in_oklab\\,var\\(--highlight\\)_var\\(--button-filled-highlight-bottom\\)\\,transparent\\)\\]{--highlight-bottom:var(--highlight)}@supports (color:color-mix(in lab, red, red)){.\\[--highlight-bottom\\:color-mix\\(in_oklab\\,var\\(--highlight\\)_var\\(--button-filled-highlight-bottom\\)\\,transparent\\)\\]{--highlight-bottom:color-mix(in oklab,var(--highlight) var(--button-filled-highlight-bottom),transparent)}}.\\[--highlight\\:light-dark\\(oklch\\(from_var\\(--bevel\\)_calc\\(l_\\+_var\\(--button-filled-highlight\\)\\)_calc\\(c\\*var\\(--button-filled-highlight-chroma\\)\\)_h\\)\\,transparent\\)\\]{--highlight:light-dark(oklch(from var(--bevel) calc(l + var(--button-filled-highlight)) calc(c*var(--button-filled-highlight-chroma)) h),transparent)}.\\[--inset\\:var\\(--toggle-button-group-inset\\)\\]{--inset:var(--toggle-button-group-inset)}.\\[--rim-deep\\:light-dark\\(transparent\\,var\\(--rim\\)\\)\\]{--rim-deep:light-dark(transparent,var(--rim))}.\\[--rim-shade\\:light-dark\\(var\\(--rim\\)\\,color-mix\\(in_oklab\\,var\\(--rim\\)_var\\(--button-filled-shade-dark\\)\\,transparent\\)\\)\\]{--rim-shade:light-dark(var(--rim),var(--rim))}@supports (color:color-mix(in lab, red, red)){.\\[--rim-shade\\:light-dark\\(var\\(--rim\\)\\,color-mix\\(in_oklab\\,var\\(--rim\\)_var\\(--button-filled-shade-dark\\)\\,transparent\\)\\)\\]{--rim-shade:light-dark(var(--rim),color-mix(in oklab,var(--rim) var(--button-filled-shade-dark),transparent))}}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_c_calc\\(h-16\\)\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) c calc(h - 16))}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_c_h\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) c h)}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_calc\\(c\\*0\\.84\\)_h\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) calc(c * .84) h)}.\\[--shadow-overlay-color\\:var\\(--popover-shadow\\)\\]{--shadow-overlay-color:var(--popover-shadow)}.\\[--shadow-raised-color\\:transparent\\]{--shadow-raised-color:transparent}.\\[--shadow-raised-color\\:var\\(--button-shadow\\)\\]{--shadow-raised-color:var(--button-shadow)}.\\[--shadow-raised-color\\:var\\(--checkbox-shadow\\)\\]{--shadow-raised-color:var(--checkbox-shadow)}.\\[--shadow-raised-color\\:var\\(--field-shadow\\)\\]{--shadow-raised-color:var(--field-shadow)}.\\[--shadow-raised-color\\:var\\(--keyboard-shadow\\)\\]{--shadow-raised-color:var(--keyboard-shadow)}.\\[--top-line-strength\\:var\\(--button-danger-top-line-dark-strength\\)\\]{--top-line-strength:var(--button-danger-top-line-dark-strength)}.\\[--top-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-top-line-dark\\)\\)_var\\(--top-line-strength\\,100\\%\\)\\,transparent\\)\\)\\]{--top-line:light-dark(transparent,var(--fill))}@supports (color:color-mix(in lab, red, red)){.\\[--top-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-top-line-dark\\)\\)_var\\(--top-line-strength\\,100\\%\\)\\,transparent\\)\\)\\]{--top-line:light-dark(transparent,color-mix(in oklab,color-mix(in oklab,var(--fill),white var(--button-filled-top-line-dark)) var(--top-line-strength,100%),transparent))}}.\\[--tray\\:0px\\]{--tray:0px}.\\[--tray\\:var\\(--button-danger-tray\\,0px\\)\\]{--tray:var(--button-danger-tray,0px)}.\\[--tray\\:var\\(--button-primary-tray\\,0px\\)\\]{--tray:var(--button-primary-tray,0px)}.\\[--tray\\:var\\(--button-quiet-tray\\,0px\\)\\]{--tray:var(--button-quiet-tray,0px)}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[transition\\:translate_var\\(--duration-slow\\)_var\\(--ease-spring\\)\\,width_var\\(--duration-slow\\)_var\\(--ease-spring\\)\\,background-color_200ms_var\\(--ease-standard\\)\\]{transition:translate var(--duration-slow) var(--ease-spring),width var(--duration-slow) var(--ease-spring),background-color .2s var(--ease-standard)}:is(.\\*\\:scale-\\(--button-press-scale\\)>*){scale:var(--button-press-scale)}:is(.\\*\\:transition-\\[scale\\]>*){transition-property:scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(.\\*\\:duration-fast>*){--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}:is(.\\*\\:ease-standard>*){--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.not-first\\:ms-\\[0\\.2em\\]:not(:first-child){margin-inline-start:.2em}.not-first\\:mt-1\\.5:not(:first-child){margin-top:calc(var(--spacing) * 1.5)}.not-first\\:border-t:not(:first-child){border-top-style:var(--tw-border-style);border-top-width:1px}.not-first\\:border-bleed\\/8:not(:first-child){border-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.not-first\\:border-bleed\\/8:not(:first-child){border-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.not-first\\:pt-1\\.5:not(:first-child){padding-top:calc(var(--spacing) * 1.5)}.group-data-\\[disabled\\]\\/toggle\\:bg-bleed\\/12:is(:where(.group\\/toggle)[data-disabled] *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-\\[disabled\\]\\/toggle\\:bg-bleed\\/12:is(:where(.group\\/toggle)[data-disabled] *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-\\[disabled\\]\\/toggle\\:shadow-none:is(:where(.group\\/toggle)[data-disabled] *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-\\[placement\\=bottom\\]\\:rotate-180:is(:where(.group)[data-placement=bottom] *){rotate:180deg}.group-data-\\[placement\\=left\\]\\:-rotate-90:is(:where(.group)[data-placement=left] *){rotate:-90deg}.group-data-\\[placement\\=right\\]\\:rotate-90:is(:where(.group)[data-placement=right] *){rotate:90deg}.group-data-\\[selected\\]\\:font-\\(--option-selected-font-weight\\):is(:where(.group)[data-selected] *){--tw-font-weight:var(--option-selected-font-weight);font-weight:var(--option-selected-font-weight)}.group-data-\\[size\\=small\\]\\/toggle\\:px-2:is(:where(.group\\/toggle)[data-size=small] *){padding-inline:calc(var(--spacing) * 2)}.group-data-\\[size\\=small\\]\\/toggle\\:py-0\\.5:is(:where(.group\\/toggle)[data-size=small] *){padding-block:calc(var(--spacing) * .5)}.group-data-\\[width\\=fill\\]\\/toggle\\:flex-1:is(:where(.group\\/toggle)[data-width=fill] *){flex:1}.placeholder\\:text-\\(color\\:--field-placeholder\\,var\\(--color-muted\\)\\)::placeholder{color:var(--field-placeholder,var(--color-muted))}.before\\:pointer-events-none:before{content:var(--tw-content);pointer-events:none}.before\\:absolute:before{content:var(--tw-content);position:absolute}.before\\:inset-\\(--tray\\):before{content:var(--tw-content);inset:var(--tray)}.before\\:inset-px:before{content:var(--tw-content);inset:1px}.before\\:inset-y-1:before{content:var(--tw-content);inset-block:var(--spacing)}.before\\:left-\\[calc\\(var\\(--gap\\)\\/-2-0\\.5px\\)\\]:before{content:var(--tw-content);left:calc(var(--gap) / -2 - .5px)}.before\\:-z-1:before{content:var(--tw-content);z-index:calc(1 * -1)}.before\\:w-px:before{content:var(--tw-content);width:1px}.before\\:rounded-\\(--button-radius\\):before{content:var(--tw-content);border-radius:var(--button-radius)}.before\\:rounded-\\[calc\\(var\\(--button-radius\\)-1px\\)\\]:before{content:var(--tw-content);border-radius:calc(var(--button-radius) - 1px)}.before\\:rounded-\\[inherit\\]:before{content:var(--tw-content);border-radius:inherit}.before\\:rounded-full:before{content:var(--tw-content);border-radius:3.40282e38px}.before\\:bg-\\(--divider\\):before{content:var(--tw-content);background-color:var(--divider)}.before\\:bg-\\[light-dark\\(var\\(--color-raised\\)\\,var\\(--color-surface\\)\\)\\]:before{content:var(--tw-content);background-color:light-dark(var(--color-raised),var(--color-surface))}.before\\:bg-linear-to-b:before{content:var(--tw-content);--tw-gradient-position:to bottom}@supports (background-image:linear-gradient(in lab, red, red)){.before\\:bg-linear-to-b:before{--tw-gradient-position:to bottom in oklab}}.before\\:bg-linear-to-b:before{background-image:linear-gradient(var(--tw-gradient-stops))}.before\\:bg-linear-to-r:before{content:var(--tw-content);--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.before\\:bg-linear-to-r:before{--tw-gradient-position:to right in oklab}}.before\\:bg-linear-to-r:before{background-image:linear-gradient(var(--tw-gradient-stops))}.before\\:from-\\(color\\:--fill\\):before{content:var(--tw-content);--tw-gradient-from:var(--fill);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:before{--tw-gradient-from:color-mix(in oklab,var(--fill),white calc(var(--button-filled-hover-light) + var(--button-filled-light)))}}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{--tw-gradient-from:color-mix(in oklab,var(--fill),white var(--button-filled-light))}}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:from-bleed\\/4:before{content:var(--tw-content);--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.before\\:from-bleed\\/4:before{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.before\\:from-bleed\\/4:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:to-\\(color\\:--fill\\):before{content:var(--tw-content);--tw-gradient-to:var(--fill);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:to-\\(color\\:--fill-bottom\\):before{content:var(--tw-content);--tw-gradient-to:var(--fill-bottom);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:before{content:var(--tw-content);--tw-gradient-to:var(--fill)}@supports (color:color-mix(in lab, red, red)){.before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:before{--tw-gradient-to:color-mix(in oklab,var(--fill),white var(--button-filled-hover-light))}}.before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:to-bleed\\/4:before{content:var(--tw-content);--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.before\\:to-bleed\\/4:before{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.before\\:to-bleed\\/4:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:opacity-0:before{content:var(--tw-content);opacity:0}.before\\:shadow-button-danger-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-danger-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-button-primary-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-primary-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-button-quiet-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-quiet-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-none:before{content:var(--tw-content);--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:transition-\\[background-color\\,box-shadow\\]:before{content:var(--tw-content);transition-property:background-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:transition-opacity:before{content:var(--tw-content);transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:duration-fast:before{content:var(--tw-content);--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}.before\\:ease-standard:before{content:var(--tw-content);--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.before\\:content-none:before{content:var(--tw-content);--tw-content:none;content:none}.group-data-\\[divided\\]\\/toggle\\:not-first\\:before\\:opacity-100:is(:where(.group\\/toggle)[data-divided] *):not(:first-child):before{content:var(--tw-content);opacity:1}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:inset-x-3:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);inset-inline:calc(var(--spacing) * 3)}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:inset-y-auto:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);inset-block:auto}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:top-\\[calc\\(var\\(--gap\\)\\/-2-0\\.5px\\)\\]:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);top:calc(var(--gap) / -2 - .5px)}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:h-px:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);height:1px}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:w-auto:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);width:auto}.after\\:pointer-events-none:after{content:var(--tw-content);pointer-events:none}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:inset-0:after{content:var(--tw-content);inset:0}.after\\:z-1:after{content:var(--tw-content);z-index:1}.after\\:rounded-\\[inherit\\]:after{content:var(--tw-content);border-radius:inherit}.after\\:outline-2:after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}.after\\:outline-offset-2:after{content:var(--tw-content);outline-offset:2px}.after\\:outline-ink:after{content:var(--tw-content);outline-color:var(--color-ink)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.first\\:pt-0:first-child{padding-top:0}.last\\:pb-0:last-child{padding-bottom:0}.active\\:cursor-grabbing:active{cursor:grabbing}:where([data-readonly]) .in-data-readonly\\:bg-transparent{background-color:#0000}:where([data-readonly]) .in-data-readonly\\:shadow-\\[0_0_0_\\.5px_var\\(--edge\\)\\]{--tw-shadow:0 0 0 .5px var(--tw-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}:where([data-required]) .in-data-required\\:after\\:ms-0\\.5:after{content:var(--tw-content);margin-inline-start:calc(var(--spacing) * .5)}:where([data-required]) .in-data-required\\:after\\:text-muted:after{content:var(--tw-content);color:var(--color-muted)}:where([data-required]) .in-data-required\\:after\\:content-\\[\\'\\*\\'_\\/_\\'\\'\\]:after{--tw-content:\"*\" / \"\";content:var(--tw-content)}:where([data-show-focus]) .in-data-\\[show-focus\\]\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.data-\\[disabled\\]\\:text-bleed\\/24[data-disabled]{color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-\\[disabled\\]\\:text-bleed\\/24[data-disabled]{color:color-mix(in oklab, var(--bleed) 24%, transparent)}}.data-\\[focus-visible\\]\\:before\\:opacity-0\\![data-focus-visible]:before{content:var(--tw-content);opacity:0!important}.data-\\[hovered\\]\\:bg-bleed\\/4[data-hovered]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-\\[hovered\\]\\:bg-bleed\\/4[data-hovered]{background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-\\[hovered\\]\\:before\\:opacity-0\\![data-hovered]:before{content:var(--tw-content);opacity:0!important}.data-\\[placeholder\\]\\:text-\\(color\\:--field-placeholder\\,var\\(--color-muted\\)\\)[data-placeholder]{color:var(--field-placeholder,var(--color-muted))}.data-\\[pressed\\]\\:bg-bleed\\/12[data-pressed]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-\\[pressed\\]\\:bg-bleed\\/12[data-pressed]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-\\[pressed\\]\\:before\\:opacity-0\\![data-pressed]:before,.data-\\[selected\\]\\:before\\:opacity-0\\![data-selected]:before{content:var(--tw-content);opacity:0!important}.data-\\[show-focus\\]\\:outline-0[data-show-focus]{outline-style:var(--tw-outline-style);outline-width:0}.data-\\[show-focus\\]\\:outline-2[data-show-focus]{outline-style:var(--tw-outline-style);outline-width:2px}.data-\\[show-focus\\]\\:before\\:opacity-0\\![data-show-focus]:before{content:var(--tw-content);opacity:0!important}.data-\\[show-focus\\]\\:after\\:outline-2[data-show-focus]:after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}@media (prefers-reduced-motion:reduce){.motion-reduce\\:w-full{width:100%}.motion-reduce\\:animate-fade-in{animation:var(--animate-fade-in)}.motion-reduce\\:animate-fade-out{animation:var(--animate-fade-out)}.motion-reduce\\:animate-pulse{animation:var(--animate-pulse)}.motion-reduce\\:bg-ink\\/32{background-color:var(--color-ink)}@supports (color:color-mix(in lab, red, red)){.motion-reduce\\:bg-ink\\/32{background-color:color-mix(in oklab, var(--color-ink) 32%, transparent)}}.motion-reduce\\:transition-none{transition-property:none}.motion-reduce\\:\\[animation-duration\\:3s\\]{animation-duration:3s}:is(.motion-reduce\\:\\*\\:transition-none>*){transition-property:none}.motion-reduce\\:before\\:transition-none:before{content:var(--tw-content);transition-property:none}}.rtl\\:translate-x-\\[calc\\(100\\%-1\\.5rem\\)\\]:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:calc(100% - 1.5rem);translate:var(--tw-translate-x) var(--tw-translate-y)}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x:calc(100% * -1);scale:var(--tw-scale-x) var(--tw-scale-y)}@media (forced-colors:active){.forced-colors\\:border{border-style:var(--tw-border-style);border-width:1px}.forced-colors\\:border-\\[ButtonBorder\\]{border-color:buttonborder}.forced-colors\\:border-\\[ButtonText\\]{border-color:buttontext}.forced-colors\\:border-\\[GrayText\\]{border-color:graytext}.forced-colors\\:border-\\[Mark\\]{border-color:mark}.forced-colors\\:bg-\\[ButtonText\\]{background-color:buttontext}.forced-colors\\:bg-\\[GrayText\\]{background-color:graytext}.forced-colors\\:bg-\\[HighlightText\\]{background-color:highlighttext}.forced-colors\\:bg-\\[Highlight\\]{background-color:highlight}.forced-colors\\:text-\\[GrayText\\]{color:graytext}.forced-colors\\:text-\\[HighlightText\\]{color:highlighttext}.forced-colors\\:outline-1{outline-style:var(--tw-outline-style);outline-width:1px}.forced-colors\\:outline-\\[Highlight\\]{outline-color:highlight}.forced-colors\\:outline-\\[Mark\\]{outline-color:mark}.forced-colors\\:after\\:outline-\\[Highlight\\]:after{content:var(--tw-content);outline-color:highlight}}.on-off-labels\\:flex:where([data-on-off-labels],[data-on-off-labels] *){display:flex}@media (prefers-contrast:more){.on-off-labels\\:flex{display:flex}}.\\[\\&_kbd\\]\\:ms-2 kbd{margin-inline-start:calc(var(--spacing) * 2)}.\\[\\&\\>kbd\\]\\:ms-auto>kbd{margin-inline-start:auto}.\\[\\&\\>kbd\\]\\:shrink-0>kbd{flex-shrink:0}.\\[\\&\\>svg\\]\\:my-\\[calc\\(\\(1lh-1rem\\)\\/2\\)\\]>svg{margin-block:calc(.5lh - .5rem)}[data-focus-visible]+.\\[\\[data-focus-visible\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-hovered]+.\\[\\[data-hovered\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-pressed]+.\\[\\[data-pressed\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-selected]+.\\[\\[data-selected\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-show-focus]+.\\[\\[data-show-focus\\]\\+\\&\\]\\:before\\:opacity-0\\!:before{content:var(--tw-content);opacity:0!important}[data-show-focus]>.\\[\\[data-show-focus\\]\\>\\&\\]\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}}@keyframes drawer-backdrop{0%{opacity:0}to{opacity:1}}@keyframes drawer-scale-back{to{transform:translateZ(-120px)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}@keyframes enter{0%{opacity:0;transform:translate(var(--enter-x,0), var(--enter-y,0)) scale(.97)}}@keyframes exit{to{opacity:0;transform:scale(.97)}}@keyframes fade-in{0%{opacity:0}}@keyframes fade-out{to{opacity:0}}@keyframes indeterminate{0%{translate:-100%}to{translate:250%}}", re = /* @__PURE__ */ d(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function A(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var j = /\/+/g;
	function M(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function N(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function P(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, P(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), P(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += P(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += P(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return P(N(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ee(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return P(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function F(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var I = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function L(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, I);
		} catch (e) {
			I(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function te(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else L(te.bind(null, e));
	}
	var ne = {
		map: ee,
		forEach: function(e, t, n) {
			ee(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ee(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ee(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ne, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = te, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: F
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = L, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), ie = /* @__PURE__ */ d(((e, t) => {
	t.exports = re();
}));
// ../icons/lib/attributes.js
function ae({ size: e = 16, label: t } = {}) {
	return {
		xmlns: "http://www.w3.org/2000/svg",
		width: e,
		height: e,
		fill: "none",
		focusable: "false",
		...t ? {
			role: "img",
			"aria-label": t
		} : { "aria-hidden": "true" }
	};
}
// ../icons/lib/react/create-icon.js
var R = /* @__PURE__ */ p(ie(), 1);
function z(e, t, n) {
	let r = (0, R.forwardRef)(function({ variant: e = "solid", size: r = 16, label: i, ...a }, o) {
		let s = n[`${e}/${r}`];
		if (!s) throw Error(`No ${e} icon called ${t} drawn at ${r}px`);
		return (0, R.createElement)("svg", {
			...ae({
				size: r,
				label: i
			}),
			viewBox: s.viewBox,
			ref: o,
			...a,
			dangerouslySetInnerHTML: { __html: s.body }
		});
	});
	return r.displayName = e, r;
}
// ../icons/lib/react/icons/arrow-left-and-right.js
var oe = /*#__PURE__*/ z("ArrowLeftAndRight", "arrow-left-and-right", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"12.4\" height=\"1.5\" x=\"1.8\" y=\"7.25\" rx=\".5\"/><path d=\"m1.318 7.646 2.828-2.828a.5.5 0 0 1 .707 0l.354.354a.5.5 0 0 1 0 .707L3.085 8l2.122 2.121a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0L1.318 8.354a.5.5 0 0 1 0-.708m13.364.708-2.828 2.828a.5.5 0 0 1-.707 0l-.354-.354a.5.5 0 0 1 0-.707L12.915 8l-2.122-2.121a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0l2.828 2.828a.5.5 0 0 1 0 .708\"/></g>"
} }), se = /*#__PURE__*/ z("ArrowLeftArrowRight", "arrow-left-arrow-right", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><g transform=\"translate(4 6)\"><path d=\"M6.793 2.379 8.914 4.5 6.793 6.621a.5.5 0 0 0 0 .707l.353.354a.5.5 0 0 0 .708 0l2.828-2.828a.5.5 0 0 0 0-.708L7.854 1.318a.5.5 0 0 0-.708 0l-.353.354a.5.5 0 0 0 0 .707\"/><rect width=\"12\" height=\"1.5\" x=\"-2\" y=\"3.75\" rx=\".5\"/></g><g transform=\"translate(2 1)\"><path d=\"M3.207 2.379 1.086 4.5l2.121 2.121a.5.5 0 0 1 0 .707l-.353.354a.5.5 0 0 1-.708 0L-.682 4.854a.5.5 0 0 1 0-.708l2.828-2.828a.5.5 0 0 1 .708 0l.353.354a.5.5 0 0 1 0 .707\"/><rect width=\"12\" height=\"1.5\" y=\"3.75\" rx=\".5\"/></g></g>"
} }), ce = /*#__PURE__*/ z("ArrowUpAndDown", "arrow-up-and-down", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"1.5\" height=\"12.4\" x=\"7.25\" y=\"1.8\" rx=\".5\"/><path d=\"m8.354 1.318 2.828 2.828a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0L8 3.085 5.879 5.207a.5.5 0 0 1-.707 0l-.354-.354a.5.5 0 0 1 0-.707l2.828-2.828a.5.5 0 0 1 .708 0m-.708 13.364-2.828-2.828a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0L8 12.915l2.121-2.122a.5.5 0 0 1 .707 0l.354.354a.5.5 0 0 1 0 .707l-2.828 2.828a.5.5 0 0 1-.708 0\"/></g>"
} }), B = /*#__PURE__*/ z("Ellipsis", "ellipsis", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><circle cx=\"3\" cy=\"8\" r=\"1.5\"/><circle cx=\"8\" cy=\"8\" r=\"1.5\"/><circle cx=\"13\" cy=\"8\" r=\"1.5\"/></g>"
} }), V = /*#__PURE__*/ z("Line3Horizontal", "line-3-horizontal", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"3.25\" rx=\".5\"/><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"7.25\" rx=\".5\"/><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"11.25\" rx=\".5\"/></g>"
} }), le = /*#__PURE__*/ z("RectangleSplit3x1", "rectangle-split-3x1", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2.5 3H5v10H2.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m3.75 0h3.5v10h-3.5zM11 3h2.5a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H11z\"/>"
} }), ue = /*#__PURE__*/ z("Ruler", "ruler", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2 4.5h12a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1M2.75 6h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3A.25.25 0 0 1 2.75 6m2.5 0h.5a.25.25 0 0 1 .25.25V7.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 5 7.5V6.25A.25.25 0 0 1 5.25 6m2.5 0h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3A.25.25 0 0 1 7.75 6m2.5 0h.5a.25.25 0 0 1 .25.25V7.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 10 7.5V6.25a.25.25 0 0 1 .25-.25m2.5 0h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3a.25.25 0 0 1 .25-.25\"/>"
} }), de = /*#__PURE__*/ z("Xmark", "xmark", {
	"line/16": {
		viewBox: "0 0 16 16",
		body: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M12 12 4 4m8 0-8 8\"/>"
	},
	"line/24": {
		viewBox: "0 0 24 24",
		body: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M19 19 5 5m14 0L5 19\"/>"
	},
	"solid/16": {
		viewBox: "0 0 16 16",
		body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"1.5\" height=\"13\" x=\"7.25\" y=\"1.5\" rx=\".5\" transform=\"rotate(45 8 8)\"/><rect width=\"1.5\" height=\"13\" x=\"7.25\" y=\"1.5\" rx=\".5\" transform=\"rotate(135 8 8)\"/></g>"
	}
}), fe = /* @__PURE__ */ d(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), pe = /* @__PURE__ */ d(((e, t) => {
	t.exports = fe();
}));
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/chain.mjs
function me(...e) {
	return (...t) => {
		for (let n of e) typeof n == "function" && n(...t);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var H = typeof document < "u" ? R.useLayoutEffect : () => {}, he = {
	prefix: String(Math.round(Math.random() * 1e10)),
	current: 0
}, ge = /*#__PURE__*/ R.createContext(he), _e = /*#__PURE__*/ R.createContext(!1);
typeof window < "u" && window.document && window.document.createElement;
var ve = /* @__PURE__ */ new WeakMap();
function ye(e = !1) {
	let t = (0, R.useContext)(ge), n = (0, R.useRef)(null);
	if (n.current === null && !e) {
		let e = R.default.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner?.current;
		if (e) {
			let n = ve.get(e);
			n == null ? ve.set(e, {
				id: t.current,
				state: e.memoizedState
			}) : e.memoizedState !== n.state && (t.current = n.id, ve.delete(e));
		}
		n.current = ++t.current;
	}
	return n.current;
}
function be(e) {
	let t = (0, R.useContext)(ge), n = ye(!!e), r = `react-aria${t.prefix}`;
	return e || `${r}-${n}`;
}
function xe(e) {
	let t = R.useId(), [n] = (0, R.useState)(Ee()), r = n ? "react-aria" : `react-aria${he.prefix}`;
	return e || `${r}-${t}`;
}
var Se = typeof R.useId == "function" ? xe : be;
function Ce() {
	return !1;
}
function we() {
	return !0;
}
function Te(e) {
	return () => {};
}
function Ee() {
	return typeof R.useSyncExternalStore == "function" ? R.useSyncExternalStore(Te, Ce, we) : (0, R.useContext)(_e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useValueEffect.mjs
function De(e) {
	let [t, n] = (0, R.useState)(e), r = (0, R.useRef)(t), i = (0, R.useRef)(null), a = (0, R.useRef)(() => {
		if (!i.current) return;
		let e = i.current.next();
		e.done ? i.current = null : r.current === e.value ? a.current() : n(e.value);
	});
	return H(() => {
		r.current = t, i.current && a.current();
	}), [t, (0, R.useCallback)((e) => {
		i.current = e(r.current), a.current();
	}, [a])];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useId.mjs
var Oe = !!(typeof window < "u" && window.document && window.document.createElement), ke = /* @__PURE__ */ new Map(), Ae;
typeof FinalizationRegistry < "u" && (Ae = new FinalizationRegistry((e) => {
	ke.delete(e);
}));
var je = /* @__PURE__ */ new WeakMap();
function Me(e) {
	let [t, n] = (0, R.useState)(e), r = (0, R.useRef)(null), i = Se(t), a = (0, R.useRef)(null), o = je.get(a);
	if (Ae && o !== i && (o != null && Ae.unregister(a), Ae.register(a, i, a), je.set(a, i)), Oe) {
		let e = ke.get(i);
		e && !e.includes(r) ? e.push(r) : ke.set(i, [r]);
	}
	return H(() => {
		let e = i;
		return () => {
			Ae && (Ae.unregister(a), je.delete(a)), ke.delete(e);
		};
	}, [i]), (0, R.useEffect)(() => {
		let e = r.current;
		return e && n(e), () => {
			e && (r.current = null);
		};
	}), i;
}
function Ne(e, t) {
	if (e === t) return e;
	let n = ke.get(e);
	if (n) return n.forEach((e) => e.current = t), t;
	let r = ke.get(t);
	return r ? (r.forEach((t) => t.current = e), e) : t;
}
function Pe(e = []) {
	let t = Me(), [n, r] = De(t), i = (0, R.useCallback)(() => {
		r(function* () {
			yield t, yield document.getElementById(t) ? t : void 0;
		});
	}, [t, r]);
	return H(i, [
		t,
		i,
		...e
	]), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/mergeRefs.mjs
function Fe(...e) {
	return e.length === 1 && e[0] ? e[0] : (t) => {
		let n = !1, r = e.map((e) => {
			let r = Ie(e, t);
			return n ||= typeof r == "function", r;
		});
		if (n) return () => {
			r.forEach((t, n) => {
				typeof t == "function" ? t() : Ie(e[n], null);
			});
		};
	};
}
function Ie(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
// ../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Le(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Le(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Re() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Le(e)) && (r && (r += " "), r += t);
	return r;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/mergeProps.mjs
function U(...e) {
	let t = { ...e[0] };
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		for (let e in r) {
			let n = t[e], i = r[e];
			typeof n == "function" && typeof i == "function" && e[0] === "o" && e[1] === "n" && e.charCodeAt(2) >= 65 && e.charCodeAt(2) <= 90 ? t[e] = me(n, i) : (e === "className" || e === "UNSAFE_className") && typeof n == "string" && typeof i == "string" ? t[e] = Re(n, i) : e === "id" && n && i ? t.id = Ne(n, i) : e === "ref" && n && i ? t.ref = Fe(n, i) : t[e] = i === void 0 ? n : i;
		}
	}
	return t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useObjectRef.mjs
function ze(e) {
	let t = (0, R.useRef)(null), n = (0, R.useRef)(void 0), r = (0, R.useCallback)((t) => {
		if (typeof e == "function") {
			let n = e, r = n(t);
			return () => {
				typeof r == "function" ? r() : n(null);
			};
		}
		if (e) return e.current = t, () => {
			e.current = null;
		};
	}, [e]);
	return (0, R.useMemo)(() => ({
		get current() {
			return t.current;
		},
		set current(e) {
			t.current = e, n.current &&= (n.current(), void 0), e != null && (n.current = r(e));
		}
	}), [r]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/utils.mjs
var Be = Symbol("default");
function Ve({ values: e, children: t }) {
	for (let [n, r] of e) t = /*#__PURE__*/ R.createElement(n.Provider, { value: r }, t);
	return t;
}
function He(e) {
	let { className: t, style: n, children: r, defaultClassName: i, defaultChildren: a, defaultStyle: o, values: s, render: c } = e;
	return (0, R.useMemo)(() => {
		let e, l, u;
		return e = typeof t == "function" ? t({
			...s,
			defaultClassName: i
		}) : t, l = typeof n == "function" ? n({
			...s,
			defaultStyle: o || {}
		}) : n, u = typeof r == "function" ? r({
			...s,
			defaultChildren: a
		}) : r ?? a, {
			className: e ?? i,
			style: l || o ? {
				...o,
				...l
			} : void 0,
			children: u ?? a,
			"data-rac": "",
			render: c ? (e) => c(e, s) : void 0
		};
	}, [
		t,
		n,
		r,
		i,
		a,
		o,
		s,
		c
	]);
}
function Ue(e, t) {
	return (n) => t(typeof e == "function" ? e(n) : e, n);
}
function We(e, t) {
	let n = (0, R.useContext)(e);
	if (t === null) return null;
	if (n && typeof n == "object" && "slots" in n && n.slots) {
		let e = t || Be;
		if (!n.slots[e]) {
			let e = new Intl.ListFormat().format(Object.keys(n.slots).map((e) => `"${e}"`)), r = t ? `Invalid slot "${t}".` : "A slot prop is required.";
			throw Error(`${r} Valid slot names are ${e}.`);
		}
		return n.slots[e];
	}
	return n;
}
function W(e, t, n) {
	let { ref: r, ...i } = We(n, e.slot) || {}, a = ze((0, R.useMemo)(() => Fe(t, r), [t, r])), o = U(i, e);
	return "style" in i && i.style && "style" in e && e.style && (o.style = typeof i.style == "function" || typeof e.style == "function" ? (t) => {
		let n = typeof i.style == "function" ? i.style(t) : i.style, r = {
			...t.defaultStyle,
			...n
		}, a = typeof e.style == "function" ? e.style({
			...t,
			defaultStyle: r
		}) : e.style;
		return {
			...r,
			...a
		};
	} : {
		...i.style,
		...e.style
	}), [o, a];
}
function Ge(e = !0) {
	let [t, n] = (0, R.useState)(e), r = (0, R.useRef)(!1), i = (0, R.useCallback)((e) => {
		r.current = !0, n(!!e);
	}, []);
	return H(() => {
		r.current || n(!1);
	}, []), [i, t];
}
function Ke(e) {
	let t = /^(data-.*)$/, n = {};
	for (let r in e) t.test(r) || (n[r] = e[r]);
	return n;
}
function qe(e, t, n) {
	let { render: r, ...i } = t, a = (0, R.useRef)(null), o = (0, R.useMemo)(() => Fe(n, a), [n, a]);
	H(() => {}, [e, r]);
	let s = {
		...i,
		ref: o
	};
	return r ? r(s, void 0) : /*#__PURE__*/ R.createElement(e, s);
}
var Je = {}, G = new Proxy({}, { get(e, t) {
	if (typeof t != "string") return;
	let n = Je[t];
	return n || (n = /*#__PURE__*/ (0, R.forwardRef)(qe.bind(null, t)), Je[t] = n), n;
} });
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/collections/Hidden.mjs
typeof HTMLTemplateElement < "u" && (Object.defineProperty(HTMLTemplateElement.prototype, "firstChild", {
	configurable: !0,
	enumerable: !0,
	get: function() {
		return this.content.firstChild;
	}
}), Object.defineProperty(HTMLTemplateElement.prototype, "appendChild", {
	configurable: !0,
	enumerable: !0,
	value: function(e) {
		return this.content.appendChild(e);
	}
}), Object.defineProperty(HTMLTemplateElement.prototype, "removeChild", {
	configurable: !0,
	enumerable: !0,
	value: function(e) {
		return this.content.removeChild(e);
	}
}), Object.defineProperty(HTMLTemplateElement.prototype, "insertBefore", {
	configurable: !0,
	enumerable: !0,
	value: function(e, t) {
		return this.content.insertBefore(e, t);
	}
}));
var Ye = /*#__PURE__*/ (0, R.createContext)(!1);
function Xe(e) {
	if ((0, R.useContext)(Ye)) return /*#__PURE__*/ R.createElement(R.Fragment, null, e.children);
	let t = /*#__PURE__*/ R.createElement(Ye.Provider, { value: !0 }, e.children);
	return /*#__PURE__*/ R.createElement("template", null, t);
}
function Ze(e) {
	let t = (t, n) => (0, R.useContext)(Ye) ? null : e(t, n);
	return t.displayName = e.displayName || e.name, (0, R.forwardRef)(t);
}
function Qe() {
	return (0, R.useContext)(Ye);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Label.mjs
var $e = /*#__PURE__*/ (0, R.createContext)({}), et = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, $e);
	let { elementType: n = "label", ...r } = e, i = G[n];
	return /*#__PURE__*/ R.createElement(i, {
		className: "react-aria-Label",
		...r,
		ref: t
	});
}), tt = /* @__PURE__ */ new Set(["id"]), nt = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-details"
]), rt = /* @__PURE__ */ new Set([
	"href",
	"hrefLang",
	"target",
	"rel",
	"download",
	"ping",
	"referrerPolicy"
]), it = /* @__PURE__ */ new Set([
	"dir",
	"lang",
	"hidden",
	"inert",
	"translate",
	"suppressHydrationWarning"
]), at = /* @__PURE__ */ new Set(/* @__PURE__ */ "onClick.onAuxClick.onContextMenu.onDoubleClick.onMouseDown.onMouseEnter.onMouseLeave.onMouseMove.onMouseOut.onMouseOver.onMouseUp.onTouchCancel.onTouchEnd.onTouchMove.onTouchStart.onPointerDown.onPointerMove.onPointerUp.onPointerCancel.onPointerEnter.onPointerLeave.onPointerOver.onPointerOut.onGotPointerCapture.onLostPointerCapture.onScroll.onWheel.onAnimationStart.onAnimationEnd.onAnimationIteration.onTransitionCancel.onTransitionEnd.onTransitionRun.onTransitionStart".split(".")), ot = /^(data-.*)$/;
function K(e, t = {}) {
	let { labelable: n, isLink: r, global: i, events: a = i, propNames: o } = t, s = {};
	for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (tt.has(t) || n && nt.has(t) || r && rt.has(t) || i && it.has(t) || a && (at.has(t) || t.endsWith("Capture") && at.has(t.slice(0, -7))) || o?.has(t) || ot.test(t)) && (s[t] = e[t]);
	return s;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLabels.mjs
function st(e, t) {
	let { id: n, "aria-label": r, "aria-labelledby": i } = e;
	return n = Me(n), i && r ? i = [.../* @__PURE__ */ new Set([n, ...i.trim().split(/\s+/)])].join(" ") : i &&= i.trim().split(/\s+/).join(" "), !r && !i && t && (r = t), {
		id: n,
		"aria-label": r,
		"aria-labelledby": i
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/label/useLabel.mjs
function ct(e) {
	let { id: t, label: n, "aria-labelledby": r, "aria-label": i, labelElementType: a = "label" } = e;
	t = Me(t);
	let o = Me(), s = {};
	n && (r = r ? `${o} ${r}` : o, s = {
		id: o,
		htmlFor: a === "label" ? t : void 0
	});
	let c = st({
		id: t,
		"aria-label": i,
		"aria-labelledby": r
	});
	return {
		labelProps: s,
		fieldProps: c
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/utils.mjs
var lt = /* @__PURE__ */ new Set([
	"Arab",
	"Syrc",
	"Samr",
	"Mand",
	"Thaa",
	"Mend",
	"Nkoo",
	"Adlm",
	"Rohg",
	"Hebr"
]), ut = /* @__PURE__ */ new Set([
	"ae",
	"ar",
	"arc",
	"bcc",
	"bqi",
	"ckb",
	"dv",
	"fa",
	"glk",
	"he",
	"ku",
	"mzn",
	"nqo",
	"pnb",
	"ps",
	"sd",
	"ug",
	"ur",
	"yi"
]);
function dt(e) {
	if (Intl.Locale) {
		let t = new Intl.Locale(e).maximize(), n = typeof t.getTextInfo == "function" ? t.getTextInfo() : t.textInfo;
		if (n) return n.direction === "rtl";
		if (t.script) return lt.has(t.script);
	}
	let t = e.split("-")[0];
	return ut.has(t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useDefaultLocale.mjs
var ft = Symbol.for("react-aria.i18n.locale");
function pt() {
	let e = typeof window < "u" && window[ft] || typeof navigator < "u" && (navigator.language || navigator.userLanguage) || "en-US";
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = "en-US";
	}
	return {
		locale: e,
		direction: dt(e) ? "rtl" : "ltr"
	};
}
var mt = pt(), ht = /* @__PURE__ */ new Set();
function gt() {
	mt = pt();
	for (let e of ht) e(mt);
}
function _t() {
	let e = Ee(), [t, n] = (0, R.useState)(mt);
	return (0, R.useEffect)(() => (ht.size === 0 && window.addEventListener("languagechange", gt), ht.add(n), () => {
		ht.delete(n), ht.size === 0 && window.removeEventListener("languagechange", gt);
	}), []), e ? {
		locale: typeof window < "u" && window[ft] || "en-US",
		direction: "ltr"
	} : t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/I18nProvider.mjs
var vt = /*#__PURE__*/ R.createContext(null);
function yt() {
	let e = _t();
	return (0, R.useContext)(vt) || e;
}
// ../../node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberFormatter.mjs
var bt = /* @__PURE__ */ new Map(), xt = !1;
try {
	xt = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var St = class {
	constructor(e, t = {}) {
		this.numberFormatter = Ct(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		return t = !xt && this.options.signDisplay != null ? wt(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), t;
	}
	formatToParts(e) {
		return this.numberFormatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.numberFormatter.formatRange == "function") return this.numberFormatter.formatRange(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		return `${this.format(e)} \u{2013} ${this.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.numberFormatter.formatRangeToParts == "function") return this.numberFormatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		let n = this.numberFormatter.formatToParts(e), r = this.numberFormatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: "startRange"
			})),
			{
				type: "literal",
				value: " – ",
				source: "shared"
			},
			...r.map((e) => ({
				...e,
				source: "endRange"
			}))
		];
	}
	resolvedOptions() {
		let e = this.numberFormatter.resolvedOptions();
		return !xt && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), e;
	}
};
function Ct(e, t = {}) {
	let { numberingSystem: n } = t;
	n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`);
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (bt.has(r)) return bt.get(r);
	let i = new Intl.NumberFormat(e, t);
	return bt.set(r, i), i;
}
function wt(e, t, n) {
	if (t === "auto") return e.format(n);
	if (t === "never") return e.format(Math.abs(n));
	{
		let r = !1;
		if (t === "always" ? r = n > 0 || Object.is(n, 0) : t === "exceptZero" && (Object.is(n, -0) || Object.is(n, 0) ? n = Math.abs(n) : r = n > 0), r) {
			let t = e.format(-n), r = e.format(n), i = t.replace(r, "").replace(/\u200e|\u061C/, "");
			return [...i].length !== 1 && console.warn("@react-aria/i18n polyfill for NumberFormat signDisplay: Unsupported case"), t.replace(r, "!!!").replace(i, "+").replace("!!!", r);
		}
		return e.format(n);
	}
}
// ../../node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberParser.mjs
var Tt = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), Et = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], Dt = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return kt(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return kt(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return kt(this.locale, this.options, e).options.numberingSystem;
	}
}, Ot = /* @__PURE__ */ new Map();
function kt(e, t, n) {
	let r = At(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of Et) if (i !== r.options.numberingSystem) {
			let r = At(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function At(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = Ot.get(n);
	return r || (r = new jt(e, t), Ot.set(n, r)), r;
}
var jt = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = Pt(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
	}
	parse(e) {
		let t = this.formatter.resolvedOptions().useGrouping, n = this.sanitize(e);
		if (!t && this.symbols.group && n.includes(this.symbols.group)) return NaN;
		if (this.symbols.group && (n = n.replaceAll(this.symbols.group, "")), this.symbols.decimal && (n = n.replace(this.symbols.decimal, ".")), this.symbols.minusSign && (n = n.replace(this.symbols.minusSign, "-")), n = n.replace(this.symbols.numeral, this.symbols.index), this.options.style === "percent") {
			let e = n.indexOf("-");
			n = n.replace("-", ""), n = n.replace("+", "");
			let t = n.indexOf(".");
			t === -1 && (t = n.length), n = n.replace(".", ""), n = t - 2 == 0 ? `0.${n}` : t - 2 == -1 ? `0.0${n}` : t - 2 == -2 ? "0.00" : `${n.slice(0, t - 2)}.${n.slice(t - 2)}`, e > -1 && (n = `-${n}`);
		}
		let r = n ? +n : NaN;
		if (isNaN(r)) return NaN;
		if (this.options.style === "percent") {
			let e = {
				...this.options,
				style: "decimal",
				minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
				maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
			};
			return new Dt(this.locale, e).parse(new St(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && Tt.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = Ft(e, ",", this.symbols.decimal), e = Ft(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = Ft(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = Ft(e, "'", this.symbols.group)), this.symbols.group === "'" && e.includes("’") && t && (e = Ft(e, "’", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = Ft(e, " ", this.symbols.group), e = Ft(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -Infinity, n = Infinity) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = Ft(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, Mt = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), Nt = [
	0,
	4,
	2,
	1,
	11,
	20,
	3,
	7,
	100,
	21,
	.1,
	1.1
];
function Pt(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = Nt.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: Nt[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !Mt.has(e.type)).map((e) => It(e.value)), m = s.flatMap((e) => e.filter((e) => !Mt.has(e.type)).map((e) => It(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
	return {
		minusSign: l,
		plusSign: u,
		decimal: d,
		group: f,
		literals: g,
		numeral: y,
		numerals: _,
		index: (e) => String(v.get(e)),
		noNumeralUnits: c
	};
}
function Ft(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function It(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useNumberFormatter.mjs
function Lt(e = {}) {
	let { locale: t } = yt();
	return (0, R.useMemo)(() => new St(t, e), [t, e]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/number.mjs
function Rt(e, t = -Infinity, n = Infinity) {
	return Math.min(Math.max(e, t), n);
}
function zt(e, t) {
	let n = e, r = 0, i = t.toString(), a = i.toLowerCase().indexOf("e-");
	if (a > 0) r = Math.abs(Math.floor(Math.log10(Math.abs(t)))) + a;
	else {
		let e = i.indexOf(".");
		e >= 0 && (r = i.length - e);
	}
	if (r > 0) {
		let e = 10 ** r;
		n = Math.round(n * e) / e;
	}
	return n;
}
function Bt(e, t, n, r) {
	t = Number(t), n = Number(n);
	let i = (e - (isNaN(t) ? 0 : t)) % r, a = zt(Math.abs(i) * 2 >= r ? e + Math.sign(i) * (r - Math.abs(i)) : e - i, r);
	return isNaN(t) ? !isNaN(n) && a > n && (a = Math.floor(zt(n / r, r)) * r) : a < t ? a = t : !isNaN(n) && a > n && (a = t + Math.floor(zt((n - t) / r, r)) * r), a = zt(a, r), a;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/progress/useProgressBar.mjs
function Vt(e) {
	let { value: t = 0, minValue: n = 0, maxValue: r = 100, valueLabel: i, isIndeterminate: a, formatOptions: o = { style: "percent" } } = e, s = K(e, { labelable: !0 }), { labelProps: c, fieldProps: l } = ct({
		...e,
		labelElementType: "span"
	});
	t = Rt(t, n, r);
	let u = r - n, d = u === 0 ? 0 : (t - n) / u, f = Lt(o);
	if (!a && !i) {
		let e = o.style === "percent" ? d : t;
		i = f.format(e);
	}
	return {
		progressBarProps: U(s, {
			...l,
			"aria-valuenow": a ? void 0 : t,
			"aria-valuemin": n,
			"aria-valuemax": r,
			"aria-valuetext": a ? void 0 : i,
			role: "progressbar"
		}),
		labelProps: c
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/ProgressBar.mjs
var Ht = /*#__PURE__*/ (0, R.createContext)(null), Ut = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, Ht);
	let { value: n = 0, minValue: r = 0, maxValue: i = 100, isIndeterminate: a = !1 } = e;
	n = Rt(n, r, i);
	let [o, s] = Ge(!e["aria-label"] && !e["aria-labelledby"]), { progressBarProps: c, labelProps: l } = Vt({
		...e,
		label: s
	}), u = i - r, d;
	a || (d = u === 0 ? 0 : (n - r) / u * 100);
	let f = He({
		...e,
		defaultClassName: "react-aria-ProgressBar",
		values: {
			percentage: d,
			valueText: c["aria-valuetext"],
			isIndeterminate: a
		}
	}), p = K(e, { global: !0 });
	return /*#__PURE__*/ R.createElement(G.div, {
		...U(p, f, c),
		ref: t,
		slot: e.slot || void 0
	}, /*#__PURE__*/ R.createElement($e.Provider, { value: {
		...l,
		ref: o,
		elementType: "span"
	} }, f.children));
}), Wt = 7e3, Gt = null;
function Kt(e, t = "assertive", n = Wt) {
	Gt ? Gt.announce(e, t, n) : (Gt = new Jt(), (typeof IS_REACT_ACT_ENVIRONMENT == "boolean" ? IS_REACT_ACT_ENVIRONMENT : typeof jest < "u") ? Gt.announce(e, t, n) : setTimeout(() => {
		Gt?.isAttached() && Gt?.announce(e, t, n);
	}, 100));
}
function qt(e) {
	Gt && Gt.clear(e);
}
var Jt = class {
	constructor() {
		this.node = null, this.assertiveLog = null, this.politeLog = null, typeof document < "u" && (this.node = document.createElement("div"), this.node.dataset.liveAnnouncer = "true", Object.assign(this.node.style, {
			border: 0,
			clip: "rect(0 0 0 0)",
			clipPath: "inset(50%)",
			height: "1px",
			margin: "-1px",
			overflow: "hidden",
			padding: 0,
			position: "absolute",
			width: "1px",
			whiteSpace: "nowrap"
		}), this.assertiveLog = this.createLog("assertive"), this.node.appendChild(this.assertiveLog), this.politeLog = this.createLog("polite"), this.node.appendChild(this.politeLog), document.body.prepend(this.node));
	}
	isAttached() {
		return this.node?.isConnected;
	}
	createLog(e) {
		let t = document.createElement("div");
		return t.setAttribute("role", "log"), t.setAttribute("aria-live", e), t.setAttribute("aria-relevant", "additions"), t;
	}
	destroy() {
		this.node &&= (document.body.removeChild(this.node), null);
	}
	announce(e, t = "assertive", n = Wt) {
		if (!this.node) return;
		let r = document.createElement("div");
		typeof e == "object" ? (r.setAttribute("role", "img"), r.setAttribute("aria-labelledby", e["aria-labelledby"])) : r.textContent = e, t === "assertive" ? this.assertiveLog?.appendChild(r) : this.politeLog?.appendChild(r), e !== "" && setTimeout(() => {
			r.remove();
		}, n);
	}
	clear(e) {
		this.node && ((!e || e === "assertive") && this.assertiveLog && (this.assertiveLog.innerHTML = ""), (!e || e === "polite") && this.politeLog && (this.politeLog.innerHTML = ""));
	}
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs
function Yt(e) {
	e.focus({ preventScroll: !0 });
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/domHelpers.mjs
var Xt = (e) => $t(e) ? e.document : en(e) ? e : e?.ownerDocument ?? (typeof document < "u" ? document : void 0), Zt = (e) => Xt(e)?.defaultView ?? (typeof window < "u" ? window : void 0);
function Qt(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function $t(e) {
	return typeof e == "object" && !!e && "window" in e && e.window === e;
}
function en(e) {
	return Qt(e) && e.nodeType === 9;
}
function tn(e) {
	return Qt(e) && e.nodeType === 11 && "host" in e;
}
function nn(e, t, n, r) {
	if (n == null || e == null) return () => {};
	let i = Array.isArray(e) ? e : [e];
	for (let e of i) e.addEventListener(t, n, r);
	return () => {
		for (let e of i) e.removeEventListener(t, n, r);
	};
}
function rn(e, t, n, r) {
	if (e == null) return () => {};
	let i = [], a = Array.isArray(e) ? e : [e];
	for (let e of a) {
		let a = e.style.getPropertyValue(t), o = e.style.getPropertyPriority(t);
		e.style.setProperty(t, n, r), i.unshift(() => {
			a ? e.style.setProperty(t, a, o) : e.style.removeProperty(t);
		});
	}
	return () => {
		for (let e of i) e();
	};
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/flags/flags.mjs
var an = !1;
function on() {
	an = !0;
}
function sn() {
	return an;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function q(e, t) {
	if (!sn()) return t && e ? e.contains(t) : !1;
	if (!e || !t) return !1;
	let n = t;
	for (; n != null;) {
		if (n === e) return !0;
		n = typeof n.assignedElements != "function" && n.assignedSlot?.parentNode ? n.assignedSlot.parentNode : tn(n) ? n.host : n.parentNode;
	}
	return !1;
}
var cn = (e = document) => {
	if (!sn()) return e.activeElement;
	let t = e.activeElement;
	for (; t && "shadowRoot" in t && t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
};
function J(e) {
	if (sn() && e.target instanceof Element && e.target.shadowRoot) {
		if ("composedPath" in e) return e.composedPath()[0] ?? null;
		if ("composedPath" in e.nativeEvent) return e.nativeEvent.composedPath()[0] ?? null;
	}
	return e.target;
}
function ln(e, t) {
	if (t === null) return [];
	t ??= Zt(e);
	let n = [t];
	if (!sn() || !e || e === t) return n;
	let r = "getRootNode" in t ? t.getRootNode() : null, i = e.getRootNode() ?? null;
	for (; tn(i) && i !== r;) n.push(i), i = i.host.getRootNode();
	return n;
}
function un(e) {
	if (!e) return !1;
	let t = e.getRootNode(), n = Zt(e);
	if (!(t instanceof n.Document || t instanceof n.ShadowRoot)) return !1;
	let r = t.activeElement;
	return r != null && e.contains(r);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isElementVisible.mjs
var dn = typeof Element < "u" && "checkVisibility" in Element.prototype;
function fn(e) {
	let t = Zt(e);
	if (!(e instanceof t.HTMLElement) && !(e instanceof t.SVGElement)) return !1;
	let { display: n, visibility: r } = e.style, i = n !== "none" && r !== "hidden" && r !== "collapse";
	if (i) {
		let { getComputedStyle: t } = Zt(e), { display: n, visibility: r } = t(e);
		i = n !== "none" && r !== "hidden" && r !== "collapse";
	}
	return i;
}
function pn(e, t) {
	return !e.hasAttribute("hidden") && !e.hasAttribute("data-react-aria-prevent-focus") && (e.nodeName === "DETAILS" && t && t.nodeName !== "SUMMARY" ? e.hasAttribute("open") : !0);
}
function mn(e, t) {
	return dn ? e.checkVisibility({ visibilityProperty: !0 }) && !e.closest("[data-react-aria-prevent-focus]") : e.nodeName !== "#comment" && fn(e) && pn(e, t) && (!e.parentElement || mn(e.parentElement, e));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isFocusable.mjs
var hn = [
	"input:not([disabled]):not([type=hidden])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"button:not([disabled])",
	"a[href]",
	"area[href]",
	"summary",
	"iframe",
	"object",
	"embed",
	"audio[controls]",
	"video[controls]",
	"[contenteditable]:not([contenteditable^=\"false\"])",
	"permission"
], gn = hn.join(":not([hidden]),") + ",[tabindex]:not([disabled]):not([hidden])";
hn.push("[tabindex]:not([tabindex=\"-1\"]):not([disabled])");
var _n = hn.join(":not([hidden]):not([tabindex=\"-1\"]),");
function vn(e, t) {
	return e.matches(gn) && !bn(e) && (t?.skipVisibilityCheck || mn(e));
}
function yn(e) {
	return e.matches(_n) && mn(e) && !bn(e);
}
function bn(e) {
	let t = e;
	for (; t != null;) {
		if (t instanceof Zt(t).HTMLElement && t.inert) return !0;
		t = t.parentElement;
	}
	return !1;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/utils.mjs
function xn(e) {
	let t = e;
	return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t;
}
function Sn(e, t) {
	Object.defineProperty(e, "target", { value: t }), Object.defineProperty(e, "currentTarget", { value: t });
}
function Cn(e) {
	let t = (0, R.useRef)({
		isFocused: !1,
		observer: null
	});
	return H(() => {
		let e = t.current;
		return () => {
			e.observer &&= (e.observer.disconnect(), null);
		};
	}, []), (0, R.useCallback)((n) => {
		let r = J(n);
		if (r instanceof HTMLButtonElement || r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement || r instanceof HTMLSelectElement) {
			t.current.isFocused = !0;
			let n = r;
			n.addEventListener("focusout", (r) => {
				if (t.current.isFocused = !1, n.disabled) {
					let t = xn(r);
					e?.(t);
				}
				t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
			}, { once: !0 }), t.current.observer = new MutationObserver(() => {
				if (t.current.isFocused && n.disabled) {
					t.current.observer?.disconnect();
					let e = n === cn() ? null : cn();
					n.dispatchEvent(new FocusEvent("blur", { relatedTarget: e })), n.dispatchEvent(new FocusEvent("focusout", {
						bubbles: !0,
						relatedTarget: e
					}));
				}
			}), t.current.observer.observe(n, {
				attributes: !0,
				attributeFilter: ["disabled"]
			});
		}
	}, [e]);
}
var wn = !1;
function Tn(e) {
	for (; e && !vn(e, { skipVisibilityCheck: !0 });) e = e.parentElement;
	let t = cn(Zt(e).document);
	if (!t || t === e) return;
	let n = e?.getRootNode(), r = n != null && tn(n) ? n : Zt(e), i = (t) => t === e || Qt(t) && q(e, t), a = (e) => e === t || t != null && Qt(e) && q(t, e);
	wn = !0;
	let o = !1, s = (e) => {
		(a(J(e)) || o) && e.stopImmediatePropagation();
	}, c = (n) => {
		(a(J(n)) || o) && (n.stopImmediatePropagation(), !e && !o && (o = !0, Yt(t), d()));
	}, l = (e) => {
		(i(J(e)) || o) && e.stopImmediatePropagation();
	}, u = (e) => {
		(i(J(e)) || o) && (e.stopImmediatePropagation(), o || (o = !0, Yt(t), d()));
	};
	r.addEventListener("blur", s, !0), r.addEventListener("focusout", c, !0), r.addEventListener("focusin", u, !0), r.addEventListener("focus", l, !0);
	let d = () => {
		cancelAnimationFrame(f), r.removeEventListener("blur", s, !0), r.removeEventListener("focusout", c, !0), r.removeEventListener("focusin", u, !0), r.removeEventListener("focus", l, !0), wn = !1, o = !1;
	}, f = requestAnimationFrame(d);
	return d;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/platform.mjs
function En(e) {
	if (typeof window > "u" || window.navigator == null) return !1;
	let t = window.navigator.userAgentData?.brands;
	return Array.isArray(t) && t.some((t) => e.test(t.brand)) || e.test(window.navigator.userAgent);
}
function Dn(e) {
	return typeof window < "u" && window.navigator != null && e.test(window.navigator.userAgentData?.platform || window.navigator.platform);
}
function On(e) {
	let t = null;
	return () => (t ??= e(), t);
}
var kn = On(function() {
	return Dn(/^Mac/i);
}), An = On(function() {
	return Dn(/^iPhone/i);
}), jn = On(function() {
	return Dn(/^iPad/i) || kn() && navigator.maxTouchPoints > 1;
}), Mn = On(function() {
	return An() || jn();
}), Nn = On(function() {
	return kn() || Mn();
}), Pn = On(function() {
	return En(/AppleWebKit/i) && (Mn() || !Fn());
}), Fn = On(function() {
	return En(/Chrome|CriOS|CrMo/i);
}), In = On(function() {
	return En(/Android/i);
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function Ln(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : In() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Rn(e) {
	return !In() && e.width === 0 && e.height === 0 || In() && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/openLink.mjs
var zn = /*#__PURE__*/ (0, R.createContext)({
	isNative: !0,
	open: Wn,
	useHref: (e) => e
});
function Bn() {
	return (0, R.useContext)(zn);
}
function Vn(e, t) {
	let n = e.getAttribute("target");
	return (!n || n === "_self") && e.origin === location.origin && !e.hasAttribute("download") && !t.metaKey && !t.ctrlKey && !t.altKey && !t.shiftKey;
}
function Hn(e, t, n = !0) {
	let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t, s = Pn() && kn() && !jn() ? new KeyboardEvent("keydown", {
		keyIdentifier: "Enter",
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o
	}) : new MouseEvent("click", {
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o,
		detail: 1,
		bubbles: !0,
		cancelable: !0
	});
	Hn.isOpening = n, Yt(e), e.dispatchEvent(s), Hn.isOpening = !1;
}
Hn.isOpening = !1;
function Un(e, t) {
	if (e instanceof HTMLAnchorElement) t(e);
	else if (e.hasAttribute("data-href")) {
		let n = document.createElement("a");
		n.href = e.getAttribute("data-href"), e.hasAttribute("data-target") && (n.target = e.getAttribute("data-target")), e.hasAttribute("data-rel") && (n.rel = e.getAttribute("data-rel")), e.hasAttribute("data-download") && (n.download = e.getAttribute("data-download")), e.hasAttribute("data-ping") && (n.ping = e.getAttribute("data-ping")), e.hasAttribute("data-referrer-policy") && (n.referrerPolicy = e.getAttribute("data-referrer-policy")), e.appendChild(n), t(n), e.removeChild(n);
	}
}
function Wn(e, t) {
	Un(e, (e) => Hn(e, t));
}
function Gn(e) {
	let t = Bn().useHref(e?.href ?? ""), n = {};
	if (e) for (let r of [
		"href",
		"target",
		"rel",
		"download",
		"ping",
		"referrerPolicy"
	]) r in e && e[r] !== void 0 && (n[r] = r === "href" ? t : e[r]);
	return n;
}
function Kn(e, t, n, r) {
	!t.isNative && e.currentTarget instanceof HTMLAnchorElement && e.currentTarget.href && !e.isDefaultPrevented() && Vn(e.currentTarget, e) && n && (e.preventDefault(), t.open(e.currentTarget, e, n, r));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var qn = null, Jn = /* @__PURE__ */ new Set(), Yn = /* @__PURE__ */ new Map(), Xn = !1, Zn = !1, Qn = {
	Tab: !0,
	Escape: !0
};
function $n(e, t) {
	for (let n of Jn) n(e, t);
}
function er(e) {
	return !(e.metaKey || !kn() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function tr(e) {
	Xn = !0, !Hn.isOpening && er(e) && (qn = "keyboard", $n("keyboard", e));
}
function nr(e) {
	qn = "pointer", "pointerType" in e && e.pointerType, (e.type === "mousedown" || e.type === "pointerdown") && (Xn = !0, $n("pointer", e));
}
function rr(e) {
	!Hn.isOpening && Ln(e) && (Xn = !0, qn = "virtual");
}
function ir(e) {
	if (wn) return;
	let t = J(e), n = Zt(t), r = Xt(t);
	t === n ? Zn = !0 : t !== r && e.isTrusted && (!Xn && !Zn && (qn = "virtual", $n("virtual", e)), Xn = !1, Zn = !1);
}
function ar() {
	wn || (Xn = !1, Zn = !0);
}
function or(e) {
	let t = cn(Xt(J(e)));
	queueMicrotask(() => {
		cn(Xt(J(e))) !== t && fr("keyboard");
	});
}
function sr(e) {
	if (typeof window > "u" || typeof document > "u") return;
	let t = Zt(e), n = Xt(e);
	if (Yn.get(t)) return;
	let r = t.HTMLElement.prototype.focus;
	Reflect.defineProperty(t.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: function() {
			Xn = !0, r.apply(this, arguments);
		}
	}), n.addEventListener("keydown", tr, !0), n.addEventListener("keyup", tr, !0), n.addEventListener("click", rr, !0), n.addEventListener("invalid", or, !0), t.addEventListener("focus", ir, !0), t.addEventListener("blur", ar, !1), typeof PointerEvent < "u" && (n.addEventListener("pointerdown", nr, !0), n.addEventListener("pointermove", nr, !0), n.addEventListener("pointerup", nr, !0)), t.addEventListener("beforeunload", () => {
		cr(e);
	}, { once: !0 }), Yn.set(t, { focus: r });
}
var cr = (e, t) => {
	let n = Zt(e), r = Xt(e);
	t && r.removeEventListener("DOMContentLoaded", t), Yn.has(n) && (Reflect.defineProperty(n.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: Yn.get(n).focus
	}), r.removeEventListener("keydown", tr, !0), r.removeEventListener("keyup", tr, !0), r.removeEventListener("click", rr, !0), r.removeEventListener("invalid", or, !0), n.removeEventListener("focus", ir, !0), n.removeEventListener("blur", ar, !1), typeof PointerEvent < "u" && (r.removeEventListener("pointerdown", nr, !0), r.removeEventListener("pointermove", nr, !0), r.removeEventListener("pointerup", nr, !0)), Yn.delete(n));
};
function lr(e) {
	let t = Xt(e), n;
	return t.readyState === "loading" ? (n = () => {
		sr(e);
	}, t.addEventListener("DOMContentLoaded", n)) : sr(e), () => cr(e, n);
}
typeof document < "u" && lr();
function ur() {
	return qn !== "pointer";
}
function dr() {
	return qn;
}
function fr(e) {
	qn = e, $n(e, null);
}
var pr = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function mr(e, t, n) {
	let r = n ? J(n) : void 0, i = Xt(r), a = Zt(r), o = a === void 0 ? HTMLInputElement : a.HTMLInputElement, s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement, c = a === void 0 ? HTMLElement : a.HTMLElement, l = a === void 0 ? KeyboardEvent : a.KeyboardEvent, u = cn(i);
	return e = e || u instanceof o && !pr.has(u.type) || u instanceof s || u instanceof c && u.isContentEditable, !(e && t === "keyboard" && n instanceof l && !Qn[n.key]);
}
function hr(e, t, n) {
	sr(), (0, R.useEffect)(() => {
		if (n?.enabled === !1) return;
		let t = (t, r) => {
			mr(!!n?.isTextInput, t, r) && e(ur());
		};
		return Jn.add(t), () => {
			Jn.delete(t);
		};
	}, t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/runAfterTransition.mjs
var gr = /* @__PURE__ */ new Map(), _r = /* @__PURE__ */ new Set();
function vr(e) {
	return "propertyName" in e;
}
function yr(e) {
	let t = J(e);
	if (!vr(e) || !t) return;
	let n = gr.get(t);
	n || (n = /* @__PURE__ */ new Set(), gr.set(t, n), t.addEventListener("transitioncancel", br, { once: !0 })), n.add(e.propertyName);
}
function br(e) {
	let t = J(e);
	if (!vr(e) || !t) return;
	let n = gr.get(t);
	if (n && (n.delete(e.propertyName), n.size === 0 && (t.removeEventListener("transitioncancel", br), gr.delete(t)), gr.size === 0)) for (let e of _r) e(!0), _r.delete(e);
}
function xr() {
	nn(document, "transitionrun", yr), nn(document, "transitionend", br);
}
function Sr() {
	for (let [e] of gr) "isConnected" in e && !e.isConnected && gr.delete(e);
}
typeof document < "u" && (document.readyState === "loading" ? nn(document, "DOMContentLoaded", xr) : xr());
function Cr(e) {
	let t = window.requestAnimationFrame(() => {
		if (Sr(), gr.size === 0) return e(!1);
		_r.add(e);
	});
	return () => {
		window.cancelAnimationFrame(t), _r.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/focusSafely.mjs
function wr(e) {
	if (!e.isConnected) return;
	let t = Xt(e);
	if (dr() === "virtual") {
		let n = cn(t);
		Cr(() => {
			let r = cn(t);
			(r === n || r === t.body) && e.isConnected && Yt(e);
		});
	} else Yt(e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocus.mjs
function Tr(e) {
	let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: i } = e, a = (0, R.useCallback)((e) => {
		if (J(e) === e.currentTarget) return r && r(e), i && i(!1), !0;
	}, [r, i]), o = Cn(a), s = (0, R.useCallback)((e) => {
		let t = J(e), r = Xt(t), a = r ? cn(r) : cn();
		t === e.currentTarget && t === a && (n && n(e), i && i(!0), o(e));
	}, [
		i,
		n,
		o
	]);
	return { focusProps: {
		onFocus: !t && (n || i || r) ? s : void 0,
		onBlur: !t && (r || i) ? a : void 0
	} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/createEventHandler.mjs
function Er(e) {
	if (e) return (t) => {
		let n = !0;
		e({
			...t,
			preventDefault() {
				t.preventDefault();
			},
			isDefaultPrevented() {
				return t.isDefaultPrevented();
			},
			stopPropagation() {
				n = !0;
			},
			continuePropagation() {
				n = !1, typeof t.continuePropagation == "function" && t.continuePropagation();
			},
			isPropagationStopped() {
				return n;
			}
		}), n && !(typeof t.isPropagationStopped == "function" && t.isPropagationStopped()) && t.stopPropagation();
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/createKeyboardShortcutHandler.mjs
var Dr = /* @__PURE__ */ new Set([
	"shift",
	"alt",
	"control",
	"meta",
	"mod"
]), Or = [
	"Alt",
	"Control",
	"Meta",
	"Shift"
];
function kr(e) {
	let t = /* @__PURE__ */ new Set();
	return e.alt && t.add("Alt"), e.shift && t.add("Shift"), e.ctrl && t.add("Control"), e.meta && t.add("Meta"), e.mod && t.add(kn() ? "Meta" : "Control"), t;
}
function Ar(e) {
	let t = /* @__PURE__ */ new Set();
	return e.altKey && t.add("Alt"), e.ctrlKey && t.add("Control"), e.metaKey && t.add("Meta"), e.shiftKey && t.add("Shift"), t;
}
function jr(e) {
	return Or.filter((t) => e.has(t));
}
function Mr(e) {
	let t = e.split("+").reduce((e, t) => {
		let n = t.toLowerCase();
		return Dr.has(n) ? n === "shift" ? e.shift = !0 : n === "alt" ? e.alt = !0 : n === "control" ? e.ctrl = !0 : n === "meta" ? e.meta = !0 : n === "mod" && (e.mod = !0) : e.key = t, e;
	}, {
		shift: !1,
		alt: !1,
		ctrl: !1,
		meta: !1,
		mod: !1,
		key: ""
	});
	if (t.key === "") throw Error(`Invalid keyboard shortcut: "${e}". Must include exactly one non-modifier key (e.g. "a", "Enter", "ArrowDown"). Combine any of Shift, Alt, Ctrl, Meta, and Mod.`);
	return t;
}
function Nr(e) {
	return e.toLowerCase();
}
var Pr = {
	space: " ",
	esc: "escape",
	del: "delete",
	ins: "insert",
	left: "arrowleft",
	right: "arrowright",
	up: "arrowup",
	down: "arrowdown",
	pageup: "pageup",
	pagedown: "pagedown"
};
function Fr(e) {
	let t = Nr(e);
	return Pr[t] ?? t;
}
function Ir(e) {
	let t = jr(kr(e)), n = Fr(e.key);
	return t.length > 0 ? `${t.join("+")}+${n}` : n;
}
function Lr(e) {
	let t = jr(Ar(e)), n = Nr(e.key);
	return (t.length > 0 ? `${t.join("+")}+` : "") + n;
}
function Rr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e)) {
		let e = Mr(n);
		t.set(Ir(e), r);
	}
	return (e) => {
		let n = Lr(e), r = t.get(n), i = r?.(e);
		i === void 0 && r !== void 0 ? i = {
			shouldContinuePropagation: !1,
			shouldPreventDefault: !0
		} : typeof i == "boolean" && (i = {
			shouldContinuePropagation: !i,
			shouldPreventDefault: i
		}), i?.shouldPreventDefault && e.preventDefault(), (!r || i?.shouldContinuePropagation) && e.continuePropagation();
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useKeyboard.mjs
function zr(e) {
	let { shortcuts: t, allowRepeats: n = !1, allowComposing: r = !1 } = e, i, a;
	if (t) {
		let o = Rr(t), s = Er((e) => {
			q(e.currentTarget, J(e)) ? e.nativeEvent?.repeat && !n || e.nativeEvent?.isComposing && !r ? e.continuePropagation() : o(e) : e.continuePropagation();
		}), c = Er((e) => {
			q(e.currentTarget, J(e)) && (e.nativeEvent?.repeat && !n || e.nativeEvent?.isComposing), e.continuePropagation();
		});
		i = e.onKeyDown ? me(e.onKeyDown, s) : s, a = e.onKeyUp ? me(e.onKeyUp, c) : c;
	} else i = Er(e.onKeyDown), a = Er(e.onKeyUp);
	return { keyboardProps: e.isDisabled ? {} : {
		onKeyDown: i,
		onKeyUp: a
	} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useSyncRef.mjs
function Br(e, t) {
	H(() => {
		if (e && e.ref && t) return e.ref.current = t.current, () => {
			e.ref && (e.ref.current = null);
		};
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusable.mjs
var Vr = /*#__PURE__*/ R.createContext(null);
function Hr(e) {
	let t = (0, R.useContext)(Vr) || {};
	Br(t, e);
	let { ref: n, ...r } = t;
	return r;
}
var Ur = /*#__PURE__*/ R.forwardRef(function(e, t) {
	let { children: n, ...r } = e, i = ze(t), a = {
		...r,
		ref: i
	};
	return /*#__PURE__*/ R.createElement(Vr.Provider, { value: a }, n);
});
function Wr(e, t) {
	let { focusProps: n } = Tr(e), { keyboardProps: r } = zr(e), i = U(n, r), a = Hr(t), o = e.isDisabled ? {} : a, s = (0, R.useRef)(e.autoFocus);
	(0, R.useEffect)(() => {
		s.current && t.current && wr(t.current), s.current = !1;
	}, [t]);
	let c = e.excludeFromTabOrder ? -1 : 0;
	return e.isDisabled && (c = void 0), { focusableProps: U({
		...i,
		tabIndex: c
	}, o) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/textSelection.mjs
var Gr = "default", Kr = "", qr = /* @__PURE__ */ new WeakMap();
function Jr(e) {
	if (Mn() && Pn()) {
		if (Gr === "default") {
			let t = Xt(e);
			Kr = t.documentElement.style.webkitUserSelect, t.documentElement.style.webkitUserSelect = "none";
		}
		Gr = "disabled";
	} else if (e instanceof HTMLElement || e instanceof SVGElement) {
		let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		qr.set(e, e.style[t]), e.style[t] = "none";
	}
}
function Yr(e) {
	if (Mn() && Pn()) {
		if (Gr !== "disabled") return;
		Gr = "restoring", setTimeout(() => {
			Cr(() => {
				if (Gr === "restoring") {
					let t = Xt(e);
					t.documentElement.style.webkitUserSelect === "none" && (t.documentElement.style.webkitUserSelect = Kr || ""), Kr = "", Gr = "default";
				}
			});
		}, 300);
	} else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && qr.has(e)) {
		let t = qr.get(e), n = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		e.style[n] === "none" && (e.style[n] = t), e.getAttribute("style") === "" && e.removeAttribute("style"), qr.delete(e);
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getMetaValue.mjs
function Xr(e, t) {
	let n = Zt(t), r = Xt(t);
	if (r == null || n == null) return;
	let i, a = `meta[name="${CSS.escape(e)}"], meta[property="${CSS.escape(e)}"]`, o = r.querySelector(a);
	return o && o instanceof n.HTMLMetaElement && (e === "csp-nonce" && o.nonce && (i ??= o.nonce || void 0), o.content && (i ??= o.content || void 0)), e === "csp-nonce" && (i ??= n.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0), i;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getNonce.mjs
var Zr = /* @__PURE__ */ new WeakMap();
function Qr(e) {
	let t = Xt(e), n = Zr.get(t);
	return n ??= Xr("csp-nonce", t), n !== void 0 && Zr.set(t, n), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/context.mjs
var $r = R.createContext({ register: () => {} });
$r.displayName = "PressResponderContext";
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs
var ei = R.useInsertionEffect ?? H;
function ti(e) {
	let t = (0, R.useRef)(null);
	return ei(() => {
		t.current = e;
	}, [e]), (0, R.useCallback)((...e) => {
		let n = t.current;
		return n?.(...e);
	}, []);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function ni() {
	let e = (0, R.useRef)(/* @__PURE__ */ new Map()), t = (0, R.useCallback)((t, n, r, i) => {
		let a = i?.once ? (...t) => {
			e.current.delete(r), r(...t);
		} : r;
		e.current.set(r, {
			type: n,
			eventTarget: t,
			fn: a,
			options: i
		}), t.addEventListener(n, a, i);
	}, []), n = (0, R.useCallback)((t, n, r, i) => {
		let a = e.current.get(r)?.fn || r;
		t.removeEventListener(n, a, i), e.current.delete(r);
	}, []), r = (0, R.useCallback)(() => {
		e.current.forEach((e, t) => {
			n(e.eventTarget, e.type, t, e.options);
		});
	}, [n]);
	return (0, R.useEffect)(() => r, [r]), {
		addGlobalListener: t,
		removeGlobalListener: n,
		removeAllGlobalListeners: r
	};
}
// ../../node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom.production.js
var ri = /* @__PURE__ */ d(((e) => {
	var t = ie();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), ii = /* @__PURE__ */ d(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = ri();
})), ai = /* @__PURE__ */ p(ii(), 1);
function oi(e) {
	let t = (0, R.useContext)($r);
	if (t) {
		let { register: n, ref: r, ...i } = t;
		e = U(i, e), n();
	}
	return Br(t, e.ref), e;
}
var si = class {
	#e;
	constructor(e, t, n, r) {
		this.#e = !0;
		let i = (r?.target ?? n.currentTarget)?.getBoundingClientRect(), a, o = 0, s, c = null;
		n.clientX != null && n.clientY != null && (s = n.clientX, c = n.clientY), i && (s != null && c != null ? (a = s - i.left, o = c - i.top) : (a = i.width / 2, o = i.height / 2)), this.type = e, this.pointerType = t, this.target = n.currentTarget, this.shiftKey = n.shiftKey, this.metaKey = n.metaKey, this.ctrlKey = n.ctrlKey, this.altKey = n.altKey, this.x = a, this.y = o, this.key = n.key;
	}
	continuePropagation() {
		this.#e = !1;
	}
	get shouldStopPropagation() {
		return this.#e;
	}
}, ci = Symbol("linkClicked"), li = "react-aria-pressable-style", ui = "data-react-aria-pressable";
function di(e) {
	let { onPress: t, onPressChange: n, onPressStart: r, onPressEnd: i, onPressUp: a, onClick: o, isDisabled: s, isPressed: c, preventFocusOnPress: l, shouldCancelOnPointerExit: u, allowTextSelectionOnPress: d, ref: f, ...p } = oi(e), [m, h] = (0, R.useState)(!1), g = (0, R.useRef)({
		isPressed: !1,
		ignoreEmulatedMouseEvents: !1,
		didFirePressStart: !1,
		isTriggeringEvent: !1,
		activePointerId: null,
		target: null,
		isOverTarget: !1,
		pointerType: null,
		disposables: []
	}), { addGlobalListener: _, removeAllGlobalListeners: v } = ni(), y = (0, R.useCallback)((e, t) => {
		let i = g.current;
		if (s || i.didFirePressStart) return !1;
		let a = !0;
		if (i.isTriggeringEvent = !0, r) {
			let n = new si("pressstart", t, e);
			r(n), a = n.shouldStopPropagation;
		}
		return n && n(!0), i.isTriggeringEvent = !1, i.didFirePressStart = !0, h(!0), a;
	}, [
		s,
		r,
		n
	]), b = (0, R.useCallback)((e, r, a = !0) => {
		let o = g.current;
		if (!o.didFirePressStart) return !1;
		o.didFirePressStart = !1, o.isTriggeringEvent = !0;
		let c = !0;
		if (i) {
			let t = new si("pressend", r, e);
			i(t), c = t.shouldStopPropagation;
		}
		if (n && n(!1), h(!1), t && a && !s) {
			let n = new si("press", r, e);
			t(n), c &&= n.shouldStopPropagation;
		}
		return o.isTriggeringEvent = !1, c;
	}, [
		s,
		i,
		n,
		t
	]), x = ti(b), S = ti((0, R.useCallback)((e, t) => {
		let n = g.current;
		if (s) return !1;
		if (a) {
			n.isTriggeringEvent = !0;
			let r = new si("pressup", t, e);
			return a(r), n.isTriggeringEvent = !1, r.shouldStopPropagation;
		}
		return !0;
	}, [s, a])), C = (0, R.useCallback)((e) => {
		let t = g.current;
		if (t.isPressed && t.target) {
			t.didFirePressStart && t.pointerType != null && b(mi(t.target, e), t.pointerType, !1), t.isPressed = !1, t.isOverTarget = !1, t.activePointerId = null, t.pointerType = null, v(), d || Yr(t.target);
			for (let e of t.disposables) e();
			t.disposables = [];
		}
	}, [
		d,
		v,
		b
	]), w = ti(C);
	(0, R.useEffect)(() => {
		s && g.current.isPressed && w({
			currentTarget: g.current.target,
			shiftKey: !1,
			ctrlKey: !1,
			metaKey: !1,
			altKey: !1
		});
	}, [s]);
	let T = (0, R.useCallback)((e) => {
		u && C(e);
	}, [u, C]), E = (0, R.useCallback)((e) => {
		s || o?.(e);
	}, [s, o]), D = (0, R.useCallback)((e, t) => {
		if (!s && o) {
			let n = new MouseEvent("click", e);
			Sn(n, t), o(xn(n));
		}
	}, [s, o]), O = (0, R.useMemo)(() => {
		let e = g.current, t = {
			onKeyDown(t) {
				if (pi(t.nativeEvent, t.currentTarget) && q(t.currentTarget, J(t))) {
					gi(J(t), t.key) && t.preventDefault();
					let r = !0;
					!e.isPressed && !t.repeat && (e.target = t.currentTarget, e.isPressed = !0, e.pointerType = "keyboard", r = y(t, "keyboard"));
					let i = t.currentTarget;
					_(Xt(t.currentTarget), "keyup", me((t) => {
						pi(t, i) && !t.repeat && q(i, J(t)) && e.target && S(mi(e.target, t), "keyboard");
					}, n), !0), r && t.stopPropagation(), t.metaKey && kn() && e.metaKeyEvents?.set(t.key, t.nativeEvent);
				} else t.key === "Meta" && (e.metaKeyEvents = /* @__PURE__ */ new Map());
			},
			onClick(t) {
				if ((!t || q(t.currentTarget, J(t))) && t && t.button === 0 && !e.isTriggeringEvent && !Hn.isOpening) {
					let n = !0;
					if (s && t.preventDefault(), !e.ignoreEmulatedMouseEvents && !e.isPressed && (e.pointerType === "virtual" || Ln(t.nativeEvent))) {
						let e = y(t, "virtual"), r = S(t, "virtual"), i = x(t, "virtual");
						E(t), n = e && r && i;
					} else if (e.isPressed && e.pointerType !== "keyboard") {
						let r = e.pointerType || t.nativeEvent.pointerType || "virtual", i = S(mi(t.currentTarget, t), r), a = x(mi(t.currentTarget, t), r, !0);
						n = i && a, e.isOverTarget = !1, E(t), w(t);
					}
					e.ignoreEmulatedMouseEvents = !1, n && t.stopPropagation();
				}
			}
		}, n = (t) => {
			if (e.isPressed && e.target && pi(t, e.target)) {
				gi(J(t), t.key) && t.preventDefault();
				let n = J(t), r = q(e.target, n);
				x(mi(e.target, t), "keyboard", r), r && D(t, e.target), v(), t.key !== "Enter" && fi(e.target) && q(e.target, n) && !t[ci] && (t[ci] = !0, Hn(e.target, t, !1)), e.isPressed = !1, e.metaKeyEvents?.delete(t.key);
			} else if (t.key === "Meta" && e.metaKeyEvents?.size) {
				let t = e.metaKeyEvents;
				e.metaKeyEvents = void 0;
				for (let n of t.values()) e.target?.dispatchEvent(new KeyboardEvent("keyup", n));
			}
		};
		if (typeof PointerEvent < "u") {
			t.onPointerDown = (t) => {
				if (t.button !== 0 || !q(t.currentTarget, J(t))) return;
				if (Rn(t.nativeEvent)) {
					e.pointerType = "virtual";
					return;
				}
				e.pointerType = t.pointerType;
				let i = !0;
				if (!e.isPressed) {
					e.isPressed = !0, e.isOverTarget = !0, e.activePointerId = t.pointerId, e.target = t.currentTarget, d || Jr(e.target), i = y(t, e.pointerType);
					let a = J(t);
					"releasePointerCapture" in a && ("hasPointerCapture" in a ? a.hasPointerCapture(t.pointerId) && a.releasePointerCapture(t.pointerId) : a.releasePointerCapture(t.pointerId)), _(Xt(t.currentTarget), "pointerup", n, !1), _(Xt(t.currentTarget), "pointercancel", r, !1);
				}
				i && t.stopPropagation();
			}, t.onMouseDown = (t) => {
				if (q(t.currentTarget, J(t)) && t.button === 0) {
					if (l) {
						let n = Tn(t.target);
						n && e.disposables.push(n);
					}
					t.stopPropagation();
				}
			}, t.onPointerUp = (t) => {
				q(t.currentTarget, J(t)) && e.pointerType !== "virtual" && t.button === 0 && !e.isPressed && S(t, e.pointerType || t.pointerType);
			}, t.onPointerEnter = (t) => {
				t.pointerId === e.activePointerId && e.target && !e.isOverTarget && e.pointerType != null && (e.isOverTarget = !0, y(mi(e.target, t), e.pointerType));
			}, t.onPointerLeave = (t) => {
				t.pointerId === e.activePointerId && e.target && e.isOverTarget && e.pointerType != null && (e.isOverTarget = !1, x(mi(e.target, t), e.pointerType, !1), T(t));
			};
			let n = (t) => {
				if (t.pointerId === e.activePointerId && e.isPressed && t.button === 0 && e.target) {
					if (q(e.target, J(t)) && e.pointerType != null) {
						let n = !1, r = setTimeout(() => {
							e.isPressed && e.target instanceof HTMLElement && (n ? w(t) : (Yt(e.target), e.target.click()));
						}, 80);
						_(t.currentTarget, "click", () => n = !0, !0), e.disposables.push(() => clearTimeout(r));
					} else w(t);
					e.isOverTarget = !1;
				}
			}, r = (e) => {
				w(e);
			};
			t.onDragStart = (e) => {
				q(e.currentTarget, J(e)) && w(e);
			};
		}
		return t;
	}, [
		_,
		s,
		l,
		v,
		d,
		T,
		y,
		E,
		D
	]);
	return (0, R.useEffect)(() => {
		if (!f) return;
		let e = Xt(f.current);
		if (!e || !e.head || e.getElementById(li)) return;
		let t = e.createElement("style");
		t.id = li;
		let n = Qr(e);
		n && (t.nonce = n), t.textContent = `
@layer {
  [${ui}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(), e.head.prepend(t);
	}, [f]), (0, R.useEffect)(() => {
		let e = g.current;
		return () => {
			d || Yr(e.target ?? void 0);
			for (let t of e.disposables) t();
			e.disposables = [];
		};
	}, [d]), {
		isPressed: c || m,
		pressProps: U(p, O, { [ui]: !0 })
	};
}
function fi(e) {
	return e.tagName === "A" && e.hasAttribute("href");
}
function pi(e, t) {
	let { key: n, code: r } = e, i = t, a = i.getAttribute("role");
	return (n === "Enter" || n === " " || n === "Spacebar" || r === "Space") && !(i instanceof Zt(i).HTMLInputElement && !vi(i, n) || i instanceof Zt(i).HTMLTextAreaElement || i.isContentEditable) && !((a === "link" || !a && fi(i)) && n !== "Enter");
}
function mi(e, t) {
	let n = t.clientX, r = t.clientY;
	return {
		currentTarget: e,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		metaKey: t.metaKey,
		altKey: t.altKey,
		clientX: n,
		clientY: r,
		key: t.key
	};
}
function hi(e) {
	return e instanceof HTMLInputElement ? !1 : e instanceof HTMLButtonElement ? e.type !== "submit" && e.type !== "reset" : !fi(e);
}
function gi(e, t) {
	return kn() && t === "Enter" ? !1 : e instanceof HTMLInputElement ? t === "Enter" && (e.type === "checkbox" || e.type === "radio") ? !1 : !vi(e, t) : hi(e);
}
var _i = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function vi(e, t) {
	return e.type === "checkbox" || e.type === "radio" ? t === " " : _i.has(e.type);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useButton.mjs
function yi(e, t) {
	let { elementType: n = "button", isDisabled: r, onPress: i, onPressStart: a, onPressEnd: o, onPressUp: s, onPressChange: c, preventFocusOnPress: l, allowFocusWhenDisabled: u, onClick: d, href: f, target: p, rel: m, type: h = "button" } = e, g;
	g = n === "button" ? {
		type: h,
		disabled: r,
		form: e.form,
		formAction: e.formAction,
		formEncType: e.formEncType,
		formMethod: e.formMethod,
		formNoValidate: e.formNoValidate,
		formTarget: e.formTarget,
		name: e.name,
		value: e.value
	} : {
		role: "button",
		href: n === "a" && !r ? f : void 0,
		target: n === "a" ? p : void 0,
		type: n === "input" ? h : void 0,
		disabled: n === "input" ? r : void 0,
		"aria-disabled": !r || n === "input" ? void 0 : r,
		rel: n === "a" ? m : void 0
	};
	let { pressProps: _, isPressed: v } = di({
		onPressStart: a,
		onPressEnd: o,
		onPressChange: c,
		onPress: i,
		onPressUp: s,
		onClick: d,
		isDisabled: r,
		preventFocusOnPress: l,
		ref: t
	}), { focusableProps: y } = Wr(e, t);
	u && (y.tabIndex = r ? -1 : y.tabIndex);
	let b = U(y, _, K(e, { labelable: !0 }));
	return {
		isPressed: v,
		buttonProps: U(g, b, {
			"aria-haspopup": e["aria-haspopup"],
			"aria-expanded": e["aria-expanded"],
			"aria-controls": e["aria-controls"],
			"aria-pressed": e["aria-pressed"],
			"aria-current": e["aria-current"],
			"aria-disabled": e["aria-disabled"]
		})
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs
function bi(e) {
	let { isDisabled: t, onBlurWithin: n, onFocusWithin: r, onFocusWithinChange: i } = e, a = (0, R.useRef)({ isFocusWithin: !1 }), { addGlobalListener: o, removeAllGlobalListeners: s } = ni(), c = (0, R.useCallback)((e) => {
		q(e.currentTarget, J(e)) && a.current.isFocusWithin && !q(e.currentTarget, e.relatedTarget) && (a.current.isFocusWithin = !1, s(), n && n(e), i && i(!1));
	}, [
		n,
		i,
		a,
		s
	]), l = Cn(c), u = (0, R.useCallback)((e) => {
		if (!q(e.currentTarget, J(e))) return;
		let t = J(e), n = Xt(t), s = cn(n);
		if (!a.current.isFocusWithin && s === t) {
			r && r(e), i && i(!0), a.current.isFocusWithin = !0, l(e);
			let t = e.currentTarget;
			o(n, "focus", (e) => {
				let r = J(e);
				if (a.current.isFocusWithin && !q(t, r)) {
					let e = new n.defaultView.FocusEvent("blur", { relatedTarget: r });
					Sn(e, t);
					let i = xn(e);
					c(i);
				}
			}, { capture: !0 });
		}
	}, [
		r,
		i,
		l,
		o,
		c
	]);
	return t ? { focusWithinProps: {
		onFocus: void 0,
		onBlur: void 0
	} } : { focusWithinProps: {
		onFocus: u,
		onBlur: c
	} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/useFocusRing.mjs
function xi(e = {}) {
	let { autoFocus: t = !1, isTextInput: n, within: r } = e, i = (0, R.useRef)({
		isFocused: !1,
		isFocusVisible: t || ur()
	}), [a, o] = (0, R.useState)(!1), [s, c] = (0, R.useState)(() => i.current.isFocused && i.current.isFocusVisible), l = (0, R.useCallback)(() => c(i.current.isFocused && i.current.isFocusVisible), []), u = (0, R.useCallback)((e) => {
		i.current.isFocused = e, i.current.isFocusVisible = ur(), o(e), l();
	}, [l]);
	hr((e) => {
		i.current.isFocusVisible = e, l();
	}, [n, a], {
		enabled: a,
		isTextInput: n
	});
	let { focusProps: d } = Tr({
		isDisabled: r,
		onFocusChange: u
	}), { focusWithinProps: f } = bi({
		isDisabled: !r,
		onFocusWithinChange: u
	});
	return {
		isFocused: a,
		isFocusVisible: s,
		focusProps: r ? f : d
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useHover.mjs
var Si = !1, Ci = 0;
function wi() {
	Si = !0, setTimeout(() => {
		Si = !1;
	}, 500);
}
function Ti(e) {
	e.pointerType === "touch" && wi();
}
function Ei() {
	let e = Xt(null);
	if (e !== void 0) return Ci === 0 && typeof PointerEvent < "u" && e.addEventListener("pointerup", Ti), Ci++, () => {
		Ci--, !(Ci > 0) && typeof PointerEvent < "u" && e.removeEventListener("pointerup", Ti);
	};
}
function Di(e) {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e, [a, o] = (0, R.useState)(!1), s = (0, R.useRef)({
		isHovered: !1,
		ignoreEmulatedMouseEvents: !1,
		pointerType: "",
		target: null
	}).current;
	(0, R.useEffect)(Ei, []);
	let { addGlobalListener: c, removeAllGlobalListeners: l } = ni(), { hoverProps: u, triggerHoverEnd: d } = (0, R.useMemo)(() => {
		let e = (e, r) => {
			if (s.pointerType = r, i || r === "touch" || s.isHovered || !q(e.currentTarget, J(e))) return;
			s.isHovered = !0;
			let l = e.currentTarget;
			s.target = l, c(Xt(J(e)), "pointerover", (e) => {
				s.isHovered && s.target && !q(s.target, J(e)) && a(e, e.pointerType);
			}, { capture: !0 }), t && t({
				type: "hoverstart",
				target: l,
				pointerType: r
			}), n && n(!0), o(!0);
		}, a = (e, t) => {
			let i = s.target;
			s.pointerType = "", s.target = null, t !== "touch" && s.isHovered && i && (s.isHovered = !1, l(), r && r({
				type: "hoverend",
				target: i,
				pointerType: t
			}), n && n(!1), o(!1));
		}, u = {};
		return typeof PointerEvent < "u" && (u.onPointerEnter = (t) => {
			Si && t.pointerType === "mouse" || e(t, t.pointerType);
		}, u.onPointerLeave = (e) => {
			!i && q(e.currentTarget, J(e)) && a(e, e.pointerType);
		}), {
			hoverProps: u,
			triggerHoverEnd: a
		};
	}, [
		t,
		n,
		r,
		i,
		s,
		c,
		l
	]);
	return (0, R.useEffect)(() => {
		i && d({ currentTarget: s.target }, s.pointerType);
	}, [i]), {
		hoverProps: u,
		isHovered: a
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Button.mjs
var Oi = /*#__PURE__*/ (0, R.createContext)({}), ki = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, Oi);
	let n = e, { isPending: r } = n, { buttonProps: i, isPressed: a } = yi(e, t);
	i = ji(i, r);
	let { focusProps: o, isFocused: s, isFocusVisible: c } = xi(e), { hoverProps: l, isHovered: u } = Di({
		...e,
		isDisabled: e.isDisabled || r
	}), d = {
		isHovered: u,
		isPressed: (n.isPressed || a) && !r,
		isFocused: s,
		isFocusVisible: c,
		isDisabled: e.isDisabled || !1,
		isPending: r ?? !1
	}, f = He({
		...e,
		values: d,
		defaultClassName: "react-aria-Button"
	}), p = Me(i.id), m = Me(), h = i["aria-labelledby"];
	r && (h ? h = `${h} ${m}` : i["aria-label"] && (h = `${p} ${m}`));
	let g = (0, R.useRef)(r);
	(0, R.useEffect)(() => {
		let e = { "aria-labelledby": h || p };
		(!g.current && s && r || g.current && s && !r) && Kt(e, "assertive"), g.current = r;
	}, [
		r,
		s,
		h,
		p
	]);
	let _ = K(e, { global: !0 });
	return delete _.onClick, /*#__PURE__*/ R.createElement(G.button, {
		...U(_, f, i, o, l),
		type: i.type === "submit" && r ? "button" : i.type,
		id: p,
		ref: t,
		"aria-labelledby": h,
		slot: e.slot || void 0,
		"aria-disabled": r ? "true" : i["aria-disabled"],
		"data-disabled": e.isDisabled || void 0,
		"data-pressed": d.isPressed || void 0,
		"data-hovered": u || void 0,
		"data-focused": s || void 0,
		"data-pending": r || void 0,
		"data-focus-visible": c || void 0
	}, /*#__PURE__*/ R.createElement(Ht.Provider, { value: { id: m } }, f.children));
}), Ai = /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/;
function ji(e, t) {
	if (t) {
		for (let t in e) t.startsWith("on") && !Ai.test(t) && (e[t] = void 0);
		e.href = void 0, e.target = void 0;
	}
	return e;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Text.mjs
var Mi = /*#__PURE__*/ (0, R.createContext)({}), Ni = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, Mi);
	let { elementType: n = "span", ...r } = e, i = G[n];
	return /*#__PURE__*/ R.createElement(i, {
		className: "react-aria-Text",
		...r,
		ref: t
	});
}), Pi = /*#__PURE__*/ (0, R.createContext)(null), Fi = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	return (0, R.useContext)(Pi)?.isInvalid ? /*#__PURE__*/ R.createElement(Ii, {
		...e,
		ref: t
	}) : null;
}), Ii = /*#__PURE__*/ (0, R.forwardRef)((e, t) => {
	let n = (0, R.useContext)(Pi), { elementType: r, ...i } = e, a = K(i, { global: !0 }), o = He({
		...i,
		defaultClassName: "react-aria-FieldError",
		defaultChildren: n.validationErrors.length === 0 ? void 0 : n.validationErrors.join(" "),
		values: n
	});
	return o.children == null ? null : /*#__PURE__*/ R.createElement(Ni, {
		slot: "errorMessage",
		elementType: r,
		...a,
		...o,
		ref: t
	});
}), Li = Object.defineProperty, Ri = (e, t) => {
	for (var n in t) Li(e, n, {
		get: t[n],
		enumerable: !0
	});
}, zi = Array.isArray, Bi = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (zi(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Bi(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Vi = /\s+/g, Hi = Array.isArray, Ui = (e) => typeof e != "string" || !e ? e : e.replace(Vi, " ").trim(), Wi = / {2}|[\t-\r\u00a0]/, Gi = (e) => {
	let t = e.length;
	return t === 0 ? !1 : e.charCodeAt(0) === 32 || e.charCodeAt(t - 1) === 32 || Wi.test(e);
}, Ki = (e) => Gi(e) ? Ui(e) : e, qi = function() {
	let e = arguments.length, t = "", n = 0;
	for (; n < e; n++) {
		let e = arguments[n];
		if (e || e === 0 || e === 0n) {
			if (typeof e != "string") break;
			t && (t += " "), t += e;
		}
	}
	for (; n < e; n++) {
		let e = arguments[n];
		if (!e && e !== 0 && e !== 0n) continue;
		let r = typeof e == "string" ? e : Bi(e);
		r && (t && (t += " "), t += r);
	}
	return t ? Gi(t) ? Ui(t) : t : "";
}, Ji = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, Y = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Yi = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? qi(n[e], r) : r;
	}
	return e;
}, Xi = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Hi(r) ? Xi(r, t) : r && t.push(r);
	}
}, Zi = (...e) => {
	let t = [];
	return Xi(e, t), t;
}, Qi = (e) => typeof e == "object" && !!e && !Hi(e), $i = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Hi(t) || Hi(n) ? Zi(n, t) : Qi(t) && Qi(n) ? $i(t, n) : Qi(t) && typeof n == "string" ? $i(t, { base: n }) : typeof t == "string" && Qi(n) ? $i({ base: t }, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, ea = {
	twMerge: !0,
	twMergeConfig: {}
}, ta = 256, na = /* @__PURE__ */ Symbol("tv-cache-miss"), ra = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", ia = /* @__PURE__ */ Symbol("tv-non-finite"), aa = (e, t) => {
	if (typeof t == "number" && !Number.isFinite(t)) throw ia;
	return t;
}, oa = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	let t = typeof e;
	if (t === "string") return e;
	if (t === "boolean") return e ? "true" : "false";
	if (t === "number" || t === "bigint") return String(e);
	if (t === "object") try {
		return JSON.stringify(e, aa);
	} catch {
		return null;
	}
	return null;
}, sa = 0, ca = 1, la = 2, ua = 0, da = 1, fa = 2, pa = 3, ma = 0, ha = 1, ga = 2, _a = (e) => {
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, va = (e) => typeof e == "number" && !Number.isFinite(e), ya = (e, t, n) => {
	try {
		return e.kinds[t] = pa, e.tokens[t] = JSON.stringify(n, aa), !0;
	} catch {
		return !1;
	}
}, ba = (e, t, n) => {
	if (typeof n != "object" || !n) return e.kinds[t] = ua, e.tokens[t] = n, !0;
	if (Array.isArray(n)) {
		for (let r = 0; r < n.length; r++) {
			let i = n[r];
			if (typeof i == "object" && i) return ya(e, t, n);
			if (va(i)) return !1;
		}
		return e.kinds[t] = da, e.tokens[t] = n.slice(), !0;
	}
	if (_a(n)) {
		let r = [];
		for (let i in n) {
			let a = n[i];
			if (va(a)) return !1;
			if (typeof a == "object" && a) return ya(e, t, n);
			if (typeof a == "bigint") return !1;
			r.push(i, a);
		}
		return e.kinds[t] = fa, e.tokens[t] = r, !0;
	}
	return ya(e, t, n);
}, xa = (e, t, n) => {
	if (e === ua) return Object.is(t, n) ? ma : ha;
	if (typeof n != "object" || !n) return ha;
	if (e === da) {
		let e = t;
		if (!Array.isArray(n) || n.length !== e.length) return ha;
		for (let t = 0; t < e.length; t++) if (!Object.is(e[t], n[t])) return ha;
		return ma;
	}
	if (e === fa) {
		if (Array.isArray(n) || !_a(n)) return ha;
		let e = t, r = 0;
		for (let t in n) {
			if (r >= e.length || e[r] !== t || !Object.is(e[r + 1], n[t])) return ha;
			r += 2;
		}
		return r === e.length ? ma : ha;
	}
	try {
		return JSON.stringify(n, aa) === t ? ma : ha;
	} catch {
		return ga;
	}
}, Sa = (e) => Array.isArray(e) ? e : void 0, Ca = (e, t, n) => {
	let r = Sa(n);
	e.kinds[t] = r === void 0 ? ua : da, e.tokens[t] = r === void 0 ? void 0 : r.slice();
}, wa = (e, t, n) => {
	let r = 0;
	for (let n = 0; n < t.length; n++) {
		let { conditionKeys: i, source: a } = t[n];
		for (let t = 0; t < i.length; t++) if (!ba(e, r++, a[i[t]])) return !1;
		if (!ba(e, r++, a.class) || !ba(e, r++, a.className)) return !1;
	}
	for (let t = 0; t < n.length; t++) {
		let { conditionKeys: i, source: a } = n[t];
		for (let t = 0; t < i.length; t++) if (!ba(e, r++, a[i[t]])) return !1;
		if (Ca(e, r++, a.slots), !ba(e, r++, a.class) || !ba(e, r++, a.className)) return !1;
	}
	return e.kinds.length = r, e.tokens.length = r, !0;
}, Ta = ({ kinds: e, tokens: t }, n, r) => {
	let i = e.length, a = 0, o;
	for (let r = 0; r < n.length; r++) {
		let { conditionKeys: s, source: c } = n[r];
		if (a + s.length + 2 > i) return ha;
		for (let n = 0; n < s.length; n++, a++) if (o = xa(e[a], t[a], c[s[n]]), o !== ma) return o;
		if (o = xa(e[a], t[a], c.class), o !== ma || (a++, o = xa(e[a], t[a], c.className), o !== ma)) return o;
		a++;
	}
	for (let n = 0; n < r.length; n++) {
		let { conditionKeys: s, source: c } = r[n];
		if (a + s.length + 3 > i) return ha;
		for (let n = 0; n < s.length; n++, a++) if (o = xa(e[a], t[a], c[s[n]]), o !== ma) return o;
		if (o = xa(e[a], t[a], Sa(c.slots)), o !== ma || (a++, o = xa(e[a], t[a], c.class), o !== ma) || (a++, o = xa(e[a], t[a], c.className), o !== ma)) return o;
		a++;
	}
	return a === i ? ma : ha;
}, Ea = () => {
	let e = null;
	return (t, n) => {
		if (e !== null) {
			let r = Ta(e, t, n);
			if (r === ma) return sa;
			if (r === ga) return e = null, la;
		}
		let r = {
			kinds: [],
			tokens: []
		};
		return wa(r, t, n) ? (e = r, ca) : (e = null, la);
	};
}, Da = /* @__PURE__ */ Symbol("tv-uncacheable"), Oa = () => ({
	children: /* @__PURE__ */ new Map(),
	hasLeaf: !1,
	leaf: void 0
}), ka = (e, t, n, r) => {
	let i = t[e];
	return n && n[e] !== void 0 && (i = n[e]), r && r[e] !== void 0 && (i = r[e]), i;
}, Aa = (e, t, n) => {
	let r = e.children.get(t);
	if (!r) {
		if (!n) return;
		r = Oa(), e.children.set(t, r);
	}
	return r;
}, ja = (e, t = ta) => {
	let n = Oa(), r = null, i = 0, a = /* @__PURE__ */ Object.create(null);
	for (let t = 0; t < e.length; t++) a[e[t]] = 1;
	let o = (e, t, n) => {
		let r = null, i = null;
		for (let t in e) t === "class" || t === "className" || a[t] || ((i ??= /* @__PURE__ */ Object.create(null))[t] = 1, (r ??= []).push(t));
		if (t) for (let e in t) e === "class" || e === "className" || a[e] || i?.[e] || t[e] === void 0 || ((i ??= /* @__PURE__ */ Object.create(null))[e] = 1, (r ??= []).push(e));
		if (n) for (let e in n) e === "class" || e === "className" || a[e] || i?.[e] || n[e] === void 0 || ((i ??= /* @__PURE__ */ Object.create(null))[e] = 1, (r ??= []).push(e));
		return r && r.length > 1 && r.sort(), r;
	}, s = (t, n, r, i, a, o) => {
		let s = t;
		for (let t = 0; t < e.length; t++) {
			let a = oa(ka(e[t], n, r, i));
			if (a === null) return Da;
			if (s = Aa(s, a, o), !s) return;
		}
		if (a) for (let e = 0; e < a.length; e++) {
			let t = a[e], c = oa(ka(t, n, r, i));
			if (c === null) return Da;
			if (s = Aa(s, t + "\0" + c, o), !s) return;
		}
		return s;
	};
	return {
		get(e, t, a) {
			let c = o(e, t, a), l = s(n, e, t, a, c, !1);
			if (l === Da) return Da;
			if (l && l.hasLeaf) return l.leaf;
			if (r) {
				let o = s(r, e, t, a, c, !1);
				if (o === Da) return Da;
				if (o && o.hasLeaf) {
					let r = s(n, e, t, a, c, !0);
					return r !== Da && r && (r.hasLeaf || i++, r.hasLeaf = !0, r.leaf = o.leaf), o.leaf;
				}
			}
			return na;
		},
		set(e, a, c, l) {
			i >= t && (r = n, n = Oa(), i = 0);
			let u = o(e, a, c), d = s(n, e, a, c, u, !0);
			d !== Da && d && (d.hasLeaf || i++, d.hasLeaf = !0, d.leaf = l);
		},
		clear() {
			n = Oa(), r = null, i = 0;
		}
	};
}, Ma = (e) => (t, n) => ra(n) ? e.override(t, n.class, n.className) : t, Na = () => ({
	base: void 0,
	variants: {},
	defaultVariants: {},
	slots: {},
	compoundVariants: [],
	compoundSlots: []
}), Pa = (e) => ({
	base: e.base,
	variants: e.variants ?? {},
	defaultVariants: e.defaultVariants ?? {},
	slots: e.slots ?? {},
	compoundVariants: e.compoundVariants ?? [],
	compoundSlots: e.compoundSlots ?? []
}), Fa = (e, t) => {
	let n = e.base != null || t.base != null ? qi(e.base, t.base) : void 0, r = Y(t.variants) ? e.variants : Y(e.variants) ? t.variants : $i(t.variants, e.variants), i = Y(t.defaultVariants) ? e.defaultVariants : {
		...e.defaultVariants,
		...t.defaultVariants
	}, a = Y(e.slots), o = Y(t.slots), s;
	s = a && o ? {} : a ? e.base == null ? { ...t.slots } : Yi({ base: e.base }, { ...t.slots }) : o ? t.base == null ? { ...e.slots } : Yi({ ...e.slots }, { base: t.base }) : Yi({ ...e.slots }, t.slots);
	let c = Y(t.compoundVariants) ? e.compoundVariants : Y(e.compoundVariants) ? t.compoundVariants : Zi(e.compoundVariants, t.compoundVariants), l = Y(t.compoundSlots) ? e.compoundSlots : Y(e.compoundSlots) ? t.compoundSlots : Zi(e.compoundSlots, t.compoundSlots);
	return {
		base: n,
		variants: r,
		defaultVariants: i,
		slots: s,
		compoundVariants: c,
		compoundSlots: l
	};
}, Ia = (e) => {
	let t = Na();
	for (let n = 0; n < e.length; n++) t = Fa(t, Pa(e[n]));
	return t;
}, La = (e) => e ? Ki(Bi(e)) : "", Ra = (e) => {
	let t = La(e.class), n = La(e.className);
	return t ? n ? t + " " + n : t : n;
}, za = (e, t, n) => {
	if (!n) return;
	let r = e[t];
	e[t] = r ? r + " " + n : n;
}, Ba = (e) => {
	let t = {}, n = [e.class, e.className];
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		if (typeof r == "string" || Array.isArray(r)) za(t, "base", La(r));
		else if (r && typeof r == "object") for (let e in r) za(t, e, La(r[e]));
	}
	return t;
}, Va = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: Y(a),
			normalizedFrom: null,
			normalized: null
		});
	}
	return n;
}, Ha = (e, t, n, r) => {
	let i;
	if (!r || typeof n == "string" || Array.isArray(n)) i = La(n);
	else if (n && typeof n == "object") {
		let e = {};
		for (let t in n) {
			let r = La(n[t]);
			r && (e[t] = r);
		}
		i = e;
	} else i = "";
	return (e.normalizedFrom ??= {})[t] = n, (e.normalized ??= {})[t] = i, i;
}, Ua = (e, t) => {
	for (let t = 0; t < e.length; t++) e[t].classes = null, e[t].slotClasses = null;
	for (let e = 0; e < t.length; e++) t[e].classes = null;
}, Wa = (e) => {
	if (!Array.isArray(e) || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = [];
		for (let e in r) e !== "class" && e !== "className" && i.push(e);
		t.push({
			conditionKeys: i,
			source: r,
			classes: null,
			slotClasses: null
		});
	}
	return t;
}, Ga = (e) => {
	if (!Array.isArray(e) || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = [];
		for (let e in r) e !== "slots" && e !== "class" && e !== "className" && i.push(e);
		t.push({
			conditionKeys: i,
			source: r,
			classes: null
		});
	}
	return t;
}, Ka = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, qa = (e, t) => {
	let { extend: n = null, base: r, slots: i, variants: a = {}, compoundVariants: o = [], compoundSlots: s = [], defaultVariants: c = {} } = e, l = i !== void 0, u = l ? i : {}, d = n, f = null;
	if (Array.isArray(d)) {
		let e = d.filter(Boolean);
		e.length === 1 ? f = e[0] : e.length > 1 && (f = Ia(e));
	} else d != null && (f = d);
	let p = {
		...ea,
		...t
	}, m = f?.base ? qi(f.base, r) : r, h = f?.variants && !Y(f.variants) ? $i(a, f.variants) : a, g = f?.defaultVariants && !Y(f.defaultVariants) ? {
		...f.defaultVariants,
		...c
	} : c, _ = !f?.slots || Y(f.slots), v = l ? _ && f?.base ? qi(r, f.base) : typeof r == "string" || r == null ? r : qi(r) : void 0, y = l ? {
		base: v,
		...u
	} : {}, b = _ ? y : Yi({ ...f?.slots }, Y(y) ? { base: r } : y), x = !f?.compoundVariants || Y(f.compoundVariants) ? o : Zi(f?.compoundVariants, o), S = !f?.compoundSlots || Y(f.compoundSlots) ? s : Zi(f?.compoundSlots, s), C = Object.keys(h);
	return {
		config: p,
		extend: d,
		base: m,
		variants: h,
		defaultVariants: g,
		slots: b,
		compoundVariants: x,
		compoundSlots: S,
		compiledVariants: null,
		compiledCompoundVariants: null,
		compiledCompoundSlots: null,
		compiledCompoundSlotsBySlot: null,
		deferredError: x && !Array.isArray(x) ? /* @__PURE__ */ TypeError(`The "compoundVariants" prop must be an array. Received: ${typeof x}`) : S && !Array.isArray(S) ? /* @__PURE__ */ TypeError(`The "compoundSlots" prop must be an array. Received: ${typeof S}`) : null,
		mode: l || !_ ? "slots" : C.length === 0 ? "plain" : "variants",
		slotKeys: null,
		variantKeys: C
	};
}, Ja = (e) => (e.compiledVariants === null && (e.compiledVariants = Va(e.variants, e.variantKeys), e.compiledCompoundVariants = Wa(e.compoundVariants), e.compiledCompoundSlots = Ga(e.compoundSlots), e.compiledCompoundSlotsBySlot = Ka(e.compiledCompoundSlots), e.slotKeys = Object.keys(e.slots)), e), Ya = [], Xa = [], Za = (e, t, n, r) => {
	let i = t[e];
	return n && n[e] !== void 0 && (i = n[e]), r && r[e] !== void 0 && (i = r[e]), i;
}, Qa = (e) => e == null || e === !1, $a = (e, t) => {
	if (!Array.isArray(e)) return e === t || Qa(e) && Qa(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Qa(r) && Qa(t)) return !0;
	}
	return !1;
}, eo = (e, t) => `${Ji(e[t]) || "false"}`, to = (e, t, n, r, i) => {
	if (e.isEmpty) return "";
	let a = r?.[e.key] ?? n?.[e.key];
	if (a === null) return "";
	let o = Ji(a);
	if (typeof o == "object") return "";
	let s = t?.[e.key], c = (o ?? Ji(s)) || "false", l = e.values[c];
	if (!l) return "";
	if (typeof l == "string") return l;
	let u = e.normalizedFrom;
	return u !== null && u[c] === l ? e.normalized[c] : Ha(e, c, l, i);
}, no = (e, t) => typeof e == "string" ? t === "base" ? e : "" : e[t] ?? "", ro = (e, t, n, r) => {
	let { conditionKeys: i, source: a } = e;
	for (let e = 0; e < i.length; e++) {
		let o = i[e];
		if (!$a(a[o], Za(o, t, n, r))) return !1;
	}
	return !0;
}, io = (e, t, n, r, i, a) => {
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = to(s, r, i, void 0, !1);
		c && (e[t++] = c, a && (a[s.key] = c));
	}
	return t;
}, ao = (e, t, n, r, i, a, o, s) => {
	for (let c = 0; c < r.length; c++) {
		let l = r[c], u = no(to(l, i, a, o, !0), n);
		u && (e[t++] = u, s && (s[l.key] = u));
	}
	return t;
}, oo = (e, t, n, r, i) => {
	for (let a = 0; a < n.length; a++) {
		let o = n[a], s = o.classes;
		s !== "" && ro(o, r, i) && (s === null && (s = o.classes = Ra(o.source)), s && (e[t++] = s));
	}
	return t;
}, so = (e, t, n, r, i, a, o) => {
	for (let s = 0; s < r.length; s++) {
		let c = r[s], l = c.slotClasses;
		if (l !== null && !l[n] || !ro(c, i, a, o)) continue;
		l === null && (l = c.slotClasses = Ba(c.source));
		let u = l[n];
		u && (e[t++] = u);
	}
	return t;
}, co = (e, t, n, r, i, a) => {
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = s.classes;
		c !== "" && ro(s, r, i, a) && (c === null && (c = s.classes = Ra(s.source)), c && (e[t++] = c));
	}
	return t;
}, lo = 0, uo = 1, fo = 2, po = (e, t) => {
	let n = /* @__PURE__ */ Object.create(null);
	for (let t = 0; t < e.length; t++) {
		let r = e[t].conditionKeys;
		for (let e = 0; e < r.length; e++) n[r[e]] = 1;
	}
	for (let e = 0; e < t.length; e++) {
		let r = t[e].conditionKeys;
		for (let e = 0; e < r.length; e++) n[r[e]] = 1;
	}
	return n;
}, mo = (e, t, n, r) => {
	let i = uo;
	for (let a in e) {
		let o = e[a];
		if (a === "class" || a === "className") {
			o != null && o !== "" && (i = fo);
			continue;
		}
		if (o === void 0) continue;
		if (t[a] === void 0) {
			if (r()[a]) return lo;
			continue;
		}
		let s = n[a];
		if (o === s) continue;
		if (o === null) return lo;
		let c = typeof o;
		if (c === typeof s && (c === "string" || c === "boolean") && o !== "" && s !== "") return lo;
		let l = Ji(o);
		if (typeof l == "object" || `${l || "false"}` !== eo(n, a)) return lo;
	}
	return i;
}, ho = () => ({
	defaults: [],
	optionKeys: [],
	options: []
}), go = (e, t, n) => {
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = eo(t, i.key);
		n.defaults[r] = t[i.key], n.optionKeys[r] = a, n.options[r] = i.isEmpty ? void 0 : i.values[a];
	}
}, _o = (e, t, n) => {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (t[i.key] !== n.defaults[r] || !i.isEmpty && i.values[n.optionKeys[r]] !== n.options[r]) return !1;
	}
	return !0;
}, vo = (e, t) => {
	let { base: n, deferredError: r } = e, i = na, a = Ma(t);
	return ((e) => {
		if (r) throw r;
		if (i === na) {
			let e = La(n);
			Xa[0] = e, i = t.parts(Xa, +!!e);
		}
		return a(i, e);
	});
}, yo = (e, t) => {
	let { base: n, defaultVariants: r, deferredError: i, variantKeys: a, variants: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = Ya, u = "", d = !1, f = null, p = null, m = null, h = Ma(t), g = 1, _ = null, v = null, y = () => {
		(c === null || s === null) && (Ja(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? Ya, u = La(n), d = s.length > 0 || l.length > 0);
	}, b = () => f ??= po(s, l), x = (e) => {
		let n = Xa, i = 0;
		return u && (n[i++] = u), i = io(n, i, c, r, e), s.length > 0 && (i = oo(n, i, s, r, e)), t.parts(n, i);
	}, S = () => {
		let e = (m ??= Ea())(s, l);
		return e === sa || (Ua(s, l), e !== la && (p = null, _ = null, !0));
	}, C = () => (_ !== null && _o(c, r, v) || (_ = x(void 0), go(c, r, v ??= ho())), _);
	return ((e) => {
		if (i) throw i;
		y();
		let t = e == null ? uo : mo(e, o, r, b);
		if (t !== lo) {
			let n;
			return d ? g > 0 ? (g = 0, n = x(e)) : n = S() ? C() : x(e) : (g = 0, n = C()), t === fo ? h(n, e) : n;
		}
		let n;
		if (g > 0) g--, n = x(e);
		else if (d && !S()) n = x(e);
		else {
			p ??= ja(a);
			let t = p.get(r, e);
			t === Da ? n = x(e) : t === na ? (n = x(e), p.set(r, e, void 0, n)) : n = t;
		}
		return h(n, e);
	});
}, bo = (e, t) => {
	let { defaultVariants: n, deferredError: r, slots: i, variantKeys: a, variants: o } = e, s = null, c = null, l = null, u = null, d = null, f = !1, p = null, m = null, h = null, g = null, _ = 1, v = null, y = null, b = null, x = () => {
		if (u !== null) return;
		(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Ja(e), s = e.compiledVariants, c = e.compiledCompoundVariants, l = e.compiledCompoundSlots;
		let r = e.compiledCompoundSlotsBySlot;
		u = e.slotKeys, f = c.length > 0 || l.length > 0, m = Ma(t);
		let a = Array(u.length);
		for (let e = 0; e < u.length; e++) {
			let o = u[e], l = r[o] ?? Ya, d, p = "";
			a[e] = (e, r) => {
				let a = Xa, u = 0, m = i[o];
				return m !== d && (d = m, p = La(m)), p && (a[u++] = p), u = ao(a, u, o, s, n, e, r), f && (u = so(a, u, o, c, n, e, r), u = co(a, u, l, n, e, r)), t.parts(a, u);
			};
		}
		d = a;
	}, S = (e) => {
		let t = u, n = d, r = m, i = {};
		for (let a = 0; a < t.length; a++) {
			let o = n[a], s = o(e, void 0);
			i[t[a]] = (t) => {
				if (t == null) return s;
				let n = !1;
				for (let e in t) if (e !== "class" && e !== "className" && t[e] !== void 0) {
					n = !0;
					break;
				}
				return r(n ? o(e, t) : s, t);
			};
		}
		return i;
	}, C = () => {
		let e = (g ??= Ea())(c, l);
		return e === sa || (Ua(c, l), e !== la && (h = null, v = null, !0));
	}, w = () => p ??= po(c, l), T = () => {
		if (!_o(s, n, y)) return !1;
		let e = u, t = b;
		for (let n = 0; n < e.length; n++) if (i[e[n]] !== t[n]) return !1;
		return !0;
	}, E = () => {
		if (v === null || !T()) {
			v = S(void 0), go(s, n, y ??= ho());
			let e = u, t = b ??= [];
			for (let n = 0; n < e.length; n++) t[n] = i[e[n]];
		}
		return v;
	};
	return ((e) => {
		if (r) throw r;
		if (x(), (e == null ? uo : mo(e, o, n, w)) !== lo) return f ? _ > 0 ? (_ = 0, S(e)) : C() ? E() : S(e) : (_ = 0, E());
		if (_ > 0) return _--, S(e);
		if (f && !C()) return S(e);
		h ??= ja(a);
		let t = h.get(n, e);
		if (t === Da) return S(e);
		if (t !== na) return t;
		let i = S(e);
		return h.set(n, e, void 0, i), i;
	});
}, xo = (e, t) => {
	if (e.mode === "plain") return vo(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? bo(e, t) : yo(e, t), n(r)));
}, So = (e, t) => {
	let n = {
		...e,
		...t
	};
	return e.twMergeConfig && t.twMergeConfig && (n.twMergeConfig = {
		...e.twMergeConfig,
		...t.twMergeConfig
	}), n;
}, Co = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, wo = (e, t) => {
	let n = (n, r) => {
		let i = qa(n, r), a = xo(i, e(i.config));
		return Co(a, i), t ? t(a, i, Co) : a;
	};
	return {
		tv: n,
		createTV: (e) => (t, r) => n(t, r && e ? So(e, r) : r ?? e)
	};
}, To = "line" in /* @__PURE__ */ Error(), Eo = -1, Do = -1, Oo = (e, t, n) => {
	let r = 2166136261;
	for (let i = t; i < n; i++) r = Math.imul(r ^ e.charCodeAt(i), 16777619);
	return r;
}, ko = (e, t, n) => {
	let r = n - t, i = Math.imul(r, 2654435761) ^ e.charCodeAt(t);
	if (r > 3) {
		let a = r >> 2, o = r >> 1;
		i = Math.imul(i ^ e.charCodeAt(t + 1) << 8 ^ e.charCodeAt(t + 2) << 16 ^ e.charCodeAt(t + a), 2246822507), i = Math.imul(i ^ e.charCodeAt(t + o) << 8 ^ e.charCodeAt(t + o + a) << 16 ^ e.charCodeAt(n - 3), 3266489909), i ^= e.charCodeAt(n - 2) << 8 ^ e.charCodeAt(n - 1) << 16;
		for (let r = t + 3, a = n - 4; r < t + 8 && r < a; r++, a--) i = Math.imul(i ^ e.charCodeAt(r) ^ e.charCodeAt(a) << 8, 16777619);
	}
	return i ^ i >>> 15;
}, Ao = (e, t, n = {}) => {
	let { GROUP_COUNT: r, edgeStart: i, labelStart: a, labelText: o, edgeTarget: s, nodeGroup: c, nodeVlist: l, vlistPat: u, vlistOps: d, vlistRef: f, vlistGroup: p, litAnchor: m, litGroup: h, litPool: g, poolOffsets: _, poolText: v, adjGid: y, adjStart: b, adjTgt: x, patGid: S, patTgt: C, postfixLookupGroups: w, customValidatorNames: T, orderSensitiveModifiers: E } = e, D = new Int32Array(r).fill(-1);
	for (let e = 0; e < y.length; e++) D[y[e]] = e;
	let O = 0;
	for (let e = 0; e + 1 < b.length; e++) {
		let t = b[e + 1] - b[e];
		t > O && (O = t);
	}
	let k = 32;
	for (; k < 2 * (1 + O + S.length);) k <<= 1;
	let A = new Int32Array(f.length + 1);
	for (let e = 0; e < f.length; e++) A[e + 1] = A[e] + u[f[e] + 1] - u[f[e]];
	let j = new Uint8Array(r);
	for (let e = 0; e < w.length; e++) j[w[e]] = 1;
	let M = i.length - 1, N = new Uint8Array(M), P = 0, ee = !0;
	for (let e = 0; e < m.length; e++) {
		N[m[e]] = 1;
		let t = _[g[e] * 2 + 1];
		t > P && (P = t);
		let n = v.charCodeAt(_[g[e] * 2]);
		(n === 91 || n === 40) && (ee = !1);
	}
	let F = 1;
	for (; F < m.length * 2;) F <<= 1;
	let I = new Int32Array(F).fill(-1);
	for (let e = 0; e < m.length; e++) {
		let t = _[g[e] * 2], n = (Oo(v, t, t + _[g[e] * 2 + 1]) ^ Math.imul(m[e], 2654435761) | 0) & F - 1;
		for (; I[n] !== -1;) n = n + 1 & F - 1;
		I[n] = e;
	}
	let L = (e, t, n, r) => {
		let i = (Oo(t, n, r) ^ Math.imul(e, 2654435761) | 0) & F - 1, a = r - n;
		for (;;) {
			let r = I[i];
			if (r === -1) return -1;
			if (m[r] === e && _[g[r] * 2 + 1] === a) {
				let e = _[g[r] * 2], i = !0;
				for (let r = 0; r < a; r++) if (v.charCodeAt(e + r) !== t.charCodeAt(n + r)) {
					i = !1;
					break;
				}
				if (i) return h[r];
			}
			i = i + 1 & F - 1;
		}
	}, te = n.cacheSize ?? 8192, ne = n.prefix ?? e.prefix ?? "", re = ne === "" ? "" : ne + ":", ie = re.length, ae = (T ?? []).map((e) => {
		let n = t && t[e];
		if (!n) throw Error("cn: missing validator " + e);
		return n;
	}), R = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, z = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, oe = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, se = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ce = 0, B = -1, V = -1, le = -1, ue = -1, de = (e) => e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57 || e === 95, fe = (e) => /\s/.test(String.fromCharCode(e)), pe = (e, t, n) => {
		if (ce = 0, B = -1, n - t < 3) return;
		let r = e.charCodeAt(t), i = e.charCodeAt(n - 1);
		if (r === 91 && i === 93) ce = 1;
		else if (r === 40 && i === 41) ce = 2;
		else return;
		le = t + 1, ue = n - 1;
		let a = t + 1;
		if (de(e.charCodeAt(a))) {
			for (a++; a < n - 1;) {
				let t = e.charCodeAt(a);
				if (!de(t) && t !== 45) break;
				a++;
			}
			a < n - 2 && e.charCodeAt(a) === 58 && (B = t + 1, V = a, le = a + 1);
		}
	}, me = (e, t, n, r) => {
		if (n - t !== r.length) return !1;
		for (let n = 0; n < r.length; n++) if (e.charCodeAt(t + n) !== r.charCodeAt(n)) return !1;
		return !0;
	}, H = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, he = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ge = (e) => !!e && !Number.isNaN(Number(e)), _e = (e, t, n) => {
		if (n - t < 11 || !me(e, t, t + 10, "@container")) return !1;
		if (e.charCodeAt(t + 10) === 47) return n - t >= 12;
		let r = e.charCodeAt(t + 11);
		return r === 115 && n - t >= 17 && me(e, t + 10, t + 16, "-size/") || r === 110 && n - t >= 19 && me(e, t + 10, t + 18, "-normal/");
	}, ve = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2
	], ye = "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map((e) => e.split(" ")), be = [
		2,
		3,
		3,
		6,
		0,
		0,
		4,
		5,
		0,
		0,
		0,
		0,
		0,
		1,
		1
	], xe = (e, t, n, r) => {
		if (e >= 10) {
			if (e >= 25) return ae[e - 25](t.slice(n, r));
			let i = e - 10;
			if (ce !== ve[i]) return !1;
			if (B >= 0) {
				for (let e of ye[i]) if (me(t, B, V, e)) return !0;
				return !1;
			}
			switch (be[i]) {
				case 0: return !1;
				case 1: return !0;
				case 2: {
					let e = t.slice(le, ue);
					return R.test(e) && !z.test(e);
				}
				case 3: return ge(t.slice(le, ue));
				case 4: return se.test(t.slice(le, ue));
				case 5: return oe.test(t.slice(le, ue));
				default: return !ge(t.slice(le, ue));
			}
		}
		switch (e) {
			case 0: return !0;
			case 1: return ce === 0;
			case 2: return ce === 1;
			case 3: return ce === 2;
			case 4: return H.test(t.slice(n, r));
			case 5: return ge(t.slice(n, r));
			case 6: {
				let e = t.slice(n, r);
				return !!e && Number.isInteger(Number(e));
			}
			case 7: return r > n && t.charCodeAt(r - 1) === 37 && ge(t.slice(n, r - 1));
			case 8: return he.test(t.slice(n, r));
			default: return _e(t, n, r);
		}
	}, Se = new Set(typeof E == "string" ? E.split(" ") : E), Ce = (e, t, n, r, i, a) => {
		let o = Oo(t, n, r) ^ (i ? 2654435769 : 0), s = e.get(o);
		if (s !== void 0) outer: for (let e = 0; e < s.length; e++) {
			let a = s[e];
			if (a.imp === i && a.k.length === r - n) {
				for (let e = 0; e < a.k.length; e++) if (a.k.charCodeAt(e) !== t.charCodeAt(n + e)) continue outer;
				return a.id;
			}
		}
		else e.set(o, s = []);
		let c = t.slice(n, r), l = a(c);
		return s.push({
			k: c,
			imp: i,
			id: l
		}), l;
	}, we = /* @__PURE__ */ new Map(), Te = /* @__PURE__ */ new Map(), Ee = 2, De = 4096, Oe = (e, t) => {
		let n = [], r = 0, i = 0, a = 0;
		for (let t = 0; t < e.length; t++) {
			let o = e.charCodeAt(t);
			r === 0 && i === 0 && o === 58 ? (n.push(e.slice(a, t)), a = t + 1) : o === 91 ? r++ : o === 93 ? r-- : o === 40 ? i++ : o === 41 && i--;
		}
		n.push(e.slice(a));
		let o = n[0];
		if (n.length > 1) {
			let e = [], t = [];
			for (let r of n) r.charCodeAt(0) === 91 || Se.has(r) ? (t.length && (e.push(...t.sort()), t = []), e.push(r)) : t.push(r);
			t.length && e.push(...t.sort()), o = e.join(":");
		}
		let s = t ? o + " !" : o, c = Te.get(s);
		return c === void 0 && Te.set(s, c = Ee++), c;
	}, ke = /* @__PURE__ */ new Map(), Ae = r, je = r + 4096, Me = () => Ae++, Ne = 2097152, Pe = 8192, Fe = new Int32Array(Pe), Ie = Array(Pe).fill(null), Le = new Int32Array(Pe), Re = new Int32Array(Pe), U = new Uint8Array(Pe), ze = 0, Be = (e, t, n, r, i, a, o, s) => {
		let c = e;
		if (Ie[e] !== null) {
			if (Ie[e | 1] === null) c = e | 1;
			else if (!(ze++ & 3)) c = e | ze >> 2 & 1;
			else return;
		}
		Ie[c] = t.slice(n, r), Fe[c] = i, Le[c] = a, Re[c] = o, U[c] = s;
	}, Ve = () => Ie.fill(null), He = 256, Ue = [
		new Int32Array(He),
		new Int32Array(He),
		new Int32Array(He),
		new Int32Array(He)
	], [We, W, Ge, Ke] = Ue, qe = new Uint8Array(He), Je = new Uint8Array(He), G = () => {
		He *= 2, Ue = Ue.map((e) => {
			let t = new Int32Array(He);
			return t.set(e), t;
		}), [We, W, Ge, Ke] = Ue;
		let e = new Uint8Array(He);
		e.set(qe), qe = e, Je = new Uint8Array(He);
	}, Ye = 64, Xe = new Int32Array(Ye), Ze = new Int32Array(Ye), Qe = new Int32Array(r), $e = 2048, et = 21, tt = new Float64Array($e), nt = new Int32Array($e), rt = 0, it = (e, t) => {
		if (e === 0 && t < r) return Qe[t] === rt ? 1 : (Qe[t] = rt, 0);
		let n = e * 2097152 + t + 1, i = Math.imul(n, 2654435761) >>> et;
		for (; nt[i] === rt;) {
			if (tt[i] === n) return 1;
			i = i + 1 & $e - 1;
		}
		return tt[i] = n, nt[i] = rt, 0;
	}, at = (e, t, n, r, i) => {
		if (n - t >= 2 && e.charCodeAt(t) === 91 && e.charCodeAt(n - 1) === 93) {
			let r = -1;
			for (let i = t + 1; i < n - 1; i++) if (e.charCodeAt(i) === 58) {
				r = i;
				break;
			}
			return r === -1 || r === t + 1 ? Eo : Ce(ke, e, t + 1, r, 0, Me);
		}
		if (r >= 0 && c[r] >= 0) return c[r];
		for (let t = i - 1; t >= 0; t--) {
			let r = Ze[t];
			if (r > n) continue;
			let i = Xe[t], a = n - r;
			if (N[i] === 1 && a > 0 && a <= P) {
				let t = e.charCodeAt(r);
				if (ee === !1 || t !== 91 && t !== 40) {
					let t = L(i, e, r, n);
					if (t >= 0) return t;
				}
			}
			let o = l[i];
			if (o < 0) continue;
			let s = f[o], c = u[s], m = u[s + 1];
			if (c === m) continue;
			pe(e, r, n);
			let h = A[o] - c;
			for (let t = c; t < m; t++) if (xe(d[t], e, r, n)) return p[h + t];
		}
		return Eo;
	}, ot = (e) => {
		let t = e.length, n = 0, c = 0, u = !1;
		(Ee > De || we.size > De) && (we = /* @__PURE__ */ new Map(), Te = /* @__PURE__ */ new Map(), Ee = 2, Ve()), Ae > je && (ke = /* @__PURE__ */ new Map(), Ae = r, Ve());
		let d = 0;
		for (; d < t;) {
			let f = e.charCodeAt(d);
			if (f === 32 || f >= 9 && f <= 13 || f >= 160 && fe(f)) {
				f !== 32 && (u = !0), d++;
				continue;
			}
			let p = d, m = 0;
			for (; d < t;) {
				if (f = e.charCodeAt(d), f <= 32) {
					if (f === 32) break;
					if (f >= 9 && f <= 13) {
						u = !0;
						break;
					}
				} else if (f >= 160 && fe(f)) {
					u = !0;
					break;
				}
				m = Math.imul(m ^ f, 16777619), d++;
			}
			let h = d, g = h - p;
			n === He && G();
			let _ = n++;
			We[_] = p, W[_] = h, c += g, m ^= Math.imul(g, 2654435761);
			let v = m ^ m >>> 15, y = v & 8190;
			{
				let t = -1;
				if (Fe[y] === v && Ie[y] !== null && Ie[y].length === g ? t = y : Fe[y | 1] === v && Ie[y | 1] !== null && Ie[y | 1].length === g && (t = y | 1), t >= 0) {
					let n = Ie[t], r = !0;
					for (let t = 0; t < g; t++) if (n.charCodeAt(t) !== e.charCodeAt(p + t)) {
						r = !1;
						break;
					}
					if (r) {
						Ge[_] = Le[t], Ke[_] = Re[t], qe[_] = U[t];
						continue;
					}
				}
			}
			let b = p;
			if (ie !== 0) {
				if (h - p <= ie || !e.startsWith(re, p)) {
					Ge[_] = Eo, Be(y, e, p, h, v, Eo, 0, 0);
					continue;
				}
				b = p + ie;
			}
			let x = 0, S = 0, C = -1, w = -1;
			for (let t = b; t < h; t++) {
				let n = e.charCodeAt(t);
				if (x === 0 && S === 0) {
					if (n === 58) {
						C = t;
						continue;
					}
					if (n === 47) {
						w = t;
						continue;
					}
				}
				n === 91 ? x++ : n === 93 ? x-- : n === 40 ? S++ : n === 41 && S--;
			}
			let T = C >= b ? C + 1 : b, E = T, D = h, O = !1, k = 0;
			D > E && e.charCodeAt(D - 1) === 33 ? (O = !0, D--) : D > E && e.charCodeAt(E) === 33 && (O = !0, E++, k = 1);
			let A = -1;
			w > T && (A = w + k, A >= D && (A = -1));
			let M = E;
			D - E > 1 && e.charCodeAt(E) === 45 && (M = E + 1);
			let P = 0, ee = 0, F = 0, I = -1, L = 0;
			(l[0] >= 0 || N[0] === 1) && (Xe[0] = 0, Ze[0] = M, L = 1);
			let te = Do, ne = 0;
			for (let t = M; t < D; t++) if (t === A && (te = ee < F ? Do : P, ne = L), P !== Do) {
				let n = e.charCodeAt(t), r = -1;
				if (ee < F) o.charCodeAt(ee) === n ? (ee++, ee === F && (r = P = I)) : P = Do;
				else {
					let e = i[P], t = i[P + 1], c = Do;
					for (let i = e; i < t; i++) {
						let e = a[i];
						if (o.charCodeAt(e) === n) {
							a[i + 1] - e === 1 ? r = c = s[i] : (ee = e + 1, F = a[i + 1], I = s[i], c = P);
							break;
						}
					}
					P = c;
				}
				if (r >= 0 && (l[r] >= 0 || N[r] === 1) && t + 1 < D && e.charCodeAt(t + 1) === 45) {
					if (L === Ye) {
						Ye *= 2;
						let e = new Int32Array(Ye);
						e.set(Xe), Xe = e;
						let t = new Int32Array(Ye);
						t.set(Ze), Ze = t;
					}
					Xe[L] = r, Ze[L] = t + 2, L++;
				}
			}
			A === D && (te = ee < F ? Do : P, ne = L);
			let ae = ee < F ? Do : P, R, z = !1;
			if (A >= 0) {
				if (z = !0, R = at(e, E, A, te, ne), R !== Eo && R < r && j[R]) {
					let t = at(e, E, D, ae, L);
					t !== Eo && t !== R && (R = t, z = !1);
				} else R === Eo && (R = at(e, E, D, ae, L), z = !1);
			} else R = at(e, E, D, ae, L);
			let oe = 0, se = 0;
			R === Eo ? Ge[_] = Eo : (se = +!!z, oe = b >= C ? +!!O : Ce(we, e, b, C, +!!O, (e) => Oe(e, O)), Ge[_] = R, qe[_] = se, Ke[_] = oe), Be(y, e, p, h, v, R, oe, se);
		}
		if (n === 0) return "";
		if (n === 1) return We[0] === 0 && W[0] === t ? e : e.slice(We[0], W[0]);
		if (n * k > $e) {
			for (; n * k > $e;) $e <<= 1, et--;
			tt = new Float64Array($e), nt = new Int32Array($e);
		}
		if (Ee >= Ne || Ae >= Ne) throw Error("cn: too many distinct classes in one merge");
		rt = rt + 1 | 0, rt === 0 && (Qe.fill(0), nt.fill(0), rt = 1);
		let f = !1;
		for (let e = n - 1; e >= 0; e--) {
			let t = Ge[e];
			if (t === Eo) {
				Je[e] = 1;
				continue;
			}
			let n = Ke[e];
			if (it(n, t) === 1) Je[e] = 0, f = !0;
			else if (Je[e] = 1, t < r) {
				let r = D[t];
				if (r >= 0) for (let e = b[r]; e < b[r + 1]; e++) it(n, x[e]);
				if (qe[e] & 1) for (let e = 0; e < S.length; e++) S[e] === t && it(n, C[e]);
			}
		}
		if (!f && !u && t === c + n - 1) return e;
		let p = "", m = 0;
		for (; m < n;) {
			if (!Je[m]) {
				m++;
				continue;
			}
			let t = We[m], r = W[m], i = m + 1;
			for (; i < n && Je[i] && We[i] === r + 1 && e.charCodeAt(r) === 32;) r = W[i], i++;
			p.length > 0 && (p += " "), p += e.slice(t, r), m = i;
		}
		return p;
	}, K = 16384, st = new Int32Array(K * 2), ct = 0, lt = 1, ut = /* @__PURE__ */ Object.create(null), dt = /* @__PURE__ */ Object.create(null), ft = /* @__PURE__ */ new Map(), pt = /* @__PURE__ */ new Map(), mt = 0, ht = 0, gt = () => {
		ct ^= K, lt = lt + 1 | 0, ht = 0;
	}, _t = (e) => {
		let t = ut[e];
		if (t !== void 0) return t;
		let n = ko(e, 0, e.length), r = (n & 16383) + ct, i = st[r] === (n ^ lt) || st[r ^ K] === (n ^ lt - 1);
		return i && (t = dt[e], t !== void 0) ? (ut[e] = t, t) : (t = ot(e), i ? (ut[e] = t, ++mt > te && (mt = 0, dt = ut, ut = /* @__PURE__ */ Object.create(null), gt())) : (st[r] = n ^ lt, ++ht > K && gt()), t);
	}, vt = (e) => {
		let t = ft.get(e);
		if (t !== void 0) return t;
		let n = ko(e, 0, e.length), r = (n & 16383) + ct, i = st[r] === (n ^ lt) || st[r ^ K] === (n ^ lt - 1);
		return i && (t = pt.get(e), t !== void 0) ? (ft.set(e, t), t) : (t = ot(e), i ? (ft.set(e, t), ++mt > te && (mt = 0, pt = ft, ft = /* @__PURE__ */ new Map(), gt())) : (st[r] = n ^ lt, ++ht > K && gt()), t);
	}, yt = (e) => {
		let t = ko(e, 0, e.length), n = (t & 16383) + ct;
		return st[n] === (t ^ lt) || st[n ^ K] === (t ^ lt - 1) || (st[n] = t ^ lt, ++ht > K && gt(), !1);
	}, bt = te === 0 ? ot : To ? (e) => {
		let t = ft.get(e);
		return t === void 0 ? vt(e) : t;
	} : _t;
	return {
		merge: function() {
			return arguments.length === 1 && typeof arguments[0] == "string" ? bt(arguments[0]) : bt(No.apply(null, arguments));
		},
		mergeString: bt,
		seenBefore: te === 0 ? () => !1 : yt,
		mergeUncached: ot
	};
}, jo = (e, t) => {
	if (!e) return "";
	if (typeof e == "string") return e;
	let n = "";
	if (typeof e.length == "number" && (!t || Array.isArray(e))) {
		let r = e;
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			if (!i) continue;
			let a = typeof i == "string" ? i : jo(i, t);
			a && (n && (n += " "), n += a);
		}
		return n;
	}
	if (t) {
		if (typeof e == "number") return "" + e;
		if (typeof e == "object") for (let t in e) e[t] && (n && (n += " "), n += t);
	}
	return n;
}, Mo = (e, t) => {
	let n = "";
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!i) continue;
		let a = typeof i == "string" ? i : jo(i, t);
		a && (n && (n += " "), n += a);
	}
	return n;
}, No = function() {
	return Mo(arguments, !1);
}, Po = 256, Fo = 16, Io = 1024, Lo = 4096, Ro = (e, t) => {
	let n = t === void 0 ? () => !0 : t.seenBefore, r = t === void 0 ? e : t.mergeUncached, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = 0, s = null, c = null, l = [], u = [], d = 0, f = (t, n, r) => {
		c === null && (c = Array(Lo).fill(""), l = Array(Lo).fill(""), u = Array(Lo).fill(""));
		let i = ko(t, 0, t.length) & Lo - 2;
		if (c[i] === t && l[i] === n) return u[i];
		if (c[i | 1] === t && l[i | 1] === n) return u[i | 1];
		let a = e(r ? n + " " + t : t), o = c[i] === "" ? i : i | (c[i | 1] === "" ? 1 : d++ & 1);
		return c[o] = t, l[o] = n, u[o] = a, a;
	}, p = (e, t, n, r) => {
		let i = 0;
		if (t) {
			if (t !== e.a0) return !1;
			i = 1;
		}
		if (n) {
			if (n !== (i === 0 ? e.a0 : e.a1)) return !1;
			i++;
		}
		if (r) {
			if (r !== (i === 0 ? e.a0 : i === 1 ? e.a1 : e.a2)) return !1;
			i++;
		}
		return i === e.t;
	}, m = (e, t) => {
		let n = e.a, r = 0;
		for (let e = 0; e < t.length; e++) {
			let i = t[e];
			if (i) {
				if (i !== n[r]) return !1;
				r++;
			}
		}
		return r === e.t;
	}, h = (t, c) => {
		let l = t.length, u = s === null ? null : s.n;
		if (!c) {
			if (u !== null && m(u, t)) return s = u, u.r;
			if (s !== null && s !== u && m(s, t)) return s.r;
		}
		let d = "", p = -1, h = 0, g = !1;
		for (let e = 0; e < l; e++) {
			let n = t[e];
			if (n) {
				if (typeof n != "string") {
					if (n = t[e] = jo(n, !0), !n) continue;
					g = !0;
				}
				p < 0 && (d = n, p = e), h++;
			}
		}
		if (h === 0) return "";
		if (h === 1) return e(d);
		if (g) {
			if (u !== null && m(u, t)) return s = u, u.r;
			if (s !== null && s !== u && m(s, t)) return s.r;
		}
		let _ = i.get(d);
		_ === void 0 && (_ = a.get(d), _ !== void 0 && i.set(d, _));
		let v = null;
		if (_ !== void 0) {
			if (_.skip > 0) {
				_.skip--, s = null;
				let e = d;
				for (let n = p + 1; n < l; n++) {
					let r = t[n];
					r && (e += " " + r);
				}
				return f(e, "", !1);
			}
			let e = _.e;
			outer: for (let n = 0; n < e.length; n++) {
				let r = e[n];
				if (r.t !== h) continue;
				let i = r.a, a = 1;
				for (let e = p + 1; e < l; e++) {
					let n = t[e];
					if (n && n !== i[a++]) continue outer;
				}
				v = r;
				break;
			}
			v !== null && (_.miss = 0);
		}
		if (v === null) {
			let s = d, c = [d];
			for (let e = p + 1; e < l; e++) {
				let n = t[e];
				n && (s += " " + n, c.push(n));
			}
			if (!n(s)) return r(s);
			v = {
				r: e(s),
				t: c.length,
				a0: c[0],
				a1: c[1],
				a2: c[2] ?? "",
				a: c,
				n: null
			}, _ === void 0 ? i.set(d, _ = {
				e: [],
				miss: 0,
				skip: 0,
				at: 0
			}) : ++_.miss > Fo && (_.miss = Fo, _.skip = Io, _.e.length = 0, _.at = 0);
			let u = _.e;
			u.length < Po ? u.push(v) : (u[_.at] = v, _.at = _.at + 1 & Po - 1), ++o > 1e3 && (o = 0, a = i, i = /* @__PURE__ */ new Map());
		}
		return s !== null && s !== v && (s.n = v), s = v, v.r;
	}, g = (t) => Array.isArray(t) ? h(t.slice(), !1) : t === 0 || t === 0n ? "0" : e(jo(t, !0));
	return function(t, n, r) {
		let a = arguments.length;
		if ((a | 1) == 3) {
			let e = s;
			if (e !== null) {
				let i = e.n;
				if (i !== null && p(i, t, n, r)) return s = i, i.r;
				if (e !== i && p(e, t, n, r)) return e.r;
			}
			if (a === 2 && typeof n == "string" && n !== "") {
				let e = i.get(t);
				if (e !== void 0 && e.skip > 0) return e.skip--, s = null, f(n, t, !0);
			}
			return h([
				t,
				n,
				r
			], !0);
		}
		if (a === 1) return typeof t == "string" ? e(t) : g(t);
		let o = s;
		if (o !== null) {
			let e = o.n;
			if (e !== null) {
				let t = e.a, n = 0, r = !0;
				for (let e = 0; e < a; e++) {
					let i = arguments[e];
					if (i) {
						if (i !== t[n]) {
							r = !1;
							break;
						}
						n++;
					}
				}
				if (r && n === e.t) return s = e, e.r;
			}
			if (o !== e) {
				let e = o.a, t = 0, n = !0;
				for (let r = 0; r < a; r++) {
					let i = arguments[r];
					if (i) {
						if (i !== e[t]) {
							n = !1;
							break;
						}
						t++;
					}
				}
				if (n && t === o.t) return o.r;
			}
		}
		let c = [];
		for (let e = 0; e < a; e++) c.push(arguments[e]);
		return h(c, !0);
	};
}, zo = 48, Bo = (e, t = 0) => {
	let n = new Int32Array(e.length);
	for (let r = 0; r < e.length; r++) n[r] = e.charCodeAt(r) - zo - t;
	return n;
}, Vo = (e) => {
	let t = new Int32Array(e.length + 1);
	for (let n = 0; n < e.length; n++) t[n + 1] = t[n] + e[n];
	return t;
}, Ho = (e) => {
	let t = new Int32Array(e.length), n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r) - zo;
		n += i >>> 1 ^ -(i & 1), t[r] = n;
	}
	return t;
}, Uo = 384, Wo = [], Go = Vo(Bo("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")), Ko = Vo(Bo(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")), qo = "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom", Jo = (() => {
	let e = Go.length - 1, t = new Int32Array(e);
	for (let n = e - 1; n >= 0; n--) {
		let e = 1, r = n + 1;
		for (let i = Go[n]; i < Go[n + 1]; i++) e += t[r], r += t[r];
		t[n] = e;
	}
	let n = new Int32Array(Go[e]), r = 0;
	for (let i = 0; i < e; i++) {
		let e = i + 1;
		for (let a = Go[i]; a < Go[i + 1]; a++) n[r++] = e, e += t[e];
	}
	return n;
})(), Yo = Bo("02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000", 1), Xo = Vo(Bo("1233333593464636351265367151576")), Zo = Bo("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0324325853;D>E?3257D>03258432585:0325B:;0328B:032"), Qo = Bo("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EJK4444::EJ4444441691;644444114244444:;L6666555555555555555999666664444444444444444444444226?6:66644M9N?D:111::::6DJ199"), $o = Ho("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"), es = (() => {
	let e = (/* @__PURE__ */ new Int32Array(319)).fill(-1), t = Ho("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"), n = Ho("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");
	for (let r = 0; r < t.length; r++) e[t[r]] = n[r];
	return e;
})(), ts = "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover| gradient-to-b gradient-to-bl gradient-to-br gradient-to-l gradient-to-r gradient-to-t gradient-to-tl gradient-to-tr none|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map((e) => {
	let t = e.split(" "), n = t.shift();
	for (let e = 0; e < t.length; e++) t[e] = n + t[e];
	return t;
}), ns = Ho("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"), rs = Ho("ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>ʶ22ʷʺʷ2ʸʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622"), is = Ho("02222222222222222222222222222222222222222222222222222222222222222202022222222222EH2200IL021042222Y\\222IL0cf2e10j2222U00X202[^2y0000120|{~22:22|22222222222G000qOVI00000}2>40000B00000I¨©000¬00000000000000021M®­00°000000000000000000000222HGHa1º222¿2À2222ÉÌ000­°2±"), as = /* @__PURE__ */ new Int32Array(995), os = /* @__PURE__ */ new Int32Array(995), ss = /* @__PURE__ */ new Int32Array(995), cs = "", ls = /* @__PURE__ */ new Int32Array(1038);
{
	let e = /* @__PURE__ */ new Map(), t = 0, n = 0;
	for (let r = 0; r < ns.length; r++) for (let i of ts[is[r]]) {
		let a = e.get(i);
		a === void 0 && (a = t++, e.set(i, a), ls[a * 2] = cs.length, ls[a * 2 + 1] = i.length, cs += i), as[n] = ns[r], os[n] = rs[r], ss[n] = a, n++;
	}
}
var us = Ho("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"), ds = Vo(Bo("1::24444432:442:44:44>222222:44:4421322511111311111114")), fs = Ho("24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222"), ps = Bo("ĳ"), ms = Bo(""), hs = Bo("1"), gs = {
	GROUP_COUNT: Uo,
	customValidatorNames: Wo,
	edgeStart: Go,
	labelStart: Ko,
	labelText: qo,
	edgeTarget: Jo,
	nodeGroup: Yo,
	nodeVlist: es,
	vlistPat: Xo,
	vlistOps: Zo,
	vlistRef: Qo,
	vlistGroup: $o,
	litAnchor: as,
	litGroup: os,
	litPool: ss,
	poolOffsets: ls,
	poolText: cs,
	adjGid: us,
	adjStart: ds,
	adjTgt: fs,
	patGid: ps,
	patTgt: ms,
	postfixLookupGroups: hs,
	orderSensitiveModifiers: "* ** after backdrop before details-content file first-letter first-line marker placeholder selection"
}, _s = 8192, vs = /* @__PURE__ */ Ao(gs, void 0, { cacheSize: _s }), ys = /* @__PURE__ */ Ro(vs.mergeString, vs);
vs.merge;
var bs = (e) => e, xs = [], Ss = {
	reset() {
		for (let e = 0; e < xs.length; e++) xs[e]();
	},
	onReset(e) {
		xs.push(e);
	}
}, Cs = (e) => {
	if (e.indexOf(" ") !== -1) return !1;
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n >= 9 && n <= 13) return !1;
	}
	return !0;
}, ws = 1024, Ts = 256, Es = 1e3, Ds = (e) => typeof e == "string" ? e : e == null ? "" : Bi(e), Os = (e, t, n) => e ? t ? n ? `${e} ${t} ${n}` : `${e} ${t}` : n ? `${e} ${n}` : e : t ? n ? `${t} ${n}` : t : n, ks = (e, t, n) => {
	let { mergeString: r, mergeUncached: i, seenBefore: a } = e, o = n > 0, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = 0, u = (e, t) => {
		if (t === 0) return "";
		let n = e[0];
		if (t === 1) return Cs(n) ? n : o && a(n) ? r(n) : i(n);
		if (!o) {
			let r = n;
			for (let n = 1; n < t; n++) r += ` ${e[n]}`;
			return i(r);
		}
		let u = s.get(n);
		if (u === void 0 && (u = c.get(n), u !== void 0 && s.set(n, u)), u !== void 0) outer: for (let n = 0; n < u.length; n++) {
			let r = u[n], i = r.a;
			if (i.length === t) {
				for (let n = 1; n < t; n++) if (e[n] !== i[n]) continue outer;
				return r.r;
			}
		}
		let d = n;
		for (let n = 1; n < t; n++) d += ` ${e[n]}`;
		if (!a(d)) return i(d);
		let f = r(d);
		return u === void 0 && s.set(n, u = []), u.length >= Ts && u.shift(), u.push({
			a: e.slice(0, t),
			r: f
		}), ++l > Es && (l = 0, c = s, s = /* @__PURE__ */ new Map()), f;
	}, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = 0, m = "", h = "", g = "", _ = "";
	return {
		engine: e,
		cn: t,
		adapter: {
			parts: u,
			override: (e, t, n) => {
				let s = Ds(t), c = Ds(n);
				if (!s && !c) return e;
				if (!o) return i(Os(e, s, c));
				if (e === m && s === h && c === g) return _;
				let l = s ? c ? `${s}\0${c}` : s : c, u = d.get(e);
				u === void 0 && (u = f.get(e), u !== void 0 && d.set(e, u));
				let v = u === void 0 ? void 0 : u.get(l);
				if (v === void 0) {
					let t = Os(e, s, c);
					if (!a(t)) return i(t);
					v = r(t), u === void 0 && d.set(e, u = /* @__PURE__ */ new Map()), u.set(l, v), ++p > ws && (p = 0, f = d, d = /* @__PURE__ */ new Map());
				}
				return m = e, h = s, g = c, _ = v, v;
			}
		},
		reset() {
			s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = 0, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = 0, m = "", h = "", g = "", _ = "";
		}
	};
}, As = ks(vs, ys, _s);
Ss.onReset(() => {
	As.reset();
});
var js = (e) => {
	let t = e.twMergeConfig;
	return t != null && !Y(t);
}, Ms = (e, t) => {
	if (t === 0) return "";
	let n = e[0];
	for (let r = 1; r < t; r++) n += ` ${e[r]}`;
	return n;
}, Ns = {
	parts: Ms,
	override: (e, t, n) => qi(e, t, n)
}, Ps = (e) => {
	let t = (t) => t ? e(t) : "";
	return {
		parts: (e, n) => t(Ms(e, n)),
		override: (e, n, r) => t(qi(e, n, r))
	};
}, Fs = (e) => e.twMerge === !1 ? Ns : typeof e.twMerge == "function" ? Ps(e.twMerge) : js(e) ? null : As.adapter, Is = {};
Ri(Is, {
	isAny: () => $s,
	isAnyNonArbitrary: () => ac,
	isArbitraryFamilyName: () => dc,
	isArbitraryImage: () => pc,
	isArbitraryLength: () => cc,
	isArbitraryNumber: () => lc,
	isArbitraryPosition: () => fc,
	isArbitraryShadow: () => mc,
	isArbitrarySize: () => sc,
	isArbitraryValue: () => X,
	isArbitraryVariable: () => Z,
	isArbitraryVariableFamilyName: () => gc,
	isArbitraryVariableImage: () => yc,
	isArbitraryVariableLength: () => hc,
	isArbitraryVariablePosition: () => _c,
	isArbitraryVariableShadow: () => bc,
	isArbitraryVariableSize: () => vc,
	isArbitraryVariableWeight: () => xc,
	isArbitraryWeight: () => uc,
	isFraction: () => Js,
	isInteger: () => Xs,
	isNamedContainerQuery: () => oc,
	isNumber: () => Ys,
	isPercent: () => Zs,
	isTshirtSize: () => Qs
});
var Ls = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Rs = /^\((?:(\w[\w-]*):)?(.+)\)$/i, zs = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Bs = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Vs = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Hs = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Us = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Ws = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Gs = Number, Ks = Number.isNaN, qs = Number.isInteger, Js = (e) => zs.test(e), Ys = (e) => !!e && !Ks(Gs(e)), Xs = (e) => !!e && qs(Gs(e)), Zs = (e) => e.endsWith("%") && Ys(e.slice(0, -1)), Qs = (e) => Bs.test(e), $s = () => !0, ec = (e) => Vs.test(e) && !Hs.test(e), tc = (e) => !Ys(e), nc = () => !1, rc = (e) => Us.test(e), ic = (e) => Ws.test(e), ac = (e) => !X(e) && !Z(e), oc = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), sc = (e) => Sc(e, Ec, nc), X = (e) => Ls.test(e), cc = (e) => Sc(e, Dc, ec), lc = (e) => Sc(e, Oc, Ys), uc = (e) => Sc(e, Ac, Ys), dc = (e) => Sc(e, kc, tc), fc = (e) => Sc(e, wc, nc), pc = (e) => Sc(e, Tc, ic), mc = (e) => Sc(e, jc, rc), Z = (e) => Rs.test(e), hc = (e) => Cc(e, Dc), gc = (e) => Cc(e, kc), _c = (e) => Cc(e, wc), vc = (e) => Cc(e, Ec), yc = (e) => Cc(e, Tc), bc = (e) => Cc(e, jc, !0), xc = (e) => Cc(e, Ac, !0), Sc = (e, t, n) => {
	let r = Ls.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Cc = (e, t, n = !1) => {
	let r = Rs.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, wc = (e) => e === "position" || e === "percentage", Tc = (e) => e === "image" || e === "url", Ec = (e) => e === "length" || e === "size" || e === "bg-size", Dc = (e) => e === "length", Oc = (e) => e === "number", kc = (e) => e === "family-name", Ac = (e) => e === "number" || e === "weight", jc = (e) => e === "shadow", Mc = (e, t) => {
	let n = Object.keys(e);
	return n.length === 1 && n[0] === t && typeof e[t] == "string";
}, Nc = (e) => typeof e == "function" && e.isThemeGetter === !0, Pc = {
	isAny: 0,
	isAnyNonArbitrary: 1,
	isArbitraryValue: 2,
	isArbitraryVariable: 3,
	isFraction: 4,
	isNumber: 5,
	isInteger: 6,
	isPercent: 7,
	isTshirtSize: 8,
	isNamedContainerQuery: 9,
	isArbitraryLength: 10,
	isArbitraryNumber: 11,
	isArbitraryWeight: 12,
	isArbitraryFamilyName: 13,
	isArbitraryPosition: 14,
	isArbitrarySize: 15,
	isArbitraryImage: 16,
	isArbitraryShadow: 17,
	isArbitraryVariableLength: 18,
	isArbitraryVariableFamilyName: 19,
	isArbitraryVariablePosition: 20,
	isArbitraryVariableSize: 21,
	isArbitraryVariableImage: 22,
	isArbitraryVariableShadow: 23,
	isArbitraryVariableWeight: 24
}, Fc = 25, Ic = /* @__PURE__ */ new Map();
for (let e of Object.keys(Pc)) {
	let t = Is[e];
	typeof t == "function" && Ic.set(t, e);
}
var Lc = () => ({
	names: [],
	idByName: /* @__PURE__ */ new Map(),
	impls: {},
	fnName: /* @__PURE__ */ new Map(),
	classifierFns: /* @__PURE__ */ new Map()
}), Rc = (e, t, n) => {
	let r = e.idByName.get(t);
	return r === void 0 && (r = e.names.length, e.names.push(t), e.idByName.set(t, r), e.classifierFns.set(t, n)), r;
}, zc = (e, t) => {
	if (typeof t == "function") {
		let n = Ic.get(t);
		if (n !== void 0) return Rc(e, n, t);
		let r = e.fnName.get(t);
		return r === void 0 && (r = "$c" + e.fnName.size, e.fnName.set(t, r), e.impls[r] = t), Rc(e, r, t);
	}
	let n = t.$v, r = Is[n];
	if (Pc[n] === void 0 || !r) throw Error(`cn: unknown validator "${n}"`);
	return Rc(e, n, r);
}, Bc = () => ({
	nextPart: /* @__PURE__ */ new Map(),
	validators: null,
	classGroupId: -1,
	lit: []
}), Vc = (e, t) => e.theme[t] ?? [], Hc = (e, t, n) => {
	let r = Bc(), i = (e, t) => {
		for (let n of t.split("-")) {
			let t = e.nextPart.get(n);
			t || (t = Bc(), e.nextPart.set(n, t)), e = t;
		}
		return e;
	}, a = (n, r, o) => {
		if (typeof n == "string") {
			let e = n === "" ? r : i(r, n);
			e.classGroupId = o;
		} else if (typeof n == "function") {
			if (Nc(n)) {
				for (let t of n(e.theme)) a(t, r, o);
				return;
			}
			(r.validators ??= []).push({
				validatorId: zc(t, n),
				groupId: o
			});
		} else if (Mc(n, "$t")) for (let t of Vc(e, n.$t)) a(t, r, o);
		else if (Mc(n, "$v")) (r.validators ??= []).push({
			validatorId: zc(t, n),
			groupId: o
		});
		else for (let [e, t] of Object.entries(n)) {
			let n = i(r, e);
			for (let e of t) a(e, n, o);
		}
	};
	for (let [t, i] of Object.entries(e.classGroups)) {
		let e = n(t);
		for (let t of i) a(t, r, e);
	}
	return r;
}, Uc = (e) => {
	let t = Lc(), n = [], r = /* @__PURE__ */ new Map(), i = (e) => {
		let t = r.get(e);
		return t === void 0 && (t = n.length, n.push(e), r.set(e, t)), t;
	}, a = Hc(e, t, i), o = (e) => {
		if (e.validators) return !1;
		for (let t of e.nextPart.values()) if (!o(t)) return !1;
		return !0;
	}, s = (e, t, n) => {
		e.classGroupId >= 0 && n.push({
			tail: t,
			gid: e.classGroupId
		});
		for (let [r, i] of e.nextPart) s(i, t + "-" + r, n);
	}, c = (e) => {
		for (let [t, n] of [...e.nextPart]) o(n) ? (s(n, t, e.lit), e.nextPart.delete(t)) : c(n);
	};
	c(a);
	let l = [{
		edges: /* @__PURE__ */ new Map(),
		groupId: -1,
		vlist: -1
	}], u = () => (l.push({
		edges: /* @__PURE__ */ new Map(),
		groupId: -1,
		vlist: -1
	}), l.length - 1), d = [], f = /* @__PURE__ */ new Map(), p = (e) => {
		let t = e.map((e) => e.validatorId + ":" + e.groupId).join(","), n = f.get(t);
		return n === void 0 && (n = d.length, d.push(e.map((e) => [e.validatorId, e.groupId])), f.set(t, n)), n;
	}, m = (e, t) => {
		let n = e;
		for (let e = 0; e < t.length; e++) {
			let r = t.charCodeAt(e), i = l[n].edges.get(r);
			i === void 0 && (i = u(), l[n].edges.set(r, i)), n = i;
		}
		return n;
	}, h = [], g = (e, t, n) => {
		e.classGroupId >= 0 && (l[t].groupId = e.classGroupId), e.validators && (l[t].vlist = p(e.validators));
		for (let { tail: n, gid: r } of e.lit) h.push({
			anchor: t,
			tail: n,
			gid: r
		});
		for (let [r, i] of e.nextPart) {
			let e = t;
			if (!n) {
				let n = l[t].edges.get(45);
				n === void 0 && (n = u(), l[t].edges.set(45, n)), e = n;
			}
			let a = m(e, r);
			g(i, a, !1);
		}
	};
	g(a, 0, !0);
	let _ = new Set(h.map((e) => e.anchor)), v = (e) => l[e].groupId >= 0 || l[e].vlist >= 0 || _.has(e), y = /* @__PURE__ */ new Map(), b = [], x = (e) => {
		let t = b.length;
		y.set(e, t);
		let n = {
			edges: [],
			groupId: l[e].groupId,
			vlist: l[e].vlist
		};
		b.push(n);
		let r = [...l[e].edges.entries()].sort((e, t) => e[0] - t[0]);
		for (let [e, t] of r) {
			let r = String.fromCharCode(e), i = t;
			for (; l[i].edges.size === 1 && !v(i);) {
				let [[e, t]] = l[i].edges.entries();
				r += String.fromCharCode(e), i = t;
			}
			n.edges.push({
				label: r,
				oldTarget: i
			});
		}
		for (let e of n.edges) x(e.oldTarget);
		return t;
	};
	x(0);
	let S = b.length, C = 0;
	for (let e of b) C += e.edges.length;
	let w = new Int32Array(S), T = new Int32Array(C), E = "", D = new Int32Array(S), O = new Int32Array(S), k = [];
	{
		let e = 0;
		for (let t = 0; t < S; t++) {
			let n = b[t];
			w[t] = n.edges.length;
			for (let t of n.edges) T[e] = t.label.length, E += t.label, k.push(y.get(t.oldTarget)), e++;
			D[t] = n.groupId, O[t] = n.vlist;
		}
	}
	{
		let e = new Int32Array(S);
		for (let t = S - 1; t >= 0; t--) {
			let n = 1, r = t + 1;
			for (let i = 0; i < w[t]; i++) n += e[r], r += e[r];
			e[t] = n;
		}
		let t = 0;
		for (let n = 0; n < S; n++) {
			let r = n + 1;
			for (let i = 0; i < w[n]; i++) {
				if (r !== k[t]) throw Error(`cn compiler: edge target mismatch at ${t}`);
				r += e[r], t++;
			}
		}
	}
	for (let e of h) e.anchor = y.get(e.anchor);
	{
		let e = new Int32Array(d.length).fill(-1), t = [];
		for (let n = 0; n < S; n++) {
			let r = O[n];
			r >= 0 && (e[r] === -1 && (e[r] = t.length, t.push(d[r])), O[n] = e[r]);
		}
		d.length = 0, d.push(...t);
	}
	let A = 0;
	for (let e of d) A += e.length;
	let j = new Int32Array(A), M = new Int32Array(A);
	{
		let e = 0;
		for (let t of d) for (let [n, r] of t) j[e] = n, M[e] = r, e++;
	}
	h.sort((e, t) => e.anchor - t.anchor || e.gid - t.gid || (e.tail < t.tail ? -1 : 1));
	let N = [];
	for (let e of h) {
		let t = N[N.length - 1];
		t && t.anchor === e.anchor && t.gid === e.gid ? t.tails.push(e.tail) : N.push({
			anchor: e.anchor,
			gid: e.gid,
			tails: [e.tail],
			set: -1
		});
	}
	let P = /* @__PURE__ */ new Map(), ee = [];
	for (let e of N) {
		let t = e.tails.join(" "), n = P.get(t);
		n === void 0 && (n = ee.length, P.set(t, n), ee.push(e.tails)), e.set = n;
	}
	for (let e of ee.flat()) if (e.includes("|") || e.includes(" ")) throw Error("cn compiler: tail contains delimiter: " + e);
	let F = new Set(ee.flat()).size;
	N.sort((e, t) => e.anchor - t.anchor || e.set - t.set);
	for (let t of Object.values(e.conflictingClassGroups)) for (let e of t ?? []) i(e);
	for (let t of Object.values(e.conflictingClassGroupModifiers)) for (let e of t ?? []) i(e);
	for (let t of e.postfixLookupClassGroups ?? []) i(t);
	let I = n.length, L = new Int32Array(I).fill(-1), te = 0, ne = (e) => (L[e] === -1 && (L[e] = te++), L[e]);
	for (let e = 0; e < M.length; e++) M[e] = ne(M[e]);
	for (let e of N) e.gid = ne(e.gid);
	for (let e = 0; e < D.length; e++) D[e] >= 0 && (D[e] = ne(D[e]));
	for (let e = 0; e < I; e++) L[e] === -1 && (L[e] = te++);
	let re = Array(I);
	for (let e = 0; e < I; e++) re[L[e]] = n[e];
	let ie = [], ae = [], R = [], z = [], oe = [];
	for (let t = 0; t < I; t++) {
		let n = re[t], i = (e.conflictingClassGroups[n] ?? []).map((e) => L[r.get(e)]), a = (e.conflictingClassGroupModifiers[n] ?? []).map((e) => L[r.get(e)]);
		i.length && (ie.push(t), ae.push(i.length), R.push(...i));
		for (let e of a) z.push(t), oe.push(e);
	}
	let se = (e.postfixLookupClassGroups ?? []).map((e) => L[r.get(e)]), ce = [], B = new Int32Array(j.length);
	for (let e = 0; e < j.length; e++) {
		let n = t.names[j[e]], r = Pc[n];
		if (r !== void 0) B[e] = r;
		else {
			let t = ce.indexOf(n);
			t === -1 && (t = ce.length, ce.push(n)), B[e] = Fc + t;
		}
	}
	let V = /* @__PURE__ */ new Map(), le = [], ue = [], de = [];
	{
		let e = 0;
		for (let t of d) {
			let n = [];
			for (let r = 0; r < t.length; r++) n.push(B[e++]);
			let r = n.join(","), i = V.get(r);
			i === void 0 && (i = le.length, V.set(r, i), le.push(n.length), ue.push(...n)), de.push(i);
		}
	}
	let fe = {};
	for (let e of ce) fe[e] = t.classifierFns.get(e);
	return {
		G: I,
		customNames: ce,
		impls: fe,
		edgeCounts: w,
		edgeLabelLen: T,
		labelText: E,
		edgeTargetActual: k,
		nodeGroup: D,
		nodeVlist: O,
		nodeCount: S,
		totalEdges: C,
		patCounts: le,
		patOps: ue,
		listPat: de,
		vlistGroup: M,
		litEntries: h,
		sets: ee,
		attachments: N,
		uniqueTailCount: F,
		adjGid: ie,
		adjCnt: ae,
		adjTgt: R,
		patGid: z,
		patTgt: oe,
		postfixLookup: se,
		orderSensitiveModifiers: e.orderSensitiveModifiers.join(" "),
		prefix: e.prefix
	};
}, Wc = (e) => {
	let t = new Int32Array(e.length + 1);
	for (let n = 0; n < e.length; n++) t[n + 1] = t[n] + e[n];
	return t;
}, Gc = (e) => {
	let t = Uc(e), n = t.litEntries.length, r = new Int32Array(n), i = new Int32Array(n), a = new Int32Array(n), o = "", s = new Int32Array(t.uniqueTailCount * 2);
	{
		let e = /* @__PURE__ */ new Map(), n = 0, c = 0;
		for (let l of t.attachments) for (let u of t.sets[l.set]) {
			let t = e.get(u);
			t === void 0 && (t = n++, e.set(u, t), s[t * 2] = o.length, s[t * 2 + 1] = u.length, o += u), r[c] = l.anchor, i[c] = l.gid, a[c] = t, c++;
		}
	}
	return {
		tables: {
			GROUP_COUNT: t.G,
			edgeStart: Wc(t.edgeCounts),
			labelStart: Wc(t.edgeLabelLen),
			labelText: t.labelText,
			edgeTarget: Int32Array.from(t.edgeTargetActual),
			nodeGroup: t.nodeGroup,
			nodeVlist: t.nodeVlist,
			vlistPat: Wc(t.patCounts),
			vlistOps: Int32Array.from(t.patOps),
			vlistRef: Int32Array.from(t.listPat),
			vlistGroup: t.vlistGroup,
			litAnchor: r,
			litGroup: i,
			litPool: a,
			poolOffsets: s,
			poolText: o,
			adjGid: Int32Array.from(t.adjGid),
			adjStart: Wc(t.adjCnt),
			adjTgt: Int32Array.from(t.adjTgt),
			patGid: Int32Array.from(t.patGid),
			patTgt: Int32Array.from(t.patTgt),
			postfixLookupGroups: Int32Array.from(t.postfixLookup),
			customValidatorNames: t.customNames,
			orderSensitiveModifiers: t.orderSensitiveModifiers
		},
		validatorImpls: t.impls,
		prefix: t.prefix
	};
}, Kc = [], qc = (e) => {
	let t = (t) => t[e] || Kc;
	return t.isThemeGetter = !0, t;
}, Jc = () => {
	let e = qc("color"), t = qc("font"), n = qc("text"), r = qc("font-weight"), i = qc("tracking"), a = qc("leading"), o = qc("breakpoint"), s = qc("container"), c = qc("spacing"), l = qc("radius"), u = qc("shadow"), d = qc("inset-shadow"), f = qc("text-shadow"), p = qc("drop-shadow"), m = qc("blur"), h = qc("perspective"), g = qc("aspect"), _ = qc("ease"), v = qc("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		Z,
		X
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		Z,
		X,
		c
	], T = () => [
		Js,
		"full",
		"auto",
		...w()
	], E = () => [
		Xs,
		"none",
		"subgrid",
		Z,
		X
	], D = () => [
		"auto",
		{ span: [
			"full",
			Xs,
			Z,
			X
		] },
		Xs,
		Z,
		X
	], O = () => [
		Xs,
		"auto",
		Z,
		X
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		X
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		Js,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		Js,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ee = () => [
		Js,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		e,
		Z,
		X
	], I = () => [
		...b(),
		_c,
		fc,
		{ position: [Z, X] }
	], L = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], te = () => [
		"auto",
		"cover",
		"contain",
		vc,
		sc,
		{ size: [Z, X] }
	], ne = () => [
		Zs,
		hc,
		cc
	], re = () => [
		"",
		"none",
		"full",
		l,
		Z,
		X
	], ie = () => [
		"",
		Ys,
		hc,
		cc
	], ae = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], R = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], z = () => [
		Ys,
		Zs,
		_c,
		fc
	], oe = () => [
		"",
		"none",
		m,
		Z,
		X
	], se = () => [
		"none",
		Ys,
		Z,
		X
	], ce = () => [
		"none",
		Ys,
		Z,
		X
	], B = () => [
		Ys,
		Z,
		X
	], V = () => [
		Js,
		"full",
		...w()
	];
	return {
		cacheSize: 8192,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Qs],
			breakpoint: [Qs],
			color: [$s],
			container: [Qs],
			"drop-shadow": [Qs],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [ac],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Qs],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Qs],
			shadow: [Qs],
			spacing: ["px", Ys],
			text: [Qs],
			"text-shadow": [Qs],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Js,
				X,
				Z,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				Z,
				X
			] }],
			"container-named": [oc],
			columns: [{ columns: [
				Ys,
				X,
				Z,
				s
			] }, "columns-auto"],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			contain: [{ contain: [
				"none",
				"content",
				"strict",
				Z,
				X
			] }],
			"contain-size": [{ contain: ["size", "inline-size"] }],
			"contain-layout": ["contain-layout"],
			"contain-paint": ["contain-paint"],
			"contain-style": ["contain-style"],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Xs,
				"auto",
				Z,
				X
			] }],
			basis: [{ basis: [
				Js,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Ys,
				Js,
				"auto",
				"initial",
				"none",
				X
			] }],
			grow: [{ grow: [
				"",
				Ys,
				Z,
				X
			] }],
			shrink: [{ shrink: [
				"",
				Ys,
				Z,
				X
			] }],
			order: [{ order: [
				Xs,
				"first",
				"last",
				"none",
				Z,
				X
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }, { "auto-cols": [c] }],
			"auto-rows": [{ "auto-rows": k() }, { "auto-rows": [c] }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }, { inline: [s] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }, { "min-inline": [s] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }, { "max-inline": [s] }],
			"block-size": [{ block: ["auto", ...ee()] }],
			"min-block-size": [{ "min-block": ["auto", ...ee()] }],
			"max-block-size": [{ "max-block": ["none", ...ee()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...N()
			] }, "max-h-none"],
			"font-size": [{ text: [
				"base",
				n,
				hc,
				cc
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				xc,
				uc
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Zs,
				X
			] }],
			"font-family": [{ font: [
				gc,
				dc,
				t
			] }],
			"font-features": [{ "font-features": [X] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Z,
				X
			] }],
			"line-clamp": [{ "line-clamp": [
				Ys,
				"none",
				Z,
				lc
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				Z,
				X
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Z,
				X
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: F() }],
			"text-color": [{ text: F() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ae(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Ys,
				"from-font",
				"auto",
				Z,
				cc
			] }],
			"text-decoration-color": [{ decoration: F() }],
			"underline-offset": [{ "underline-offset": [
				Ys,
				"auto",
				Z,
				X
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Xs,
				Z,
				X
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				Z,
				X
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				Z,
				X
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: I() }],
			"bg-repeat": [{ bg: L() }],
			"bg-size": [{ bg: te() }],
			"bg-image": [
				{ bg: [
					"none",
					{
						linear: [
							{ to: [
								"t",
								"tr",
								"r",
								"br",
								"b",
								"bl",
								"l",
								"tl"
							] },
							Xs,
							Z,
							X
						],
						radial: [
							"",
							Z,
							X
						],
						conic: [
							Xs,
							Z,
							X
						]
					},
					yc,
					pc
				] },
				{ "bg-gradient-to": [
					"t",
					"tr",
					"r",
					"br",
					"b",
					"bl",
					"l",
					"tl"
				] },
				"bg-conic"
			],
			"bg-color": [{ bg: F() }],
			"gradient-from-pos": [{ from: ne() }],
			"gradient-via-pos": [{ via: ne() }],
			"gradient-to-pos": [{ to: ne() }],
			"gradient-from": [{ from: F() }],
			"gradient-via": [{ via: F() }],
			"gradient-to": [{ to: F() }],
			rounded: [{ rounded: re() }],
			"rounded-s": [{ "rounded-s": re() }],
			"rounded-e": [{ "rounded-e": re() }],
			"rounded-t": [{ "rounded-t": re() }],
			"rounded-r": [{ "rounded-r": re() }],
			"rounded-b": [{ "rounded-b": re() }],
			"rounded-l": [{ "rounded-l": re() }],
			"rounded-ss": [{ "rounded-ss": re() }],
			"rounded-se": [{ "rounded-se": re() }],
			"rounded-ee": [{ "rounded-ee": re() }],
			"rounded-es": [{ "rounded-es": re() }],
			"rounded-tl": [{ "rounded-tl": re() }],
			"rounded-tr": [{ "rounded-tr": re() }],
			"rounded-br": [{ "rounded-br": re() }],
			"rounded-bl": [{ "rounded-bl": re() }],
			"border-w": [{ border: ie() }],
			"border-w-x": [{ "border-x": ie() }],
			"border-w-y": [{ "border-y": ie() }],
			"border-w-s": [{ "border-s": ie() }],
			"border-w-e": [{ "border-e": ie() }],
			"border-w-bs": [{ "border-bs": ie() }],
			"border-w-be": [{ "border-be": ie() }],
			"border-w-t": [{ "border-t": ie() }],
			"border-w-r": [{ "border-r": ie() }],
			"border-w-b": [{ "border-b": ie() }],
			"border-w-l": [{ "border-l": ie() }],
			"divide-x": [{ "divide-x": ie() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": ie() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ae(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ae(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: F() }],
			"border-color-x": [{ "border-x": F() }],
			"border-color-y": [{ "border-y": F() }],
			"border-color-s": [{ "border-s": F() }],
			"border-color-e": [{ "border-e": F() }],
			"border-color-bs": [{ "border-bs": F() }],
			"border-color-be": [{ "border-be": F() }],
			"border-color-t": [{ "border-t": F() }],
			"border-color-r": [{ "border-r": F() }],
			"border-color-b": [{ "border-b": F() }],
			"border-color-l": [{ "border-l": F() }],
			"divide-color": [{ divide: F() }],
			"outline-style": [{ outline: [
				...ae(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Ys,
				Z,
				X
			] }],
			"outline-w": [{ outline: [
				"",
				Ys,
				hc,
				cc
			] }],
			"outline-color": [{ outline: F() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				bc,
				mc
			] }],
			"shadow-color": [{ shadow: F() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				bc,
				mc
			] }],
			"inset-shadow-color": [{ "inset-shadow": F() }],
			"ring-w": [{ ring: ie() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: F() }],
			"ring-offset-w": [{ "ring-offset": [Ys, cc] }],
			"ring-offset-color": [{ "ring-offset": F() }],
			"inset-ring-w": [{ "inset-ring": ie() }],
			"inset-ring-color": [{ "inset-ring": F() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				bc,
				mc
			] }],
			"text-shadow-color": [{ "text-shadow": F() }],
			opacity: [{ opacity: [
				Ys,
				Z,
				X
			] }],
			"mix-blend": [{ "mix-blend": [
				...R(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": R() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Ys] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": z() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": z() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": F() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": F() }],
			"mask-image-t-from-pos": [{ "mask-t-from": z() }],
			"mask-image-t-to-pos": [{ "mask-t-to": z() }],
			"mask-image-t-from-color": [{ "mask-t-from": F() }],
			"mask-image-t-to-color": [{ "mask-t-to": F() }],
			"mask-image-r-from-pos": [{ "mask-r-from": z() }],
			"mask-image-r-to-pos": [{ "mask-r-to": z() }],
			"mask-image-r-from-color": [{ "mask-r-from": F() }],
			"mask-image-r-to-color": [{ "mask-r-to": F() }],
			"mask-image-b-from-pos": [{ "mask-b-from": z() }],
			"mask-image-b-to-pos": [{ "mask-b-to": z() }],
			"mask-image-b-from-color": [{ "mask-b-from": F() }],
			"mask-image-b-to-color": [{ "mask-b-to": F() }],
			"mask-image-l-from-pos": [{ "mask-l-from": z() }],
			"mask-image-l-to-pos": [{ "mask-l-to": z() }],
			"mask-image-l-from-color": [{ "mask-l-from": F() }],
			"mask-image-l-to-color": [{ "mask-l-to": F() }],
			"mask-image-x-from-pos": [{ "mask-x-from": z() }],
			"mask-image-x-to-pos": [{ "mask-x-to": z() }],
			"mask-image-x-from-color": [{ "mask-x-from": F() }],
			"mask-image-x-to-color": [{ "mask-x-to": F() }],
			"mask-image-y-from-pos": [{ "mask-y-from": z() }],
			"mask-image-y-to-pos": [{ "mask-y-to": z() }],
			"mask-image-y-from-color": [{ "mask-y-from": F() }],
			"mask-image-y-to-color": [{ "mask-y-to": F() }],
			"mask-image-radial": [{ "mask-radial": [Z, X] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": z() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": z() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": F() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": F() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Ys] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": z() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": z() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": F() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": F() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: I() }],
			"mask-repeat": [{ mask: L() }],
			"mask-size": [{ mask: te() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Z,
				X
			] }],
			filter: [{ filter: [
				"",
				"none",
				Z,
				X
			] }],
			blur: [{ blur: oe() }],
			brightness: [{ brightness: [
				Ys,
				Z,
				X
			] }],
			contrast: [{ contrast: [
				Ys,
				Z,
				X
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				bc,
				mc
			] }],
			"drop-shadow-color": [{ "drop-shadow": F() }],
			grayscale: [{ grayscale: [
				"",
				Ys,
				Z,
				X
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Ys,
				Z,
				X
			] }],
			invert: [{ invert: [
				"",
				Ys,
				Z,
				X
			] }],
			saturate: [{ saturate: [
				Ys,
				Z,
				X
			] }],
			sepia: [{ sepia: [
				"",
				Ys,
				Z,
				X
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Z,
				X
			] }],
			"backdrop-blur": [{ "backdrop-blur": oe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Ys,
				Z,
				X
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Ys,
				Z,
				X
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Ys,
				Z,
				X
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Ys,
				Z,
				X
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Ys,
				Z,
				X
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Ys,
				Z,
				X
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Ys,
				Z,
				X
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Ys,
				Z,
				X
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				Z,
				X
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Ys,
				"initial",
				Z,
				X
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Z,
				X
			] }],
			delay: [{ delay: [
				Ys,
				Z,
				X
			] }],
			animate: [{ animate: [
				"none",
				v,
				Z,
				X
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Z,
				X
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: se() }],
			"rotate-x": [{ "rotate-x": se() }],
			"rotate-y": [{ "rotate-y": se() }],
			"rotate-z": [{ "rotate-z": se() }],
			scale: [{ scale: ce() }],
			"scale-x": [{ "scale-x": ce() }],
			"scale-y": [{ "scale-y": ce() }],
			"scale-z": [{ "scale-z": ce() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: B() }],
			"skew-x": [{ "skew-x": B() }],
			"skew-y": [{ "skew-y": B() }],
			transform: [{ transform: [
				Z,
				X,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: V() }],
			"translate-x": [{ "translate-x": V() }],
			"translate-y": [{ "translate-y": V() }],
			"translate-z": [{ "translate-z": V() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Xs,
				Z,
				X
			] }],
			accent: [{ accent: F() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: F() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				Z,
				X
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": F() }],
			"scrollbar-track-color": [{ "scrollbar-track": F() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				Z,
				X
			] }],
			fill: [{ fill: ["none", ...F()] }],
			"stroke-w": [{ stroke: [
				Ys,
				hc,
				cc,
				lc
			] }],
			stroke: [{ stroke: ["none", ...F()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			contain: [
				"contain-size",
				"contain-layout",
				"contain-paint",
				"contain-style"
			],
			"contain-size": ["contain"],
			"contain-layout": ["contain"],
			"contain-paint": ["contain"],
			"contain-style": ["contain"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
}, Yc = (e, t) => {
	let { extend: n = {}, override: r = {} } = t, i = n, a = t.cacheSize ?? i.cacheSize, o = t.prefix ?? i.prefix;
	return a !== void 0 && (e.cacheSize = a), o !== void 0 && (e.prefix = o), Zc(e.theme, r.theme), Zc(e.classGroups, r.classGroups), Zc(e.conflictingClassGroups, r.conflictingClassGroups), Zc(e.conflictingClassGroupModifiers, r.conflictingClassGroupModifiers), Xc(e, "postfixLookupClassGroups", r.postfixLookupClassGroups), Xc(e, "orderSensitiveModifiers", r.orderSensitiveModifiers), Qc(e.theme, n.theme), Qc(e.classGroups, n.classGroups), Qc(e.conflictingClassGroups, n.conflictingClassGroups), Qc(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), $c(e, n, "postfixLookupClassGroups"), $c(e, n, "orderSensitiveModifiers"), e;
}, Xc = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, Zc = (e, t) => {
	if (t) for (let n in t) Xc(e, n, t[n]);
}, Qc = (e, t) => {
	if (t) for (let n in t) $c(e, t, n);
}, $c = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, el = (e) => "classGroups" in e && "theme" in e && "conflictingClassGroups" in e, tl = (e) => typeof e == "function" ? e(Jc()) : el(e) ? e : Yc(Jc(), e), nl = (e) => {
	let t = tl(e), n = t.cacheSize ?? 8192, { tables: r, validatorImpls: i, prefix: a } = Gc(t);
	return {
		engine: Ao(r, i, {
			cacheSize: n,
			prefix: a
		}),
		cacheSize: n
	};
}, rl = /* @__PURE__ */ new WeakMap(), il = 1, al = (e) => {
	let t = rl.get(e);
	return t === void 0 && (t = il++, rl.set(e, t)), t;
}, ol = (e, t) => {
	if (e === null) return "null";
	switch (typeof e) {
		case "string": return JSON.stringify(e);
		case "number": return String(e);
		case "boolean": return e ? "true" : "false";
		case "bigint": return `${e}n`;
		case "undefined": return "undefined";
		case "function": return `fn#${al(e)}`;
		case "symbol": throw TypeError("symbol");
		default: {
			let n = e;
			if (t.has(n)) throw TypeError("cycle");
			t.add(n);
			let r;
			if (Array.isArray(n)) {
				r = "[";
				for (let e = 0; e < n.length; e++) r += `${ol(n[e], t)},`;
				r += "]";
			} else {
				let e = n, i = Object.keys(e).sort();
				r = "{";
				for (let n = 0; n < i.length; n++) {
					let a = i[n];
					e[a] !== void 0 && (r += `${JSON.stringify(a)}:${ol(e[a], t)},`);
				}
				r += "}";
			}
			return t.delete(n), r;
		}
	}
}, sl = (e) => {
	try {
		return ol(e, /* @__PURE__ */ new Set());
	} catch {
		return null;
	}
}, cl = (e) => {
	if (Y(e)) return;
	let t = e, n = { ...t.extend ?? {} };
	for (let e of [
		"theme",
		"classGroups",
		"conflictingClassGroups",
		"conflictingClassGroupModifiers",
		"postfixLookupClassGroups",
		"orderSensitiveModifiers"
	]) t[e] !== void 0 && n[e] === void 0 && (n[e] = t[e]);
	let r = {};
	if (t.cacheSize !== void 0 && (r.cacheSize = t.cacheSize), t.prefix !== void 0 && (r.prefix = t.prefix), Object.keys(n).length > 0 && (r.extend = n), t.override != null && !Y(t.override) && (r.override = t.override), Object.keys(r).length !== 0) return r;
}, ll = /* @__PURE__ */ new WeakMap(), ul = /* @__PURE__ */ new Map(), dl = (e) => {
	let { engine: t, cacheSize: n } = nl(e);
	return ks(t, Ro(t.mergeString, t), n);
}, fl = (e) => {
	let t = ll.get(e);
	if (t !== void 0) return t;
	let n = sl(e);
	if (n !== null && (t = ul.get(n), t !== void 0)) return ll.set(e, t), t;
	if (typeof e == "function") t = dl(e);
	else {
		let n = cl(e);
		t = n === void 0 ? As : dl(n);
	}
	return ll.set(e, t), n !== null && ul.set(n, t), t;
};
Ss.onReset(() => {
	ll = /* @__PURE__ */ new WeakMap(), ul = /* @__PURE__ */ new Map();
});
var pl = (e) => Fs(e) ?? fl(e.twMergeConfig).adapter, ml = (e) => fl(e).engine.merge, hl = wo(pl, bs);
hl.tv;
var gl = hl.createTV, _l = { extend: {
	theme: {
		text: [
			"body",
			"control",
			"label",
			"title"
		],
		ease: [
			"standard",
			"move",
			"exit",
			"spring"
		],
		shadow: [
			"raised",
			"field",
			"button",
			"button-lifted",
			...[
				"primary",
				"quiet",
				"danger"
			].flatMap((e) => [
				`button-${e}`,
				`button-${e}-lifted`,
				`button-${e}-bevel`
			]),
			"floating",
			"overlay",
			"invalid"
		]
	},
	classGroups: { duration: [{ duration: [
		"fast",
		"base",
		"slow"
	] }] }
} }, vl = gl({ twMergeConfig: _l }), yl = ml(_l), bl = vl({
	base: "outline-offset-2 outline-ink forced-colors:outline-[Highlight] data-[show-focus]:outline-2",
	variants: { isFocusVisible: {
		false: "outline-0",
		true: "outline-2"
	} }
});
function xl(e, t) {
	return Ue(e, (e) => yl(t, e));
}
// ../ui/lib/Field.js
var Q = pe(), Sl = vl({ slots: {
	label: "w-fit cursor-default font-(family-name:--typeface-body) text-control font-(--field-label-font-weight) text-ink in-data-required:after:ms-0.5 in-data-required:after:text-muted in-data-required:after:content-['*'_/_'']",
	description: "font-(family-name:--typeface-body) text-control text-muted",
	error: "font-(family-name:--typeface-body) text-label text-danger"
} }), Cl = Sl(), wl = "flex flex-col gap-1", Tl = "in-data-readonly:bg-transparent in-data-readonly:shadow-[0_0_0_.5px_var(--edge)]";
function El(e) {
	return (0, Q.jsx)(et, {
		...e,
		className: Cl.label({ className: e.className })
	});
}
function Dl(e) {
	return (0, Q.jsx)(Ni, {
		...e,
		slot: "description",
		className: Cl.description({ className: e.className })
	});
}
function Ol(e) {
	return (0, Q.jsx)(Fi, {
		...e,
		className: xl(e.className, Cl.error())
	});
}
vl({
	slots: {
		base: "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5",
		label: "min-w-0 truncate",
		value: "font-(family-name:--typeface-body) text-control whitespace-nowrap text-muted tabular-nums",
		track: "relative h-(--progress-bar-height) overflow-hidden rounded-full bg-bleed/12 inset-shadow-well",
		fill: "h-full rounded-full bg-(--progress-bar-fill,var(--color-ink)) transition-[width] duration-fast ease-standard motion-reduce:transition-none"
	},
	variants: {
		hasLabel: {
			true: { track: "col-span-full" },
			false: { value: "font-(family-name:--typeface-body) text-label" }
		},
		isIndeterminate: { true: {
			track: "rtl:-scale-x-100",
			fill: "w-2/5 animate-indeterminate motion-reduce:w-full motion-reduce:animate-pulse motion-reduce:bg-ink/32"
		} }
	}
});
var kl = vl({
	slots: {
		base: "inline-flex shrink-0",
		svg: "size-full -rotate-90 fill-none stroke-current stroke-2",
		track: "opacity-16",
		fill: "transition-[stroke-dashoffset] duration-fast ease-standard motion-reduce:transition-none"
	},
	variants: {
		size: {
			medium: { base: "size-4" },
			large: {
				base: "size-8",
				svg: "stroke-[1.5]"
			}
		},
		isIndeterminate: { true: { svg: "animate-spin motion-reduce:[animation-duration:3s]" } }
	},
	defaultVariants: { size: "medium" }
}), Al = 6.5;
function jl({ size: e, ...t }) {
	return (0, Q.jsx)(Ut, {
		...t,
		className: Ue(t.className, (t, { isIndeterminate: n }) => kl({
			size: e,
			isIndeterminate: n
		}).base({ className: t })),
		children: ({ percentage: t = 0, isIndeterminate: n }) => {
			let r = kl({
				size: e,
				isIndeterminate: n
			});
			return (0, Q.jsxs)("svg", {
				"aria-hidden": "true",
				viewBox: "0 0 16 16",
				className: r.svg(),
				children: [(0, Q.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: Al,
					className: r.track()
				}), (n || t > 0) && (0, Q.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: Al,
					pathLength: 100,
					strokeDasharray: "100",
					strokeDashoffset: n ? 75 : 100 - t,
					strokeLinecap: "round",
					className: r.fill()
				})]
			});
		}
	});
}
// ../ui/lib/Button.js
var Ml = vl({
	extend: bl,
	base: [
		"relative z-0 [--tray:0px] inline-flex shrink-0 cursor-default items-center justify-center rounded-(--button-radius) font-(family-name:--typeface-body) text-control font-(--button-font-weight) [--shadow-raised-color:var(--button-shadow)] transition-[background-color,box-shadow,opacity] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonBorder] motion-reduce:transition-none",
		"*:transition-[scale] *:duration-fast *:ease-standard motion-reduce:*:transition-none",
		"before:absolute before:inset-px before:-z-1 before:rounded-[calc(var(--button-radius)-1px)] before:transition-[background-color,box-shadow] before:duration-fast before:ease-standard motion-reduce:before:transition-none"
	],
	variants: {
		variant: {
			primary: [
				"text-(color:--button-primary-text,var(--color-on-primary))",
				"[--fill:var(--button-primary-fill,var(--color-primary))] [--tray:var(--button-primary-tray,0px)]",
				"[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_c_calc(h-16))]",
				"shadow-button-primary before:shadow-button-primary-bevel"
			],
			secondary: "bg-[light-dark(var(--color-raised),var(--color-surface))] text-ink shadow-button [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),transparent)] [--fine-edge:light-dark(transparent,var(--dark-edge))] before:bg-[light-dark(var(--color-raised),var(--color-surface))]",
			quiet: [
				"text-(color:--button-quiet-text,var(--color-on-quiet))",
				"[--fill:var(--button-quiet-fill,var(--color-quiet))] [--tray:var(--button-quiet-tray,0px)]",
				"[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_calc(c*0.84)_h)]",
				"shadow-button-quiet before:shadow-button-quiet-bevel"
			],
			danger: [
				"text-(color:--button-danger-text,var(--color-on-danger-fill))",
				"[--fill:var(--button-danger-fill,var(--color-danger-fill))] [--tray:var(--button-danger-tray,0px)]",
				"[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_c_h)]",
				"shadow-button-danger before:shadow-button-danger-bevel",
				"[--top-line-strength:var(--button-danger-top-line-dark-strength)] [--bottom-line-strength:var(--button-danger-bottom-line-dark-strength)]"
			],
			outline: "text-ink shadow-[0_0_0_1px_var(--edge)] [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),color-mix(in_oklab,var(--bleed)_8%,transparent))]",
			ghost: "text-ink"
		},
		shape: {
			rounded: "",
			full: "rounded-full before:rounded-full"
		},
		size: {
			medium: "px-[calc(var(--button-padding-x)+var(--tray))] py-[calc(var(--button-padding-y)+var(--tray))]",
			small: "px-[calc(var(--button-small-padding-x)+var(--tray))] py-[calc(var(--button-small-padding-y)+var(--tray))]"
		},
		isHovered: { true: "" },
		isPressed: { true: "*:scale-(--button-press-scale)" },
		isDisabled: { true: "text-muted forced-colors:border-[GrayText] forced-colors:text-[GrayText]" }
	},
	compoundVariants: [
		{
			variant: [
				"primary",
				"quiet",
				"danger"
			],
			class: [
				"[--contact:light-dark(color-mix(in_oklab,var(--shadow-raised-color)_var(--button-filled-contact),transparent),transparent)] [--close:light-dark(transparent,var(--shadow-raised-color))]",
				"[--edge:light-dark(var(--rim),transparent)]",
				"before:inset-(--tray) before:rounded-[inherit]",
				"[--fill-bottom:light-dark(oklch(from_var(--fill)_calc(l_-_var(--button-filled-depth))_calc(c*var(--button-filled-depth-chroma))_h),var(--fill))]",
				"before:bg-linear-to-b before:from-[color-mix(in_oklab,var(--fill),white_var(--button-filled-light))] before:to-(color:--fill-bottom)",
				"[--bevel:color-mix(in_oklab,var(--fill),white_var(--button-filled-bevel))] [--bevel-line:light-dark(var(--bevel),transparent)]",
				"[--highlight:light-dark(oklch(from_var(--bevel)_calc(l_+_var(--button-filled-highlight))_calc(c*var(--button-filled-highlight-chroma))_h),transparent)] [--highlight-bottom:color-mix(in_oklab,var(--highlight)_var(--button-filled-highlight-bottom),transparent)]",
				"[--rim-shade:light-dark(var(--rim),color-mix(in_oklab,var(--rim)_var(--button-filled-shade-dark),transparent))] [--rim-deep:light-dark(transparent,var(--rim))]",
				"[--top-line:light-dark(transparent,color-mix(in_oklab,color-mix(in_oklab,var(--fill),white_var(--button-filled-top-line-dark))_var(--top-line-strength,100%),transparent))]",
				"[--bottom-line:light-dark(transparent,color-mix(in_oklab,color-mix(in_oklab,var(--fill),white_var(--button-filled-bottom-line-dark))_var(--bottom-line-strength,var(--button-filled-bottom-line-dark-strength)),transparent))]"
			]
		},
		{
			variant: [
				"primary",
				"quiet",
				"danger"
			],
			shape: "rounded",
			class: "rounded-[calc(var(--button-radius)+var(--tray))] before:rounded-(--button-radius)"
		},
		{
			variant: [
				"primary",
				"quiet",
				"danger"
			],
			isHovered: !0,
			class: ["before:from-[color-mix(in_oklab,var(--fill),white_calc(var(--button-filled-hover-light)+var(--button-filled-light)))]", "before:to-[color-mix(in_oklab,var(--fill),white_var(--button-filled-hover-light))]"]
		},
		{
			variant: "primary",
			isHovered: !0,
			class: "shadow-button-primary-lifted"
		},
		{
			variant: "quiet",
			isHovered: !0,
			class: "shadow-button-quiet-lifted"
		},
		{
			variant: "danger",
			isHovered: !0,
			class: "shadow-button-danger-lifted"
		},
		{
			variant: "secondary",
			isHovered: !0,
			class: "shadow-button-lifted bg-linear-to-r from-bleed/4 to-bleed/4 before:bg-linear-to-r before:from-bleed/4 before:to-bleed/4"
		},
		{
			variant: ["outline", "ghost"],
			isHovered: !0,
			class: "bg-bleed/4"
		},
		{
			variant: [
				"primary",
				"secondary",
				"quiet",
				"danger"
			],
			isPressed: !0,
			class: "[--shadow-raised-color:transparent]"
		},
		{
			variant: [
				"primary",
				"quiet",
				"danger"
			],
			isPressed: !0,
			class: "before:from-(color:--fill) before:to-(color:--fill) before:shadow-none"
		},
		{
			variant: [
				"primary",
				"secondary",
				"quiet",
				"danger"
			],
			isDisabled: !0,
			class: "bg-bleed/12 shadow-none before:content-none"
		}
	],
	defaultVariants: {
		variant: "primary",
		shape: "rounded",
		size: "medium"
	}
}), Nl = "px-[round(1em*4/13,1px)]", Pl = "inline-flex items-center gap-[round(1em*4/13,1px)] [&>svg]:my-[calc((1lh-1rem)/2)]", Fl = "opacity-0", Il = "absolute inset-0 m-auto", Ll = (e) => typeof e == "string" || Array.isArray(e) && e.some((e) => typeof e == "string");
function Rl({ variant: e, shape: t, size: n, start: r, end: i, ...a }) {
	return (0, Q.jsx)(ki, {
		...a,
		className: Ue(a.className, (r, i) => Ml({
			...i,
			variant: e,
			shape: t,
			size: n,
			className: r
		})),
		children: Ue(a.children, (e, { isPending: t }) => (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsxs)("span", {
			className: t ? `${Pl} ${Fl}` : Pl,
			children: [
				r,
				Ll(e) ? (0, Q.jsx)("span", {
					className: Nl,
					children: e
				}) : e,
				i
			]
		}), t && (0, Q.jsx)(jl, {
			"aria-label": "Pending",
			isIndeterminate: !0,
			className: Il
		})] }))
	});
}
// ../ui/lib/glyphs.js
var zl = "size-4 shrink-0 fill-none stroke-current stroke-[1.5]", Bl = ({ className: e = zl }) => (0, Q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Q.jsx)("path", {
		d: "m3.5 8.5 3 3 6-7",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), Vl = ({ className: e = zl }) => (0, Q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Q.jsx)("path", {
		d: "M4 8h8",
		strokeLinecap: "round"
	})
}), Hl = ({ className: e = zl }) => (0, Q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Q.jsx)("path", {
		d: "M8 4v8M4 8h8",
		strokeLinecap: "round"
	})
}), Ul = ({ className: e = zl }) => (0, Q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Q.jsx)("path", {
		d: "m4 6 4 4 4-4",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), Wl = ({ className: e = zl }) => (0, Q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Q.jsx)("path", {
		d: "m6 4 4 4-4 4",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), Gl = class {
	constructor(e) {
		this.value = null, this.level = 0, this.hasChildNodes = !1, this.rendered = null, this.textValue = "", this["aria-label"] = void 0, this.index = 0, this.parentKey = null, this.prevKey = null, this.nextKey = null, this.firstChildKey = null, this.lastChildKey = null, this.props = {}, this.colSpan = null, this.colIndex = null, this.type = this.constructor.type, this.key = e;
	}
	get childNodes() {
		throw Error("childNodes is not supported");
	}
	clone() {
		let e = new this.constructor(this.key);
		return e.value = this.value, e.level = this.level, e.hasChildNodes = this.hasChildNodes, e.rendered = this.rendered, e.textValue = this.textValue, e["aria-label"] = this["aria-label"], e.index = this.index, e.parentKey = this.parentKey, e.prevKey = this.prevKey, e.nextKey = this.nextKey, e.firstChildKey = this.firstChildKey, e.lastChildKey = this.lastChildKey, e.props = this.props, e.render = this.render, e.colSpan = this.colSpan, e.colIndex = this.colIndex, e;
	}
	filter(e, t, n) {
		let r = this.clone();
		return t.addDescendants(r, e), r;
	}
}, Kl = class extends Gl {
	filter(e, t, n) {
		let [r, i] = Xl(e, t, this.firstChildKey, n), a = this.clone();
		return a.firstChildKey = r, a.lastChildKey = i, a;
	}
};
(class extends Gl {
	static {
		this.type = "header";
	}
});
var ql = class extends Gl {
	static {
		this.type = "loader";
	}
}, Jl = class extends Kl {
	static {
		this.type = "item";
	}
	filter(e, t, n) {
		if (n(this.textValue, this)) {
			let n = this.clone();
			return t.addDescendants(n, e), n;
		}
		return null;
	}
};
(class extends Kl {
	static {
		this.type = "section";
	}
	filter(e, t, n) {
		let r = super.filter(e, t, n);
		if (r && r.lastChildKey !== null) {
			let t = e.getItem(r.lastChildKey);
			if (t && t.type !== "header") return r;
		}
		return null;
	}
});
var Yl = class {
	get size() {
		return this.itemCount;
	}
	getKeys() {
		return this.keyMap.keys();
	}
	*[Symbol.iterator]() {
		let e = this.firstKey == null ? void 0 : this.keyMap.get(this.firstKey);
		for (; e;) yield e, e = e.nextKey == null ? void 0 : this.keyMap.get(e.nextKey);
	}
	getChildren(e) {
		let t = this.keyMap;
		return { *[Symbol.iterator]() {
			let n = t.get(e), r = n?.firstChildKey == null ? null : t.get(n.firstChildKey);
			for (; r;) yield r, r = r.nextKey == null ? void 0 : t.get(r.nextKey);
		} };
	}
	getKeyBefore(e) {
		let t = this.keyMap.get(e);
		if (!t) return null;
		if (t.prevKey != null) {
			for (t = this.keyMap.get(t.prevKey); t && t.type !== "item" && t.lastChildKey != null;) t = this.keyMap.get(t.lastChildKey);
			return t?.key ?? null;
		}
		return t.parentKey;
	}
	getKeyAfter(e) {
		let t = this.keyMap.get(e);
		if (!t) return null;
		if (t.type !== "item" && t.firstChildKey != null) return t.firstChildKey;
		for (; t;) {
			if (t.nextKey != null) return t.nextKey;
			if (t.parentKey != null) t = this.keyMap.get(t.parentKey);
			else return null;
		}
		return null;
	}
	getFirstKey() {
		return this.firstKey;
	}
	getLastKey() {
		let e = this.lastKey == null ? null : this.keyMap.get(this.lastKey);
		for (; e?.lastChildKey != null;) e = this.keyMap.get(e.lastChildKey);
		return e?.key ?? null;
	}
	getItem(e) {
		return this.keyMap.get(e) ?? null;
	}
	at() {
		throw Error("Not implemented");
	}
	clone() {
		let e = this.constructor, t = new e();
		return t.keyMap = new Map(this.keyMap), t.firstKey = this.firstKey, t.lastKey = this.lastKey, t.itemCount = this.itemCount, t;
	}
	addNode(e) {
		if (this.frozen) throw Error("Cannot add a node to a frozen collection");
		e.type === "item" && this.keyMap.get(e.key) == null && this.itemCount++, this.keyMap.set(e.key, e);
	}
	addDescendants(e, t) {
		this.addNode(e);
		let n = t.getChildren(e.key);
		for (let e of n) this.addDescendants(e, t);
	}
	removeNode(e) {
		if (this.frozen) throw Error("Cannot remove a node to a frozen collection");
		let t = this.keyMap.get(e);
		t != null && t.type === "item" && this.itemCount--, this.keyMap.delete(e);
	}
	commit(e, t, n = !1) {
		if (this.frozen) throw Error("Cannot commit a frozen collection");
		this.firstKey = e, this.lastKey = t, this.frozen = !n;
	}
	filter(e) {
		let t = new this.constructor(), [n, r] = Xl(this, t, this.firstKey, e);
		return t?.commit(n, r), t;
	}
	constructor() {
		this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.frozen = !1, this.itemCount = 0;
	}
};
function Xl(e, t, n, r) {
	if (n == null) return [null, null];
	let i = null, a = null, o = e.getItem(n);
	for (; o != null;) {
		let n = o.filter(e, t, r);
		n != null && (n.nextKey = null, a && (n.prevKey = a.key, a.nextKey = n.key), i ??= n, t.addNode(n), a = n), o = o.nextKey == null ? null : e.getItem(o.nextKey);
	}
	if (a && a.type === "separator") {
		let e = a.prevKey;
		t.removeNode(a.key), e == null ? a = null : (a = t.getItem(e), a.nextKey = null);
	}
	return [i?.key ?? null, a?.key ?? null];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/collections/Document.mjs
var Zl = class {
	constructor(e) {
		this._firstChild = null, this._lastChild = null, this._previousSibling = null, this._nextSibling = null, this._parentNode = null, this._minInvalidChildIndex = null, this.ownerDocument = e;
	}
	*[Symbol.iterator]() {
		let e = this.firstChild;
		for (; e;) yield e, e = e.nextSibling;
	}
	get firstChild() {
		return this._firstChild;
	}
	set firstChild(e) {
		this._firstChild = e, this.ownerDocument.markDirty(this);
	}
	get lastChild() {
		return this._lastChild;
	}
	set lastChild(e) {
		this._lastChild = e, this.ownerDocument.markDirty(this);
	}
	get previousSibling() {
		return this._previousSibling;
	}
	set previousSibling(e) {
		this._previousSibling = e, this.ownerDocument.markDirty(this);
	}
	get nextSibling() {
		return this._nextSibling;
	}
	set nextSibling(e) {
		this._nextSibling = e, this.ownerDocument.markDirty(this);
	}
	get parentNode() {
		return this._parentNode;
	}
	set parentNode(e) {
		this._parentNode = e, this.ownerDocument.markDirty(this);
	}
	get isConnected() {
		return this.parentNode?.isConnected || !1;
	}
	invalidateChildIndices(e) {
		(this._minInvalidChildIndex == null || !this._minInvalidChildIndex.isConnected || e.index < this._minInvalidChildIndex.index) && (this._minInvalidChildIndex = e, this.ownerDocument.markDirty(this));
	}
	updateChildIndices() {
		let e = this._minInvalidChildIndex;
		for (; e;) e.index = e.previousSibling ? e.previousSibling.index + 1 : 0, e = e.nextSibling;
		this._minInvalidChildIndex = null;
	}
	appendChild(e) {
		e.parentNode && e.parentNode.removeChild(e), this.firstChild ??= e, this.lastChild ? (this.lastChild.nextSibling = e, e.index = this.lastChild.index + 1, e.previousSibling = this.lastChild) : (e.previousSibling = null, e.index = 0), e.parentNode = this, e.nextSibling = null, this.lastChild = e, this.ownerDocument.markDirty(this), this.isConnected && this.ownerDocument.queueUpdate();
	}
	insertBefore(e, t) {
		if (t == null) return this.appendChild(e);
		e.parentNode && e.parentNode.removeChild(e), e.nextSibling = t, e.previousSibling = t.previousSibling, e.index = t.index - 1, this.firstChild === t ? this.firstChild = e : t.previousSibling && (t.previousSibling.nextSibling = e), t.previousSibling = e, e.parentNode = t.parentNode, this.invalidateChildIndices(e), this.isConnected && this.ownerDocument.queueUpdate();
	}
	removeChild(e) {
		e.parentNode === this && (this._minInvalidChildIndex === e && (this._minInvalidChildIndex = null), e.nextSibling && (this.invalidateChildIndices(e.nextSibling), e.nextSibling.previousSibling = e.previousSibling), e.previousSibling && (e.previousSibling.nextSibling = e.nextSibling), this.firstChild === e && (this.firstChild = e.nextSibling), this.lastChild === e && (this.lastChild = e.previousSibling), e.parentNode = null, e.nextSibling = null, e.previousSibling = null, e.index = 0, this.ownerDocument.markDirty(e), this.isConnected && this.ownerDocument.queueUpdate());
	}
	addEventListener() {}
	removeEventListener() {}
	get previousVisibleSibling() {
		let e = this.previousSibling;
		for (; e && e.isHidden;) e = e.previousSibling;
		return e;
	}
	get nextVisibleSibling() {
		let e = this.nextSibling;
		for (; e && e.isHidden;) e = e.nextSibling;
		return e;
	}
	get firstVisibleChild() {
		let e = this.firstChild;
		for (; e && e.isHidden;) e = e.nextSibling;
		return e;
	}
	get lastVisibleChild() {
		let e = this.lastChild;
		for (; e && e.isHidden;) e = e.previousSibling;
		return e;
	}
}, Ql = class e extends Zl {
	constructor(e, t) {
		super(t), this.nodeType = 8, this.isMutated = !0, this._index = 0, this.isHidden = !1, this.node = null;
	}
	get index() {
		return this._index;
	}
	set index(e) {
		this._index = e, this.ownerDocument.markDirty(this);
	}
	get level() {
		return this.parentNode instanceof e ? this.parentNode.level + +(this.parentNode.node?.type === "item") : 0;
	}
	getMutableNode() {
		return this.node == null ? null : (this.isMutated ||= (this.node = this.node.clone(), !0), this.ownerDocument.markDirty(this), this.node);
	}
	updateNode() {
		let t = this.nextVisibleSibling, n = this.getMutableNode();
		if (n != null && (n.index = this.index, n.level = this.level, n.parentKey = this.parentNode instanceof e ? this.parentNode.node?.key ?? null : null, n.prevKey = this.previousVisibleSibling?.node?.key ?? null, n.nextKey = t?.node?.key ?? null, n.hasChildNodes = !!this.firstChild, n.firstChildKey = this.firstVisibleChild?.node?.key ?? null, n.lastChildKey = this.lastVisibleChild?.node?.key ?? null, (n.colSpan != null || n.colIndex != null) && t)) {
			let e = (n.colIndex ?? n.index) + (n.colSpan ?? 1);
			if (t.node != null && e !== t.node.colIndex) {
				let n = t.getMutableNode();
				n.colIndex = e;
			}
		}
	}
	setProps(e, t, n, r, i) {
		let a, { value: o, textValue: s, id: c, ...l } = e;
		if (this.node == null ? (a = new n(c ?? `react-aria-${++this.ownerDocument.nodeId}`), this.node = a) : a = this.getMutableNode(), l.ref = t, a.props = l, a.rendered = r, a.render = i, a.value = o, e["aria-label"] && (a["aria-label"] = e["aria-label"]), a.textValue = s || (typeof l.children == "string" ? l.children : "") || e["aria-label"] || "", c != null && c !== a.key) throw Error("Cannot change the id of an item");
		l.colSpan != null && (a.colSpan = l.colSpan), this.isConnected && this.ownerDocument.queueUpdate();
	}
	get style() {
		let e = this;
		return {
			get display() {
				return e.isHidden ? "none" : "";
			},
			set display(t) {
				let n = t === "none";
				if (e.isHidden !== n) {
					(e.parentNode?.firstVisibleChild === e || e.parentNode?.lastVisibleChild === e) && e.ownerDocument.markDirty(e.parentNode);
					let t = e.previousVisibleSibling, r = e.nextVisibleSibling;
					t && e.ownerDocument.markDirty(t), r && e.ownerDocument.markDirty(r), e.isHidden = n, e.ownerDocument.markDirty(e);
				}
			}
		};
	}
	hasAttribute() {}
	setAttribute() {}
	setAttributeNS() {}
	removeAttribute() {}
}, $l = class extends Zl {
	constructor(e) {
		super(null), this.nodeType = 11, this.ownerDocument = this, this.dirtyNodes = /* @__PURE__ */ new Set(), this.isSSR = !1, this.nodeId = 0, this.nodesByProps = /* @__PURE__ */ new WeakMap(), this.keyOwners = /* @__PURE__ */ new Map(), this.nextCollection = null, this.subscriptions = /* @__PURE__ */ new Set(), this.queuedRender = !1, this.inSubscription = !1, this.collection = e, this.nextCollection = e;
	}
	get isConnected() {
		return !0;
	}
	createElement(e) {
		return new Ql(e, this);
	}
	getMutableCollection() {
		return this.nextCollection ||= this.collection.clone(), this.nextCollection;
	}
	markDirty(e) {
		this.dirtyNodes.add(e);
	}
	addNode(e) {
		if (e.isHidden || e.node == null) return;
		let t = this.getMutableCollection();
		if (!t.getItem(e.node.key)) for (let t of e) this.addNode(t);
		t.addNode(e.node);
	}
	removeNode(e) {
		for (let t of e) this.removeNode(t);
		e.node && this.getMutableCollection().removeNode(e.node.key);
	}
	getCollection() {
		return this.inSubscription || (this.queuedRender = !1, this.updateCollection()), this.collection;
	}
	updateCollection() {
		for (let e of this.dirtyNodes) e instanceof Ql && (!e.isConnected || e.isHidden) ? this.removeNode(e) : e.updateChildIndices();
		for (let e of this.dirtyNodes) e instanceof Ql ? (e.isConnected && !e.isHidden && (e.updateNode(), this.addNode(e)), e.node && this.dirtyNodes.delete(e), e.isMutated = !1) : this.dirtyNodes.delete(e);
		this.nextCollection && (this.nextCollection.commit(this.firstVisibleChild?.node?.key ?? null, this.lastVisibleChild?.node?.key ?? null, this.isSSR), this.isSSR || (this.collection = this.nextCollection, this.nextCollection = null));
	}
	queueUpdate() {
		if (!(this.dirtyNodes.size === 0 || this.queuedRender)) {
			this.queuedRender = !0, this.inSubscription = !0, this.isSSR || (this.collection = this.collection.clone());
			for (let e of this.subscriptions) e();
			this.inSubscription = !1;
		}
	}
	subscribe(e) {
		return this.subscriptions.add(e), this.queuedRender && e(), () => this.subscriptions.delete(e);
	}
	resetAfterSSR() {
		this.isSSR && (this.isSSR = !1, this.firstChild = null, this.lastChild = null, this.nodeId = 0, this.keyOwners.clear());
	}
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/collections/useCachedChildren.mjs
function eu(e) {
	let { children: t, items: n, idScope: r, addIdAndValue: i, dependencies: a = [] } = e, o = (0, R.useMemo)(() => void 0, [t]), s = (0, R.useMemo)(() => /* @__PURE__ */ new WeakMap(), [...a, o]);
	return (0, R.useMemo)(() => {
		if (n && typeof t == "function") {
			let e = [];
			for (let a of n) {
				let n = tu(a) ? a : null, o = n ? s.get(n) : null;
				if (!o) {
					o = t(a);
					let c = o.props.id ?? a?.key ?? a?.id;
					r != null && o.props.id == null && c != null && (c = r + ":" + c);
					let l = c ?? e.length;
					o = (0, R.cloneElement)(o, i ? {
						key: l,
						id: c,
						value: a
					} : { key: l }), n && s.set(n, o);
				}
				e.push(o);
			}
			return e;
		}
		if (typeof t != "function") return t;
	}, [
		t,
		n,
		s,
		r,
		i
	]);
}
function tu(e) {
	switch (typeof e) {
		case "object": return e != null;
		case "function":
		case "symbol": return !0;
		default: return !1;
	}
}
// ../../node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var nu = /* @__PURE__ */ d(((e) => {
	var t = ie();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function u(e, t) {
		return t();
	}
	var d = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? u : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
})), ru = (/* @__PURE__ */ d(((e, t) => {
	t.exports = nu();
})))(), iu = /*#__PURE__*/ (0, R.createContext)(!1), au = /*#__PURE__*/ (0, R.createContext)(null);
function ou(e) {
	if ((0, R.useContext)(au)) return e.content;
	let { collection: t, document: n } = uu(e.createCollection);
	return /*#__PURE__*/ R.createElement(R.Fragment, null, /*#__PURE__*/ R.createElement(Xe, null, /*#__PURE__*/ R.createElement(au.Provider, { value: n }, e.content)), /*#__PURE__*/ R.createElement(su, {
		render: e.children,
		collection: t
	}));
}
function su({ collection: e, render: t }) {
	return t(e);
}
function cu(e, t, n) {
	let r = Ee(), i = (0, R.useRef)(r);
	i.current = r;
	let a = (0, R.useCallback)(() => i.current ? n() : t(), [t, n]);
	return (0, ru.useSyncExternalStore)(e, a);
}
var lu = typeof R.useSyncExternalStore == "function" ? R.useSyncExternalStore : cu;
function uu(e) {
	let [t] = (0, R.useState)(() => new $l(e?.() || new Yl()));
	return {
		collection: lu((0, R.useCallback)((e) => t.subscribe(e), [t]), (0, R.useCallback)(() => {
			let e = t.getCollection();
			return t.isSSR && t.resetAfterSSR(), e;
		}, [t]), (0, R.useCallback)(() => (t.isSSR = !0, t.getCollection()), [t])),
		document: t
	};
}
var du = /*#__PURE__*/ (0, R.createContext)(null);
function fu(e) {
	return class extends Gl {
		static {
			this.type = e;
		}
	};
}
function pu(e, t, n, r, i, a) {
	typeof e == "string" && (e = fu(e));
	let o = (0, R.useCallback)((i) => {
		i?.setProps(t, n, e, r, a);
	}, [
		t,
		n,
		r,
		a,
		e
	]), s = (0, R.useContext)(du);
	if (s) {
		let o = s.ownerDocument.nodesByProps.get(t);
		return o || (o = s.ownerDocument.createElement(e.type), o.setProps(t, n, e, r, a), s.appendChild(o), s.ownerDocument.updateCollection(), s.ownerDocument.nodesByProps.set(t, o)), i ? /*#__PURE__*/ R.createElement(du.Provider, { value: o }, i) : null;
	}
	return /*#__PURE__*/ R.createElement(e.type, { ref: o }, i);
}
function mu(e, t) {
	let n = ({ node: e }) => t(e.props, e.props.ref, e), r = (0, R.forwardRef)((r, i) => {
		let a = (0, R.useContext)(Vr);
		if (!(0, R.useContext)(iu)) {
			if (t.length >= 3) throw Error(t.name + " cannot be rendered outside a collection.");
			return t(r, i);
		}
		return pu(e, r, i, "children" in r ? r.children : null, null, (e) => /*#__PURE__*/ R.createElement(Vr.Provider, { value: a }, /*#__PURE__*/ R.createElement(n, { node: e })));
	});
	return r.displayName = t.name, r;
}
function hu(e) {
	return eu({
		...e,
		addIdAndValue: !0
	});
}
var gu = /*#__PURE__*/ (0, R.createContext)(null);
function _u(e) {
	let t = (0, R.useContext)(gu), n = (t?.dependencies || []).concat(e.dependencies), r = e.idScope ?? t?.idScope, i = hu({
		...e,
		idScope: r,
		dependencies: n
	});
	return (0, R.useContext)(au) && (i = /*#__PURE__*/ R.createElement(vu, null, i)), t = (0, R.useMemo)(() => ({
		dependencies: n,
		idScope: r
	}), [r, ...n]), /*#__PURE__*/ R.createElement(gu.Provider, { value: t }, i);
}
function vu({ children: e }) {
	let t = (0, R.useContext)(au), n = (0, R.useMemo)(() => /*#__PURE__*/ R.createElement(au.Provider, { value: null }, /*#__PURE__*/ R.createElement(iu.Provider, { value: !0 }, e)), [e]);
	return Ee() ? /*#__PURE__*/ R.createElement(du.Provider, { value: t }, n) : /*#__PURE__*/ (0, ai.createPortal)(n, t);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Collection.mjs
var yu = /*#__PURE__*/ (0, R.createContext)(null), bu = {
	CollectionRoot({ collection: e, renderDropIndicator: t }) {
		return xu(e, null, t);
	},
	CollectionBranch({ collection: e, parent: t, renderDropIndicator: n }) {
		return xu(e, t, n);
	}
};
function xu(e, t, n) {
	return eu({
		items: t ? e.getChildren(t.key) : e,
		dependencies: [n],
		children(t) {
			if (t.type === "content") return /*#__PURE__*/ R.createElement(R.Fragment, null);
			let r = t.render(t);
			return !n || t.type !== "item" ? r : /*#__PURE__*/ R.createElement(R.Fragment, null, n({
				type: "item",
				key: t.key,
				dropPosition: "before"
			}), r, Su(e, t, n));
		}
	});
}
function Su(e, t, n) {
	let r = t.key, i = e.getKeyAfter(r), a = i == null ? null : e.getItem(i);
	for (; a != null && a.type !== "item";) i = e.getKeyAfter(a.key), a = i == null ? null : e.getItem(i);
	let o = t.nextKey == null ? null : e.getItem(t.nextKey);
	for (; o != null && o.type !== "item";) o = o.nextKey == null ? null : e.getItem(o.nextKey);
	let s = [];
	if (o == null) {
		let r = t;
		for (; r?.type === "item" && (!a || r.parentKey !== a.parentKey && a.level < r.level);) {
			let t = n({
				type: "item",
				key: r.key,
				dropPosition: "after"
			});
			/*#__PURE__*/ (0, R.isValidElement)(t) && s.push(/*#__PURE__*/ (0, R.cloneElement)(t, { key: `${r.key}-after` })), r = r.parentKey == null ? null : e.getItem(r.parentKey);
		}
	}
	return s;
}
var Cu = /*#__PURE__*/ (0, R.createContext)(bu);
function wu(e) {
	return (0, R.useMemo)(() => e == null ? null : /* @__PURE__ */ new Set([e]), [e]);
}
// ../../node_modules/.pnpm/@internationalized+string@3.2.10/node_modules/@internationalized/string/dist/private/LocalizedStringDictionary.mjs
var Tu = Symbol.for("react-aria.i18n.locale"), Eu = Symbol.for("react-aria.i18n.strings"), Du = void 0, Ou = class e {
	constructor(e, t = "en-US") {
		this.strings = Object.fromEntries(Object.entries(e).filter(([, e]) => e)), this.defaultLocale = t;
	}
	getStringForLocale(e, t) {
		let n = this.getStringsForLocale(t)[e];
		if (!n) throw Error(`Could not find intl message ${e} in ${t} locale`);
		return n;
	}
	getStringsForLocale(e) {
		let t = this.strings[e];
		return t || (t = ku(e, this.strings, this.defaultLocale), this.strings[e] = t), t;
	}
	static getGlobalDictionaryForPackage(t) {
		if (typeof window > "u") return null;
		let n = window[Tu];
		if (Du === void 0) {
			let t = window[Eu];
			if (!t) return null;
			Du = {};
			for (let r in t) Du[r] = new e({ [n]: t[r] }, n);
		}
		let r = Du?.[t];
		if (!r) throw Error(`Strings for package "${t}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`);
		return r;
	}
};
function ku(e, t, n = "en-US") {
	if (t[e]) return t[e];
	let r = Au(e), i = ju(e);
	if (i && t[`${r}-${i}`]) return t[`${r}-${i}`];
	if (t[r]) return t[r];
	for (let e in t) if (e.startsWith(r + "-")) return t[e];
	return t[n];
}
function Au(e) {
	return Intl.Locale ? new Intl.Locale(e).language : e.split("-")[0];
}
function ju(e) {
	if (Intl.Locale) return new Intl.Locale(e).script;
}
// ../../node_modules/.pnpm/@internationalized+string@3.2.10/node_modules/@internationalized/string/dist/private/LocalizedStringFormatter.mjs
var Mu = /* @__PURE__ */ new Map(), Nu = /* @__PURE__ */ new Map(), Pu = class {
	constructor(e, t) {
		this.locale = e, this.strings = t;
	}
	format(e, t) {
		let n = this.strings.getStringForLocale(e, this.locale);
		return typeof n == "function" ? n(t, this) : n;
	}
	plural(e, t, n = "cardinal") {
		let r = t["=" + e];
		if (r) return typeof r == "function" ? r() : r;
		let i = this.locale + ":" + n, a = Mu.get(i);
		return a || (a = new Intl.PluralRules(this.locale, { type: n }), Mu.set(i, a)), r = t[a.select(e)] || t.other, typeof r == "function" ? r() : r;
	}
	number(e) {
		let t = Nu.get(this.locale);
		return t || (t = new Intl.NumberFormat(this.locale), Nu.set(this.locale, t)), t.format(e);
	}
	select(e, t) {
		let n = e[t] || e.other;
		return typeof n == "function" ? n() : n;
	}
}, Fu = /* @__PURE__ */ new WeakMap();
function Iu(e) {
	let t = Fu.get(e);
	return t || (t = new Ou(e), Fu.set(e, t)), t;
}
function Lu(e, t) {
	return t && Ou.getGlobalDictionaryForPackage(t) || Iu(e);
}
function Ru(e, t) {
	let { locale: n } = yt(), r = Lu(e, t);
	return (0, R.useMemo)(() => new Pu(n, r), [n, r]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/constants.mjs
var zu = "react-aria-clear-focus", Bu = "react-aria-focus";
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/virtualFocus.mjs
function Vu(e) {
	let t = Wu(Xt(e));
	t !== e && (t && Hu(t, e), e && Uu(e, t));
}
function Hu(e, t) {
	e.dispatchEvent(new FocusEvent("blur", { relatedTarget: t })), e.dispatchEvent(new FocusEvent("focusout", {
		bubbles: !0,
		relatedTarget: t
	}));
}
function Uu(e, t) {
	e.dispatchEvent(new FocusEvent("focus", { relatedTarget: t })), e.dispatchEvent(new FocusEvent("focusin", {
		bubbles: !0,
		relatedTarget: t
	}));
}
function Wu(e) {
	let t = cn(e), n = t?.getAttribute("aria-activedescendant");
	return n && e.getElementById(n) || t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/keyboard.mjs
var Gu = 100, Ku = 600, $ = {
	isOpen: !1,
	screenWidth: 0,
	screenHeight: 0,
	screenAngle: 0,
	screenTimeout: 0,
	startTimeStamp: 0,
	endTimeStamp: 0,
	resizeTimeStamp: 0,
	resizeTimeout: 0
}, qu = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function Ju() {
	let e = Number(window.visualViewport?.width ?? window.innerWidth), t = Number(window.visualViewport?.height ?? window.innerHeight), n = Number(window.visualViewport?.scale ?? 1);
	return {
		width: e * n,
		height: t * n,
		angle: window.screen.orientation?.angle ?? 0
	};
}
function Yu(e) {
	$.resizeTimeStamp <= e.timeStamp + 50 && ($.resizeTimeStamp = e.timeStamp + 150, window.clearTimeout($.resizeTimeout), $.resizeTimeout = window.setTimeout(Xu, 150));
}
function Xu() {
	let e = Xr("viewport");
	if (In() && e?.includes("overlays-content")) return;
	let t = performance.now(), n = Ju(), r = t - $.startTimeStamp, i = $.screenHeight - n.height, a = $.screenAngle - n.angle;
	Math.abs(a) % 180 && $.screenWidth - n.height < Gu && ($.screenWidth = n.width, $.screenHeight = n.height, $.screenAngle = n.angle, i = 0), r > Ku && (window.clearTimeout($.screenTimeout), $.screenTimeout = window.setTimeout(() => {
		let e = td(document.hasFocus() ? cn() : null), t = Ju();
		Math.abs($.screenAngle - t.angle) % 180 || $.isOpen && e || ($.screenWidth = t.width, $.screenHeight = t.height, $.screenAngle = t.angle, $.isOpen = !1);
	}, Ku)), r <= Ku && i >= Gu && ($.endTimeStamp = t), $.isOpen = i >= Gu;
}
function Zu() {
	let e = Ju(), t = $.screenAngle - e.angle;
	if (Math.abs(t) % 180 && !$.isOpen) {
		let e = $.screenWidth;
		$.screenWidth = $.screenHeight, $.screenHeight = e;
	}
	$.isOpen || ($.screenAngle = e.angle);
}
function Qu(e) {
	let t = td(J(e)), n = performance.now(), r = Ju(), i = $.screenHeight - r.height;
	i < Gu && t && ($.screenWidth = r.width, $.screenHeight = r.height, $.screenAngle = r.angle, $.startTimeStamp = n), t && window.clearTimeout($.screenTimeout), i >= Gu && t && ($.endTimeStamp = n);
}
function $u() {
	let e = Ju();
	nn(window.visualViewport, "resize", Pn() ? Xu : Yu), nn(window.screen.orientation, "change", Zu), nn(window, "focus", Qu, {
		capture: !0,
		passive: !0
	}), $.screenWidth = e.width, $.screenHeight = e.height, $.screenAngle = e.angle;
}
typeof document < "u" && (document.readyState === "loading" ? nn(document, "DOMContentLoaded", $u) : $u());
function ed() {
	let e = Xr("viewport");
	return In() && e?.includes("overlays-content") ? !1 : $.isOpen ? !0 : $.startTimeStamp ? $.endTimeStamp >= $.startTimeStamp ? !0 : performance.now() - $.startTimeStamp <= Ku ? $.endTimeStamp > 0 || window.navigator.maxTouchPoints > 0 : !1 : window.navigator.maxTouchPoints > 0;
}
function td(e) {
	if (!(e instanceof Element) || !vn(e)) return !1;
	let t = e instanceof HTMLTextAreaElement, n = e instanceof HTMLElement && e.isContentEditable, r = e instanceof HTMLInputElement && !qu.has(e.type);
	return t || n || r;
}
function nd(e) {
	return kn() ? e.metaKey : e.ctrlKey;
}
function rd() {
	return $.isOpen;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useEvent.mjs
function id(e, t, n, r) {
	let i = ti(n), a = n == null;
	(0, R.useEffect)(() => {
		if (!(a || e.current == null)) return nn(e.current, t, i, r);
	}, [
		e,
		t,
		r,
		a
	]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/useControlledState.mjs
var ad = R.useInsertionEffect ?? R.useLayoutEffect;
function od(e, t, n) {
	let [r, i] = (0, R.useState)(e || t), a = (0, R.useRef)(r), o = (0, R.useRef)(e !== void 0), s = e !== void 0;
	(0, R.useEffect)(() => {
		o.current, o.current = s;
	}, [s]);
	let c = s ? e : r;
	ad(() => {
		a.current = c;
	});
	let [, l] = (0, R.useReducer)(() => ({}), {});
	return [c, (0, R.useCallback)((e, ...t) => {
		let r = typeof e == "function" ? e(a.current) : e;
		Object.is(a.current, r) || (a.current = r, i(r), l(), n?.(r, ...t));
	}, [n])];
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Autocomplete.mjs
var sd = /*#__PURE__*/ (0, R.createContext)(null), cd = /*#__PURE__*/ (0, R.createContext)(null), ld = /*#__PURE__*/ (0, R.createContext)({}), ud = /*#__PURE__*/ (0, R.createContext)({}), dd = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	return [e, t] = W(e, t, ud), /*#__PURE__*/ R.createElement(G.kbd, {
		dir: "ltr",
		...e,
		ref: t
	});
}), fd = /*#__PURE__*/ (0, R.createContext)({ placement: "bottom" }), pd = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, fd);
	let n = e.placement, r = {
		position: "absolute",
		transform: n === "top" || n === "bottom" ? "translateX(-50%)" : "translateY(-50%)"
	};
	n != null && (r[n] = "100%");
	let i = He({
		...e,
		defaultClassName: "react-aria-OverlayArrow",
		values: { placement: n }
	});
	i.style && Object.keys(i.style).forEach((e) => i.style[e] === void 0 && delete i.style[e]);
	let a = K(e);
	return /*#__PURE__*/ R.createElement(G.div, {
		...a,
		...i,
		style: {
			...r,
			...i.style
		},
		ref: t,
		"data-placement": n
	});
}), md = class {
	constructor(e, t, n, r) {
		this._walkerStack = [], this._currentSetFor = /* @__PURE__ */ new Set(), this._acceptNode = (e) => {
			if (e.nodeType === Node.ELEMENT_NODE) {
				let t = e.shadowRoot;
				if (t) {
					let e = this._doc.createTreeWalker(t, this.whatToShow, { acceptNode: this._acceptNode });
					return this._walkerStack.unshift(e), NodeFilter.FILTER_ACCEPT;
				}
				if (typeof this.filter == "function") return this.filter(e);
				if (this.filter?.acceptNode) return this.filter.acceptNode(e);
				if (this.filter === null) return NodeFilter.FILTER_ACCEPT;
			}
			return NodeFilter.FILTER_SKIP;
		}, this._doc = e, this.root = t, this.filter = r ?? null, this.whatToShow = n ?? NodeFilter.SHOW_ALL, this._currentNode = t, this._walkerStack.unshift(e.createTreeWalker(t, n, this._acceptNode));
		let i = t.shadowRoot;
		if (i) {
			let e = this._doc.createTreeWalker(i, this.whatToShow, { acceptNode: this._acceptNode });
			this._walkerStack.unshift(e);
		}
	}
	get currentNode() {
		return this._currentNode;
	}
	set currentNode(e) {
		if (!q(this.root, e)) throw Error("Cannot set currentNode to a node that is not contained by the root node.");
		let t = [], n = e, r = e;
		for (this._currentNode = e; n && n !== this.root;) if (n.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
			let e = n, i = this._doc.createTreeWalker(e, this.whatToShow, { acceptNode: this._acceptNode });
			t.push(i), i.currentNode = r, this._currentSetFor.add(i), n = r = e.host;
		} else n = n.parentNode;
		let i = this._doc.createTreeWalker(this.root, this.whatToShow, { acceptNode: this._acceptNode });
		t.push(i), i.currentNode = r, this._currentSetFor.add(i), this._walkerStack = t;
	}
	get doc() {
		return this._doc;
	}
	firstChild() {
		let e = this.currentNode, t = this.nextNode();
		return q(e, t) ? (t && (this.currentNode = t), t) : (this.currentNode = e, null);
	}
	lastChild() {
		let e = this._walkerStack[0].lastChild();
		return e && (this.currentNode = e), e;
	}
	nextNode() {
		let e = this._walkerStack[0].nextNode();
		if (e) {
			if (e.shadowRoot) {
				let t;
				if (typeof this.filter == "function" ? t = this.filter(e) : this.filter?.acceptNode && (t = this.filter.acceptNode(e)), t === NodeFilter.FILTER_ACCEPT) return this.currentNode = e, e;
				let n = this.nextNode();
				return n && (this.currentNode = n), n;
			}
			return e && (this.currentNode = e), e;
		}
		if (this._walkerStack.length > 1) {
			this._walkerStack.shift();
			let e = this.nextNode();
			return e && (this.currentNode = e), e;
		}
		return null;
	}
	previousNode() {
		let e = this._walkerStack[0];
		if (e.currentNode === e.root) {
			if (this._currentSetFor.has(e)) {
				if (this._currentSetFor.delete(e), this._walkerStack.length > 1) {
					this._walkerStack.shift();
					let e = this.previousNode();
					return e && (this.currentNode = e), e;
				}
				return null;
			}
			return null;
		}
		let t = e.previousNode();
		if (t) {
			if (t.shadowRoot) {
				let e;
				if (typeof this.filter == "function" ? e = this.filter(t) : this.filter?.acceptNode && (e = this.filter.acceptNode(t)), e === NodeFilter.FILTER_ACCEPT) return t && (this.currentNode = t), t;
				let n = this.lastChild();
				return n && (this.currentNode = n), n;
			}
			return t && (this.currentNode = t), t;
		}
		if (this._walkerStack.length > 1) {
			this._walkerStack.shift();
			let e = this.previousNode();
			return e && (this.currentNode = e), e;
		}
		return null;
	}
	nextSibling() {
		return null;
	}
	previousSibling() {
		return null;
	}
	parentNode() {
		return null;
	}
};
function hd(e, t, n, r) {
	return sn() ? new md(e, t, n, r) : e.createTreeWalker(t, n, r);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/ariaHideOutside.mjs
var gd = typeof HTMLElement < "u" && "inert" in HTMLElement.prototype;
function _d(e) {
	return e.dataset.liveAnnouncer === "true" || e.dataset.reactAriaTopLayer !== void 0;
}
var vd = /* @__PURE__ */ new WeakMap(), yd = [];
function bd(e, t) {
	let n = Zt(e?.[0]), r = t instanceof n.Element ? { root: t } : t, i = r?.root ?? document.body, a = r?.shouldUseInert && gd, o = new Set(e), s = /* @__PURE__ */ new Set(), c = (e) => a && e instanceof n.HTMLElement ? e.inert : e.getAttribute("aria-hidden") === "true", l = (e, t) => {
		a && e instanceof n.HTMLElement ? e.inert = t : t ? e.setAttribute("aria-hidden", "true") : (e.removeAttribute("aria-hidden"), e instanceof n.HTMLElement && (e.inert = !1));
	}, u = /* @__PURE__ */ new Set();
	if (sn()) {
		let t = i.getRootNode();
		for (let n of e) {
			let e = n.getRootNode();
			for (; tn(e) && e !== t;) u.add(e), e = e.host.getRootNode();
		}
	}
	let d = (e) => {
		for (let t of e.querySelectorAll("[data-live-announcer], [data-react-aria-top-layer]")) o.add(t);
		let t = (e) => {
			if (s.has(e) || o.has(e) || e.parentElement && s.has(e.parentElement) && e.parentElement.getAttribute("role") !== "row") return NodeFilter.FILTER_REJECT;
			for (let t of o) if (q(e, t)) return NodeFilter.FILTER_SKIP;
			return NodeFilter.FILTER_ACCEPT;
		}, n = hd(Xt(e), e, NodeFilter.SHOW_ELEMENT, { acceptNode: t }), r = t(e);
		if (r === NodeFilter.FILTER_ACCEPT && f(e), r !== NodeFilter.FILTER_REJECT) {
			let e = n.nextNode();
			for (; e != null;) f(e), e = n.nextNode();
		}
	}, f = (e) => {
		let t = vd.get(e) ?? 0;
		c(e) && t === 0 || (t === 0 && l(e, !0), s.add(e), vd.set(e, t + 1));
	};
	yd.length && yd[yd.length - 1].disconnect(), d(i);
	let p = new MutationObserver((e) => {
		for (let t of e) if (t.type === "childList") {
			if (t.target.isConnected && ![...o, ...s].some((e) => q(e, t.target))) for (let e of t.addedNodes) (e instanceof HTMLElement || e instanceof SVGElement) && _d(e) ? o.add(e) : e instanceof Element && d(e);
			if (sn()) {
				for (let e of u) if (!e.isConnected) {
					p.disconnect();
					break;
				}
			}
		}
	});
	p.observe(i, {
		childList: !0,
		subtree: !0
	});
	let m = /* @__PURE__ */ new Set();
	if (sn()) for (let e of u) {
		let t = new MutationObserver((e) => {
			for (let t of e) if (t.type === "childList") {
				if (t.target.isConnected && ![...o, ...s].some((e) => q(e, t.target))) for (let e of t.addedNodes) (e instanceof HTMLElement || e instanceof SVGElement) && _d(e) ? o.add(e) : e instanceof Element && d(e);
				if (sn()) {
					for (let e of u) if (!e.isConnected) {
						p.disconnect();
						break;
					}
				}
			}
		});
		t.observe(e, {
			childList: !0,
			subtree: !0
		}), m.add(t);
	}
	let h = {
		visibleNodes: o,
		hiddenNodes: s,
		observe() {
			p.observe(i, {
				childList: !0,
				subtree: !0
			});
		},
		disconnect() {
			p.disconnect();
		}
	};
	return yd.push(h), () => {
		if (p.disconnect(), sn()) for (let e of m) e.disconnect();
		for (let e of s) {
			let t = vd.get(e);
			t != null && (t === 1 ? (l(e, !1), vd.delete(e)) : vd.set(e, t - 1));
		}
		h === yd[yd.length - 1] ? (yd.pop(), yd.length && yd[yd.length - 1].observe()) : yd.splice(yd.indexOf(h), 1);
	};
}
function xd(e) {
	let t = yd[yd.length - 1];
	if (t && !t.visibleNodes.has(e)) return t.visibleNodes.add(e), () => {
		t.visibleNodes.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/calculatePosition.mjs
var Sd = {
	top: "top",
	bottom: "top",
	left: "left",
	right: "left"
}, Cd = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, wd = {
	top: "left",
	left: "top"
}, Td = {
	top: "height",
	left: "width"
}, Ed = {
	width: "totalWidth",
	height: "totalHeight"
}, Dd = {}, Od = () => typeof document < "u" ? window.visualViewport : null;
function kd(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = {}, l = (t?.scale ?? 1) > 1;
	if (e.tagName === "BODY" || e.tagName === "HTML") {
		let l = document.documentElement;
		i = l.clientWidth, a = l.clientHeight, n = t?.width ?? i, r = t?.height ?? a, c.top = l.scrollTop || e.scrollTop, c.left = l.scrollLeft || e.scrollLeft, t && (o = Math.max(0, t.pageTop - (c.top ?? 0)), s = Math.max(0, t.pageLeft - (c.left ?? 0)));
	} else ({width: n, height: r, top: o, left: s} = Bd(e, !1)), c.top = e.scrollTop, c.left = e.scrollLeft, i = n, a = r;
	return Pn() && (e.tagName === "BODY" || e.tagName === "HTML") && l && (c.top = 0, c.left = 0, o = t?.pageTop ?? 0, s = t?.pageLeft ?? 0), {
		width: n,
		height: r,
		totalWidth: i,
		totalHeight: a,
		scroll: c,
		top: o,
		left: s
	};
}
function Ad(e) {
	return {
		top: e.scrollTop,
		left: e.scrollLeft,
		width: e.scrollWidth,
		height: e.scrollHeight
	};
}
function jd(e, t, n, r, i, a, o) {
	let s = i.scroll[e] ?? 0, c = r[Td[e]], l = o[e] + r.scroll[Sd[e]] + a, u = o[e] + r.scroll[Sd[e]] + c - a, d = t - s + r.scroll[Sd[e]] + o[e] - r[Sd[e]], f = t - s + n + r.scroll[Sd[e]] + o[e] - r[Sd[e]];
	return d < l ? l - d : f > u ? Math.max(u - f, l - d) : 0;
}
function Md(e) {
	let t = window.getComputedStyle(e);
	return {
		top: parseInt(t.marginTop, 10) || 0,
		bottom: parseInt(t.marginBottom, 10) || 0,
		left: parseInt(t.marginLeft, 10) || 0,
		right: parseInt(t.marginRight, 10) || 0
	};
}
function Nd(e) {
	if (Dd[e]) return Dd[e];
	let [t, n] = e.split(" "), r = Sd[t] || "right", i = wd[r];
	Sd[n] || (n = "center");
	let a = Td[r], o = Td[i];
	return Dd[e] = {
		placement: t,
		crossPlacement: n,
		axis: r,
		crossAxis: i,
		size: a,
		crossSize: o
	}, Dd[e];
}
function Pd(e, t, n, r, i, a, o, s, c, l, u) {
	let { placement: d, crossPlacement: f, axis: p, crossAxis: m, size: h, crossSize: g } = r, _ = {};
	_[m] = e[m] ?? 0, f === "center" ? _[m] += ((e[g] ?? 0) - (n[g] ?? 0)) / 2 : f !== m && (_[m] += (e[g] ?? 0) - (n[g] ?? 0)), _[m] += a;
	let v = e[m] - n[g] + c + l, y = e[m] + e[g] - c - l;
	if (_[m] = Rt(_[m], v, y), d === p) {
		let t = s ? u[h] : u[Ed[h]];
		_[Cd[p]] = Math.floor(t - e[p] + i);
	} else _[p] = Math.floor(e[p] + e[h] + i);
	return _;
}
function Fd(e, t, n, r, i, a, o, s, c, l, u) {
	let d = (e.top == null ? c[Ed.height] - (e.bottom ?? 0) - o : e.top) - (c.scroll.top ?? 0), f = l ? n.top : 0, p = {
		top: Math.max(t.top + f, (u?.offsetTop ?? t.top) + f),
		bottom: Math.min(t.top + t.height + f, (u?.offsetTop ?? 0) + (u?.height ?? 0))
	};
	return s === "top" ? Math.max(0, d + o - p.top - ((i.top ?? 0) + (i.bottom ?? 0) + a)) : Math.max(0, p.bottom - d - ((i.top ?? 0) + (i.bottom ?? 0) + a));
}
function Id(e, t, n, r, i, a, o, s) {
	let { placement: c, axis: l, size: u } = a;
	return c === l ? Math.max(0, n[l] - (o.scroll[l] ?? 0) - (e[l] + (s ? t[l] : 0)) - (r[l] ?? 0) - r[Cd[l]] - i) : Math.max(0, e[u] + e[l] + (s ? t[l] : 0) - n[l] - n[u] + (o.scroll[l] ?? 0) - (r[l] ?? 0) - r[Cd[l]] - i);
}
function Ld(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _) {
	let v = Nd(e), { size: y, crossAxis: b, crossSize: x, placement: S, crossPlacement: C } = v, w = Pd(t, s, n, v, u, d, l, f, m, h, c), T = u, E = Id(s, l, t, i, a + u, v, c, g);
	if (o && n[y] > E) {
		let e = Nd(`${Cd[S]} ${C}`), r = Pd(t, s, n, e, u, d, l, f, m, h, c);
		Id(s, l, t, i, a + u, e, c, g) > E && (v = e, w = r, T = u);
	}
	let D = "bottom";
	v.axis === "top" ? v.placement === "top" ? D = "top" : v.placement === "bottom" && (D = "bottom") : v.crossAxis === "top" && (v.crossPlacement === "top" ? D = "bottom" : v.crossPlacement === "bottom" && (D = "top"));
	let O = jd(b, w[b], n[x], s, c, a, l);
	w[b] += O;
	let k = Fd(w, s, l, f, i, a, n.height, D, c, g, _);
	p && p < k && (k = p), n.height = Math.min(n.height, k), w = Pd(t, s, n, v, T, d, l, f, m, h, c), O = jd(b, w[b], n[x], s, c, a, l), w[b] += O;
	let A = {}, j = t[b] - w[b] - i[Sd[b]], M = j + .5 * t[x], N = m / 2 + h, P = Sd[b] === "left" ? (i.left ?? 0) + (i.right ?? 0) : (i.top ?? 0) + (i.bottom ?? 0), ee = n[x] - P - m / 2 - h;
	A[b] = Rt(Rt(M, t[b] + m / 2 - (w[b] + i[Sd[b]]), t[b] + t[x] - m / 2 - (w[b] + i[Sd[b]])), N, ee), {placement: S, crossPlacement: C} = v, m ? j = A[b] : C === "right" ? j += t[x] : C === "center" && (j += t[x] / 2);
	let F = S === "left" || S === "top" ? n[y] : 0, I = {
		x: S === "top" || S === "bottom" ? j : F,
		y: S === "left" || S === "right" ? j : F
	};
	return {
		position: w,
		maxHeight: k,
		arrowOffsetLeft: A.left,
		arrowOffsetTop: A.top,
		placement: S,
		triggerAnchorPoint: I
	};
}
function Rd(e) {
	let { placement: t, targetNode: n, overlayNode: r, scrollNode: i, padding: a, shouldFlip: o, boundaryElement: s, offset: c, crossOffset: l, maxHeight: u, arrowSize: d = 0, arrowBoundaryOffset: f = 0, targetRect: p } = e, m = Od(), h = r instanceof HTMLElement ? Hd(r) : document.documentElement, g = h === document.documentElement, _ = window.getComputedStyle(h).position, v = !!_ && _ !== "static", y = g ? Bd(n, !1, p) : Vd(n, h, !1, p);
	if (!g) {
		let { marginTop: e, marginLeft: t } = window.getComputedStyle(n);
		y.top += parseInt(e, 10) || 0, y.left += parseInt(t, 10) || 0;
	}
	let b = Bd(r, !0), x = Md(r);
	b.width += (x.left ?? 0) + (x.right ?? 0), b.height += (x.top ?? 0) + (x.bottom ?? 0);
	let S = Ad(i), C = kd(s, m), w = kd(h, m), T;
	if ((s.tagName === "BODY" || s.tagName === "HTML") && !g) {
		let e = zd(h, !1);
		T = {
			top: -(e.top - C.top),
			left: -(e.left - C.left),
			width: 0,
			height: 0
		};
	} else T = (s.tagName === "BODY" || s.tagName === "HTML") && g ? {
		top: 0,
		left: 0,
		width: 0,
		height: 0
	} : Vd(s, h, !1);
	let E = q(s, h);
	return Ld(t, y, b, S, x, a, o, C, w, T, c, l, v, u, d, f, E, m);
}
function zd(e, t) {
	let { top: n, left: r, width: i, height: a } = e.getBoundingClientRect();
	return t && e instanceof e.ownerDocument.defaultView.HTMLElement && (i = e.offsetWidth, a = e.offsetHeight), {
		top: n,
		left: r,
		width: i,
		height: a
	};
}
function Bd(e, t, n) {
	let { top: r, left: i, width: a, height: o } = n || zd(e, t), { scrollTop: s, scrollLeft: c, clientTop: l, clientLeft: u } = document.documentElement;
	return {
		top: r + s - l,
		left: i + c - u,
		width: a,
		height: o
	};
}
function Vd(e, t, n, r) {
	let i = window.getComputedStyle(e), a;
	if (i.position === "fixed") a = r || zd(e, n);
	else {
		a = Bd(e, n, r);
		let i = Bd(t, n), o = window.getComputedStyle(t);
		i.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop, i.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft, a.top -= i.top, a.left -= i.left;
	}
	return a.top -= parseInt(i.marginTop, 10) || 0, a.left -= parseInt(i.marginLeft, 10) || 0, a;
}
function Hd(e) {
	let t = e.offsetParent;
	if (t && t === document.body && window.getComputedStyle(t).position === "static" && !Ud(t) && (t = document.documentElement), t == null) for (t = e.parentElement; t && !Ud(t);) t = t.parentElement;
	return t || document.documentElement;
}
function Ud(e) {
	let t = window.getComputedStyle(e);
	return t.transform !== "none" || /transform|perspective/.test(t.willChange) || t.filter !== "none" || t.contain === "paint" || "backdropFilter" in t && t.backdropFilter !== "none" || "WebkitBackdropFilter" in t && t.WebkitBackdropFilter !== "none";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useCloseOnScroll.mjs
var Wd = /* @__PURE__ */ new WeakMap();
function Gd(e) {
	let { triggerRef: t, isOpen: n, onClose: r } = e;
	(0, R.useEffect)(() => !n || r === null ? void 0 : nn(ln(t.current), "scroll", (e) => {
		let n = J(e);
		if (!t.current || n instanceof Node && !q(n, t.current) || n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) return;
		let i = r || Wd.get(t.current);
		i && i();
	}, !0), [
		n,
		r,
		t
	]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useResizeObserver.mjs
function Kd() {
	return window.ResizeObserver !== void 0;
}
function qd(e) {
	let { ref: t, box: n, onResize: r } = e, i = ti(r);
	(0, R.useEffect)(() => {
		let e = t?.current;
		if (e) {
			if (Kd()) {
				let t = new window.ResizeObserver((e) => {
					e.length && i();
				});
				return t.observe(e, { box: n }), () => {
					e && t.unobserve(e);
				};
			}
			return window.addEventListener("resize", i, !1), () => {
				window.removeEventListener("resize", i, !1);
			};
		}
	}, [t, n]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useOverlayPosition.mjs
var Jd = typeof document < "u" ? window.visualViewport : null;
function Yd(e) {
	let { direction: t } = yt(), { arrowSize: n, targetRef: r, overlayRef: i, arrowRef: a, scrollRef: o = i, placement: s = "bottom", containerPadding: c = 12, shouldFlip: l = !0, boundaryElement: u = typeof document < "u" ? document.body : null, offset: d = 0, crossOffset: f = 0, shouldUpdatePosition: p = !0, isOpen: m = !0, onClose: h, maxHeight: g, arrowBoundaryOffset: _ = 0, getTargetRect: v } = e, [y, b] = (0, R.useState)(null), x = [
		p,
		s,
		i.current,
		r.current,
		a?.current,
		o.current,
		c,
		l,
		u,
		d,
		f,
		m,
		t,
		g,
		_,
		n
	], S = (0, R.useRef)(Jd?.scale);
	(0, R.useEffect)(() => {
		m && (S.current = Jd?.scale);
	}, [m]);
	let C = (0, R.useCallback)(() => {
		if (p === !1 || !m || !i.current || !r.current || !u || Jd?.scale !== S.current) return;
		let e = null;
		if (o.current && un(o.current)) {
			let t = cn()?.getBoundingClientRect(), n = o.current.getBoundingClientRect();
			e = {
				type: "top",
				offset: (t?.top ?? 0) - n.top
			}, e.offset > n.height / 2 && (e.type = "bottom", e.offset = (t?.bottom ?? 0) - n.bottom);
		}
		let h = i.current;
		!g && i.current && (h.style.top = "0px", h.style.bottom = "", h.style.maxHeight = (window.visualViewport?.height ?? window.innerHeight) + "px");
		let y = Rd({
			placement: Zd(s, t),
			overlayNode: i.current,
			targetNode: r.current,
			scrollNode: o.current || i.current,
			padding: c,
			shouldFlip: l,
			boundaryElement: u,
			offset: d,
			crossOffset: f,
			maxHeight: g,
			arrowSize: n ?? (a?.current ? zd(a.current, !0).width : 0),
			arrowBoundaryOffset: _,
			targetRect: v?.(r.current)
		});
		if (!y.position) return;
		h.style.top = "", h.style.bottom = "", h.style.left = "", h.style.right = "", Object.keys(y.position).forEach((e) => h.style[e] = y.position[e] + "px"), h.style.maxHeight = y.maxHeight == null ? "" : y.maxHeight + "px";
		let x = cn();
		if (e && x && o.current) {
			let t = x.getBoundingClientRect(), n = o.current.getBoundingClientRect(), r = t[e.type] - n[e.type];
			o.current.scrollTop += r - e.offset;
		}
		b(y);
	}, x);
	H(C, x), Xd(C), qd({
		ref: i,
		onResize: C
	}), qd({
		ref: r,
		onResize: C
	});
	let w = (0, R.useRef)(!1);
	H(() => {
		let e, t = () => {
			w.current = !0, clearTimeout(e), e = setTimeout(() => {
				w.current = !1;
			}, 500), C();
		}, n = () => {
			w.current && t();
		};
		Jd?.addEventListener("resize", t), Jd?.addEventListener("scroll", n);
		let r = nn(ln(window), "scroll", n);
		return () => {
			Jd?.removeEventListener("resize", t), Jd?.removeEventListener("scroll", n), r();
		};
	}, [C]);
	let T = (0, R.useCallback)(() => {
		w.current || h?.();
	}, [h, w]);
	return Gd({
		triggerRef: r,
		isOpen: m,
		onClose: h && T
	}), {
		overlayProps: { style: {
			position: y ? "absolute" : "fixed",
			top: y ? void 0 : 0,
			left: y ? void 0 : 0,
			zIndex: 1e5,
			...y?.position,
			maxHeight: y?.maxHeight ?? "100vh"
		} },
		placement: y?.placement ?? null,
		triggerAnchorPoint: y?.triggerAnchorPoint ?? null,
		arrowProps: {
			"aria-hidden": "true",
			role: "presentation",
			style: {
				left: y?.arrowOffsetLeft,
				top: y?.arrowOffsetTop
			}
		},
		updatePosition: C
	};
}
function Xd(e) {
	H(() => (window.addEventListener("resize", e, !1), () => {
		window.removeEventListener("resize", e, !1);
	}), [e]);
}
function Zd(e, t) {
	return t === "rtl" ? e.replace("start", "right").replace("end", "left") : e.replace("start", "left").replace("end", "right");
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/FocusScope.mjs
var Qd = /*#__PURE__*/ R.createContext(null), $d = "react-aria-focus-scope-restore", ef = null;
function tf(e) {
	let { children: t, contain: n, restoreFocus: r, autoFocus: i } = e, a = (0, R.useRef)(null), o = (0, R.useRef)(null), s = (0, R.useRef)([]), { parentNode: c } = (0, R.useContext)(Qd) || {}, l = (0, R.useMemo)(() => new Ef({ scopeRef: s }), [s]);
	H(() => {
		let e = c || Df.root;
		if (Df.getTreeNode(e.scopeRef) && ef && !pf(ef, e.scopeRef)) {
			let t = Df.getTreeNode(ef);
			t && (e = t);
		}
		e.addChild(l), Df.addNode(l);
	}, [l, c]), H(() => {
		let e = Df.getTreeNode(s);
		e && (e.contain = !!n);
	}, [n]), H(() => {
		let e = a.current?.nextSibling, t = [], n = (e) => e.stopPropagation();
		for (; e && e !== o.current;) t.push(e), e.addEventListener($d, n), e = e.nextSibling;
		return s.current = t, () => {
			for (let e of t) e.removeEventListener($d, n);
		};
	}, [t]), vf(s, r, n), cf(s, n), bf(s, r, n), _f(s, i), (0, R.useEffect)(() => {
		let e = cn(Xt(s.current ? s.current[0] : void 0)), t = null;
		if (uf(e, s.current)) {
			for (let n of Df.traverse()) n.scopeRef && uf(e, n.scopeRef.current) && (t = n);
			t === Df.getTreeNode(s) && (ef = t.scopeRef);
		}
	}, [s]), H(() => () => {
		let e = Df.getTreeNode(s)?.parent?.scopeRef ?? null;
		s !== ef && !pf(s, ef) || e && !Df.getTreeNode(e) || (ef = e), Df.removeTreeNode(s);
	}, [s]);
	let u = (0, R.useMemo)(() => nf(s), []), d = (0, R.useMemo)(() => ({
		focusManager: u,
		parentNode: l
	}), [l, u]);
	return /*#__PURE__*/ R.createElement(Qd.Provider, { value: d }, /*#__PURE__*/ R.createElement("span", {
		"data-focus-scope-start": !0,
		hidden: !0,
		ref: a
	}), t, /*#__PURE__*/ R.createElement("span", {
		"data-focus-scope-end": !0,
		hidden: !0,
		ref: o
	}));
}
function nf(e) {
	return {
		focusNext(t = {}) {
			let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || cn(Xt(n[0] ?? void 0)), c = n[0].previousElementSibling, l = Sf(rf(n), {
				tabbable: i,
				accept: o
			}, n);
			l.currentNode = uf(s, n) ? s : c;
			let u = l.nextNode();
			return !u && a && (l.currentNode = c, u = l.nextNode()), u && mf(u, !0), u;
		},
		focusPrevious(t = {}) {
			let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || cn(Xt(n[0] ?? void 0)), c = n[n.length - 1].nextElementSibling, l = Sf(rf(n), {
				tabbable: i,
				accept: o
			}, n);
			l.currentNode = uf(s, n) ? s : c;
			let u = l.previousNode();
			return !u && a && (l.currentNode = c, u = l.previousNode()), u && mf(u, !0), u;
		},
		focusFirst(t = {}) {
			let n = e.current, { tabbable: r, accept: i } = t, a = Sf(rf(n), {
				tabbable: r,
				accept: i
			}, n);
			a.currentNode = n[0].previousElementSibling;
			let o = a.nextNode();
			return o && mf(o, !0), o;
		},
		focusLast(t = {}) {
			let n = e.current, { tabbable: r, accept: i } = t, a = Sf(rf(n), {
				tabbable: r,
				accept: i
			}, n);
			a.currentNode = n[n.length - 1].nextElementSibling;
			let o = a.previousNode();
			return o && mf(o, !0), o;
		}
	};
}
function rf(e) {
	return e[0].parentElement;
}
function af(e) {
	let t = Df.getTreeNode(ef);
	for (; t && t.scopeRef !== e;) {
		if (t.contain) return !1;
		t = t.parent;
	}
	return !0;
}
function of(e) {
	if (!e.form) return Array.from(Xt(e).querySelectorAll(`input[type="radio"][name="${CSS.escape(e.name)}"]`)).filter((e) => !e.form);
	let t = e.form.elements.namedItem(e.name), n = Zt(e);
	return t instanceof n.RadioNodeList ? Array.from(t).filter((e) => e instanceof n.HTMLInputElement) : t instanceof n.HTMLInputElement ? [t] : [];
}
function sf(e) {
	if (e.checked) return !0;
	let t = of(e);
	return t.length > 0 && !t.some((e) => e.checked);
}
function cf(e, t) {
	let n = (0, R.useRef)(void 0), r = (0, R.useRef)(void 0);
	H(() => {
		let i = e.current;
		if (!t) {
			r.current &&= (cancelAnimationFrame(r.current), void 0);
			return;
		}
		let a = Xt(i ? i[0] : void 0), o = (t) => {
			if (t.key !== "Tab" || t.altKey || t.ctrlKey || t.metaKey || !af(e) || t.isComposing) return;
			let n = cn(a), r = e.current;
			if (!r || !uf(n, r)) return;
			let i = Sf(rf(r), { tabbable: !0 }, r);
			if (!n) return;
			i.currentNode = n;
			let o = t.shiftKey ? i.previousNode() : i.nextNode();
			o ||= (i.currentNode = t.shiftKey ? r[r.length - 1].nextElementSibling : r[0].previousElementSibling, t.shiftKey ? i.previousNode() : i.nextNode()), t.preventDefault(), o && (mf(o, !0), o instanceof Zt(o).HTMLInputElement && o.select());
		}, s = (t) => {
			(!ef || pf(ef, e)) && uf(J(t), e.current) ? (ef = e, n.current = J(t)) : af(e) && !df(J(t), e) ? n.current ? mf(n.current) : ef && ef.current && gf(ef.current) : af(e) && (n.current = J(t));
		}, c = (t) => {
			r.current && cancelAnimationFrame(r.current), r.current = requestAnimationFrame(() => {
				let r = dr(), i = (r === "virtual" || r === null) && In() && Fn(), o = cn(a);
				if (!i && o && af(e) && !df(o, e)) {
					ef = e;
					let r = J(t);
					r && r.isConnected ? (n.current = r, mf(n.current)) : ef.current && gf(ef.current);
				}
			});
		};
		return a.addEventListener("keydown", o, !1), a.addEventListener("focusin", s, !1), i?.forEach((e) => e.addEventListener("focusin", s, !1)), i?.forEach((e) => e.addEventListener("focusout", c, !1)), () => {
			a.removeEventListener("keydown", o, !1), a.removeEventListener("focusin", s, !1), i?.forEach((e) => e.removeEventListener("focusin", s, !1)), i?.forEach((e) => e.removeEventListener("focusout", c, !1));
		};
	}, [e, t]), H(() => () => {
		r.current && cancelAnimationFrame(r.current);
	}, [r]);
}
function lf(e) {
	return df(e);
}
function uf(e, t) {
	return !e || !t ? !1 : t.some((t) => q(t, e));
}
function df(e, t = null) {
	if (e instanceof Element && e.closest("[data-react-aria-top-layer]")) return !0;
	for (let { scopeRef: n } of Df.traverse(Df.getTreeNode(t))) if (n && uf(e, n.current)) return !0;
	return !1;
}
function ff(e) {
	return df(e, ef);
}
function pf(e, t) {
	let n = Df.getTreeNode(t)?.parent;
	for (; n;) {
		if (n.scopeRef === e) return !0;
		n = n.parent;
	}
	return !1;
}
function mf(e, t = !1) {
	if (e != null && !t) try {
		wr(e);
	} catch {}
	else if (e != null) try {
		e.focus();
	} catch {}
}
function hf(e, t = !0) {
	let n = e[0].previousElementSibling, r = rf(e), i = Sf(r, { tabbable: t }, e);
	i.currentNode = n;
	let a = i.nextNode();
	return t && !a && (r = rf(e), i = Sf(r, { tabbable: !1 }, e), i.currentNode = n, a = i.nextNode()), a;
}
function gf(e, t = !0) {
	mf(hf(e, t));
}
function _f(e, t) {
	let n = R.useRef(t);
	(0, R.useEffect)(() => {
		n.current && (ef = e, !uf(cn(Xt(e.current ? e.current[0] : void 0)), ef.current) && e.current && gf(e.current)), n.current = !1;
	}, [e]);
}
function vf(e, t, n) {
	H(() => {
		if (t || n) return;
		let r = e.current, i = Xt(r ? r[0] : void 0), a = (t) => {
			let n = J(t);
			uf(n, e.current) ? ef = e : lf(n) || (ef = null);
		};
		return i.addEventListener("focusin", a, !1), r?.forEach((e) => e.addEventListener("focusin", a, !1)), () => {
			i.removeEventListener("focusin", a, !1), r?.forEach((e) => e.removeEventListener("focusin", a, !1));
		};
	}, [
		e,
		t,
		n
	]);
}
function yf(e) {
	let t = Df.getTreeNode(ef);
	for (; t && t.scopeRef !== e;) {
		if (t.nodeToRestore) return !1;
		t = t.parent;
	}
	return t?.scopeRef === e;
}
function bf(e, t, n) {
	let r = (0, R.useRef)(typeof document < "u" ? cn(Xt(e.current ? e.current[0] : void 0)) : null);
	H(() => {
		let r = e.current, i = Xt(r ? r[0] : void 0);
		if (!t || n) return;
		let a = () => {
			(!ef || pf(ef, e)) && uf(cn(i), e.current) && (ef = e);
		};
		return i.addEventListener("focusin", a, !1), r?.forEach((e) => e.addEventListener("focusin", a, !1)), () => {
			i.removeEventListener("focusin", a, !1), r?.forEach((e) => e.removeEventListener("focusin", a, !1));
		};
	}, [e, n]), H(() => {
		let r = Xt(e.current ? e.current[0] : void 0);
		if (!t) return;
		let i = (t) => {
			if (t.key !== "Tab" || t.altKey || t.ctrlKey || t.metaKey || !af(e) || t.isComposing) return;
			let n = r.activeElement;
			if (!df(n, e) || !yf(e)) return;
			let i = Df.getTreeNode(e);
			if (!i) return;
			let a = i.nodeToRestore, o = Sf(r.body, { tabbable: !0 });
			o.currentNode = n;
			let s = t.shiftKey ? o.previousNode() : o.nextNode();
			if (a && a.isConnected && a !== r.body || (a = void 0, i.nodeToRestore = void 0), (!s || !df(s, e)) && a) {
				o.currentNode = a;
				do
					s = t.shiftKey ? o.previousNode() : o.nextNode();
				while (df(s, e));
				t.preventDefault(), t.stopPropagation(), s ? mf(s, !0) : lf(a) ? mf(a, !0) : n.blur();
			}
		};
		return n || r.addEventListener("keydown", i, !0), () => {
			n || r.removeEventListener("keydown", i, !0);
		};
	}, [
		e,
		t,
		n
	]), H(() => {
		let n = Xt(e.current ? e.current[0] : void 0);
		if (!t) return;
		let i = Df.getTreeNode(e);
		if (i) return i.nodeToRestore = r.current ?? void 0, () => {
			let r = Df.getTreeNode(e);
			if (!r) return;
			let i = r.nodeToRestore, a = cn(n);
			if (t && i && (a && df(a, e) || a === n.body && yf(e))) {
				let t = Df.clone();
				requestAnimationFrame(() => {
					if (n.activeElement === n.body) {
						let n = t.getTreeNode(e);
						for (; n;) {
							if (n.nodeToRestore && n.nodeToRestore.isConnected) {
								xf(n.nodeToRestore);
								return;
							}
							n = n.parent;
						}
						for (n = t.getTreeNode(e); n;) {
							if (n.scopeRef && n.scopeRef.current && Df.getTreeNode(n.scopeRef)) {
								let e = hf(n.scopeRef.current, !0);
								if (e) {
									xf(e);
									return;
								}
							}
							n = n.parent;
						}
					}
				});
			}
		};
	}, [e, t]);
}
function xf(e) {
	e.dispatchEvent(new CustomEvent($d, {
		bubbles: !0,
		cancelable: !0
	})) && mf(e);
}
function Sf(e, t, n) {
	let r = t?.tabbable ? yn : vn, i = Xt(e?.nodeType === Node.ELEMENT_NODE ? e : null), a = hd(i, e || i, NodeFilter.SHOW_ELEMENT, { acceptNode(e) {
		return q(t?.from, e) || t?.tabbable && e.tagName === "INPUT" && e.getAttribute("type") === "radio" && (!sf(e) || a.currentNode.tagName === "INPUT" && a.currentNode.type === "radio" && a.currentNode.name === e.name) ? NodeFilter.FILTER_REJECT : r(e) && (!n || uf(e, n)) && (!t?.accept || t.accept(e)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	return t?.from && (a.currentNode = t.from), a;
}
function Cf(e, t = {}) {
	return {
		focusNext(n = {}) {
			let r = e.current;
			if (!r) return null;
			let { from: i, tabbable: a = t.tabbable, wrap: o = t.wrap, accept: s = t.accept } = n, c = i || cn(Xt(r)), l = Sf(r, {
				tabbable: a,
				accept: s
			});
			q(r, c) && (l.currentNode = c);
			let u = l.nextNode();
			return !u && o && (l.currentNode = r, u = l.nextNode()), u && mf(u, !0), u;
		},
		focusPrevious(n = t) {
			let r = e.current;
			if (!r) return null;
			let { from: i, tabbable: a = t.tabbable, wrap: o = t.wrap, accept: s = t.accept } = n, c = i || cn(Xt(r)), l = Sf(r, {
				tabbable: a,
				accept: s
			});
			if (q(r, c)) l.currentNode = c;
			else {
				let e = wf(l);
				return e && mf(e, !0), e ?? null;
			}
			let u = l.previousNode();
			if (!u && o) {
				l.currentNode = r;
				let e = wf(l);
				if (!e) return null;
				u = e;
			}
			return u && mf(u, !0), u ?? null;
		},
		focusFirst(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = Sf(r, {
				tabbable: i,
				accept: a
			}).nextNode();
			return o && mf(o, !0), o;
		},
		focusLast(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = wf(Sf(r, {
				tabbable: i,
				accept: a
			}));
			return o && mf(o, !0), o ?? null;
		}
	};
}
function wf(e) {
	let t, n;
	do
		n = e.lastChild(), n && (t = n);
	while (n);
	return t;
}
var Tf = class e {
	constructor() {
		this.fastMap = /* @__PURE__ */ new Map(), this.root = new Ef({ scopeRef: null }), this.fastMap.set(null, this.root);
	}
	get size() {
		return this.fastMap.size;
	}
	getTreeNode(e) {
		return this.fastMap.get(e);
	}
	addTreeNode(e, t, n) {
		let r = this.fastMap.get(t ?? null);
		if (!r) return;
		let i = new Ef({ scopeRef: e });
		r.addChild(i), i.parent = r, this.fastMap.set(e, i), n && (i.nodeToRestore = n);
	}
	addNode(e) {
		this.fastMap.set(e.scopeRef, e);
	}
	removeTreeNode(e) {
		if (e === null) return;
		let t = this.fastMap.get(e);
		if (!t) return;
		let n = t.parent;
		for (let e of this.traverse()) e !== t && t.nodeToRestore && e.nodeToRestore && t.scopeRef && t.scopeRef.current && uf(e.nodeToRestore, t.scopeRef.current) && (e.nodeToRestore = t.nodeToRestore);
		let r = t.children;
		n && (n.removeChild(t), r.size > 0 && r.forEach((e) => n && n.addChild(e))), this.fastMap.delete(t.scopeRef);
	}
	*traverse(e = this.root) {
		if (e.scopeRef != null && (yield e), e.children.size > 0) for (let t of e.children) yield* this.traverse(t);
	}
	clone() {
		let t = new e();
		for (let e of this.traverse()) t.addTreeNode(e.scopeRef, e.parent?.scopeRef ?? null, e.nodeToRestore);
		return t;
	}
}, Ef = class {
	constructor(e) {
		this.children = /* @__PURE__ */ new Set(), this.contain = !1, this.scopeRef = e.scopeRef;
	}
	addChild(e) {
		this.children.add(e), e.parent = this;
	}
	removeChild(e) {
		this.children.delete(e), e.parent = void 0;
	}
}, Df = new Tf();
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useInteractOutside.mjs
function Of(e) {
	let { ref: t, onInteractOutside: n, isDisabled: r, onInteractOutsideStart: i } = e, a = (0, R.useRef)({
		isPointerDown: !1,
		ignoreEmulatedMouseEvents: !1
	}), o = ti((e) => {
		n && kf(e, t) && (i && i(e), a.current.isPointerDown = !0);
	}), s = ti((e) => {
		n && n(e);
	});
	(0, R.useEffect)(() => {
		let e = a.current;
		if (r) return;
		let n = t.current, i = Xt(n);
		if (typeof PointerEvent < "u") {
			let n = (n) => {
				e.isPointerDown && kf(n, t) && s(n), e.isPointerDown = !1;
			};
			return i.addEventListener("pointerdown", o, !0), i.addEventListener("click", n, !0), () => {
				i.removeEventListener("pointerdown", o, !0), i.removeEventListener("click", n, !0);
			};
		}
	}, [t, r]);
}
function kf(e, t) {
	if (e.button > 0) return !1;
	let n = J(e);
	if (n) {
		let e = n.ownerDocument;
		if (!e || !q(e.documentElement, n) || n.closest("[data-react-aria-top-layer]")) return !1;
	}
	return t.current ? !e.composedPath().includes(t.current) : !1;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useOverlay.mjs
var Af = [];
function jf(e, t) {
	let { onClose: n, shouldCloseOnBlur: r, isOpen: i, isDismissable: a = !1, isKeyboardDismissDisabled: o = !1, shouldCloseOnInteractOutside: s } = e, c = (0, R.useRef)(void 0);
	(0, R.useEffect)(() => {
		if (i && !Af.includes(t)) return Af.push(t), () => {
			let e = Af.indexOf(t);
			e >= 0 && Af.splice(e, 1);
		};
	}, [i, t]);
	let l = () => {
		Af[Af.length - 1] === t && n && n();
	}, u = (e) => {
		let n = Af[Af.length - 1];
		c.current = n, (!s || s(J(e))) && n === t && e.stopPropagation();
	}, d = (e) => {
		(!s || s(J(e))) && (Af[Af.length - 1] === t && e.stopPropagation(), c.current === t && l()), c.current = void 0;
	}, { keyboardProps: f } = zr({ shortcuts: { Escape: () => {
		if (!o) l();
		else return !1;
	} } });
	Of({
		ref: t,
		onInteractOutside: a && i ? d : void 0,
		onInteractOutsideStart: u
	});
	let { focusWithinProps: p } = bi({
		isDisabled: !r,
		onBlurWithin: (e) => {
			e.relatedTarget && !ff(e.relatedTarget) && (!s || s(e.relatedTarget)) && n?.();
		}
	});
	return {
		overlayProps: {
			...f,
			...p
		},
		underlayProps: {}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isScrollable.mjs
function Mf(e, t) {
	if (!e) return !1;
	let n = window.getComputedStyle(e), r = document.scrollingElement || document.documentElement, i = /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
	return e === r && n.overflow !== "hidden" && (i = !0), i && t && (i = e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth), i;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getScrollParent.mjs
function Nf(e, t) {
	let n = e;
	for (Mf(n, t) && (n = n.parentElement); n && !Mf(n, t);) n = n.parentElement;
	return n || document.scrollingElement || document.documentElement;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/runAfterKeyboard.mjs
var Pf = 200, Ff = 50, If = 600, Lf = /* @__PURE__ */ new WeakMap(), Rf = /* @__PURE__ */ new Set(), zf = /* @__PURE__ */ new Set();
function Bf(e, t) {
	let n = rd();
	if (e !== n || t.aborted) for (let e of zf) e(n), zf.delete(e);
	if (!e && n && Pn() && !t.aborted) window.clearInterval(Lf.get(window)), Lf.set(window, Vf(Pf));
	else {
		if (e !== n || t.aborted) for (let e of Rf) e(n), Rf.delete(e);
		(zf.size + Rf.size <= 0 || t.aborted) && (window.clearInterval(Lf.get(window)), Lf.delete(window));
	}
}
function Vf(e = If) {
	return window.setInterval(Bf, Ff, rd(), AbortSignal.timeout(e));
}
function Hf(e) {
	if (!ed()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = td(document.hasFocus() ? cn() : null);
			if (rd() === t || rd() && !t) return e(t);
			zf.add(e), Lf.has(window) || Lf.set(window, Vf());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), zf.delete(e);
	};
}
function Uf(e) {
	if (!ed()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = td(document.hasFocus() ? cn() : null);
			if (rd() === t) return e(t);
			Rf.add(e), Lf.has(window) || Lf.set(window, Vf());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), Rf.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/usePreventScroll.mjs
var Wf = typeof document < "u" && window.visualViewport, Gf = 0, Kf;
function qf(e = {}) {
	let { isDisabled: t, UNSTABLE_overrideFocus: n } = e;
	H(() => {
		if (!t) return Gf++, Gf === 1 && (Kf = Mn() && Pn() ? Yf() : Jf(n)), () => {
			Gf--, Gf === 0 && Kf();
		};
	}, [t, n]);
}
function Jf(e) {
	let t = window.innerWidth - document.documentElement.clientWidth;
	return me(t > 0 && ("scrollbarGutter" in document.documentElement.style ? rn(document.documentElement, "scrollbar-gutter", "stable") : rn(document.documentElement, "padding-right", `${t}px`)), rn(document.documentElement, "overflow", "hidden"), e && Zf(), e && ed() && Xf());
}
function Yf() {
	let e = rn(document.documentElement, "overflow", "hidden"), t, n = !1, r = (e) => {
		let r = J(e);
		t = Mf(r, !0) ? r : Nf(r, !0), n = !1;
		let i = r.ownerDocument.defaultView.getSelection();
		i && !i.isCollapsed && i.containsNode(r, !0) && (n = !0), e.composedPath().some((e) => e instanceof HTMLInputElement && e.type === "range") && (n = !0), "selectionStart" in r && "selectionEnd" in r && r.selectionStart < r.selectionEnd && r.ownerDocument.activeElement === r && (n = !0);
	}, i = document.createElement("style"), a = Qr();
	a && (i.nonce = a), i.textContent = "@layer {\n  * {\n    overscroll-behavior: contain;\n  }\n}", document.head.prepend(i);
	let o = (e) => {
		e.touches.length === 2 || n || (!t || t === document.documentElement || t === document.body || t.scrollHeight === t.clientHeight && t.scrollWidth === t.clientWidth) && e.preventDefault();
	}, s = Zf(), c = me(nn(document, "touchstart", r, {
		passive: !1,
		capture: !0
	}), nn(document, "touchmove", o, {
		passive: !1,
		capture: !0
	}), Xf());
	return () => {
		e(), c(), i.remove(), s();
	};
}
function Xf() {
	return nn(document, "blur", (e) => {
		let t = J(e), n = e.relatedTarget;
		n && td(n) ? n.focus() : n || (t.parentElement?.closest("[tabindex]"))?.focus({ preventScroll: !0 });
	}, !0);
}
function Zf() {
	let e = HTMLElement.prototype.focus;
	return Reflect.defineProperty(HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: function(t) {
			if (e.call(this, {
				...t,
				preventScroll: !0
			}), !t || !t.preventScroll) {
				let e = () => {
					cn() === this && Qf(this);
				};
				Hf((t) => t ? e() : Uf(() => e()));
			}
		}
	}), () => {
		Reflect.defineProperty(HTMLElement.prototype, "focus", {
			configurable: !0,
			writable: !0,
			value: e
		});
	};
}
function Qf(e) {
	let t = document.scrollingElement || document.documentElement, n = e;
	for (; n && n !== t && n.isConnected;) {
		let e = Nf(n);
		if (e !== document.documentElement && e !== document.body && e !== n) {
			let t = e.getBoundingClientRect(), r = n.getBoundingClientRect();
			if (r.top < t.top || r.bottom > t.top + n.clientHeight) {
				let n = t.bottom;
				Wf && (n = Math.min(n, Wf.offsetTop + Wf.height));
				let i = r.top - t.top - ((n - t.top) / 2 - r.height / 2);
				e.scrollTo({
					top: Math.max(0, Math.min(e.scrollHeight - e.clientHeight, e.scrollTop + i)),
					behavior: "smooth"
				});
			}
		}
		n = e.parentElement;
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/usePopover.mjs
function $f(e, t) {
	let { triggerRef: n, popoverRef: r, groupRef: i, isNonModal: a, isKeyboardDismissDisabled: o, shouldCloseOnInteractOutside: s, ...c } = e, l = c.trigger === "SubmenuTrigger", { overlayProps: u, underlayProps: d } = jf({
		isOpen: t.isOpen,
		onClose: t.close,
		shouldCloseOnBlur: !0,
		isDismissable: !a || l,
		isKeyboardDismissDisabled: o,
		shouldCloseOnInteractOutside: s
	}, i ?? r), { overlayProps: f, arrowProps: p, placement: m, triggerAnchorPoint: h } = Yd({
		...c,
		targetRef: n,
		overlayRef: r,
		isOpen: t.isOpen,
		onClose: a && !l ? t.close : null,
		getTargetRect: c.getTargetRect ?? (t.point ? () => new DOMRect(t.point.x, t.point.y, 0, 0) : void 0)
	});
	qf({ isDisabled: a || !t.isOpen }), (0, R.useEffect)(() => {
		if (t.isOpen && r.current) return a ? xd(i?.current ?? r.current) : bd([i?.current ?? r.current], { shouldUseInert: !0 });
	}, [
		a,
		t.isOpen,
		r,
		i
	]);
	let { focusWithinProps: g } = bi(e);
	return {
		popoverProps: U(u, f, g),
		arrowProps: p,
		underlayProps: d,
		placement: m,
		triggerAnchorPoint: h
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ar-AE.mjs
var ep = {};
ep = { dismiss: "تجاهل" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/bg-BG.mjs
var tp = {};
tp = { dismiss: "Отхвърляне" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/cs-CZ.mjs
var np = {};
np = { dismiss: "Odstranit" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/da-DK.mjs
var rp = {};
rp = { dismiss: "Luk" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/de-DE.mjs
var ip = {};
ip = { dismiss: "Schließen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/el-GR.mjs
var ap = {};
ap = { dismiss: "Απόρριψη" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/en-US.mjs
var op = {};
op = { dismiss: "Dismiss" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/es-ES.mjs
var sp = {};
sp = { dismiss: "Descartar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/et-EE.mjs
var cp = {};
cp = { dismiss: "Lõpeta" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/fi-FI.mjs
var lp = {};
lp = { dismiss: "Hylkää" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/fr-FR.mjs
var up = {};
up = { dismiss: "Rejeter" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/he-IL.mjs
var dp = {};
dp = { dismiss: "התעלם" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/hr-HR.mjs
var fp = {};
fp = { dismiss: "Odbaci" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/hu-HU.mjs
var pp = {};
pp = { dismiss: "Elutasítás" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/it-IT.mjs
var mp = {};
mp = { dismiss: "Ignora" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ja-JP.mjs
var hp = {};
hp = { dismiss: "閉じる" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ko-KR.mjs
var gp = {};
gp = { dismiss: "무시" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/lt-LT.mjs
var _p = {};
_p = { dismiss: "Atmesti" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/lv-LV.mjs
var vp = {};
vp = { dismiss: "Nerādīt" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/nb-NO.mjs
var yp = {};
yp = { dismiss: "Lukk" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/nl-NL.mjs
var bp = {};
bp = { dismiss: "Negeren" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pl-PL.mjs
var xp = {};
xp = { dismiss: "Zignoruj" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pt-BR.mjs
var Sp = {};
Sp = { dismiss: "Descartar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pt-PT.mjs
var Cp = {};
Cp = { dismiss: "Dispensar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ro-RO.mjs
var wp = {};
wp = { dismiss: "Revocare" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ru-RU.mjs
var Tp = {};
Tp = { dismiss: "Пропустить" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sk-SK.mjs
var Ep = {};
Ep = { dismiss: "Zrušiť" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sl-SI.mjs
var Dp = {};
Dp = { dismiss: "Opusti" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sr-SP.mjs
var Op = {};
Op = { dismiss: "Odbaci" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sv-SE.mjs
var kp = {};
kp = { dismiss: "Avvisa" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/tr-TR.mjs
var Ap = {};
Ap = { dismiss: "Kapat" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/uk-UA.mjs
var jp = {};
jp = { dismiss: "Скасувати" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/zh-CN.mjs
var Mp = {};
Mp = { dismiss: "取消" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/zh-TW.mjs
var Np = {};
Np = { dismiss: "關閉" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/intlStrings.mjs
var Pp = {};
Pp = {
	"ar-AE": ep,
	"bg-BG": tp,
	"cs-CZ": np,
	"da-DK": rp,
	"de-DE": ip,
	"el-GR": ap,
	"en-US": op,
	"es-ES": sp,
	"et-EE": cp,
	"fi-FI": lp,
	"fr-FR": up,
	"he-IL": dp,
	"hr-HR": fp,
	"hu-HU": pp,
	"it-IT": mp,
	"ja-JP": hp,
	"ko-KR": gp,
	"lt-LT": _p,
	"lv-LV": vp,
	"nb-NO": yp,
	"nl-NL": bp,
	"pl-PL": xp,
	"pt-BR": Sp,
	"pt-PT": Cp,
	"ro-RO": wp,
	"ru-RU": Tp,
	"sk-SK": Ep,
	"sl-SI": Dp,
	"sr-SP": Op,
	"sv-SE": kp,
	"tr-TR": Ap,
	"uk-UA": jp,
	"zh-CN": Mp,
	"zh-TW": Np
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/visually-hidden/VisuallyHidden.mjs
var Fp = {
	border: 0,
	clip: "rect(0 0 0 0)",
	clipPath: "inset(50%)",
	height: "1px",
	margin: "-1px",
	overflow: "hidden",
	padding: 0,
	position: "absolute",
	width: "1px",
	whiteSpace: "nowrap"
};
function Ip(e = {}) {
	let { style: t, isFocusable: n } = e, [r, i] = (0, R.useState)(!1), { focusWithinProps: a } = bi({
		isDisabled: !n,
		onFocusWithinChange: (e) => i(e)
	}), o = (0, R.useMemo)(() => r ? t : t ? {
		...Fp,
		...t
	} : Fp, [r]);
	return { visuallyHiddenProps: {
		...a,
		style: o
	} };
}
function Lp(e) {
	let { children: t, elementType: n = "div", isFocusable: r, style: i, ...a } = e, { visuallyHiddenProps: o } = Ip(e);
	return /*#__PURE__*/ R.createElement(n, U(a, o), t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/DismissButton.mjs
function Rp(e) {
	return e && e.__esModule ? e.default : e;
}
function zp(e) {
	let { onDismiss: t, ...n } = e, r = st(n, Ru(Rp(Pp), "@react-aria/overlays").format("dismiss")), i = () => {
		t && t();
	};
	return /*#__PURE__*/ R.createElement(Lp, null, /*#__PURE__*/ R.createElement("button", {
		...r,
		tabIndex: -1,
		onClick: i,
		style: {
			width: 1,
			height: 1
		}
	}));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/PressResponder.mjs
var Bp = /*#__PURE__*/ R.forwardRef(({ children: e, ...t }, n) => {
	let r = (0, R.useRef)(!1), i = (0, R.useContext)($r), a = U(i || {}, {
		...t,
		register() {
			r.current = !0, i && i.register();
		}
	});
	return a.ref = ze(n || i?.ref), Br(i, a.ref), (0, R.useEffect)(() => {
		r.current ||= !0;
	}, []), /*#__PURE__*/ R.createElement($r.Provider, { value: a }, e);
});
function Vp({ children: e }) {
	let t = (0, R.useMemo)(() => ({ register: () => {} }), []);
	return /*#__PURE__*/ R.createElement($r.Provider, { value: t }, e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/PortalProvider.mjs
var Hp = /*#__PURE__*/ (0, R.createContext)({});
function Up(e) {
	let { getContainer: t } = e, { getContainer: n } = Wp();
	return /*#__PURE__*/ R.createElement(Hp.Provider, { value: { getContainer: t === null ? void 0 : t ?? n } }, e.children);
}
function Wp() {
	return (0, R.useContext)(Hp) ?? {};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/Overlay.mjs
var Gp = /*#__PURE__*/ R.createContext(null);
function Kp(e) {
	let t = Ee(), { portalContainer: n = t ? null : document.body, isExiting: r } = e, [i, a] = (0, R.useState)(!1), o = (0, R.useMemo)(() => ({
		contain: i,
		setContain: a
	}), [i, a]), { getContainer: s } = Wp();
	if (!e.portalContainer && s && (n = s()), !n) return null;
	let c = e.children;
	return e.disableFocusManagement || (c = /*#__PURE__*/ R.createElement(tf, {
		restoreFocus: !0,
		contain: (e.shouldContainFocus || i) && !r
	}, c)), c = /*#__PURE__*/ R.createElement(Gp.Provider, { value: o }, /*#__PURE__*/ R.createElement(Vp, null, /*#__PURE__*/ R.createElement(Vr.Provider, { value: null }, c))), /*#__PURE__*/ ai.createPortal(c, n);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/overlays/useOverlayTriggerState.mjs
function qp(e) {
	let [t, n] = od(e.isOpen, e.defaultOpen || !1, e.onOpenChange), [r, i] = (0, R.useState)(null);
	return {
		isOpen: t,
		setOpen: n,
		open: (0, R.useCallback)(() => {
			n(!0);
		}, [n]),
		close: (0, R.useCallback)(() => {
			n(!1);
		}, [n]),
		toggle: (0, R.useCallback)(() => {
			n(!t);
		}, [n, t]),
		point: r,
		setPoint: i
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/animation.mjs
function Jp(e, t = !0, n) {
	let [r, i] = (0, R.useState)(!0), a = r && t;
	return H(() => {
		if (!t && e.current) return me(rn(e.current, "opacity", "0"), rn(e.current, "clip", "rect(0 0 0 0)"), rn(e.current, "clip-path", "inset(50%)"), rn(e.current, "mask-image", "linear-gradient(#0000, #0000)"));
	}, [e, t]), H(() => {
		if (a && e.current && "getAnimations" in e.current) for (let t of e.current.getAnimations()) t instanceof CSSTransition && t.cancel();
	}, [e, a]), Xp(e, a, n, (0, R.useCallback)(() => i(!1), [])), a;
}
function Yp(e, t, n) {
	let [r, i] = (0, R.useState)(t ? "open" : "closed");
	switch (r) {
		case "open":
			t || i("exiting");
			break;
		case "closed":
		case "exiting": t && i("open");
	}
	let a = r === "exiting";
	return Xp(e, a, n, (0, R.useCallback)(() => {
		i((e) => e === "exiting" ? "closed" : e);
	}, [])), a;
}
function Xp(e, t, n, r) {
	let i = (0, R.useRef)(null), a = ti(n);
	H(() => {
		if (t && e.current && i.current !== t) {
			if (i.current = t, !("getAnimations" in e.current)) {
				r();
				return;
			}
			let n = a?.(e.current), o = e.current.getAnimations().filter((e) => (typeof DocumentTimeline > "u" || e.timeline instanceof DocumentTimeline) && e.playState === "running");
			if (o.length === 0 && !n) {
				r();
				return;
			}
			Promise.all([n, ...o.map((e) => e.finished)]).then(() => {
				(0, ai.flushSync)(() => {
					r();
				});
			}).catch(() => {});
		}
		i.current = t;
	}, [
		e,
		t,
		r
	]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Popover.mjs
var Zp = /*#__PURE__*/ (0, R.createContext)(null), Qp = /*#__PURE__*/ (0, R.createContext)(null), $p = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, Zp);
	let n = (0, R.useContext)(rm), r = qp(e), i = e.isOpen != null || e.defaultOpen != null || !n ? r : n, a = Yp(t, i.isOpen), o = e.isExiting || !e.shouldSkipAnimation && a || !1, s = Qe(), { direction: c } = yt();
	if (s) {
		let t = e.children;
		return typeof t == "function" && (t = t({
			trigger: e.trigger || null,
			placement: "bottom",
			isEntering: !1,
			isExiting: !1,
			defaultChildren: null
		})), /*#__PURE__*/ R.createElement(R.Fragment, null, t);
	}
	return i && !i.isOpen && !o ? null : /*#__PURE__*/ R.createElement(em, {
		...e,
		triggerRef: e.triggerRef,
		state: i,
		popoverRef: t,
		isExiting: o,
		dir: c
	});
});
function em({ state: e, isExiting: t, UNSTABLE_portalContainer: n, clearContexts: r, ...i }) {
	let a = (0, R.useRef)(null), o = (0, R.useRef)(null), s = (0, R.useContext)(Qp), c = s && i.trigger === "SubmenuTrigger", [l, u] = (0, R.useState)(!1), { popoverProps: d, underlayProps: f, arrowProps: p, placement: m, triggerAnchorPoint: h } = $f({
		...i,
		offset: i.offset ?? 8,
		arrowRef: a,
		groupRef: c ? s : o
	}, e), g = i.popoverRef, _ = Jp(g, !!m && l), v = i.isEntering || !i.shouldSkipAnimation && _ || !1, y = He({
		...i,
		defaultClassName: "react-aria-Popover",
		values: {
			trigger: i.trigger || null,
			placement: m,
			isEntering: v,
			isExiting: t
		}
	}), b = !i.isNonModal || i.trigger === "SubmenuTrigger" || i.trigger === "PreviewTrigger", [x, S] = (0, R.useState)(i.trigger === "PreviewTrigger");
	H(() => {
		g.current && S(b && !g.current.querySelector("[role=dialog]"));
	}, [g, b]), (0, R.useEffect)(() => {
		x && i.trigger !== "PreviewTrigger" && (i.trigger !== "SubmenuTrigger" || dr() !== "pointer") && g.current && !un(g.current) && wr(g.current);
	}, [
		x,
		g,
		i.trigger
	]);
	let C = (0, R.useMemo)(() => {
		let e = y.children;
		for (let t of [Zp, ...r ?? []]) e = /*#__PURE__*/ R.createElement(t.Provider, { value: null }, e);
		return e;
	}, [y.children, r]), [w, T] = (0, R.useState)(null), E = (0, R.useCallback)(() => {
		i.triggerRef.current && T(i.triggerRef.current.getBoundingClientRect().width + "px");
	}, [i.triggerRef]);
	H(E, [E]), qd({
		ref: y.style?.["--trigger-width"] ? void 0 : i.triggerRef,
		onResize: E
	});
	let D = {
		...d.style,
		"--trigger-anchor-point": h ? `${h.x}px ${h.y}px` : void 0,
		...y.style,
		"--trigger-width": y.style?.["--trigger-width"] || w
	};
	H(() => Hf(() => u(!0)), []);
	let O = /*#__PURE__*/ R.createElement(G.div, {
		...U(K(i, { global: !0 }), d),
		...y,
		id: x ? i.id : void 0,
		role: x ? "dialog" : void 0,
		tabIndex: x ? -1 : void 0,
		"aria-label": i["aria-label"],
		"aria-labelledby": i["aria-labelledby"],
		ref: g,
		slot: i.slot || void 0,
		style: D,
		dir: i.dir,
		"data-trigger": i.trigger,
		"data-placement": m,
		"data-entering": v || void 0,
		"data-exiting": t || void 0
	}, !i.isNonModal && /*#__PURE__*/ R.createElement(zp, { onDismiss: e.close }), /*#__PURE__*/ R.createElement(fd.Provider, { value: {
		...p,
		placement: m,
		ref: a
	} }, C), /*#__PURE__*/ R.createElement(zp, { onDismiss: e.close }));
	return c ? /*#__PURE__*/ R.createElement(Kp, {
		...i,
		shouldContainFocus: x && i.trigger !== "PreviewTrigger",
		isExiting: t,
		portalContainer: n ?? s?.current ?? void 0
	}, O) : /*#__PURE__*/ R.createElement(Kp, {
		...i,
		shouldContainFocus: x && i.trigger !== "PreviewTrigger",
		isExiting: t,
		portalContainer: n
	}, !i.isNonModal && e.isOpen && /*#__PURE__*/ R.createElement("div", {
		"data-testid": "underlay",
		...f,
		style: {
			position: "fixed",
			inset: 0
		}
	}), /*#__PURE__*/ R.createElement("div", {
		ref: o,
		style: { display: "contents" }
	}, /*#__PURE__*/ R.createElement(Qp.Provider, { value: o }, O)));
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/menu/useMenuTriggerState.mjs
function tm(e) {
	let t = qp(e), [n, r] = (0, R.useState)(null), [i, a] = (0, R.useState)([]), o = () => {
		a([]), t.close();
	}, s = (e, t) => {
		a((n) => t > n.length ? n : [...n.slice(0, t), e]);
	}, c = (e, t) => {
		a((n) => n[t] === e ? n.slice(0, t) : n);
	};
	return {
		focusStrategy: n,
		...t,
		open(e = null) {
			r(e), t.open();
		},
		toggle(e = null) {
			r(e), t.toggle();
		},
		close() {
			o();
		},
		expandedKeysStack: i,
		openSubmenu: s,
		closeSubmenu: c
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useOverlayTrigger.mjs
function nm(e, t, n) {
	let { type: r } = e, { isOpen: i } = t;
	(0, R.useEffect)(() => {
		n && n.current && Wd.set(n.current, t.close);
	});
	let a;
	r === "menu" ? a = !0 : r === "listbox" && (a = "listbox");
	let o = Me();
	return {
		triggerProps: {
			"aria-haspopup": a,
			"aria-expanded": i,
			"aria-controls": i ? o : void 0,
			onPress: t.toggle
		},
		overlayProps: { id: o }
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Dialog.mjs
var rm = /*#__PURE__*/ (0, R.createContext)(null), im = /*#__PURE__*/ (0, R.createContext)(null);
function am(e) {
	let t = (0, R.useRef)({});
	return /*#__PURE__*/ R.createElement(im.Provider, { value: t }, e.children);
}
var om = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	let { name: n, isVisible: r = !0, children: i, className: a, style: o, render: s, ...c } = e, [l, u] = (0, R.useState)(r ? "visible" : "hidden"), d = (0, R.useContext)(im);
	if (!d) throw Error("<SharedElement> must be rendered inside a <SharedElementTransition>");
	r && l === "hidden" && u("visible"), t = ze(t), H(() => {
		let e = t.current, i = d.current, a = i[n], o = null;
		if (e && r && a) {
			u("visible");
			let t = e.getAnimations(), r = a.style.map(([t, n]) => {
				let r = e.style[t];
				if (t === "translate") {
					let t = a.rect, n = e.getBoundingClientRect(), r = t.left - n?.left, i = t.top - n?.top;
					e.style.translate = `${r}px ${i}px`;
				} else e.style[t] = n;
				return [t, r];
			});
			for (let n of e.getAnimations()) t.includes(n) || n.cancel();
			o = requestAnimationFrame(() => {
				o = null;
				for (let [t, n] of r) e.style[t] = n;
			}), delete i[n];
		} else e && r && !a ? (queueMicrotask(() => (0, ai.flushSync)(() => u("entering"))), o = requestAnimationFrame(() => {
			o = null, u("visible");
		})) : e && !r && queueMicrotask(() => {
			i[n] ? (delete i[n], (0, ai.flushSync)(() => u("exiting")), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => u("hidden")).catch(() => {})) : u("hidden");
		});
		return () => {
			if (o != null && cancelAnimationFrame(o), e && e.isConnected && !e.hasAttribute("data-exiting")) {
				let t = window.getComputedStyle(e);
				if (t.transitionProperty !== "none") {
					let r = t.transitionProperty.split(/\s*,\s*/);
					i[n] = {
						rect: e.getBoundingClientRect(),
						style: r.map((e) => [e, t[e]])
					};
				}
			}
		};
	}, [
		t,
		d,
		n,
		r
	]);
	let f = He({
		children: i,
		className: a,
		style: o,
		render: s,
		values: {
			isEntering: l === "entering",
			isExiting: l === "exiting"
		}
	});
	return l === "hidden" ? null : /*#__PURE__*/ R.createElement(G.div, {
		...c,
		...f,
		ref: t,
		"data-entering": l === "entering" || void 0,
		"data-exiting": l === "exiting" || void 0
	});
}), sm = /*#__PURE__*/ (0, R.createContext)({ isSelected: !1 }), cm = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, sm);
	let { isSelected: n, ...r } = e;
	return /*#__PURE__*/ R.createElement(om, {
		...r,
		ref: t,
		className: e.className || "react-aria-SelectionIndicator",
		name: "SelectionIndicator",
		isVisible: n
	});
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/separator/useSeparator.mjs
function lm(e) {
	let t = K(e, { labelable: !0 }), n;
	return e.orientation === "vertical" && (n = "vertical"), e.elementType === "hr" ? { separatorProps: t } : { separatorProps: {
		...t,
		role: "separator",
		"aria-orientation": n
	} };
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Separator.mjs
var um = /*#__PURE__*/ (0, R.createContext)({}), dm = /*#__PURE__*/ mu(class extends Gl {
	static {
		this.type = "separator";
	}
	filter(e, t) {
		let n = t.getItem(this.prevKey);
		if (n && n.type !== "separator") {
			let n = this.clone();
			return t.addDescendants(n, e), n;
		}
		return null;
	}
}, function(e, t) {
	[e, t] = W(e, t, um);
	let { elementType: n, orientation: r, style: i, className: a, slot: o, ...s } = e, c = n || "hr";
	c === "hr" && r === "vertical" && (c = "div");
	let l = G[c], { separatorProps: u } = lm({
		...s,
		elementType: n,
		orientation: r
	}), d = K(e, { global: !0 });
	return /*#__PURE__*/ R.createElement(l, {
		render: e.render,
		...U(d, u),
		style: i,
		className: a ?? "react-aria-Separator",
		ref: t,
		slot: o || void 0
	});
}), fm = {};
fm = { longPressMessage: "اضغط مطولاً أو اضغط على Alt + السهم لأسفل لفتح القائمة" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/bg-BG.mjs
var pm = {};
pm = { longPressMessage: "Натиснете продължително или натиснете Alt+ стрелка надолу, за да отворите менюто" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/cs-CZ.mjs
var mm = {};
mm = { longPressMessage: "Dlouhým stiskem nebo stisknutím kláves Alt + šipka dolů otevřete nabídku" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/da-DK.mjs
var hm = {};
hm = { longPressMessage: "Langt tryk eller tryk på Alt + pil ned for at åbne menuen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/de-DE.mjs
var gm = {};
gm = { longPressMessage: "Drücken Sie lange oder drücken Sie Alt + Nach-unten, um das Menü zu öffnen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/el-GR.mjs
var _m = {};
_m = { longPressMessage: "Πιέστε παρατεταμένα ή πατήστε Alt + κάτω βέλος για να ανοίξετε το μενού" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/en-US.mjs
var vm = {};
vm = { longPressMessage: "Long press or press Alt + ArrowDown to open menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/es-ES.mjs
var ym = {};
ym = { longPressMessage: "Mantenga pulsado o pulse Alt + flecha abajo para abrir el menú" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/et-EE.mjs
var bm = {};
bm = { longPressMessage: "Menüü avamiseks vajutage pikalt või vajutage klahve Alt + allanool" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/fi-FI.mjs
var xm = {};
xm = { longPressMessage: "Avaa valikko painamalla pohjassa tai näppäinyhdistelmällä Alt + Alanuoli" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/fr-FR.mjs
var Sm = {};
Sm = { longPressMessage: "Appuyez de manière prolongée ou appuyez sur Alt\xA0+\xA0Flèche vers le bas pour ouvrir le menu." };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/he-IL.mjs
var Cm = {};
Cm = { longPressMessage: "לחץ לחיצה ארוכה או הקש Alt + ArrowDown כדי לפתוח את התפריט" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/hr-HR.mjs
var wm = {};
wm = { longPressMessage: "Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/hu-HU.mjs
var Tm = {};
Tm = { longPressMessage: "Nyomja meg hosszan, vagy nyomja meg az Alt + lefele nyíl gombot a menü megnyitásához" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/it-IT.mjs
var Em = {};
Em = { longPressMessage: "Premi a lungo o premi Alt + Freccia giù per aprire il menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ja-JP.mjs
var Dm = {};
Dm = { longPressMessage: "長押しまたは Alt+下矢印キーでメニューを開く" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ko-KR.mjs
var Om = {};
Om = { longPressMessage: "길게 누르거나 Alt + 아래쪽 화살표를 눌러 메뉴 열기" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/lt-LT.mjs
var km = {};
km = { longPressMessage: "Norėdami atidaryti meniu, nuspaudę palaikykite arba paspauskite „Alt + ArrowDown“." };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/lv-LV.mjs
var Am = {};
Am = { longPressMessage: "Lai atvērtu izvēlni, turiet nospiestu vai nospiediet taustiņu kombināciju Alt + lejupvērstā bultiņa" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/nb-NO.mjs
var jm = {};
jm = { longPressMessage: "Langt trykk eller trykk Alt + PilNed for å åpne menyen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/nl-NL.mjs
var Mm = {};
Mm = { longPressMessage: "Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pl-PL.mjs
var Nm = {};
Nm = { longPressMessage: "Naciśnij i przytrzymaj lub naciśnij klawisze Alt + Strzałka w dół, aby otworzyć menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pt-BR.mjs
var Pm = {};
Pm = { longPressMessage: "Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pt-PT.mjs
var Fm = {};
Fm = { longPressMessage: "Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ro-RO.mjs
var Im = {};
Im = { longPressMessage: "Apăsați lung sau apăsați pe Alt + săgeată în jos pentru a deschide meniul" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ru-RU.mjs
var Lm = {};
Lm = { longPressMessage: "Нажмите и удерживайте или нажмите Alt + Стрелка вниз, чтобы открыть меню" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sk-SK.mjs
var Rm = {};
Rm = { longPressMessage: "Ponuku otvoríte dlhým stlačením alebo stlačením klávesu Alt + klávesu so šípkou nadol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sl-SI.mjs
var zm = {};
zm = { longPressMessage: "Za odprtje menija pritisnite in držite gumb ali pritisnite Alt+puščica navzdol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sr-SP.mjs
var Bm = {};
Bm = { longPressMessage: "Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sv-SE.mjs
var Vm = {};
Vm = { longPressMessage: "Håll nedtryckt eller tryck på Alt + pil nedåt för att öppna menyn" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/tr-TR.mjs
var Hm = {};
Hm = { longPressMessage: "Menüyü açmak için uzun basın veya Alt + Aşağı Ok tuşuna basın" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/uk-UA.mjs
var Um = {};
Um = { longPressMessage: "Довго або звичайно натисніть комбінацію клавіш Alt і стрілка вниз, щоб відкрити меню" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/zh-CN.mjs
var Wm = {};
Wm = { longPressMessage: "长按或按 Alt + 向下方向键以打开菜单" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/zh-TW.mjs
var Gm = {};
Gm = { longPressMessage: "長按或按 Alt+向下鍵以開啟功能表" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/intlStrings.mjs
var Km = {};
Km = {
	"ar-AE": fm,
	"bg-BG": pm,
	"cs-CZ": mm,
	"da-DK": hm,
	"de-DE": gm,
	"el-GR": _m,
	"en-US": vm,
	"es-ES": ym,
	"et-EE": bm,
	"fi-FI": xm,
	"fr-FR": Sm,
	"he-IL": Cm,
	"hr-HR": wm,
	"hu-HU": Tm,
	"it-IT": Em,
	"ja-JP": Dm,
	"ko-KR": Om,
	"lt-LT": km,
	"lv-LV": Am,
	"nb-NO": jm,
	"nl-NL": Mm,
	"pl-PL": Nm,
	"pt-BR": Pm,
	"pt-PT": Fm,
	"ro-RO": Im,
	"ru-RU": Lm,
	"sk-SK": Rm,
	"sl-SI": zm,
	"sr-SP": Bm,
	"sv-SE": Vm,
	"tr-TR": Hm,
	"uk-UA": Um,
	"zh-CN": Wm,
	"zh-TW": Gm
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useDescription.mjs
var qm = 0, Jm = /* @__PURE__ */ new Map();
function Ym(e) {
	let [t, n] = (0, R.useState)();
	return H(() => {
		if (!e) return;
		let t = Jm.get(e);
		if (t) n(t.element.id);
		else {
			let r = `react-aria-description-${qm++}`;
			n(r);
			let i = document.createElement("div");
			i.id = r, i.style.display = "none", i.textContent = e, document.body.appendChild(i), t = {
				refCount: 0,
				element: i
			}, Jm.set(e, t);
		}
		return t.refCount++, () => {
			t && --t.refCount === 0 && (t.element.remove(), Jm.delete(e));
		};
	}, [e]), { "aria-describedby": e ? t : void 0 };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useLongPress.mjs
var Xm = 500;
function Zm(e) {
	let { isDisabled: t, pointerType: n, onLongPressStart: r, onLongPressEnd: i, onLongPress: a, threshold: o = Xm, accessibilityDescription: s } = e, c = (0, R.useRef)(void 0), { addGlobalListener: l, removeAllGlobalListeners: u } = ni(), d = (e) => n ? e.pointerType === n : e.pointerType === "mouse" || e.pointerType === "touch", { pressProps: f } = di({
		isDisabled: t,
		onPressStart(e) {
			if (e.continuePropagation(), d(e)) {
				r && r({
					...e,
					type: "longpressstart"
				}), c.current = setTimeout(() => {
					e.target.dispatchEvent(new PointerEvent("pointercancel", { bubbles: !0 })), l(e.target, "click", (e) => e.preventDefault(), { once: !0 }), Xt(e.target).activeElement !== e.target && Yt(e.target), a && a({
						...e,
						type: "longpress"
					}), c.current = void 0;
				}, o), e.pointerType === "touch" && l(e.target, "contextmenu", (e) => e.preventDefault(), { once: !0 });
				let t = Zt(e.target);
				l(t, "pointerup", () => {
					setTimeout(() => {
						u();
					}, 100);
				}, { once: !0 });
			}
		},
		onPressEnd(e) {
			c.current && clearTimeout(c.current), i && d(e) && i({
				...e,
				type: "longpressend"
			});
		}
	});
	return { longPressProps: U(f, Ym(a && !t ? s : void 0)) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useContextMenu.mjs
function Qm(e) {
	let { onContextMenu: t } = e, n = (0, R.useRef)(!1), { longPressProps: r } = Zm({
		onLongPressStart() {
			n.current = !1;
		},
		onLongPress(e) {
			n.current ? n.current = !1 : t?.({
				target: e.target,
				x: e.x,
				y: e.y
			});
		}
	});
	return t ? { contextMenuProps: U(Mn() ? r : {}, {
		onContextMenu(e) {
			e.stopPropagation(), e.preventDefault(), n.current = !0;
			let r = e.currentTarget.getBoundingClientRect();
			t({
				target: e.currentTarget,
				x: e.clientX - r.x,
				y: e.clientY - r.y
			});
		},
		onKeyDown(e) {
			if (kn() && e.ctrlKey && e.key === "Enter") {
				n.current = !1;
				let r = e.currentTarget;
				e.stopPropagation(), setTimeout(() => {
					if (n.current) n.current = !1;
					else {
						let e = r.getBoundingClientRect();
						t({
							target: r,
							x: e.width / 2,
							y: e.height / 2
						});
					}
				}, 10);
			}
		}
	}) } : { contextMenuProps: {} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuTrigger.mjs
function $m(e) {
	return e && e.__esModule ? e.default : e;
}
function eh(e, t, n) {
	let { type: r = "menu", isDisabled: i, trigger: a = "press" } = e, o = Me(), { triggerProps: s, overlayProps: c } = nm({ type: r }, t, n), l = (e, n, r = "first") => {
		if (!e || n.isDefaultPrevented()) return !1;
		t.toggle(r);
	}, { keyboardProps: u } = zr({
		isDisabled: i,
		shortcuts: {
			Enter: (e) => l(a !== "longPress", e, "first"),
			" ": (e) => l(a !== "longPress", e, "first"),
			ArrowDown: (e) => l(a !== "longPress", e, "first"),
			ArrowUp: (e) => l(a !== "longPress", e, "last"),
			"Alt+Enter": (e) => l(a === "longPress", e, "first"),
			"Alt+ ": (e) => l(a === "longPress", e, "first"),
			"Alt+ArrowDown": (e) => l(!0, e, "first"),
			"Alt+ArrowUp": (e) => l(!0, e, "last")
		}
	}), d = Ru($m(Km), "@react-aria/menu"), { longPressProps: f } = Zm({
		isDisabled: i || a !== "longPress",
		accessibilityDescription: d.format("longPressMessage"),
		onLongPressStart() {
			t.close();
		},
		onLongPress() {
			t.open("first");
		}
	}), p = {
		preventFocusOnPress: !0,
		onPressStart(e) {
			e.pointerType !== "touch" && e.pointerType !== "keyboard" && !i && (Yt(e.target), t.open(e.pointerType === "virtual" ? "first" : null));
		},
		onPress(e) {
			e.pointerType === "touch" && !i && (Yt(e.target), t.toggle());
		}
	};
	delete s.onPress;
	let { contextMenuProps: m } = Qm({ onContextMenu(e) {
		let n = e.target.getBoundingClientRect();
		t.setPoint({
			x: n.x + e.x,
			y: n.y + e.y
		}), t.open();
	} });
	(0, R.useEffect)(() => {
		if (t.isOpen && a === "contextMenu") {
			let e = (e) => {
				(e.button === 2 || e.button === 0 && e.ctrlKey === !0) && J(e) === document.body && t.close();
			};
			return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
		}
	}, [t, a]);
	let h;
	if (a === "press") h = {
		...p,
		...u
	};
	else if (a === "longPress") h = {
		...f,
		...u
	};
	else if (a === "contextMenu") {
		h = m;
		let { "aria-haspopup": e, "aria-expanded": t, "aria-controls": n, ...r } = s;
		s = r;
	}
	return {
		menuTriggerProps: {
			...s,
			...h,
			id: o
		},
		menuProps: {
			...c,
			"aria-labelledby": o,
			autoFocus: t.focusStrategy || !0,
			onClose: t.close
		}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/utils.mjs
var th = /* @__PURE__ */ new WeakMap();
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/utils.mjs
function nh(e) {
	return Nn() ? e.altKey : e.ctrlKey;
}
function rh(e, t) {
	let n = `[data-key="${CSS.escape(String(t))}"]`, r = e.current?.dataset.collection;
	return r && (n = `[data-collection="${CSS.escape(r)}"]${n}`), e.current?.querySelector(n);
}
var ih = /* @__PURE__ */ new WeakMap();
function ah(e) {
	let t = Me();
	return ih.set(e, t), t;
}
function oh(e) {
	return ih.get(e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getScrollParents.mjs
function sh(e, t) {
	let n = [], r = document.scrollingElement || document.documentElement;
	for (; e && (Mf(e, t) && n.push(e), e !== r);) e = e.parentElement;
	return n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/scrollIntoView.mjs
function ch(e, t, n = {}) {
	e !== t && lh(e, t, t.getBoundingClientRect(), n);
}
function lh(e, t, n, r = {}) {
	let { block: i = "nearest", inline: a = "nearest" } = r, o = e.scrollTop, s = e.scrollLeft, c = e.getBoundingClientRect(), l = window.getComputedStyle(t), u = window.getComputedStyle(e), d = document.scrollingElement || document.documentElement, f = e === d, p = e === d ? 0 : c.top, m = e === d ? e.clientHeight : c.bottom, h = e === d ? 0 : c.left, g = e === d ? e.clientWidth : c.right, _ = parseFloat(l.scrollMarginTop) || 0, v = parseFloat(l.scrollMarginBottom) || 0, y = parseFloat(l.scrollMarginLeft) || 0, b = parseFloat(l.scrollMarginRight) || 0, x = parseFloat(u.scrollPaddingTop) || 0, S = parseFloat(u.scrollPaddingBottom) || 0, C = parseFloat(u.scrollPaddingLeft) || 0, w = parseFloat(u.scrollPaddingRight) || 0, T = parseFloat(u.borderTopWidth) || 0, E = parseFloat(u.borderBottomWidth) || 0, D = parseFloat(u.borderLeftWidth) || 0, O = parseFloat(u.borderRightWidth) || 0, k = n.top - _, A = n.bottom + v, j = n.left - y, M = n.right + b, N = e === d ? 0 : D + O, P = e === d ? 0 : T + E, ee = e === d ? 0 : e.offsetWidth - e.clientWidth - N, F = e === d ? 0 : e.offsetHeight - e.clientHeight - P, I = p + (f ? 0 : T) + x, L = m - (f ? 0 : E) - S - F, te = h + (f ? 0 : D) + C, ne = g - (f ? 0 : O) - w;
	Mn() && Pn() || u.direction === "ltr" ? ne -= ee : u.direction === "rtl" && (te += ee);
	let re = k < I || A > L, ie = j < te || M > ne;
	if (re && i === "start") o += k - I;
	else if (re && i === "center") o += (k + A) / 2 - (I + L) / 2;
	else if (re && i === "end") o += A - L;
	else if (re && i === "nearest") {
		let e = k - I, t = A - L;
		o += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	if (ie && a === "start") s += j - te;
	else if (ie && a === "center") s += (j + M) / 2 - (te + ne) / 2;
	else if (ie && a === "end") s += M - ne;
	else if (ie && a === "nearest") {
		let e = j - te, t = M - ne;
		s += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	e.scrollTo({
		left: s,
		top: o
	});
}
function uh(e, t = {}) {
	let { containingElement: n } = t;
	if (e && e.isConnected) {
		let t = document.scrollingElement || document.documentElement;
		if (window.getComputedStyle(t).overflow !== "hidden") {
			let { left: t, top: r } = e.getBoundingClientRect();
			e?.scrollIntoView?.({ block: "nearest" });
			let { left: i, top: a } = e.getBoundingClientRect();
			(Math.abs(t - i) > 1 || Math.abs(r - a) > 1) && (n?.scrollIntoView?.({
				block: "center",
				inline: "center"
			}), e.scrollIntoView?.({ block: "nearest" }));
		} else {
			let { left: t, top: r } = e.getBoundingClientRect(), i = sh(e, !0);
			for (let t of i) ch(t, e);
			let { left: a, top: o } = e.getBoundingClientRect();
			if (Math.abs(t - a) > 1 || Math.abs(r - o) > 1) {
				i = n ? sh(n, !0) : [];
				for (let e of i) ch(e, n, {
					block: "center",
					inline: "center"
				});
				for (let t of sh(e, !0)) ch(t, e);
			}
		}
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useTypeSelect.mjs
var dh = 1e3;
function fh(e) {
	let { keyboardDelegate: t, selectionManager: n, onTypeSelect: r } = e, i = (0, R.useRef)({
		search: "",
		timeout: void 0
	});
	return (0, R.useEffect)(() => {
		let e = i.current.timeout;
		return () => {
			clearTimeout(e);
		};
	}, [i]), { typeSelectProps: {
		onKeyDownCapture: t.getKeyForSearch ? (e) => {
			if (i.current.search.length > 0 && e.key === " ") {
				if (e.preventDefault(), (!("continuePropagation" in e) || "continuePropagation" in e && !e.isPropagationStopped()) && e.stopPropagation(), i.current.search += " ", t.getKeyForSearch != null) {
					let e = t.getKeyForSearch(i.current.search, n.focusedKey);
					e ??= t.getKeyForSearch(i.current.search), e != null && (n.setFocusedKey(e), r && r(e));
				}
				clearTimeout(i.current.timeout), i.current.timeout = setTimeout(() => {
					i.current.search = "";
				}, dh);
			}
		} : void 0,
		onKeyDown: t.getKeyForSearch ? (e) => {
			let a = ph(e.key);
			if (!(!a || e.ctrlKey || e.metaKey || e.altKey || !q(e.currentTarget, J(e)) || i.current.search.length === 0 && a === " ")) {
				if (i.current.search += a, t.getKeyForSearch != null) {
					let a = t.getKeyForSearch(i.current.search, n.focusedKey);
					if (a ??= t.getKeyForSearch(i.current.search), a != null) n.setFocusedKey(a), r && r(a), e.preventDefault(), "continuePropagation" in e || e.stopPropagation();
					else {
						i.current.search = "", clearTimeout(i.current.timeout), i.current.timeout = void 0;
						return;
					}
				}
				clearTimeout(i.current.timeout), i.current.timeout = setTimeout(() => {
					i.current.search = "";
				}, dh);
			}
		} : void 0
	} };
}
function ph(e) {
	return e.length === 1 || !/^[A-Z]/i.test(e) ? e : "";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useUpdateLayoutEffect.mjs
function mh(e, t) {
	let n = (0, R.useRef)(!0), r = (0, R.useRef)(null);
	H(() => (n.current = !0, () => {
		n.current = !1;
	}), []), H(() => {
		n.current ? n.current = !1 : (!r.current || t.some((e, t) => !Object.is(e, r[t]))) && e(), r.current = t;
	}, t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableCollection.mjs
function hh(e) {
	let { selectionManager: t, keyboardDelegate: n, ref: r, autoFocus: i = !1, shouldFocusWrap: a = !1, disallowEmptySelection: o = !1, disallowSelectAll: s = !1, escapeKeyBehavior: c = "clearSelection", selectOnFocus: l = t.selectionBehavior === "replace", disallowTypeAhead: u = !1, shouldUseVirtualFocus: d, allowsTabNavigation: f = !1, scrollRef: p = r, linkBehavior: m = "action", UNSTABLE_focusOnEntry: h } = e, { direction: g } = yt(), _ = Bn(), v = (e, n, i) => {
		if (n != null) {
			if (t.isLink(n) && m === "selection" && l && !nh(e)) {
				(0, ai.flushSync)(() => {
					t.setFocusedKey(n, i);
				});
				let a = rh(r, n), o = t.getItemProps(n);
				if (a) {
					_.open(a, e, o.href, o.routerOptions);
					return;
				}
				return !1;
			}
			if (t.setFocusedKey(n, i), t.isLink(n) && m === "override") return !1;
			if (e.shiftKey && t.selectionMode === "multiple") {
				t.extendSelection(n);
				return;
			}
			if (l && !nh(e)) {
				t.replaceSelection(n);
				return;
			}
		}
		return !1;
	}, y = (e) => {
		if (n.getKeyBelow) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyBelow?.(t.focusedKey);
			if (r == null && a && (r = n.getFirstKey?.(t.focusedKey)), r != null) {
				v(e, r);
				return;
			}
		}
		return !1;
	}, b = (e) => {
		if (n.getKeyAbove) {
			let r = t.focusedKey == null ? n.getLastKey?.() : n.getKeyAbove?.(t.focusedKey);
			if (r == null && a && (r = n.getLastKey?.(t.focusedKey)), r != null) {
				v(e, r);
				return;
			}
		}
		return !1;
	}, x = (e) => {
		if (n.getFirstKey) {
			if (t.focusedKey === null && e.shiftKey) return !1;
			let r = n.getFirstKey(t.focusedKey, nd(e));
			if (t.setFocusedKey(r), r != null) {
				if (nd(e) && e.shiftKey && t.selectionMode === "multiple") {
					t.extendSelection(r);
					return;
				}
				if (l) {
					t.replaceSelection(r);
					return;
				}
			}
		}
		return !1;
	}, S = (e) => {
		if (n.getKeyLeftOf) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyLeftOf?.(t.focusedKey);
			if (r == null && a && (r = g === "rtl" ? n.getFirstKey?.(t.focusedKey) : n.getLastKey?.(t.focusedKey)), r != null) {
				v(e, r, g === "rtl" ? "first" : "last");
				return;
			}
		}
		return !1;
	}, C = (e) => {
		if (n.getKeyRightOf) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyRightOf?.(t.focusedKey);
			if (r == null && a && (r = g === "rtl" ? n.getLastKey?.(t.focusedKey) : n.getFirstKey?.(t.focusedKey)), r != null) {
				v(e, r, g === "rtl" ? "last" : "first");
				return;
			}
		}
		return !1;
	}, w = (e) => {
		if (n.getLastKey) {
			if (t.focusedKey === null && e.shiftKey) return !1;
			let r = n.getLastKey(t.focusedKey, nd(e));
			if (t.setFocusedKey(r), r != null) {
				if (nd(e) && e.shiftKey && t.selectionMode === "multiple") {
					t.extendSelection(r);
					return;
				}
				if (l) {
					t.replaceSelection(r);
					return;
				}
			}
		}
		return !1;
	}, T = (e) => {
		if (n.getKeyPageBelow && t.focusedKey != null) {
			let r = n.getKeyPageBelow(t.focusedKey);
			if (r != null) return v(e, r);
		}
		return !1;
	}, E = (e) => {
		if (n.getKeyPageAbove && t.focusedKey != null) {
			let r = n.getKeyPageAbove(t.focusedKey);
			if (r != null) return v(e, r);
		}
		return !1;
	}, D = () => {
		if (t.selectionMode === "multiple" && s !== !0) t.selectAll();
		else return !1;
	}, O = () => {
		if (c === "clearSelection" && !o && t.selectedKeys.size !== 0) t.clearSelection();
		else return !1;
	}, k = () => {
		if (!f && r.current) {
			let e = Sf(r.current, { tabbable: !0 }), t, n;
			do
				n = e.lastChild(), n && (t = n);
			while (n);
			let i = cn();
			t && (!un(t) || i && !yn(i)) && Yt(t);
		}
		return {
			shouldContinuePropagation: !0,
			shouldPreventDefault: !1
		};
	}, A = () => (!f && r.current && r.current.focus(), {
		shouldContinuePropagation: !0,
		shouldPreventDefault: !1
	}), j = (e, t) => ({
		[kn() ? e + "+Shift+Alt" : e + "+Shift+Control"]: t,
		[e + "+Shift"]: t,
		[kn() ? e + "+Alt" : e + "+Control"]: t,
		[e]: t
	}), { keyboardProps: M } = zr({
		shortcuts: {
			...j("ArrowDown", y),
			...j("ArrowUp", b),
			...j("ArrowLeft", S),
			...j("ArrowRight", C),
			...j("PageDown", T),
			...j("PageUp", E)
		},
		allowRepeats: !0
	}), { keyboardProps: N } = zr({ shortcuts: {
		...j("Home", x),
		...j("End", w),
		"Mod+A": D,
		Escape: O,
		Tab: k,
		"Tab+Shift": A
	} }), P = (0, R.useRef)({
		top: 0,
		left: 0
	});
	id(p, "scroll", () => {
		P.current = {
			top: p.current?.scrollTop ?? 0,
			left: p.current?.scrollLeft ?? 0
		};
	});
	let ee = (e) => {
		if (t.isFocused) {
			q(e.currentTarget, J(e)) || t.setFocused(!1);
			return;
		}
		if (!q(e.currentTarget, J(e))) return;
		let i = dr();
		t.setFocused(!0);
		let a = (e) => {
			e != null && (t.setFocusedKey(e), l && !t.isSelected(e) && t.replaceSelection(e));
		};
		if (h && (i === "keyboard" || i === "virtual")) a(h === "first" ? n.getFirstKey?.() : n.getLastKey?.());
		else if (t.focusedKey == null) {
			let r = e.relatedTarget;
			r && e.currentTarget.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? a(t.lastSelectedKey ?? n.getLastKey?.()) : a(t.firstSelectedKey ?? n.getFirstKey?.());
		} else p.current && (p.current.scrollTop = P.current.top, p.current.scrollLeft = P.current.left);
		if (t.focusedKey != null && p.current) {
			let e = rh(r, t.focusedKey);
			e instanceof HTMLElement && (!un(e) && !d && Yt(e), (i === "keyboard" || h && i === "virtual") && uh(e, { containingElement: r.current }));
		}
	}, F = (e) => {
		q(e.currentTarget, e.relatedTarget) || t.setFocused(!1);
	}, I = (0, R.useRef)(!1);
	id(r, Bu, d ? (e) => {
		let { detail: n } = e;
		e.stopPropagation(), t.setFocused(!0), n?.focusStrategy === "first" && (I.current = !0);
	} : void 0);
	let L = n.getFirstKey?.() ?? null;
	mh(() => {
		if (I.current) {
			if (L == null) {
				let e = cn();
				Vu(r.current), Uu(e, null), t.collection.size > 0 && (I.current = !1);
			} else t.setFocusedKey(L), I.current = !1;
		}
	}, [L, t.collection.size]), mh(() => {
		t.collection.size > 0 && (I.current = !1);
	}, [t.focusedKey]), id(r, zu, d ? (e) => {
		e.stopPropagation(), t.setFocused(!1), e.detail?.clearFocusKey && t.setFocusedKey(null);
	} : void 0);
	let te = (0, R.useRef)(i), ne = (0, R.useRef)(!1);
	(0, R.useEffect)(() => {
		if (te.current) {
			let e = null;
			i === "first" && (e = n.getFirstKey?.() ?? null), i === "last" && (e = n.getLastKey?.() ?? null);
			let a = t.selectedKeys;
			if (a.size) {
				for (let n of a) if (t.canSelectItem(n)) {
					e = n;
					break;
				}
			}
			t.setFocused(!0), t.setFocusedKey(e), e != null && l && !a.size && t.canSelectItem(e) && t.replaceSelection(e), e == null && !d && r.current && wr(r.current), t.collection.size > 0 && (te.current = !1, ne.current = !0);
		}
	});
	let re = (0, R.useRef)(t.focusedKey), ie = (0, R.useRef)(null);
	(0, R.useEffect)(() => {
		if (t.isFocused && t.focusedKey != null && (t.focusedKey !== re.current || ne.current) && p.current && r.current) {
			let e = dr(), n = rh(r, t.focusedKey);
			if (!(n instanceof HTMLElement)) return;
			(e === "keyboard" || ne.current) && (ie.current && cancelAnimationFrame(ie.current), ie.current = requestAnimationFrame(() => {
				p.current && (ch(p.current, n), e !== "virtual" && uh(n, { containingElement: r.current }));
			}));
		}
		!d && t.isFocused && t.focusedKey == null && re.current != null && r.current && wr(r.current), re.current = t.focusedKey, ne.current = !1;
	}), (0, R.useEffect)(() => () => {
		ie.current && cancelAnimationFrame(ie.current);
	}, []), id(r, "react-aria-focus-scope-restore", (e) => {
		e.preventDefault(), t.setFocused(!0);
	});
	let ae = {
		...U(N, M),
		onFocus: ee,
		onBlur: F,
		onMouseDown(e) {
			p.current === J(e) && e.preventDefault();
		}
	}, { typeSelectProps: z } = fh({
		keyboardDelegate: n,
		selectionManager: t
	});
	u || (ae = U(z, ae));
	let oe;
	d || (oe = t.focusedKey == null ? 0 : -1);
	let se = ah(t.collection);
	return { collectionProps: U(ae, {
		tabIndex: oe,
		"data-collection": se
	}) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/DOMLayoutDelegate.mjs
var gh = class {
	constructor(e) {
		this.ref = e;
	}
	getItemRect(e) {
		let t = this.ref.current;
		if (!t) return null;
		let n = e == null ? null : rh(this.ref, e);
		if (!n) return null;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
		return {
			x: i.left - r.left - t.clientLeft + t.scrollLeft,
			y: i.top - r.top - t.clientTop + t.scrollTop,
			width: i.width,
			height: i.height
		};
	}
	getContentSize() {
		let e = this.ref.current;
		return {
			width: e?.scrollWidth ?? 0,
			height: e?.scrollHeight ?? 0
		};
	}
	getVisibleRect() {
		let e = this.ref.current;
		return {
			x: e?.scrollLeft ?? 0,
			y: e?.scrollTop ?? 0,
			width: e?.clientWidth ?? 0,
			height: e?.clientHeight ?? 0
		};
	}
}, _h = class {
	constructor(...e) {
		if (e.length === 1) {
			let t = e[0];
			this.collection = t.collection, this.ref = t.ref, this.collator = t.collator, this.disabledKeys = t.disabledKeys || /* @__PURE__ */ new Set(), this.disabledBehavior = t.disabledBehavior || "all", this.orientation = t.orientation || "vertical", this.direction = t.direction, this.layout = t.layout || "stack", this.layoutDelegate = t.layoutDelegate || new gh(t.ref);
		} else this.collection = e[0], this.disabledKeys = e[1], this.ref = e[2], this.collator = e[3], this.layout = "stack", this.orientation = "vertical", this.disabledBehavior = "all", this.layoutDelegate = new gh(this.ref);
		this.layout === "stack" && this.orientation === "vertical" && (this.getKeyLeftOf = void 0, this.getKeyRightOf = void 0);
	}
	isDisabled(e) {
		return this.disabledBehavior === "all" && (e.props?.isDisabled || this.disabledKeys.has(e.key)) && e.props?.disabledBehavior !== "selection";
	}
	findNextNonDisabled(e, t, n = !1) {
		let r = e;
		for (; r != null;) {
			let e = this.collection.getItem(r);
			if (e?.type === "item" && (n || !this.isDisabled(e))) return r;
			r = t(r);
		}
		return null;
	}
	getNextKey(e, t) {
		let n = e;
		return n = this.collection.getKeyAfter(n), this.findNextNonDisabled(n, (e) => this.collection.getKeyAfter(e), t?.includeDisabled);
	}
	getPreviousKey(e, t) {
		let n = e;
		return n = this.collection.getKeyBefore(n), this.findNextNonDisabled(n, (e) => this.collection.getKeyBefore(e), t?.includeDisabled);
	}
	findKey(e, t, n) {
		let r = e, i = this.layoutDelegate.getItemRect(r);
		if (!i || r == null) return null;
		let a = i;
		do {
			if (r = t(r), r == null) break;
			i = this.layoutDelegate.getItemRect(r);
		} while (i && n(a, i) && r != null);
		return r;
	}
	isSameRow(e, t) {
		return e.y === t.y || e.x !== t.x;
	}
	isSameColumn(e, t) {
		return e.x === t.x || e.y !== t.y;
	}
	isReversed(e) {
		let t = this.getNextKey(e), n = rh(this.ref, e);
		if (t != null) {
			let e = rh(this.ref, t);
			return !n || !e ? !1 : n.getBoundingClientRect().top > e.getBoundingClientRect().top;
		}
		let r = this.getPreviousKey(e);
		if (r != null) {
			let e = rh(this.ref, r);
			return !n || !e ? !1 : e.getBoundingClientRect().top > n.getBoundingClientRect().top;
		}
		return !1;
	}
	getKeyBelow(e, t) {
		return this.layout === "grid" && this.orientation === "vertical" ? this.findKey(e, (e) => this.getNextKey(e, t), this.isSameRow) : this.orientation === "vertical" && this.isReversed(e) ? this.getPreviousKey(e, t) : this.getNextKey(e, t);
	}
	getKeyAbove(e, t) {
		return this.layout === "grid" && this.orientation === "vertical" ? this.findKey(e, (e) => this.getPreviousKey(e, t), this.isSameRow) : this.orientation === "vertical" && this.isReversed(e) ? this.getNextKey(e, t) : this.getPreviousKey(e, t);
	}
	getNextColumn(e, t, n) {
		return t ? this.getPreviousKey(e, n) : this.getNextKey(e, n);
	}
	getKeyRightOf(e, t) {
		let n = this.direction === "ltr" ? "getKeyRightOf" : "getKeyLeftOf";
		return this.layoutDelegate[n] ? (e = this.layoutDelegate[n](e), this.findNextNonDisabled(e, (e) => this.layoutDelegate[n](e), t?.includeDisabled)) : this.layout === "grid" ? this.orientation === "vertical" ? this.getNextColumn(e, this.direction === "rtl", t) : this.findKey(e, (e) => this.getNextColumn(e, this.direction === "rtl", t), this.isSameColumn) : this.orientation === "horizontal" ? this.getNextColumn(e, this.direction === "rtl", t) : null;
	}
	getKeyLeftOf(e, t) {
		let n = this.direction === "ltr" ? "getKeyLeftOf" : "getKeyRightOf";
		return this.layoutDelegate[n] ? (e = this.layoutDelegate[n](e), this.findNextNonDisabled(e, (e) => this.layoutDelegate[n](e), t?.includeDisabled)) : this.layout === "grid" ? this.orientation === "vertical" ? this.getNextColumn(e, this.direction === "ltr", t) : this.findKey(e, (e) => this.getNextColumn(e, this.direction === "ltr", t), this.isSameColumn) : this.orientation === "horizontal" ? this.getNextColumn(e, this.direction === "ltr", t) : null;
	}
	getFirstKey() {
		let e = this.collection.getFirstKey();
		return this.findNextNonDisabled(e, (e) => this.collection.getKeyAfter(e));
	}
	getLastKey() {
		let e = this.collection.getLastKey();
		return this.findNextNonDisabled(e, (e) => this.collection.getKeyBefore(e));
	}
	getKeyPageAbove(e) {
		let t = this.ref.current, n = this.layoutDelegate.getItemRect(e);
		if (!n) return null;
		let r = this.isReversed(e);
		if (t && !Mf(t)) return this.getFirstKey();
		let i = e;
		if (this.orientation === "horizontal") {
			let e = Math.max(0, n.x + n.width - this.layoutDelegate.getVisibleRect().width);
			for (; n && n.x > e && i != null;) i = this.getKeyAbove(i), n = i == null ? null : this.layoutDelegate.getItemRect(i);
		} else {
			let e = this.layoutDelegate.getVisibleRect(), t = r ? n.y - e.height : Math.max(0, n.y + n.height - e.height);
			for (; n && n.y > t && i != null;) i = this.getKeyAbove(i), n = i == null ? null : this.layoutDelegate.getItemRect(i);
		}
		return i ?? (r ? this.getLastKey() : this.getFirstKey());
	}
	getKeyPageBelow(e) {
		let t = this.ref.current, n = this.layoutDelegate.getItemRect(e);
		if (!n) return null;
		let r = this.isReversed(e);
		if (t && !Mf(t)) return this.getLastKey();
		let i = e;
		if (this.orientation === "horizontal") {
			let e = Math.min(this.layoutDelegate.getContentSize().width, n.x - n.width + this.layoutDelegate.getVisibleRect().width);
			for (; n && n.x < e && i != null;) i = this.getKeyBelow(i), n = i == null ? null : this.layoutDelegate.getItemRect(i);
		} else {
			let e = Math.min(this.layoutDelegate.getContentSize().height, n.y - n.height + this.layoutDelegate.getVisibleRect().height);
			for (; n && n.y < e && i != null;) i = this.getKeyBelow(i), n = i == null ? null : this.layoutDelegate.getItemRect(i);
		}
		return i ?? (r ? this.getFirstKey() : this.getLastKey());
	}
	getKeyForSearch(e, t) {
		if (!this.collator) return null;
		let n = this.collection, r = t || this.getFirstKey();
		for (; r != null;) {
			let t = n.getItem(r);
			if (!t) return null;
			let i = t.textValue.slice(0, e.length);
			if (t.textValue && this.collator.compare(i, e) === 0) return r;
			r = this.getNextKey(r);
		}
		return null;
	}
}, vh = /* @__PURE__ */ new Map();
function yh(e) {
	let { locale: t } = yt(), n = t + (e ? Object.entries(e).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (vh.has(n)) return vh.get(n);
	let r = new Intl.Collator(t, e);
	return vh.set(n, r), r;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableList.mjs
function bh(e) {
	let { selectionManager: t, collection: n, disabledKeys: r, ref: i, keyboardDelegate: a, layoutDelegate: o, orientation: s } = e, c = yh({
		usage: "search",
		sensitivity: "base"
	}), l = t.disabledBehavior, u = (0, R.useMemo)(() => a || new _h({
		collection: n,
		disabledKeys: r,
		disabledBehavior: l,
		ref: i,
		collator: c,
		layoutDelegate: o,
		orientation: s
	}), [
		a,
		o,
		n,
		r,
		i,
		c,
		l,
		s
	]), { collectionProps: d } = hh({
		...e,
		ref: i,
		selectionManager: t,
		keyboardDelegate: u
	});
	return { listProps: d };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenu.mjs
function xh(e, t, n) {
	let { shouldFocusWrap: r = !0, onKeyDown: i, onKeyUp: a, ...o } = e;
	!e["aria-label"] && e["aria-labelledby"];
	let s = K(e, { labelable: !0 }), { listProps: c } = bh({
		...o,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		shouldFocusWrap: r,
		linkBehavior: "override"
	});
	return th.set(t, {
		onClose: e.onClose,
		onAction: e.onAction,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus
	}), { menuProps: U(s, {
		onKeyDown: i,
		onKeyUp: a
	}, {
		role: "menu",
		...c,
		onKeyDown: (t) => {
			(t.key !== "Escape" || e.shouldUseVirtualFocus) && c.onKeyDown?.(t);
		}
	}) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableItem.mjs
function Sh(e) {
	let { id: t, selectionManager: n, key: r, ref: i, shouldSelectOnPressUp: a, shouldUseVirtualFocus: o, focus: s, isDisabled: c, onAction: l, allowsDifferentPressOrigin: u, linkBehavior: d = "action" } = e, f = Bn();
	t = Me(t);
	let p = (e) => {
		if (e.pointerType === "keyboard" && nh(e)) n.toggleSelection(r);
		else {
			if (n.selectionMode === "none") return;
			if (n.isLink(r)) {
				if (d === "selection" && i.current) {
					let t = n.getItemProps(r);
					f.open(i.current, e, t.href, t.routerOptions), n.setSelectedKeys(n.selectedKeys);
					return;
				}
				if (d === "override" || d === "none") return;
			}
			n.selectionMode === "single" ? n.isSelected(r) && !n.disallowEmptySelection ? n.toggleSelection(r) : n.replaceSelection(r) : e && e.shiftKey ? n.extendSelection(r) : n.selectionBehavior === "toggle" || e && (nd(e) || e.pointerType === "touch" || e.pointerType === "virtual") ? n.toggleSelection(r) : n.replaceSelection(r);
		}
	};
	(0, R.useEffect)(() => {
		r === n.focusedKey && n.isFocused && (o ? Vu(i.current) : s ? s() : cn() !== i.current && i.current && wr(i.current));
	}, [
		i,
		r,
		n.focusedKey,
		n.childFocusStrategy,
		n.isFocused,
		o
	]), c ||= n.isDisabled(r);
	let m = {};
	!o && !c ? m = {
		tabIndex: r === n.focusedKey ? 0 : -1,
		onFocus(e) {
			J(e) === i.current && n.setFocusedKey(r);
		}
	} : c && (m.onMouseDown = (e) => {
		e.preventDefault();
	}), (0, R.useEffect)(() => {
		c && n.focusedKey === r && n.setFocusedKey(null);
	}, [
		n,
		c,
		r
	]);
	let h = n.isLink(r) && d === "override", g = l && e.UNSTABLE_itemBehavior === "action", _ = n.isLink(r) && d !== "selection" && d !== "none", v = !c && n.canSelectItem(r) && !h && !g, y = (l || _) && !c, b = y && (n.selectionBehavior === "replace" ? !v : !v || n.isEmpty), x = y && v && n.selectionBehavior === "replace", S = b || x, C = (0, R.useRef)(null), w = S && v, T = (0, R.useRef)(!1), E = (0, R.useRef)(!1), D = n.getItemProps(r), O = (e) => {
		l && (l(), i.current?.dispatchEvent(new CustomEvent("react-aria-item-action", { bubbles: !0 }))), _ && i.current && f.open(i.current, e, D.href, D.routerOptions);
	}, k = { ref: i };
	a ? (k.onPressStart = (e) => {
		C.current = e.pointerType, T.current = w, e.pointerType === "keyboard" && (!S || wh(e.key)) && p(e);
	}, u ? (k.onPressUp = b ? void 0 : (e) => {
		e.pointerType === "mouse" && v && p(e);
	}, k.onPress = b ? O : (e) => {
		e.pointerType !== "keyboard" && e.pointerType !== "mouse" && v && p(e);
	}) : k.onPress = (e) => {
		if (b || x && e.pointerType !== "mouse") {
			if (e.pointerType === "keyboard" && !Ch(e.key)) return;
			O(e);
		} else e.pointerType !== "keyboard" && v && p(e);
	}) : (k.onPressStart = (e) => {
		C.current = e.pointerType, T.current = w, E.current = b, v && (e.pointerType === "mouse" && !b || e.pointerType === "keyboard" && (!y || wh(e.key))) && p(e);
	}, k.onPress = (e) => {
		(e.pointerType === "touch" || e.pointerType === "pen" || e.pointerType === "virtual" || e.pointerType === "keyboard" && S && Ch(e.key) || e.pointerType === "mouse" && E.current) && (S ? O(e) : v && p(e));
	});
	let A = oh(n.collection);
	if (m["data-collection"] = A, m["data-key"] = r, k.preventFocusOnPress = o, o && (k = U(k, {
		onPressStart(e) {
			e.pointerType !== "touch" && (n.setFocused(!0), n.setFocusedKey(r));
		},
		onPress(e) {
			e.pointerType === "touch" && (n.setFocused(!0), n.setFocusedKey(r));
		}
	})), D) for (let e of [
		"onPressStart",
		"onPressEnd",
		"onPressChange",
		"onPress",
		"onPressUp",
		"onClick"
	]) D[e] && (k[e] = me(k[e], D[e]));
	let { pressProps: j, isPressed: M } = di(k), N = x ? (e) => {
		C.current === "mouse" && (e.stopPropagation(), e.preventDefault(), O(e));
	} : void 0, { longPressProps: P } = Zm({
		isDisabled: !w,
		onLongPress(e) {
			e.pointerType === "touch" && (p(e), n.setSelectionBehavior("toggle"));
		}
	}), ee = (e) => {
		C.current === "touch" && T.current && e.preventDefault();
	}, F = d !== "none" && n.isLink(r) ? (e) => {
		Hn.isOpening || e.preventDefault();
	} : void 0, I = U(m, v || b || o && !c ? j : {}, w ? P : {}, {
		onDoubleClick: N,
		onDragStartCapture: ee,
		onClick: F,
		id: t
	}, o ? { onMouseDown: (e) => e.preventDefault() } : void 0), L = (e) => {
		let t = e;
		for (; t && t !== i.current;) {
			let e = t.getAttribute("data-collection");
			if (e != null) return e !== A;
			t = t.parentElement;
		}
		return yn(e);
	}, te = I.onPointerDown;
	I.onPointerDown = (e) => {
		let t = J(e);
		t && t !== i.current && L(t) ? e.stopPropagation() : te?.(e);
	};
	let ne = I.onMouseDown;
	return I.onMouseDown = (e) => {
		let t = J(e);
		t && t !== i.current && L(t) ? e.stopPropagation() : ne?.(e);
	}, {
		itemProps: I,
		isPressed: M,
		isSelected: n.isSelected(r),
		isFocused: n.isFocused && n.focusedKey === r,
		isDisabled: c,
		allowsSelection: v,
		hasAction: S
	};
}
function Ch(e) {
	return e === "Enter";
}
function wh(e) {
	return e === " ";
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/getChildNodes.mjs
function Th(e, t) {
	return typeof t.getChildren == "function" ? t.getChildren(e.key) : e.childNodes;
}
function Eh(e) {
	return Dh(e, 0);
}
function Dh(e, t) {
	if (t < 0) return;
	let n = 0;
	for (let r of e) {
		if (n === t) return r;
		n++;
	}
}
function Oh(e, t, n) {
	if (t.parentKey === n.parentKey) return t.index - n.index;
	let r = [...kh(e, t), t], i = [...kh(e, n), n], a = r.slice(0, i.length).findIndex((e, t) => e !== i[t]);
	return a === -1 ? r.findIndex((e) => e === n) >= 0 ? 1 : (i.findIndex((e) => e === t), -1) : (t = r[a], n = i[a], t.index - n.index);
}
function kh(e, t) {
	let n = [], r = t;
	for (; r?.parentKey != null;) r = e.getItem(r.parentKey), r && n.unshift(r);
	return n;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/getItemCount.mjs
var Ah = /* @__PURE__ */ new WeakMap();
function jh(e) {
	let t = Ah.get(e);
	if (t != null) return t;
	let n = 0, r = (t) => {
		for (let i of t) i.type === "section" ? r(Th(i, e)) : i.type === "item" && n++;
	};
	return r(e), Ah.set(e, n), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuItem.mjs
function Mh(e, t, n) {
	let { id: r, key: i, closeOnSelect: a, shouldCloseOnSelect: o, isVirtualized: s, "aria-haspopup": c, onPressStart: l, onPressUp: u, onPress: d, onPressChange: f, onPressEnd: p, onClick: m, onHoverStart: h, onHoverChange: g, onHoverEnd: _, onKeyDown: v, onKeyUp: y, onFocus: b, onFocusChange: x, onBlur: S, selectionManager: C = t.selectionManager } = e, w = !!c, T = w && e["aria-expanded"] === "true", E = e.isDisabled ?? C.isDisabled(i), D = e.isSelected ?? C.isSelected(i), O = th.get(t), k = t.collection.getItem(i), A = e.onClose || O.onClose, j = Bn(), M = () => {
		if (!w && (k?.props?.onAction ? k.props.onAction() : e.onAction && e.onAction(i), O.onAction)) {
			let e = O.onAction;
			e(i, k?.value);
		}
	}, N = "menuitem";
	w || (C.selectionMode === "single" ? N = "menuitemradio" : C.selectionMode === "multiple" && (N = "menuitemcheckbox"));
	let P = Pe(), ee = Pe(), F = Pe(), I = {
		id: r,
		"aria-disabled": E || void 0,
		role: N,
		"aria-label": e["aria-label"],
		"aria-labelledby": P,
		"aria-describedby": [
			e["aria-describedby"],
			ee,
			F
		].filter(Boolean).join(" ") || void 0,
		"aria-controls": e["aria-controls"],
		"aria-haspopup": c,
		"aria-expanded": e["aria-expanded"]
	};
	if (C.selectionMode !== "none" && !w && (I["aria-checked"] = D), s) {
		let e = Number(k?.index);
		I["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1, I["aria-setsize"] = jh(t.collection);
	}
	let L = (0, R.useRef)(!1), te = (e) => {
		f?.(e), L.current = e;
	}, ne = (0, R.useRef)(null), re = (e) => {
		e.pointerType !== "keyboard" && (ne.current = { pointerType: e.pointerType }), e.pointerType === "mouse" && (L.current || e.target.click()), u?.(e);
	}, ie = (e) => {
		m?.(e), M(), Kn(e, j, k.props.href, k?.props.routerOptions);
		let t = ne.current?.pointerType === "keyboard" ? ne.current?.key === "Enter" || C.selectionMode === "none" || C.isLink(i) : C.selectionMode !== "multiple" || C.isLink(i);
		t = o ?? a ?? t, A && !w && t && A(), ne.current = null;
	}, { itemProps: ae, isFocused: z } = Sh({
		id: r,
		selectionManager: C,
		key: i,
		ref: n,
		shouldSelectOnPressUp: !0,
		allowsDifferentPressOrigin: !0,
		linkBehavior: "none",
		shouldUseVirtualFocus: O.shouldUseVirtualFocus
	}), { pressProps: oe, isPressed: se } = di({
		onPressStart: l,
		onPress: d,
		onPressUp: re,
		onPressChange: te,
		onPressEnd: p,
		isDisabled: E
	}), { hoverProps: ce } = Di({
		isDisabled: E,
		onHoverStart(e) {
			!ur() && !(T && c) && (C.setFocused(!0), C.setFocusedKey(i)), h?.(e);
		},
		onHoverChange: g,
		onHoverEnd: _
	}), { keyboardProps: B } = zr({
		shortcuts: {
			" ": (e) => {
				ne.current = {
					pointerType: "keyboard",
					key: " "
				}, J(e).click(), fr("keyboard");
			},
			Enter: (e) => {
				ne.current = {
					pointerType: "keyboard",
					key: "Enter"
				};
				let t = J(e);
				if (t.tagName !== "A") t.click(), fr("keyboard");
				else return fr("keyboard"), {
					shouldPreventDefault: !1,
					shouldContinuePropagation: !1
				};
			}
		},
		onKeyDown: v,
		onKeyUp: y
	}), { focusableProps: V } = Wr({
		onBlur: S,
		onFocus: b,
		onFocusChange: x
	}, n), le = K(k?.props);
	delete le.id;
	let ue = Gn(k?.props);
	return {
		menuItemProps: {
			...I,
			...U(le, ue, w ? {
				onFocus: ae.onFocus,
				"data-collection": ae["data-collection"],
				"data-key": ae["data-key"]
			} : ae, oe, ce, B, V, O.shouldUseVirtualFocus || w ? { onMouseDown: (e) => e.preventDefault() } : void 0, E ? void 0 : { onClick: ie }),
			tabIndex: ae.tabIndex != null && T && !O.shouldUseVirtualFocus ? -1 : ae.tabIndex
		},
		labelProps: { id: P },
		descriptionProps: { id: ee },
		keyboardShortcutProps: { id: F },
		isFocused: z,
		isFocusVisible: z && C.isFocused && ur() && !T,
		isSelected: D,
		isPressed: se,
		isDisabled: E
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuSection.mjs
function Nh(e) {
	let { heading: t, "aria-label": n } = e, r = Me();
	return {
		itemProps: { role: "presentation" },
		headingProps: t ? {
			id: r,
			role: "presentation"
		} : {},
		groupProps: {
			role: "group",
			"aria-label": n,
			"aria-labelledby": t ? r : void 0
		}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/inertValue.mjs
function Ph(e) {
	let t = R.version.split(".");
	return parseInt(t[0], 10) >= 19 ? e : e ? "true" : void 0;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLoadMoreSentinel.mjs
function Fh(e, t) {
	let { collection: n, onLoadMore: r, scrollOffset: i = 1, direction: a = "end" } = e, o = (0, R.useRef)(null), s = ti((e) => {
		for (let t of e) t.isIntersecting && r && r();
	});
	H(() => {
		if (t.current) {
			let e = 100 * i, n = a === "start" ? `${e}% 0px 0px 0px` : `0px ${e}% ${e}% ${e}%`;
			o.current = new IntersectionObserver(s, {
				root: Nf(t?.current),
				rootMargin: n
			}), o.current.observe(t.current);
		}
		return () => {
			o.current && o.current.disconnect();
		};
	}, [
		n,
		t,
		i,
		a
	]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/selection/Selection.mjs
var Ih = class e extends Set {
	constructor(t, n, r) {
		super(t), t instanceof e ? (this.anchorKey = n ?? t.anchorKey, this.currentKey = r ?? t.currentKey) : (this.anchorKey = n ?? null, this.currentKey = r ?? null);
	}
}, Lh = class e {
	constructor(e, t, n) {
		this.collection = e, this.state = t, this.allowsCellSelection = n?.allowsCellSelection ?? !1, this._isSelectAll = null, this.layoutDelegate = n?.layoutDelegate || null, this.fullCollection = n?.fullCollection || null;
	}
	get selectionMode() {
		return this.state.selectionMode;
	}
	get disallowEmptySelection() {
		return this.state.disallowEmptySelection;
	}
	get selectionBehavior() {
		return this.state.selectionBehavior;
	}
	setSelectionBehavior(e) {
		this.state.setSelectionBehavior(e);
	}
	get isFocused() {
		return this.state.isFocused;
	}
	setFocused(e) {
		this.state.setFocused(e);
	}
	get focusedKey() {
		return this.state.focusedKey;
	}
	get childFocusStrategy() {
		return this.state.childFocusStrategy;
	}
	setFocusedKey(e, t) {
		(e == null || this.collection.getItem(e)) && this.state.setFocusedKey(e, t);
	}
	get selectedKeys() {
		return this.state.selectedKeys === "all" ? new Set(this.getSelectAllKeys()) : this.state.selectedKeys;
	}
	get rawSelection() {
		return this.state.selectedKeys;
	}
	isSelected(e) {
		if (this.state.selectionMode === "none") return !1;
		let t = this.getKey(e);
		return t == null ? !1 : this.state.selectedKeys === "all" ? this.canSelectItem(t) : this.state.selectedKeys.has(t);
	}
	get isEmpty() {
		return this.state.selectedKeys !== "all" && this.state.selectedKeys.size === 0;
	}
	get isSelectAll() {
		if (this.isEmpty) return !1;
		if (this.state.selectedKeys === "all") return !0;
		if (this._isSelectAll != null) return this._isSelectAll;
		let e = this.getSelectAllKeys(), t = this.state.selectedKeys;
		return this._isSelectAll = e.every((e) => t.has(e)), this._isSelectAll;
	}
	get firstSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && Oh(this.collection, n, e) < 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get lastSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && Oh(this.collection, n, e) > 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get disabledKeys() {
		return this.state.disabledKeys;
	}
	get disabledBehavior() {
		return this.state.disabledBehavior;
	}
	extendSelection(e) {
		if (this.selectionMode === "none") return;
		if (this.selectionMode === "single") {
			this.replaceSelection(e);
			return;
		}
		let t = this.getKey(e);
		if (t == null) return;
		let n;
		if (this.state.selectedKeys === "all") n = new Ih([t], t, t);
		else {
			let e = this.state.selectedKeys, r = e.anchorKey ?? t;
			n = new Ih(e, r, t);
			for (let i of this.getKeyRange(r, e.currentKey ?? t)) n.delete(i);
			for (let e of this.getKeyRange(t, r)) this.canSelectItem(e) && n.add(e);
		}
		this.state.setSelectedKeys(n);
	}
	getKeyRange(e, t) {
		let n = this.collection.getItem(e), r = this.collection.getItem(t);
		return n && r ? Oh(this.collection, n, r) <= 0 ? this.getKeyRangeInternal(e, t) : this.getKeyRangeInternal(t, e) : [];
	}
	getKeyRangeInternal(e, t) {
		if (this.layoutDelegate?.getKeyRange) return this.layoutDelegate.getKeyRange(e, t);
		let n = [], r = e;
		for (; r != null;) {
			let e = this.collection.getItem(r);
			if (e && (e.type === "item" || e.type === "cell" && this.allowsCellSelection) && n.push(r), r === t) return n;
			r = this.collection.getKeyAfter(r);
		}
		return [];
	}
	getKey(e) {
		let t = this.collection.getItem(e);
		if (!t || t.type === "cell" && this.allowsCellSelection) return e;
		for (; t && t.type !== "item" && t.parentKey != null;) t = this.collection.getItem(t.parentKey);
		return !t || t.type !== "item" ? null : t.key;
	}
	toggleSelection(e) {
		if (this.selectionMode === "none") return;
		if (this.selectionMode === "single" && !this.isSelected(e)) {
			this.replaceSelection(e);
			return;
		}
		let t = this.getKey(e);
		if (t == null) return;
		let n = new Ih(this.state.selectedKeys === "all" ? this.getSelectAllKeys() : this.state.selectedKeys);
		n.has(t) ? n.delete(t) : this.canSelectItem(t) && (n.add(t), n.anchorKey = t, n.currentKey = t), !(this.disallowEmptySelection && n.size === 0) && this.state.setSelectedKeys(n);
	}
	replaceSelection(e) {
		if (this.selectionMode === "none") return;
		let t = this.getKey(e);
		if (t == null) return;
		let n = this.canSelectItem(t) ? new Ih([t], t, t) : new Ih();
		this.state.setSelectedKeys(n);
	}
	setSelectedKeys(e) {
		if (this.selectionMode === "none") return;
		let t = new Ih();
		for (let n of e) {
			let e = this.getKey(n);
			if (e != null && (t.add(e), this.selectionMode === "single")) break;
		}
		this.state.setSelectedKeys(t);
	}
	getSelectAllKeys() {
		let e = this.fullCollection ?? this.collection, t = [], n = (r) => {
			for (; r != null;) {
				if (this.canSelectItemIn(r, e)) {
					let i = e.getItem(r);
					i?.type === "item" && t.push(r), i?.hasChildNodes && (this.allowsCellSelection || i.type !== "item") && n(Eh(Th(i, e))?.key ?? null);
				}
				r = e.getKeyAfter(r);
			}
		};
		return n(e.getFirstKey()), t;
	}
	selectAll() {
		!this.isSelectAll && this.selectionMode === "multiple" && this.state.setSelectedKeys("all");
	}
	clearSelection() {
		!this.disallowEmptySelection && (this.state.selectedKeys === "all" || this.state.selectedKeys.size > 0) && this.state.setSelectedKeys(new Ih());
	}
	toggleSelectAll() {
		this.isSelectAll ? this.clearSelection() : this.selectAll();
	}
	select(e, t) {
		this.selectionMode !== "none" && (this.selectionMode === "single" ? this.isSelected(e) && !this.disallowEmptySelection ? this.toggleSelection(e) : this.replaceSelection(e) : this.selectionBehavior === "toggle" || t && (t.pointerType === "touch" || t.pointerType === "virtual") ? this.toggleSelection(e) : this.replaceSelection(e));
	}
	isSelectionEqual(e) {
		if (e === this.state.selectedKeys) return !0;
		let t = this.selectedKeys;
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	canSelectItem(e) {
		return this.canSelectItemIn(e, this.collection);
	}
	canSelectItemIn(e, t) {
		if (this.state.selectionMode === "none" || this.state.disabledKeys.has(e)) return !1;
		let n = t.getItem(e);
		return !(!n || n?.props?.isDisabled || n.type === "cell" && !this.allowsCellSelection);
	}
	isDisabled(e) {
		let t = this.collection.getItem(e);
		return this.state.disabledBehavior === "all" && (this.state.disabledKeys.has(e) || !!t?.props?.isDisabled) && t?.props?.disabledBehavior !== "selection";
	}
	isLink(e) {
		return !!this.collection.getItem(e)?.props?.href;
	}
	getItemProps(e) {
		return this.collection.getItem(e)?.props;
	}
	withCollection(t) {
		return new e(t, this.state, {
			allowsCellSelection: this.allowsCellSelection,
			layoutDelegate: this.layoutDelegate || void 0,
			fullCollection: this.fullCollection ?? this.collection
		});
	}
}, Rh = class {
	constructor(e, { expandedKeys: t } = {}) {
		this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.iterable = e, t ||= /* @__PURE__ */ new Set();
		let n = (e) => {
			if (this.keyMap.set(e.key, e), e.childNodes && (e.type === "section" || t.has(e.key))) for (let t of e.childNodes) n(t);
		};
		for (let t of e) n(t);
		let r = null, i = 0;
		for (let [e, t] of this.keyMap) r ? (r.nextKey = e, t.prevKey = r.key) : (this.firstKey = e, t.prevKey = void 0), t.type === "item" && (t.index = i++), r = t, r.nextKey = void 0;
		this.lastKey = r?.key ?? null;
	}
	*[Symbol.iterator]() {
		yield* this.iterable;
	}
	get size() {
		return this.keyMap.size;
	}
	getKeys() {
		return this.keyMap.keys();
	}
	getKeyBefore(e) {
		let t = this.keyMap.get(e);
		return t ? t.prevKey ?? null : null;
	}
	getKeyAfter(e) {
		let t = this.keyMap.get(e);
		return t ? t.nextKey ?? null : null;
	}
	getFirstKey() {
		return this.firstKey;
	}
	getLastKey() {
		return this.lastKey;
	}
	getItem(e) {
		return this.keyMap.get(e) ?? null;
	}
	at(e) {
		let t = [...this.getKeys()];
		return this.getItem(t[e]);
	}
}, zh = class {
	build(e, t) {
		return this.context = t, Bh(() => this.iterateCollection(e));
	}
	*iterateCollection(e) {
		let { children: t, items: n } = e;
		if (R.isValidElement(t) && t.type === R.Fragment) yield* this.iterateCollection({
			children: t.props.children,
			items: n
		});
		else if (typeof t == "function") {
			if (!n) throw Error("props.children was a function but props.items is missing");
			let e = 0;
			for (let r of n) yield* this.getFullNode({
				value: r,
				index: e
			}, { renderer: t }), e++;
		} else {
			let e = [];
			R.Children.forEach(t, (t) => {
				t && e.push(t);
			});
			let n = 0;
			for (let t of e) {
				let e = this.getFullNode({
					element: t,
					index: n
				}, {});
				for (let t of e) n++, yield t;
			}
		}
	}
	getKey(e, t, n, r) {
		if (e.key != null) return e.key;
		if (t.type === "cell" && t.key != null) return `${r}${t.key}`;
		let i = t.value;
		if (i != null) {
			let e = i.key ?? i.id;
			if (e == null) throw Error("No key found for item");
			return e;
		}
		return r ? `${r}.${t.index}` : `$.${t.index}`;
	}
	getChildState(e, t) {
		return { renderer: t.renderer || e.renderer };
	}
	*getFullNode(e, t, n, r) {
		if (R.isValidElement(e.element) && e.element.type === R.Fragment) {
			let i = [];
			R.Children.forEach(e.element.props.children, (e) => {
				i.push(e);
			});
			let a = e.index ?? 0;
			for (let e of i) yield* this.getFullNode({
				element: e,
				index: a++
			}, t, n, r);
			return;
		}
		let i = e.element;
		if (!i && e.value && t && t.renderer) {
			let n = this.cache.get(e.value);
			if (n && (!n.shouldInvalidate || !n.shouldInvalidate(this.context))) {
				n.index = e.index, n.parentKey = r ? r.key : null, yield n;
				return;
			}
			i = t.renderer(e.value);
		}
		if (R.isValidElement(i)) {
			let a = i.type;
			if (typeof a != "function" && typeof a.getCollectionNode != "function") {
				let e = i.type;
				throw Error(`Unknown element <${e}> in collection.`);
			}
			let o = a.getCollectionNode(i.props, this.context), s = e.index ?? 0, c = o.next();
			for (; !c.done && c.value;) {
				let a = c.value;
				e.index = s;
				let l = a.key ?? null;
				l ??= a.element ? null : this.getKey(i, e, t, n);
				let u = [...this.getFullNode({
					...a,
					key: l,
					index: s,
					wrapper: Vh(e.wrapper, a.wrapper)
				}, this.getChildState(t, a), n ? `${n}${i.key}` : i.key, r)];
				for (let t of u) {
					if (t.value = a.value ?? e.value ?? null, t.value && this.cache.set(t.value, t), e.type && t.type !== e.type) throw Error(`Unsupported type <${Hh(t.type)}> in <${Hh(r?.type ?? "unknown parent type")}>. Only <${Hh(e.type)}> is supported.`);
					s++, yield t;
				}
				c = o.next(u);
			}
			return;
		}
		if (e.key == null || e.type == null) return;
		let a = this, o = {
			type: e.type,
			props: e.props,
			key: e.key,
			parentKey: r ? r.key : null,
			value: e.value ?? null,
			level: (r?.level ?? 0) + +(r?.type === "item"),
			index: e.index,
			rendered: e.rendered,
			textValue: e.textValue ?? "",
			"aria-label": e["aria-label"],
			wrapper: e.wrapper,
			shouldInvalidate: e.shouldInvalidate,
			hasChildNodes: e.hasChildNodes || !1,
			childNodes: Bh(function* () {
				if (!e.hasChildNodes || !e.childNodes) return;
				let n = 0;
				for (let r of e.childNodes()) {
					r.key != null && (r.key = `${o.key}${r.key}`);
					let e = a.getFullNode({
						...r,
						index: n
					}, a.getChildState(t, r), o.key, o);
					for (let t of e) n++, yield t;
				}
			})
		};
		yield o;
	}
	constructor() {
		this.cache = /* @__PURE__ */ new WeakMap();
	}
};
function Bh(e) {
	let t = [], n = null;
	return { *[Symbol.iterator]() {
		for (let e of t) yield e;
		n ||= e();
		for (let e of n) t.push(e), yield e;
	} };
}
function Vh(e, t) {
	if (e && t) return (n) => e(t(n));
	if (e) return e;
	if (t) return t;
}
function Hh(e) {
	return e[0].toUpperCase() + e.slice(1);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/useCollection.mjs
function Uh(e, t, n) {
	let r = (0, R.useMemo)(() => new zh(), []), { children: i, items: a, collection: o } = e;
	return (0, R.useMemo)(() => o || t(r.build({
		children: i,
		items: a
	}, n)), [
		r,
		i,
		a,
		o,
		n,
		t
	]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/selection/useMultipleSelectionState.mjs
function Wh(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function Gh(e) {
	let { selectionMode: t = "none", disallowEmptySelection: n = !1, allowDuplicateSelectionEvents: r, selectionBehavior: i = "toggle", disabledBehavior: a = "all" } = e, o = (0, R.useRef)(!1), [, s] = (0, R.useState)(!1), c = (0, R.useRef)(null), l = (0, R.useRef)(null), [, u] = (0, R.useState)(null), [d, f] = od((0, R.useMemo)(() => Kh(e.selectedKeys), [e.selectedKeys]), (0, R.useMemo)(() => Kh(e.defaultSelectedKeys, new Ih()), [e.defaultSelectedKeys]), e.onSelectionChange), p = (0, R.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), [m, h] = (0, R.useState)(i);
	i === "replace" && m === "toggle" && typeof d == "object" && d.size === 0 && h("replace");
	let g = (0, R.useRef)(i);
	return (0, R.useEffect)(() => {
		i !== g.current && (h(i), g.current = i);
	}, [i]), {
		selectionMode: t,
		disallowEmptySelection: n,
		selectionBehavior: m,
		setSelectionBehavior: h,
		get isFocused() {
			return o.current;
		},
		setFocused(e) {
			o.current = e, s(e);
		},
		get focusedKey() {
			return c.current;
		},
		get childFocusStrategy() {
			return l.current;
		},
		setFocusedKey(e, t = "first") {
			c.current = e, l.current = t, u(e);
		},
		selectedKeys: d,
		setSelectedKeys(e) {
			(r || !Wh(e, d)) && f(e);
		},
		disabledKeys: p,
		disabledBehavior: a
	};
}
function Kh(e, t) {
	return e ? e === "all" ? "all" : new Ih(e) : t;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/tree/useTreeState.mjs
function qh(e) {
	let { onExpandedChange: t } = e, [n, r] = od(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : /* @__PURE__ */ new Set(), t), i = Gh(e), a = (0, R.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), o = Uh(e, (0, R.useCallback)((e) => new Rh(e, { expandedKeys: n }), [n]), null);
	return (0, R.useEffect)(() => {
		i.focusedKey != null && !o.getItem(i.focusedKey) && i.setFocusedKey(null);
	}, [o, i.focusedKey]), {
		collection: o,
		expandedKeys: n,
		disabledKeys: a,
		toggleKey: (e) => {
			r(Jh(n, e));
		},
		setExpandedKeys: r,
		selectionManager: new Lh(o, i)
	};
}
function Jh(e, t) {
	let n = new Set(e);
	return n.has(t) ? n.delete(t) : n.add(t), n;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Menu.mjs
var Yh = /*#__PURE__*/ (0, R.createContext)(null), Xh = /*#__PURE__*/ (0, R.createContext)(null), Zh = /*#__PURE__*/ (0, R.createContext)(null), Qh = /*#__PURE__*/ (0, R.createContext)(null);
function $h(e) {
	let t = tm(e), n = (0, R.useRef)(null), { menuTriggerProps: r, menuProps: i } = eh({
		...e,
		type: "menu"
	}, t, n), a = (0, R.useRef)(null);
	return Qe() ? null : /*#__PURE__*/ R.createElement(Ve, { values: [
		[Yh, {
			...i,
			ref: a
		}],
		[rm, t],
		[Zh, t],
		[Zp, {
			trigger: "MenuTrigger",
			triggerRef: n,
			scrollRef: a,
			placement: "bottom start",
			"aria-labelledby": i["aria-labelledby"],
			offset: e.trigger === "contextMenu" ? 0 : void 0
		}]
	] }, /*#__PURE__*/ R.createElement(Bp, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var eg = /*#__PURE__*/ (0, R.createContext)(null);
(class extends Gl {
	static {
		this.type = "submenutrigger";
	}
	filter(e, t, n) {
		let r = e.getItem(this.firstChildKey);
		if (r && n(r.textValue, this)) {
			let n = this.clone();
			return t.addDescendants(n, e), n;
		}
		return null;
	}
});
var tg = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	return [e, t] = W(e, t, Yh), /*#__PURE__*/ R.createElement(ou, { content: /*#__PURE__*/ R.createElement(_u, e) }, (n) => /*#__PURE__*/ R.createElement(ng, {
		props: e,
		collection: n,
		menuRef: t
	}));
});
function ng({ props: e, collection: t, menuRef: n }) {
	[e, n] = W(e, n, sd);
	let { filter: r, ...i } = e, a = (0, R.useMemo)(() => r ? t.filter(r) : t, [t, r]), o = qh({
		...e,
		collection: a,
		children: void 0
	}), s = (0, R.useContext)(Zh), { isVirtualized: c, CollectionRoot: l } = (0, R.useContext)(Cu), { menuProps: u } = xh({
		...e,
		isVirtualized: c,
		onClose: e.onClose || s?.close
	}, o, n), d = He({
		...e,
		children: void 0,
		defaultClassName: "react-aria-Menu",
		values: { isEmpty: o.collection.size === 0 }
	}), f = null;
	o.collection.size === 0 && e.renderEmptyState && (f = /*#__PURE__*/ R.createElement("div", {
		role: "menuitem",
		style: { display: "contents" }
	}, e.renderEmptyState()));
	let p = K(e, { global: !0 });
	return /*#__PURE__*/ R.createElement(tf, null, /*#__PURE__*/ R.createElement(G.div, {
		...U(p, d, u),
		ref: n,
		slot: e.slot || void 0,
		"data-empty": o.collection.size === 0 || void 0,
		onScroll: e.onScroll
	}, /*#__PURE__*/ R.createElement(Ve, { values: [
		[Xh, o],
		[um, { elementType: "div" }],
		[yu, {
			name: "MenuSection",
			render: ig
		}],
		[eg, {
			parentMenuRef: n,
			shouldUseVirtualFocus: i?.shouldUseVirtualFocus
		}],
		[ag, { shouldCloseOnSelect: e.shouldCloseOnSelect }],
		[sd, null],
		[cd, null],
		[Qh, o.selectionManager],
		[Zh, s ?? tm({})]
	] }, /*#__PURE__*/ R.createElement(am, null, /*#__PURE__*/ R.createElement(l, {
		collection: o.collection,
		persistedKeys: wu(o.selectionManager.focusedKey),
		scrollRef: n
	}))), f));
}
var rg = class extends Lh {
	constructor(e, t) {
		super(e.collection, t), this.parent = e;
	}
	get focusedKey() {
		return this.parent.focusedKey;
	}
	get isFocused() {
		return this.parent.isFocused;
	}
	setFocusedKey(e, t) {
		return this.parent.setFocusedKey(e, t);
	}
	setFocused(e) {
		this.parent.setFocused(e);
	}
	get childFocusStrategy() {
		return this.parent.childFocusStrategy;
	}
};
function ig(e, t, n, r = "react-aria-MenuSection") {
	let i = (0, R.useContext)(Xh), { CollectionBranch: a } = (0, R.useContext)(Cu), [o, s] = Ge(), { headingProps: c, groupProps: l } = Nh({
		heading: s,
		"aria-label": n.props["aria-label"] ?? void 0
	}), u = He({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		className: n.props?.className,
		style: n.props?.style,
		values: void 0
	}), d = (0, R.useContext)(Qh), f = Gh(e), p = e.selectionMode == null ? d : new rg(d, f), m = We(ag)?.shouldCloseOnSelect, h = K(e, { global: !0 });
	return delete h.id, /*#__PURE__*/ R.createElement(G.section, {
		...U(h, u, l),
		ref: t
	}, /*#__PURE__*/ R.createElement(Ve, { values: [
		[ld, {
			...c,
			ref: o
		}],
		[Qh, p],
		[ag, { shouldCloseOnSelect: e.shouldCloseOnSelect ?? m }]
	] }, /*#__PURE__*/ R.createElement(a, {
		collection: i.collection,
		parent: n
	})));
}
var ag = /*#__PURE__*/ (0, R.createContext)(null), og = /*#__PURE__*/ mu(Jl, function(e, t, n) {
	[e, t] = W(e, t, ag);
	let r = We(ag)?.id, i = (0, R.useContext)(Xh), a = ze(t), o = (0, R.useContext)(Qh), { isVirtualized: s } = (0, R.useContext)(Cu), { menuItemProps: c, labelProps: l, descriptionProps: u, keyboardShortcutProps: d, ...f } = Mh({
		...e,
		id: r,
		key: n.key,
		selectionManager: o,
		isVirtualized: s
	}, i, a), { hoverProps: p, isHovered: m } = Di({ isDisabled: f.isDisabled }), h = He({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-MenuItem",
		values: {
			...f,
			isHovered: m,
			isFocusVisible: f.isFocusVisible,
			selectionMode: o.selectionMode,
			selectionBehavior: o.selectionBehavior,
			hasSubmenu: !!e["aria-haspopup"],
			isOpen: e["aria-expanded"] === "true"
		}
	}), g = e.href ? G.a : G.div, _ = K(e, { global: !0 });
	return delete _.id, delete _.onClick, /*#__PURE__*/ R.createElement(g, {
		...U(_, h, c, p),
		ref: a,
		"data-disabled": f.isDisabled || void 0,
		"data-hovered": m || void 0,
		"data-focused": f.isFocused || void 0,
		"data-focus-visible": f.isFocusVisible || void 0,
		"data-pressed": f.isPressed || void 0,
		"data-selected": f.isSelected || void 0,
		"data-selection-mode": o.selectionMode === "none" ? void 0 : o.selectionMode,
		"data-has-submenu": !!e["aria-haspopup"] || void 0,
		"data-open": e["aria-expanded"] === "true" || void 0
	}, /*#__PURE__*/ R.createElement(Ve, { values: [
		[Mi, { slots: {
			[Be]: l,
			label: l,
			description: u
		} }],
		[ud, d],
		[sm, { isSelected: f.isSelected }]
	] }, h.children));
});
mu(ql, function(e, t, n) {
	let r = (0, R.useContext)(Xh), { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e, c = (0, R.useRef)(null);
	Fh((0, R.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: c,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]), c);
	let l = He({
		...s,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-MenuLoadingIndicator",
		values: void 0
	});
	return /*#__PURE__*/ R.createElement(R.Fragment, null, /*#__PURE__*/ R.createElement("div", {
		style: {
			position: "relative",
			width: 0,
			height: 0
		},
		inert: Ph(!0)
	}, /*#__PURE__*/ R.createElement("div", {
		"data-testid": "loadMoreSentinel",
		ref: c,
		style: {
			position: "absolute",
			height: 1,
			width: 1
		}
	})), i && l.children && /*#__PURE__*/ R.createElement(R.Fragment, null, /*#__PURE__*/ R.createElement(G.div, {
		...U(K(e, { global: !0 }), { tabIndex: -1 }),
		...l,
		role: "menuitem",
		ref: t
	}, l.children)));
});
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/DragAndDrop.mjs
var sg = /*#__PURE__*/ (0, R.createContext)({}), cg = /*#__PURE__*/ (0, R.createContext)(null), lg = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	let { render: n } = (0, R.useContext)(cg);
	return /*#__PURE__*/ R.createElement(R.Fragment, null, n(e, t));
});
function ug(e, t) {
	let n = e?.renderDropIndicator, r = e?.isVirtualDragging?.(), i = (0, R.useCallback)((e) => {
		if (r || t?.isDropTarget(e)) return n ? n(e) : /*#__PURE__*/ R.createElement(lg, { target: e });
	}, [
		t?.target,
		r,
		n
	]);
	return e?.useDropIndicator ? i : void 0;
}
function dg(e, t, n) {
	let r = e.focusedKey, i = null;
	if (t?.isVirtualDragging?.() && n?.target?.type === "item" && (i = n.target.key, n.target.dropPosition === "after")) {
		let e = n.collection.getKeyAfter(i), t = null;
		if (e != null) {
			let r = n.collection.getItem(i)?.level ?? 0;
			for (; e != null;) {
				let i = n.collection.getItem(e);
				if (!i) break;
				if (i.type !== "item") e = n.collection.getKeyAfter(e);
				else {
					if ((i.level ?? 0) <= r) break;
					t = e, e = n.collection.getKeyAfter(e);
				}
			}
		}
		i = e ?? t ?? i;
	}
	return (0, R.useMemo)(() => new Set([r, i].filter((e) => e != null)), [r, i]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/utils.mjs
var fg = /* @__PURE__ */ new WeakMap();
function pg(e) {
	return typeof e == "string" ? e.replace(/\s*/g, "") : "" + e;
}
function mg(e, t) {
	let n = fg.get(e);
	if (!n) throw Error("Unknown list");
	return `${n.id}-option-${pg(t)}`;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useListBox.mjs
function hg(e, t, n) {
	let r = K(e, { labelable: !0 }), i = e.selectionBehavior || "toggle", a = e.orientation || "vertical", o = e.linkBehavior || (i === "replace" ? "action" : "override");
	i === "toggle" && o === "action" && (o = "override");
	let { listProps: s } = bh({
		...e,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		linkBehavior: o
	}), { focusWithinProps: c } = bi({
		onFocusWithin: e.onFocus,
		onBlurWithin: e.onBlur,
		onFocusWithinChange: e.onFocusChange
	}), l = Me(e.id);
	fg.set(t, {
		id: l,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp,
		shouldFocusOnHover: e.shouldFocusOnHover,
		isVirtualized: e.isVirtualized,
		onAction: e.onAction,
		linkBehavior: o,
		UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior
	});
	let { labelProps: u, fieldProps: d } = ct({
		...e,
		id: l,
		labelElementType: "span"
	});
	return {
		labelProps: u,
		listBoxProps: U(r, c, t.selectionManager.selectionMode === "multiple" ? { "aria-multiselectable": "true" } : {}, {
			role: "listbox",
			"aria-orientation": a,
			...U(d, s)
		})
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useOption.mjs
function gg(e, t, n) {
	let { key: r } = e, i = fg.get(t), a = e.isDisabled ?? t.selectionManager.isDisabled(r), o = e.isSelected ?? t.selectionManager.isSelected(r), s = e.shouldSelectOnPressUp ?? i?.shouldSelectOnPressUp, c = e.shouldFocusOnHover ?? i?.shouldFocusOnHover, l = e.shouldUseVirtualFocus ?? i?.shouldUseVirtualFocus, u = e.isVirtualized ?? i?.isVirtualized, d = Pe(), f = Pe(), p = {
		role: "option",
		"aria-disabled": a || void 0,
		"aria-selected": t.selectionManager.selectionMode === "none" ? void 0 : o,
		"aria-label": e["aria-label"],
		"aria-labelledby": d,
		"aria-describedby": f
	}, m = t.collection.getItem(r);
	if (u) {
		let e = Number(m?.index);
		p["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1, p["aria-setsize"] = jh(t.collection);
	}
	let h = i?.onAction ? () => i?.onAction?.(r) : void 0, g = mg(t, r), { itemProps: _, isPressed: v, isFocused: y, hasAction: b, allowsSelection: x } = Sh({
		selectionManager: t.selectionManager,
		key: r,
		ref: n,
		shouldSelectOnPressUp: s,
		allowsDifferentPressOrigin: s && c,
		isVirtualized: u,
		shouldUseVirtualFocus: l,
		isDisabled: a,
		onAction: h || m?.props?.onAction ? me(m?.props?.onAction, h) : void 0,
		linkBehavior: i?.linkBehavior,
		UNSTABLE_itemBehavior: i?.UNSTABLE_itemBehavior,
		id: g
	}), { hoverProps: S } = Di({
		isDisabled: a || !c,
		onHoverStart() {
			ur() || (t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(r));
		}
	}), C = K(m?.props);
	delete C.id;
	let w = Gn(m?.props);
	return {
		optionProps: {
			...p,
			...U(C, _, S, w),
			id: g
		},
		labelProps: { id: d },
		descriptionProps: { id: f },
		isFocused: y,
		isFocusVisible: y && t.selectionManager.isFocused && ur(),
		isSelected: o,
		isDisabled: a,
		isPressed: v,
		allowsSelection: x,
		hasAction: b
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useListBoxSection.mjs
function _g(e) {
	let { heading: t, "aria-label": n } = e, r = Me();
	return {
		itemProps: { role: "presentation" },
		headingProps: t ? {
			id: r,
			role: "presentation",
			onMouseDown: (e) => {
				e.preventDefault();
			}
		} : {},
		groupProps: {
			role: "group",
			"aria-label": n,
			"aria-labelledby": t ? r : void 0
		}
	};
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/list/ListCollection.mjs
var vg = class {
	constructor(e) {
		this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.iterable = e;
		let t = (e) => {
			if (this.keyMap.set(e.key, e), e.childNodes && e.type === "section") for (let n of e.childNodes) t(n);
		};
		for (let n of e) t(n);
		let n = null, r = 0, i = 0;
		for (let [e, t] of this.keyMap) n ? (n.nextKey = e, t.prevKey = n.key) : (this.firstKey = e, t.prevKey = void 0), t.type === "item" && (t.index = r++), (t.type === "section" || t.type === "item") && i++, n = t, n.nextKey = void 0;
		this._size = i, this.lastKey = n?.key ?? null;
	}
	*[Symbol.iterator]() {
		yield* this.iterable;
	}
	get size() {
		return this._size;
	}
	getKeys() {
		return this.keyMap.keys();
	}
	getKeyBefore(e) {
		let t = this.keyMap.get(e);
		return t ? t.prevKey ?? null : null;
	}
	getKeyAfter(e) {
		let t = this.keyMap.get(e);
		return t ? t.nextKey ?? null : null;
	}
	getFirstKey() {
		return this.firstKey;
	}
	getLastKey() {
		return this.lastKey;
	}
	getItem(e) {
		return this.keyMap.get(e) ?? null;
	}
	at(e) {
		let t = [...this.getKeys()];
		return this.getItem(t[e]);
	}
	getChildren(e) {
		return this.keyMap.get(e)?.childNodes || [];
	}
};
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/list/useListState.mjs
function yg(e) {
	let { filter: t, layoutDelegate: n } = e, r = Gh(e), i = (0, R.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), a = Uh(e, (0, R.useCallback)((e) => t ? new vg(t(e)) : new vg(e), [t]), (0, R.useMemo)(() => ({ suppressTextValueWarning: e.suppressTextValueWarning }), [e.suppressTextValueWarning])), o = (0, R.useMemo)(() => new Lh(a, r, { layoutDelegate: n }), [
		a,
		r,
		n
	]);
	return xg(a, o), {
		collection: a,
		disabledKeys: i,
		selectionManager: o
	};
}
function bg(e, t) {
	let n = (0, R.useMemo)(() => t ? e.collection.filter(t) : e.collection, [e.collection, t]), r = e.selectionManager.withCollection(n);
	return xg(n, r), {
		collection: n,
		selectionManager: r,
		disabledKeys: e.disabledKeys
	};
}
function xg(e, t) {
	let n = (0, R.useRef)(null);
	(0, R.useEffect)(() => {
		if (t.focusedKey != null && !e.getItem(t.focusedKey) && n.current) {
			let r = n.current.getKeyAfter(t.focusedKey), i = null;
			for (; r != null;) {
				let a = e.getItem(r);
				if (a && a.type === "item" && !t.isDisabled(r)) {
					i = r;
					break;
				}
				r = n.current.getKeyAfter(r);
			}
			if (i == null) for (r = n.current.getKeyBefore(t.focusedKey); r != null;) {
				let a = e.getItem(r);
				if (a && a.type === "item" && !t.isDisabled(r)) {
					i = r;
					break;
				}
				r = n.current.getKeyBefore(r);
			}
			t.setFocusedKey(i);
		}
		n.current = e;
	}, [e, t]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/ListBox.mjs
var Sg = /*#__PURE__*/ (0, R.createContext)(null), Cg = /*#__PURE__*/ (0, R.createContext)(null), wg = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, Sg);
	let n = (0, R.useContext)(Cg);
	return n ? /*#__PURE__*/ R.createElement(Eg, {
		state: n,
		props: e,
		listBoxRef: t
	}) : /*#__PURE__*/ R.createElement(ou, { content: /*#__PURE__*/ R.createElement(_u, e) }, (n) => /*#__PURE__*/ R.createElement(Tg, {
		props: e,
		listBoxRef: t,
		collection: n
	}));
});
function Tg({ props: e, listBoxRef: t, collection: n }) {
	e = {
		...e,
		collection: n,
		children: null,
		items: null
	};
	let { layoutDelegate: r } = (0, R.useContext)(Cu), i = yg({
		...e,
		layoutDelegate: r
	});
	return /*#__PURE__*/ R.createElement(Eg, {
		state: i,
		props: e,
		listBoxRef: t
	});
}
function Eg({ state: e, props: t, listBoxRef: n }) {
	[t, n] = W(t, n, sd);
	let { dragAndDropHooks: r, layout: i = "stack", orientation: a = "vertical", filter: o } = t, s = bg(e, o), { collection: c, selectionManager: l } = s, u = !!r?.useDraggableCollectionState, d = !!r?.useDroppableCollectionState, { direction: f } = yt(), { disabledBehavior: p, disabledKeys: m } = l, h = yh({
		usage: "search",
		sensitivity: "base"
	}), { isVirtualized: g, layoutDelegate: _, dropTargetDelegate: v, CollectionRoot: y } = (0, R.useContext)(Cu), b = (0, R.useMemo)(() => t.keyboardDelegate || new _h({
		collection: c,
		collator: h,
		ref: n,
		disabledKeys: m,
		disabledBehavior: p,
		layout: i,
		orientation: a,
		direction: f,
		layoutDelegate: _
	}), [
		c,
		h,
		n,
		p,
		m,
		a,
		f,
		t.keyboardDelegate,
		i,
		_
	]), { listBoxProps: x } = hg({
		...t,
		shouldSelectOnPressUp: u || t.shouldSelectOnPressUp,
		keyboardDelegate: b,
		isVirtualized: g
	}, s, n);
	(0, R.useRef)(u), (0, R.useRef)(d), (0, R.useEffect)(() => {}, [u, d]);
	let S, C, w, T = !1, E = null, D = (0, R.useRef)(null);
	if (u && r) {
		S = r.useDraggableCollectionState({
			collection: c,
			selectionManager: l,
			preview: r.renderDragPreview ? D : void 0
		}), r.useDraggableCollection({}, S, n);
		let e = r.DragPreview;
		E = r.renderDragPreview ? /*#__PURE__*/ R.createElement(e, { ref: D }, r.renderDragPreview) : null;
	}
	if (d && r) {
		C = r.useDroppableCollectionState({
			collection: c,
			selectionManager: l
		});
		let e = r.dropTargetDelegate || v || new r.ListDropTargetDelegate(c, n, {
			orientation: a,
			layout: i,
			direction: f
		});
		w = r.useDroppableCollection({
			keyboardDelegate: b,
			dropTargetDelegate: e
		}, C, n), T = C.isDropTarget({ type: "root" });
	}
	let { focusProps: O, isFocused: k, isFocusVisible: A } = xi(), j = s.collection.size === 0, M = {
		isDropTarget: T,
		isEmpty: j,
		isFocused: k,
		isFocusVisible: A,
		layout: t.layout || "stack",
		orientation: a,
		state: s
	}, N = He({
		...t,
		children: void 0,
		defaultClassName: "react-aria-ListBox",
		values: M
	}), P = null;
	j && t.renderEmptyState && (P = /*#__PURE__*/ R.createElement("div", {
		role: "option",
		style: { display: "contents" }
	}, t.renderEmptyState(M)));
	let ee = K(t, { global: !0 });
	return /*#__PURE__*/ R.createElement(tf, null, /*#__PURE__*/ R.createElement(G.div, {
		...U(ee, N, x, O, w?.collectionProps),
		ref: n,
		slot: t.slot || void 0,
		onScroll: t.onScroll,
		"data-drop-target": T || void 0,
		"data-empty": j || void 0,
		"data-focused": k || void 0,
		"data-focus-visible": A || void 0,
		"data-layout": t.layout || "stack",
		"data-orientation": a
	}, /*#__PURE__*/ R.createElement(Ve, { values: [
		[Sg, t],
		[Cg, s],
		[sg, {
			dragAndDropHooks: r,
			dragState: S,
			dropState: C
		}],
		[um, { elementType: "div" }],
		[cg, { render: kg }],
		[yu, {
			name: "ListBoxSection",
			render: Dg
		}]
	] }, /*#__PURE__*/ R.createElement(am, null, /*#__PURE__*/ R.createElement(y, {
		collection: c,
		scrollRef: n,
		persistedKeys: dg(l, r, C),
		renderDropIndicator: ug(r, C)
	}))), P, E));
}
function Dg(e, t, n, r = "react-aria-ListBoxSection") {
	let i = (0, R.useContext)(Cg), { dragAndDropHooks: a, dropState: o } = (0, R.useContext)(sg), { CollectionBranch: s } = (0, R.useContext)(Cu), [c, l] = Ge(), { headingProps: u, groupProps: d } = _g({
		heading: l,
		"aria-label": e["aria-label"] ?? void 0
	}), f = He({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		values: void 0
	}), p = K(e, { global: !0 });
	return delete p.id, /*#__PURE__*/ R.createElement(G.section, {
		...U(p, f, d),
		ref: t
	}, /*#__PURE__*/ R.createElement(ld.Provider, { value: {
		...u,
		ref: c
	} }, /*#__PURE__*/ R.createElement(s, {
		collection: i.collection,
		parent: n,
		renderDropIndicator: ug(a, o)
	})));
}
var Og = /*#__PURE__*/ mu(Jl, function(e, t, n) {
	let r = ze(t), i = (0, R.useContext)(Cg), { dragAndDropHooks: a, dragState: o, dropState: s } = (0, R.useContext)(sg), c = o && !(o.isDisabled || o.selectionManager.isDisabled(n.key)), { optionProps: l, labelProps: u, descriptionProps: d, ...f } = gg({
		key: n.key,
		"aria-label": e?.["aria-label"]
	}, i, r), { hoverProps: p, isHovered: m } = Di({
		isDisabled: !f.allowsSelection && !f.hasAction && !c,
		onHoverStart: n.props.onHoverStart,
		onHoverChange: n.props.onHoverChange,
		onHoverEnd: n.props.onHoverEnd
	}), { keyboardProps: h } = zr(e), { focusProps: g } = Tr(e), _ = null;
	o && a && (_ = a.useDraggableItem({
		key: n.key,
		hasAction: f.hasAction
	}, o));
	let v = null;
	s && a && (v = a.useDroppableItem({ target: {
		type: "item",
		key: n.key,
		dropPosition: "on"
	} }, s, r));
	let y = o && o.isDragging(n.key), b = He({
		...e,
		id: void 0,
		children: e.children,
		defaultClassName: "react-aria-ListBoxItem",
		values: {
			...f,
			isHovered: m,
			selectionMode: i.selectionManager.selectionMode,
			selectionBehavior: i.selectionManager.selectionBehavior,
			allowsDragging: !!o,
			isDragging: y,
			isDropTarget: v?.isDropTarget
		}
	});
	(0, R.useEffect)(() => {
		n.textValue;
	}, [n.textValue]);
	let x = e.href ? G.a : G.div, S = K(e, { global: !0 });
	return delete S.id, delete S.onClick, e.href && l.tabIndex == null && (l.tabIndex = -1), /*#__PURE__*/ R.createElement(x, {
		...U(S, b, l, p, h, g, _?.dragProps, v?.dropProps),
		ref: r,
		"data-allows-dragging": !!o || void 0,
		"data-selected": f.isSelected || void 0,
		"data-disabled": f.isDisabled || void 0,
		"data-hovered": m || void 0,
		"data-focused": f.isFocused || void 0,
		"data-focus-visible": f.isFocusVisible || void 0,
		"data-pressed": f.isPressed || void 0,
		"data-dragging": y || void 0,
		"data-drop-target": v?.isDropTarget || void 0,
		"data-selection-mode": i.selectionManager.selectionMode === "none" ? void 0 : i.selectionManager.selectionMode
	}, /*#__PURE__*/ R.createElement(Ve, { values: [[Mi, { slots: {
		[Be]: u,
		label: u,
		description: d
	} }], [sm, { isSelected: f.isSelected }]] }, b.children));
});
function kg(e, t) {
	t = ze(t);
	let { dragAndDropHooks: n, dropState: r } = (0, R.useContext)(sg), { dropIndicatorProps: i, isHidden: a, isDropTarget: o } = n.useDropIndicator(e, r, t);
	return a ? null : /*#__PURE__*/ R.createElement(jg, {
		...e,
		dropIndicatorProps: i,
		isDropTarget: o,
		ref: t
	});
}
function Ag(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, ...i } = e, a = He({
		...i,
		defaultClassName: "react-aria-DropIndicator",
		values: { isDropTarget: r }
	});
	return /*#__PURE__*/ R.createElement(R.Fragment, null, /*#__PURE__*/ R.createElement(G.div, {
		...n,
		...a,
		role: "option",
		ref: t,
		"data-drop-target": r || void 0
	}));
}
var jg = /*#__PURE__*/ (0, R.forwardRef)(Ag);
mu(ql, function(e, t, n) {
	let r = (0, R.useContext)(Cg), { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e, c = (0, R.useRef)(null);
	Fh((0, R.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: c,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]), c);
	let l = He({
		...s,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-ListBoxLoadingIndicator",
		values: void 0
	});
	return /*#__PURE__*/ R.createElement(R.Fragment, null, /*#__PURE__*/ R.createElement("div", {
		style: {
			position: "relative",
			width: 0,
			height: 0
		},
		inert: Ph(!0)
	}, /*#__PURE__*/ R.createElement("div", {
		"data-testid": "loadMoreSentinel",
		ref: c,
		style: {
			position: "absolute",
			height: 1,
			width: 1
		}
	})), i && l.children && /*#__PURE__*/ R.createElement(R.Fragment, null, /*#__PURE__*/ R.createElement(G.div, {
		...U(K(e, { global: !0 }), { tabIndex: -1 }),
		...l,
		role: "option",
		ref: t
	}, l.children)));
});
// ../ui/lib/ListBox.js
function Mg(e) {
	return (0, Q.jsx)(wg, {
		...e,
		className: xl(e.className, "max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0")
	});
}
var Ng = vl({
	base: "group flex cursor-default items-center gap-3 rounded-(--option-radius) px-(--option-padding-x) py-(--option-padding-y) font-(family-name:--typeface-body) text-control text-(color:--option-text,var(--color-ink)) outline-0 select-none forced-color-adjust-none",
	variants: {
		isFocused: { true: "bg-bleed/8 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]" },
		isPressed: { true: "bg-bleed/12" },
		isDisabled: { true: "text-muted" }
	}
});
function Pg(e) {
	return R.Children.map(e, (e) => typeof e == "string" || typeof e == "number" ? (0, Q.jsx)("span", {
		className: "min-w-0 truncate",
		children: e
	}) : e);
}
function Fg(e) {
	let t = e.textValue ?? (typeof e.children == "string" ? e.children : void 0);
	return (0, Q.jsx)(Og, {
		...e,
		textValue: t,
		className: Ue(e.className, (e, t) => Ng({
			...t,
			className: e
		})),
		children: Ue(e.children, (e, { isSelected: t }) => (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)("span", {
			className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight)",
			children: Pg(e)
		}), t && (0, Q.jsx)(Bl, {})] }))
	});
}
vl({ base: "not-first:mt-1.5 not-first:border-t not-first:border-bleed/8 not-first:pt-1.5" });
// ../ui/lib/Popover.js
var Ig = vl({
	base: "rounded-(--popover-radius) bg-(--popover-fill,var(--color-overlay)) [--bleed:var(--overlay-bleed)] text-(color:--popover-text,var(--color-ink)) shadow-overlay [--shadow-overlay-color:var(--popover-shadow)] outline-0",
	variants: {
		isEntering: { true: "animate-enter motion-reduce:animate-fade-in" },
		isExiting: { true: "animate-exit motion-reduce:animate-fade-out" }
	}
});
function Lg({ showArrow: e = !1, children: t, ...n }) {
	return (0, Q.jsxs)($p, {
		offset: e ? 12 : 8,
		...n,
		className: Ue(n.className, (e, t) => Ig({
			...t,
			className: e
		})),
		children: [e && (0, Q.jsx)(pd, {
			className: "group",
			children: (0, Q.jsx)("svg", {
				"aria-hidden": "true",
				width: 14,
				height: 8,
				viewBox: "0 0 14 8",
				className: "block fill-(--popover-fill,var(--color-overlay)) drop-shadow-[0_1px_0_var(--edge)] group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90",
				children: (0, Q.jsx)("path", { d: "M0 0 7 7 14 0Z" })
			})
		}), t]
	});
}
// ../ui/lib/Menu.js
var Rg = (0, R.createContext)(!1);
function zg({ placement: e, ...t }) {
	let n = (0, R.useContext)(Rg);
	return (0, Q.jsx)(Lg, {
		placement: e,
		offset: n ? -2 : void 0,
		crossOffset: n ? -4 : void 0,
		className: "min-w-52",
		children: (0, Q.jsx)(tg, {
			...t,
			className: xl(t.className, "max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0")
		})
	});
}
var Bg = vl({
	extend: Ng,
	variants: { variant: {
		default: "",
		danger: "text-danger"
	} }
});
function Vg({ variant: e, ...t }) {
	let n = t.textValue ?? (typeof t.children == "string" ? t.children : void 0);
	return (0, Q.jsx)(og, {
		...t,
		textValue: n,
		className: Ue(t.className, (t, n) => Bg({
			...n,
			variant: e,
			className: t
		})),
		children: Ue(t.children, (e, { selectionMode: t, isSelected: n, hasSubmenu: r }) => (0, Q.jsxs)(Q.Fragment, { children: [
			(0, Q.jsx)("span", {
				className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight) [&>kbd]:ms-auto [&>kbd]:shrink-0",
				children: Pg(e)
			}),
			t !== "none" && n && (0, Q.jsx)(Bl, {}),
			r && (0, Q.jsx)(Wl, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })
		] }))
	});
}
function Hg(e) {
	return (0, Q.jsx)(dm, {
		...e,
		className: ["mx-3 my-1.5 border-b border-bleed/8", e.className].filter(Boolean).join(" ")
	});
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/form/useFormValidationState.mjs
var Ug = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valueMissing: !1,
	valid: !0
}, Wg = {
	...Ug,
	customError: !0,
	valid: !1
}, Gg = {
	isInvalid: !1,
	validationDetails: Ug,
	validationErrors: []
}, Kg = (0, R.createContext)({}), qg = "__reactAriaFormValidationState";
function Jg(e) {
	if (e.__reactAriaFormValidationState) {
		let { realtimeValidation: t, displayValidation: n, updateValidation: r, resetValidation: i, commitValidation: a } = e[qg];
		return {
			realtimeValidation: t,
			displayValidation: n,
			updateValidation: r,
			resetValidation: i,
			commitValidation: a
		};
	}
	return Yg(e);
}
function Yg(e) {
	let { isInvalid: t, validationState: n, name: r, value: i, builtinValidation: a, validate: o, validationBehavior: s = "aria" } = e;
	n && (t ||= n === "invalid");
	let c = t === void 0 ? null : {
		isInvalid: t,
		validationErrors: [],
		validationDetails: Wg
	}, l = (0, R.useMemo)(() => !o || i == null ? null : Qg(Zg(o, i)), [o, i]);
	a?.validationDetails.valid && (a = void 0);
	let u = (0, R.useContext)(Kg), d = (0, R.useMemo)(() => r ? Array.isArray(r) ? r.flatMap((e) => Xg(u[e])) : Xg(u[r]) : [], [u, r]), [f, p] = (0, R.useState)(u), [m, h] = (0, R.useState)(!1);
	u !== f && (p(u), h(!1));
	let g = (0, R.useMemo)(() => Qg(m ? [] : d), [m, d]), _ = (0, R.useRef)(Gg), [v, y] = (0, R.useState)(Gg), b = (0, R.useRef)(Gg), x = () => {
		if (!S) return;
		C(!1);
		let e = l || a || _.current;
		$g(e, b.current) || (b.current = e, y(e));
	}, [S, C] = (0, R.useState)(!1);
	return (0, R.useEffect)(x), {
		realtimeValidation: c || g || l || a || Gg,
		displayValidation: s === "native" ? c || g || v : c || g || l || a || v,
		updateValidation(e) {
			s === "aria" && !$g(v, e) ? y(e) : _.current = e;
		},
		resetValidation() {
			let e = Gg;
			$g(e, b.current) || (b.current = e, y(e)), s === "native" && C(!1), h(!0);
		},
		commitValidation() {
			s === "native" && C(!0), h(!0);
		}
	};
}
function Xg(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function Zg(e, t) {
	if (typeof e == "function") {
		let n = e(t);
		if (n && typeof n != "boolean") return Xg(n);
	}
	return [];
}
function Qg(e) {
	return e.length ? {
		isInvalid: !0,
		validationErrors: e,
		validationDetails: Wg
	} : null;
}
function $g(e, t) {
	return e === t || !!e && !!t && e.isInvalid === t.isInvalid && e.validationErrors.length === t.validationErrors.length && e.validationErrors.every((e, n) => e === t.validationErrors[n]) && Object.entries(e.validationDetails).every(([e, n]) => t.validationDetails[e] === n);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Form.mjs
var e_ = /*#__PURE__*/ (0, R.createContext)(null);
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/label/useField.mjs
function t_(e) {
	let { description: t, errorMessage: n, isInvalid: r, validationState: i } = e, { labelProps: a, fieldProps: o } = ct(e), s = Pe([
		!!t,
		!!n,
		r,
		i
	]), c = Pe([
		!!t,
		!!n,
		r,
		i
	]);
	return o = U(o, { "aria-describedby": [
		s,
		c,
		e["aria-describedby"]
	].filter(Boolean).join(" ") || void 0 }), {
		labelProps: a,
		fieldProps: o,
		descriptionProps: { id: s },
		errorMessageProps: { id: c }
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useFormReset.mjs
function n_(e, t, n) {
	let r = ti((e) => {
		n && !e.defaultPrevented && n(t);
	});
	(0, R.useEffect)(() => {
		let t = e?.current?.form;
		return t?.addEventListener("reset", r), () => {
			t?.removeEventListener("reset", r);
		};
	}, [e]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/form/useFormValidation.mjs
function r_(e, t, n) {
	let { validationBehavior: r, focus: i } = e;
	H(() => {
		if (r === "native" && n?.current && "setCustomValidity" in n.current && !n.current.disabled) {
			let e = t.realtimeValidation.isInvalid ? t.realtimeValidation.validationErrors.join(" ") || "Invalid value." : "";
			n.current.setCustomValidity(e), n.current.hasAttribute("title") || (n.current.title = ""), t.realtimeValidation.isInvalid || t.updateValidation(a_(n.current));
		}
	});
	let a = (0, R.useRef)(!1), o = ti(() => {
		a.current || t.resetValidation();
	}), s = ti((e) => {
		t.displayValidation.isInvalid || t.commitValidation();
		let r = n?.current?.form;
		!e.defaultPrevented && n && r && o_(r) === n.current && (i ? i() : n.current?.focus(), fr("keyboard")), e.preventDefault();
	}), c = ti(() => {
		t.commitValidation();
	});
	(0, R.useEffect)(() => {
		let e = n?.current;
		if (!e) return;
		let t = e.form, r = t?.reset;
		return t && (t.reset = () => {
			a.current = !window.event || window.event.type === "message" && J(window.event) instanceof MessagePort, r?.call(t), a.current = !1;
		}), e.addEventListener("invalid", s), e.addEventListener("change", c), t?.addEventListener("reset", o), () => {
			e.removeEventListener("invalid", s), e.removeEventListener("change", c), t?.removeEventListener("reset", o), t && (t.reset = r);
		};
	}, [n, r]);
}
function i_(e) {
	let t = e.validity;
	return {
		badInput: t.badInput,
		customError: t.customError,
		patternMismatch: t.patternMismatch,
		rangeOverflow: t.rangeOverflow,
		rangeUnderflow: t.rangeUnderflow,
		stepMismatch: t.stepMismatch,
		tooLong: t.tooLong,
		tooShort: t.tooShort,
		typeMismatch: t.typeMismatch,
		valueMissing: t.valueMissing,
		valid: t.valid
	};
}
function a_(e) {
	return {
		isInvalid: !e.validity.valid,
		validationDetails: i_(e),
		validationErrors: e.validationMessage ? [e.validationMessage] : []
	};
}
function o_(e) {
	for (let t = 0; t < e.elements.length; t++) {
		let n = e.elements[t];
		if (n.validity?.valid === !1) return n;
	}
	return null;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useSlot.mjs
function s_(e = !0) {
	let [t, n] = (0, R.useState)(e), r = (0, R.useRef)(!1), i = (0, R.useCallback)((e) => {
		r.current = !0, n(!!e);
	}, []);
	return H(() => {
		r.current || n(!1);
	}, []), [i, t];
}
function c_(e = !0) {
	let t = Me(), [n, r] = s_(e);
	return {
		id: r ? t : void 0,
		ref: n
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/toggle/useToggle.mjs
function l_(e, t, n) {
	let { isDisabled: r = !1, isReadOnly: i = !1, value: a, name: o, form: s, children: c, isRequired: l, validationBehavior: u = "aria", "aria-label": d, "aria-labelledby": f, "aria-describedby": p, onPressStart: m, onPressEnd: h, onPressChange: g, onPress: _, onPressUp: v, onClick: y } = e, b = Jg({
		...e,
		value: t.isSelected
	}), { isInvalid: x, validationErrors: S, validationDetails: C } = b.displayValidation;
	r_(e, b, n);
	let w = (e) => {
		e.stopPropagation(), t.setSelected(J(e).checked);
	}, { pressProps: T, isPressed: E } = di({
		onPressStart: m,
		onPressEnd: h,
		onPressChange: g,
		onPress: _,
		onPressUp: v,
		onClick: y,
		isDisabled: r
	}), [D, O] = (0, R.useState)(!1), { pressProps: k } = di({
		onPressStart(e) {
			e.pointerType === "keyboard" || e.pointerType === "virtual" ? e.continuePropagation() : (m?.(e), g?.(!0), O(!0));
		},
		onPressEnd(e) {
			e.pointerType === "keyboard" || e.pointerType === "virtual" ? e.continuePropagation() : (h?.(e), g?.(!1), O(!1));
		},
		onPressUp(e) {
			e.pointerType === "keyboard" || e.pointerType === "virtual" ? e.continuePropagation() : v?.(e);
		},
		onClick: y,
		onPress(r) {
			if (r.pointerType === "keyboard" || r.pointerType === "virtual") {
				r.continuePropagation();
				return;
			}
			_?.(r), t.toggle(), n.current?.focus();
			let { [qg]: i } = e, { commitValidation: a } = i || b;
			a();
		},
		isDisabled: r || i
	}), { focusableProps: A } = Wr(e, n), j = U(T, A), M = K(e, { labelable: !0 });
	n_(n, t.defaultSelected, t.setSelected);
	let N = c_(), P = c_();
	return {
		labelProps: U(k, { onClick: (e) => e.preventDefault() }),
		inputProps: U(M, {
			checked: t.isSelected,
			"aria-required": l && u === "aria" || void 0,
			required: l && u === "native",
			"aria-invalid": x || e.validationState === "invalid" || void 0,
			"aria-errormessage": e["aria-errormessage"],
			"aria-controls": e["aria-controls"],
			"aria-readonly": i || void 0,
			"aria-describedby": [
				N.id,
				P.id,
				p
			].filter(Boolean).join(" ") || void 0,
			onChange: w,
			disabled: r,
			...a == null ? {} : { value: a },
			name: o,
			form: s,
			type: "checkbox",
			...j
		}),
		descriptionProps: N,
		errorMessageProps: P,
		isSelected: t.isSelected,
		isPressed: E || D,
		isDisabled: r,
		isReadOnly: i,
		isInvalid: x || e.validationState === "invalid",
		validationErrors: S,
		validationDetails: C
	};
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/toggle/useToggleState.mjs
function u_(e = {}) {
	let { isReadOnly: t } = e, [n, r] = od(e.isSelected, e.defaultSelected || !1, e.onChange), [i] = (0, R.useState)(n);
	function a(e) {
		t || r(e);
	}
	function o() {
		t || r(!n);
	}
	return {
		isSelected: n,
		defaultSelected: e.defaultSelected ?? i,
		setSelected: a,
		toggle: o
	};
}
// ../ui/lib/Checkbox.js
var d_ = vl({
	base: "group relative flex cursor-default items-start gap-2 py-1 font-(family-name:--typeface-body) text-control text-ink [-webkit-tap-highlight-color:transparent]",
	variants: { isDisabled: { true: "text-muted forced-colors:text-[GrayText]" } }
});
vl({
	extend: bl,
	base: "my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-(--checkbox-radius) bg-(--checkbox-fill,var(--color-raised)) text-(color:--checkbox-mark,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--checkbox-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2",
	variants: {
		isPressed: { true: "scale-(--checkbox-press-scale)" },
		isInvalid: { true: "text-danger shadow-invalid forced-colors:border-[Mark]" },
		isDisabled: { true: "bg-bleed/12 text-muted shadow-none forced-colors:border-[GrayText] forced-colors:text-[GrayText]" }
	}
}), vl({
	base: "size-3 shrink-0 fill-none stroke-current stroke-2 motion-reduce:transition-none",
	variants: { isSelected: {
		false: "scale-75 opacity-0 blur-[3px] transition-[scale,opacity,filter] duration-100 ease-exit",
		true: "transition-[scale,opacity,filter] duration-200 ease-standard"
	} }
});
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Group.mjs
var f_ = /*#__PURE__*/ (0, R.createContext)({}), p_ = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, f_);
	let { isDisabled: n, isInvalid: r, isReadOnly: i, onHoverStart: a, onHoverChange: o, onHoverEnd: s, ...c } = e;
	n ??= !!e["aria-disabled"] && e["aria-disabled"] !== "false", r ??= !!e["aria-invalid"] && e["aria-invalid"] !== "false";
	let { hoverProps: l, isHovered: u } = Di({
		onHoverStart: a,
		onHoverChange: o,
		onHoverEnd: s,
		isDisabled: n
	}), { isFocused: d, isFocusVisible: f, focusProps: p } = xi({ within: !0 }), m = He({
		...e,
		values: {
			isHovered: u,
			isFocusWithin: d,
			isFocusVisible: f,
			isDisabled: n,
			isInvalid: r
		},
		defaultClassName: "react-aria-Group"
	});
	return /*#__PURE__*/ R.createElement(G.div, {
		...U(c, p, l),
		...m,
		ref: t,
		role: e.role ?? "group",
		slot: e.slot ?? void 0,
		"data-focus-within": d || void 0,
		"data-hovered": u || void 0,
		"data-focus-visible": f || void 0,
		"data-disabled": n || void 0,
		"data-invalid": r || void 0,
		"data-readonly": i || void 0
	}, m.children);
}), m_ = /*#__PURE__*/ (0, R.createContext)({}), h_ = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, g_ = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, m_);
	let { hoverProps: n, isHovered: r } = Di({
		...e,
		isDisabled: e.disabled
	}), { isFocused: i, isFocusVisible: a, focusProps: o } = xi({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), s = !!e["aria-invalid"] && e["aria-invalid"] !== "false", c = He({
		...e,
		values: {
			isHovered: r,
			isFocused: i,
			isFocusVisible: a,
			isDisabled: e.disabled || !1,
			isInvalid: s
		},
		defaultClassName: "react-aria-Input"
	});
	return /*#__PURE__*/ R.createElement(G.input, {
		...U(h_(e), o, n),
		...c,
		ref: t,
		"data-focused": i || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": r || void 0,
		"data-focus-visible": a || void 0,
		"data-invalid": s || void 0
	});
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/textfield/useTextField.mjs
function __(e, t) {
	let { inputElementType: n = "input", isDisabled: r = !1, isRequired: i = !1, isReadOnly: a = !1, type: o = "text", validationBehavior: s = "aria" } = e, [c, l] = od(e.value, e.defaultValue || "", e.onChange), { focusableProps: u } = Wr(e, t), d = Jg({
		...e,
		value: c
	}), { isInvalid: f, validationErrors: p, validationDetails: m } = d.displayValidation, { labelProps: h, fieldProps: g, descriptionProps: _, errorMessageProps: v } = t_({
		...e,
		isInvalid: f,
		errorMessage: e.errorMessage || p
	}), y = K(e, { labelable: !0 }), b = {
		type: o,
		pattern: e.pattern
	}, [x] = (0, R.useState)(c);
	return n_(t, e.defaultValue ?? x, l), r_(e, d, t), {
		labelProps: h,
		inputProps: U(y, n === "input" ? b : void 0, {
			disabled: r,
			readOnly: a,
			required: i && s === "native",
			"aria-required": i && s === "aria" || void 0,
			"aria-invalid": f || void 0,
			"aria-errormessage": e["aria-errormessage"],
			"aria-activedescendant": e["aria-activedescendant"],
			"aria-autocomplete": e["aria-autocomplete"],
			"aria-haspopup": e["aria-haspopup"],
			"aria-controls": e["aria-controls"],
			value: c,
			onChange: (e) => l(J(e).value),
			autoComplete: e.autoComplete,
			autoCapitalize: e.autoCapitalize,
			maxLength: e.maxLength,
			minLength: e.minLength,
			name: e.name,
			form: e.form,
			placeholder: e.placeholder,
			inputMode: e.inputMode,
			autoCorrect: e.autoCorrect,
			spellCheck: e.spellCheck,
			enterKeyHint: e.enterKeyHint,
			onCopy: e.onCopy,
			onCut: e.onCut,
			onPaste: e.onPaste,
			onCompositionEnd: e.onCompositionEnd,
			onCompositionStart: e.onCompositionStart,
			onCompositionUpdate: e.onCompositionUpdate,
			onSelect: e.onSelect,
			onBeforeInput: e.onBeforeInput,
			onInput: e.onInput,
			...u,
			...g
		}),
		descriptionProps: _,
		errorMessageProps: v,
		isInvalid: f,
		validationErrors: p,
		validationDetails: m
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/textfield/useFormattedTextField.mjs
function v_() {
	return typeof window < "u" && window.InputEvent && typeof InputEvent.prototype.getTargetRanges == "function";
}
function y_(e, t, n) {
	let r = ti((e) => {
		let r = n.current;
		if (!r) return;
		let i = null;
		switch (e.inputType) {
			case "historyUndo":
			case "historyRedo": return;
			case "insertLineBreak": return;
			case "deleteContent":
			case "deleteByCut":
			case "deleteByDrag":
				i = r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd);
				break;
			case "deleteContentForward":
				i = r.selectionEnd === r.selectionStart ? r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd + 1) : r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd);
				break;
			case "deleteContentBackward":
				i = r.selectionEnd === r.selectionStart ? r.value.slice(0, r.selectionStart - 1) + r.value.slice(r.selectionStart) : r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd);
				break;
			case "deleteSoftLineBackward":
			case "deleteHardLineBackward":
				i = r.value.slice(r.selectionStart);
				break;
			default: e.data != null && (i = r.value.slice(0, r.selectionStart) + e.data + r.value.slice(r.selectionEnd));
		}
		i != null && t.validate(i) || e.preventDefault();
	});
	(0, R.useEffect)(() => {
		if (!v_() || !n.current) return;
		let e = n.current;
		return e.addEventListener("beforeinput", r, !1), () => {
			e.removeEventListener("beforeinput", r, !1);
		};
	}, [n]);
	let i = v_() ? null : (e) => {
		let n = J(e).value.slice(0, J(e).selectionStart) + e.data + J(e).value.slice(J(e).selectionEnd);
		t.validate(n) || e.preventDefault();
	}, { labelProps: a, inputProps: o, descriptionProps: s, errorMessageProps: c, ...l } = __(e, n), u = (0, R.useRef)(null);
	return {
		inputProps: U(o, {
			onBeforeInput: i,
			onCompositionStart() {
				let { value: e, selectionStart: t, selectionEnd: r } = n.current;
				u.current = {
					value: e,
					selectionStart: t,
					selectionEnd: r
				};
			},
			onCompositionEnd() {
				if (n.current && !t.validate(n.current.value)) {
					let { value: e, selectionStart: r, selectionEnd: i } = u.current;
					n.current.value = e, n.current.setSelectionRange(r, i), t.setInputValue(e);
				}
			}
		}),
		labelProps: a,
		descriptionProps: s,
		errorMessageProps: c,
		...l
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useScrollWheel.mjs
function b_(e, t) {
	let { onScroll: n, isDisabled: r } = e, i = (0, R.useCallback)((e) => {
		e.ctrlKey || (e.preventDefault(), e.stopPropagation(), n && n({
			deltaX: e.deltaX,
			deltaY: e.deltaY
		}));
	}, [n]);
	id(t, "wheel", r ? void 0 : i);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ar-AE.mjs
var x_ = {};
x_ = { Empty: "فارغ" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/bg-BG.mjs
var S_ = {};
S_ = { Empty: "Изпразни" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/cs-CZ.mjs
var C_ = {};
C_ = { Empty: "Prázdné" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/da-DK.mjs
var w_ = {};
w_ = { Empty: "Tom" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/de-DE.mjs
var T_ = {};
T_ = { Empty: "Leer" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/el-GR.mjs
var E_ = {};
E_ = { Empty: "Άδειο" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/en-US.mjs
var D_ = {};
D_ = { Empty: "Empty" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/es-ES.mjs
var O_ = {};
O_ = { Empty: "Vacío" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/et-EE.mjs
var k_ = {};
k_ = { Empty: "Tühjenda" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/fi-FI.mjs
var A_ = {};
A_ = { Empty: "Tyhjä" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/fr-FR.mjs
var j_ = {};
j_ = { Empty: "Vide" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/he-IL.mjs
var M_ = {};
M_ = { Empty: "ריק" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/hr-HR.mjs
var N_ = {};
N_ = { Empty: "Prazno" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/hu-HU.mjs
var P_ = {};
P_ = { Empty: "Üres" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/it-IT.mjs
var F_ = {};
F_ = { Empty: "Vuoto" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ja-JP.mjs
var I_ = {};
I_ = { Empty: "空" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ko-KR.mjs
var L_ = {};
L_ = { Empty: "비어 있음" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/lt-LT.mjs
var R_ = {};
R_ = { Empty: "Tuščias" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/lv-LV.mjs
var z_ = {};
z_ = { Empty: "Tukšs" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/nb-NO.mjs
var B_ = {};
B_ = { Empty: "Tom" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/nl-NL.mjs
var V_ = {};
V_ = { Empty: "Leeg" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pl-PL.mjs
var H_ = {};
H_ = { Empty: "Pusty" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pt-BR.mjs
var U_ = {};
U_ = { Empty: "Vazio" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pt-PT.mjs
var W_ = {};
W_ = { Empty: "Vazio" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ro-RO.mjs
var G_ = {};
G_ = { Empty: "Gol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ru-RU.mjs
var K_ = {};
K_ = { Empty: "Не заполнено" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sk-SK.mjs
var q_ = {};
q_ = { Empty: "Prázdne" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sl-SI.mjs
var J_ = {};
J_ = { Empty: "Prazen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sr-SP.mjs
var Y_ = {};
Y_ = { Empty: "Prazno" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sv-SE.mjs
var X_ = {};
X_ = { Empty: "Tomt" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/tr-TR.mjs
var Z_ = {};
Z_ = { Empty: "Boş" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/uk-UA.mjs
var Q_ = {};
Q_ = { Empty: "Пусто" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/zh-CN.mjs
var $_ = {};
$_ = { Empty: "空" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/zh-TW.mjs
var ev = {};
ev = { Empty: "空白" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/spinbutton/intlStrings.mjs
var tv = {};
tv = {
	"ar-AE": x_,
	"bg-BG": S_,
	"cs-CZ": C_,
	"da-DK": w_,
	"de-DE": T_,
	"el-GR": E_,
	"en-US": D_,
	"es-ES": O_,
	"et-EE": k_,
	"fi-FI": A_,
	"fr-FR": j_,
	"he-IL": M_,
	"hr-HR": N_,
	"hu-HU": P_,
	"it-IT": F_,
	"ja-JP": I_,
	"ko-KR": L_,
	"lt-LT": R_,
	"lv-LV": z_,
	"nb-NO": B_,
	"nl-NL": V_,
	"pl-PL": H_,
	"pt-BR": U_,
	"pt-PT": W_,
	"ro-RO": G_,
	"ru-RU": K_,
	"sk-SK": q_,
	"sl-SI": J_,
	"sr-SP": Y_,
	"sv-SE": X_,
	"tr-TR": Z_,
	"uk-UA": Q_,
	"zh-CN": $_,
	"zh-TW": ev
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/spinbutton/useSpinButton.mjs
function nv(e) {
	return e && e.__esModule ? e.default : e;
}
var rv = () => {};
function iv(e) {
	let t = (0, R.useRef)(void 0), { value: n, textValue: r, minValue: i, maxValue: a, isDisabled: o, isReadOnly: s, isRequired: c, onIncrement: l, onIncrementPage: u, onDecrement: d, onDecrementPage: f, onDecrementToMin: p, onIncrementToMax: m } = e, h = Ru(nv(tv), "@react-aria/spinbutton"), g = (0, R.useRef)(!1), _ = (0, R.useCallback)(() => {
		clearTimeout(t.current), g.current = !1;
	}, []), v = ti(() => {
		_();
	});
	(0, R.useEffect)(() => () => v(), []);
	let { keyboardProps: y } = zr({
		isDisabled: o || s,
		shortcuts: {
			PageUp: () => {
				if (u) u();
				else if (l) l();
				else return !1;
			},
			ArrowUp: () => {
				if (l) l();
				else return !1;
			},
			PageDown: () => {
				if (f) f();
				else if (d) d();
				else return !1;
			},
			ArrowDown: () => {
				if (d) d();
				else return !1;
			},
			Home: () => {
				if (p) p();
				else return !1;
			},
			End: () => {
				if (m) m();
				else return !1;
			}
		},
		allowRepeats: !0
	}), b = (0, R.useRef)(!1), x = () => {
		b.current = !0;
	}, S = () => {
		b.current = !1;
	}, C = r === "" ? h.format("Empty") : (r || `${n}`).replace("-", "−");
	(0, R.useEffect)(() => {
		b.current && (qt("assertive"), Kt(C, "assertive"));
	}, [C]);
	let w = (0, R.useCallback)(() => {
		_();
	}, [_]), T = ti(l ?? rv), E = ti(d ?? rv), D = ti(() => {
		(a === void 0 || isNaN(a) || n === void 0 || isNaN(n) || n < a) && (T(), O(60));
	}), O = ti((e) => {
		v(), g.current = !0, t.current = window.setTimeout(D, e);
	}), k = ti(() => {
		(i === void 0 || isNaN(i) || n === void 0 || isNaN(n) || n > i) && (E(), A(60));
	}), A = ti((e) => {
		v(), g.current = !0, t.current = window.setTimeout(k, e);
	}), j = (e) => {
		e.preventDefault();
	}, { addGlobalListener: M, removeAllGlobalListeners: N } = ni(), P = (0, R.useRef)(!1), [ee, F] = (0, R.useState)(null);
	(0, R.useEffect)(() => {
		ee === "touch" ? O(600) : ee ? O(400) : ee || v();
	}, [ee]);
	let [I, L] = (0, R.useState)(null);
	return (0, R.useEffect)(() => {
		I === "touch" ? A(600) : I ? A(400) : I || v();
	}, [I]), {
		spinButtonProps: {
			role: "spinbutton",
			"aria-valuenow": n !== void 0 && !isNaN(n) ? n : void 0,
			"aria-valuetext": C,
			"aria-valuemin": i,
			"aria-valuemax": a,
			"aria-disabled": o || void 0,
			"aria-readonly": s || void 0,
			"aria-required": c || void 0,
			...y,
			onFocus: x,
			onBlur: S
		},
		incrementButtonProps: {
			onPressStart: (e) => {
				_(), e.pointerType === "touch" ? (M(window, "pointercancel", w, { capture: !0 }), P.current = !1, F("touch")) : (l?.(), F("mouse")), M(window, "contextmenu", j);
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (P.current = !0), N(), F(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && P.current && l?.(), P.current = !1, F(null);
			},
			onFocus: x,
			onBlur: S
		},
		decrementButtonProps: {
			onPressStart: (e) => {
				_(), e.pointerType === "touch" ? (M(window, "pointercancel", w, { capture: !0 }), P.current = !1, L("touch")) : (d?.(), L("mouse"));
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (P.current = !0), N(), L(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && P.current && d?.(), P.current = !1, L(null);
			},
			onFocus: x,
			onBlur: S
		}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ar-AE.mjs
var av = {};
av = {
	decrease: (e) => `\u{62E}\u{641}\u{636} ${e.fieldLabel}`,
	increase: (e) => `\u{632}\u{64A}\u{627}\u{62F}\u{629} ${e.fieldLabel}`,
	numberField: "حقل رقمي"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/bg-BG.mjs
var ov = {};
ov = {
	decrease: (e) => `\u{41D}\u{430}\u{43C}\u{430}\u{43B}\u{44F}\u{432}\u{430}\u{43D}\u{435} ${e.fieldLabel}`,
	increase: (e) => `\u{423}\u{441}\u{438}\u{43B}\u{432}\u{430}\u{43D}\u{435} ${e.fieldLabel}`,
	numberField: "Номер на полето"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/cs-CZ.mjs
var sv = {};
sv = {
	decrease: (e) => `Sn\xed\u{17E}it ${e.fieldLabel}`,
	increase: (e) => `Zv\xfd\u{161}it ${e.fieldLabel}`,
	numberField: "Číselné pole"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/da-DK.mjs
var cv = {};
cv = {
	decrease: (e) => `Reducer ${e.fieldLabel}`,
	increase: (e) => `\xd8g ${e.fieldLabel}`,
	numberField: "Talfelt"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/de-DE.mjs
var lv = {};
lv = {
	decrease: (e) => `${e.fieldLabel} verringern`,
	increase: (e) => `${e.fieldLabel} erh\xf6hen`,
	numberField: "Nummernfeld"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/el-GR.mjs
var uv = {};
uv = {
	decrease: (e) => `\u{39C}\u{3B5}\u{3AF}\u{3C9}\u{3C3}\u{3B7} ${e.fieldLabel}`,
	increase: (e) => `\u{391}\u{3CD}\u{3BE}\u{3B7}\u{3C3}\u{3B7} ${e.fieldLabel}`,
	numberField: "Πεδίο αριθμού"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/en-US.mjs
var dv = {};
dv = {
	decrease: (e) => `Decrease ${e.fieldLabel}`,
	increase: (e) => `Increase ${e.fieldLabel}`,
	numberField: "Number field"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/es-ES.mjs
var fv = {};
fv = {
	decrease: (e) => `Reducir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo de número"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/et-EE.mjs
var pv = {};
pv = {
	decrease: (e) => `V\xe4henda ${e.fieldLabel}`,
	increase: (e) => `Suurenda ${e.fieldLabel}`,
	numberField: "Numbri väli"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/fi-FI.mjs
var mv = {};
mv = {
	decrease: (e) => `V\xe4henn\xe4 ${e.fieldLabel}`,
	increase: (e) => `Lis\xe4\xe4 ${e.fieldLabel}`,
	numberField: "Numerokenttä"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/fr-FR.mjs
var hv = {};
hv = {
	decrease: (e) => `Diminuer ${e.fieldLabel}`,
	increase: (e) => `Augmenter ${e.fieldLabel}`,
	numberField: "Champ de nombre"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/he-IL.mjs
var gv = {};
gv = {
	decrease: (e) => `\u{5D4}\u{5E7}\u{5D8}\u{5DF} ${e.fieldLabel}`,
	increase: (e) => `\u{5D4}\u{5D2}\u{5D3}\u{5DC} ${e.fieldLabel}`,
	numberField: "שדה מספר"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/hr-HR.mjs
var _v = {};
_v = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Pove\u{107}aj ${e.fieldLabel}`,
	numberField: "Polje broja"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/hu-HU.mjs
var vv = {};
vv = {
	decrease: (e) => `${e.fieldLabel} cs\xf6kkent\xe9se`,
	increase: (e) => `${e.fieldLabel} n\xf6vel\xe9se`,
	numberField: "Számmező"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/it-IT.mjs
var yv = {};
yv = {
	decrease: (e) => `Riduci ${e.fieldLabel}`,
	increase: (e) => `Aumenta ${e.fieldLabel}`,
	numberField: "Campo numero"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ja-JP.mjs
var bv = {};
bv = {
	decrease: (e) => `${e.fieldLabel}\u{3092}\u{7E2E}\u{5C0F}`,
	increase: (e) => `${e.fieldLabel}\u{3092}\u{62E1}\u{5927}`,
	numberField: "数値フィールド"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ko-KR.mjs
var xv = {};
xv = {
	decrease: (e) => `${e.fieldLabel} \u{AC10}\u{C18C}`,
	increase: (e) => `${e.fieldLabel} \u{C99D}\u{AC00}`,
	numberField: "번호 필드"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/lt-LT.mjs
var Sv = {};
Sv = {
	decrease: (e) => `Suma\u{17E}inti ${e.fieldLabel}`,
	increase: (e) => `Padidinti ${e.fieldLabel}`,
	numberField: "Numerio laukas"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/lv-LV.mjs
var Cv = {};
Cv = {
	decrease: (e) => `Samazin\u{101}\u{161}ana ${e.fieldLabel}`,
	increase: (e) => `Palielin\u{101}\u{161}ana ${e.fieldLabel}`,
	numberField: "Skaitļu lauks"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/nb-NO.mjs
var wv = {};
wv = {
	decrease: (e) => `Reduser ${e.fieldLabel}`,
	increase: (e) => `\xd8k ${e.fieldLabel}`,
	numberField: "Tallfelt"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/nl-NL.mjs
var Tv = {};
Tv = {
	decrease: (e) => `${e.fieldLabel} verlagen`,
	increase: (e) => `${e.fieldLabel} verhogen`,
	numberField: "Getalveld"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pl-PL.mjs
var Ev = {};
Ev = {
	decrease: (e) => `Zmniejsz ${e.fieldLabel}`,
	increase: (e) => `Zwi\u{119}ksz ${e.fieldLabel}`,
	numberField: "Pole numeru"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pt-BR.mjs
var Dv = {};
Dv = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo de número"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pt-PT.mjs
var Ov = {};
Ov = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo numérico"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ro-RO.mjs
var kv = {};
kv = {
	decrease: (e) => `Sc\u{103}dere ${e.fieldLabel}`,
	increase: (e) => `Cre\u{219}tere ${e.fieldLabel}`,
	numberField: "Câmp numeric"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ru-RU.mjs
var Av = {};
Av = {
	decrease: (e) => `\u{423}\u{43C}\u{435}\u{43D}\u{44C}\u{448}\u{435}\u{43D}\u{438}\u{435} ${e.fieldLabel}`,
	increase: (e) => `\u{423}\u{432}\u{435}\u{43B}\u{438}\u{447}\u{435}\u{43D}\u{438}\u{435} ${e.fieldLabel}`,
	numberField: "Числовое поле"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sk-SK.mjs
var jv = {};
jv = {
	decrease: (e) => `Zn\xed\u{17E}i\u{165} ${e.fieldLabel}`,
	increase: (e) => `Zv\xfd\u{161}i\u{165} ${e.fieldLabel}`,
	numberField: "Číselné pole"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sl-SI.mjs
var Mv = {};
Mv = {
	decrease: (e) => `Upadati ${e.fieldLabel}`,
	increase: (e) => `Pove\u{10D}ajte ${e.fieldLabel}`,
	numberField: "Številčno polje"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sr-SP.mjs
var Nv = {};
Nv = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Pove\u{107}aj ${e.fieldLabel}`,
	numberField: "Polje broja"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sv-SE.mjs
var Pv = {};
Pv = {
	decrease: (e) => `Minska ${e.fieldLabel}`,
	increase: (e) => `\xd6ka ${e.fieldLabel}`,
	numberField: "Nummerfält"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/tr-TR.mjs
var Fv = {};
Fv = {
	decrease: (e) => `${e.fieldLabel} azalt`,
	increase: (e) => `${e.fieldLabel} artt\u{131}r`,
	numberField: "Sayı alanı"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/uk-UA.mjs
var Iv = {};
Iv = {
	decrease: (e) => `\u{417}\u{43C}\u{435}\u{43D}\u{448}\u{438}\u{442}\u{438} ${e.fieldLabel}`,
	increase: (e) => `\u{417}\u{431}\u{456}\u{43B}\u{44C}\u{448}\u{438}\u{442}\u{438} ${e.fieldLabel}`,
	numberField: "Поле номера"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/zh-CN.mjs
var Lv = {};
Lv = {
	decrease: (e) => `\u{964D}\u{4F4E} ${e.fieldLabel}`,
	increase: (e) => `\u{63D0}\u{9AD8} ${e.fieldLabel}`,
	numberField: "数字字段"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/zh-TW.mjs
var Rv = {};
Rv = {
	decrease: (e) => `\u{7E2E}\u{5C0F} ${e.fieldLabel}`,
	increase: (e) => `\u{653E}\u{5927} ${e.fieldLabel}`,
	numberField: "數字欄位"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/numberfield/intlStrings.mjs
var zv = {};
zv = {
	"ar-AE": av,
	"bg-BG": ov,
	"cs-CZ": sv,
	"da-DK": cv,
	"de-DE": lv,
	"el-GR": uv,
	"en-US": dv,
	"es-ES": fv,
	"et-EE": pv,
	"fi-FI": mv,
	"fr-FR": hv,
	"he-IL": gv,
	"hr-HR": _v,
	"hu-HU": vv,
	"it-IT": yv,
	"ja-JP": bv,
	"ko-KR": xv,
	"lt-LT": Sv,
	"lv-LV": Cv,
	"nb-NO": wv,
	"nl-NL": Tv,
	"pl-PL": Ev,
	"pt-BR": Dv,
	"pt-PT": Ov,
	"ro-RO": kv,
	"ru-RU": Av,
	"sk-SK": jv,
	"sl-SI": Mv,
	"sr-SP": Nv,
	"sv-SE": Pv,
	"tr-TR": Fv,
	"uk-UA": Iv,
	"zh-CN": Lv,
	"zh-TW": Rv
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/numberfield/useNumberField.mjs
function Bv(e) {
	return e && e.__esModule ? e.default : e;
}
function Vv(e, t, n) {
	let { id: r, decrementAriaLabel: i, incrementAriaLabel: a, isDisabled: o, isReadOnly: s, isRequired: c, minValue: l, maxValue: u, autoFocus: d, label: f, formatOptions: p, onBlur: m = () => {}, onFocus: h, onFocusChange: g, onKeyDown: _, onKeyUp: v, description: y, errorMessage: b, isWheelDisabled: x, ...S } = e, { increment: C, incrementToMax: w, decrement: T, decrementToMin: E, numberValue: D, inputValue: O, commit: k, commitValidation: A } = t, j = Ru(Bv(zv), "@react-aria/numberfield"), M = (0, R.useCallback)(() => {
		let e = n.current?.value ?? "";
		(0, ai.flushSync)(() => {
			k();
		}), n.current?.value !== e && Kt(n.current?.value ?? "", "assertive");
	}, [k, n]), N = Me(r), { focusProps: P } = Tr({ onBlur() {
		M();
	} }), ee = Lt(p), F = (0, R.useMemo)(() => ee.resolvedOptions(), [ee]), I = Lt({
		...p,
		currencySign: void 0
	}), { spinButtonProps: L, incrementButtonProps: te, decrementButtonProps: ne } = iv({
		isDisabled: o,
		isReadOnly: s,
		isRequired: c,
		maxValue: u,
		minValue: l,
		onIncrement: C,
		onIncrementToMax: w,
		onDecrement: T,
		onDecrementToMin: E,
		value: D,
		textValue: (0, R.useMemo)(() => isNaN(D) ? "" : I.format(D), [I, D])
	}), [re, ie] = (0, R.useState)(!1), { focusWithinProps: ae } = bi({
		isDisabled: o,
		onFocusWithinChange: ie
	});
	b_({
		onScroll: (0, R.useCallback)((e) => {
			Math.abs(e.deltaY) <= Math.abs(e.deltaX) || (e.deltaY > 0 ? C() : e.deltaY < 0 && T());
		}, [T, C]),
		isDisabled: x || o || s || !re
	}, n);
	let z = (F.maximumFractionDigits ?? 0) > 0, oe = t.minValue === void 0 || isNaN(t.minValue) || t.minValue < 0, se = "numeric";
	An() ? oe ? se = "text" : z && (se = "decimal") : In() && (oe ? se = "numeric" : z && (se = "decimal"));
	let ce = (e) => {
		t.validate(e) && t.setInputValue(e);
	}, B = (t) => {
		e.onPaste?.(t);
		let n = J(t);
		n && (n.selectionEnd ?? -1) - (n.selectionStart ?? 0) === n.value.length && (t.preventDefault(), k(t.clipboardData?.getData?.("text/plain")?.trim() ?? ""));
	}, V = K(e), { keyboardProps: le } = zr({
		isDisabled: o || s,
		shortcuts: { Enter: () => ((0, ai.flushSync)(() => {
			k();
		}), A(), { shouldPreventDefault: !1 }) },
		onKeyDown: _,
		onKeyUp: v
	}), { isInvalid: ue, validationErrors: de, validationDetails: fe } = t.displayValidation, { labelProps: pe, inputProps: me, descriptionProps: H, errorMessageProps: he } = y_({
		...S,
		...V,
		name: void 0,
		form: void 0,
		label: f,
		autoFocus: d,
		isDisabled: o,
		isReadOnly: s,
		isRequired: c,
		validate: void 0,
		[qg]: t,
		value: O,
		defaultValue: "!",
		autoComplete: "off",
		"aria-label": e["aria-label"] || void 0,
		"aria-labelledby": e["aria-labelledby"] || void 0,
		id: N,
		type: "text",
		inputMode: se,
		onChange: ce,
		onBlur: m,
		onFocus: h,
		onFocusChange: g,
		onPaste: B,
		description: y,
		errorMessage: b
	}, t, n), ge = U(le, me);
	n_(n, t.defaultNumberValue, t.setNumberValue), Uv(t, e.validationBehavior, e.commitBehavior, n, t.minValue, t.maxValue, e.step, t.numberValue);
	let _e = U(L, P, ge, {
		role: null,
		"aria-roledescription": Mn() ? null : j.format("numberField"),
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuenow": null,
		"aria-valuetext": null,
		autoCorrect: "off",
		spellCheck: "false"
	});
	e.validationBehavior === "native" && (_e["aria-required"] = void 0);
	let ve = (e) => {
		cn() !== n.current && (e.pointerType === "mouse" ? n.current?.focus() : e.target.focus());
	}, ye = e["aria-label"] || (typeof e.label == "string" ? e.label : ""), be;
	ye || (be = e.label == null ? e["aria-labelledby"] : pe.id);
	let xe = Me(), Se = Me(), Ce = U(te, {
		"aria-label": a || j.format("increase", { fieldLabel: ye }).trim(),
		id: be && !a ? xe : null,
		"aria-labelledby": be && !a ? `${xe} ${be}` : null,
		"aria-controls": N,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canIncrement,
		onPressStart: ve
	}), we = U(ne, {
		"aria-label": i || j.format("decrease", { fieldLabel: ye }).trim(),
		id: be && !i ? Se : null,
		"aria-labelledby": be && !i ? `${Se} ${be}` : null,
		"aria-controls": N,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canDecrement,
		onPressStart: ve
	});
	return {
		groupProps: {
			...ae,
			role: "group",
			"aria-disabled": o,
			"aria-invalid": ue ? "true" : void 0
		},
		labelProps: pe,
		inputProps: _e,
		incrementButtonProps: Ce,
		decrementButtonProps: we,
		errorMessageProps: he,
		descriptionProps: H,
		isInvalid: ue,
		validationErrors: de,
		validationDetails: fe
	};
}
var Hv = null;
function Uv(e, t, n, r, i, a, o, s) {
	H(() => {
		let c = r.current;
		if (n !== "validate" || e.realtimeValidation.isInvalid || !c || c.disabled || (!Hv && typeof document < "u" && (Hv = document.createElement("input"), Hv.type = "number"), !Hv)) return;
		Hv.min = i != null && !isNaN(i) ? String(i) : "", Hv.max = a != null && !isNaN(a) ? String(a) : "", Hv.step = o != null && !isNaN(o) ? String(o) : "", Hv.value = s != null && !isNaN(s) ? String(s) : "";
		let l = c.validity.valid && Hv.validity.valid, u = c.validationMessage || Hv.validationMessage, d = {
			isInvalid: !l,
			validationErrors: u ? [u] : [],
			validationDetails: {
				badInput: c.validity.badInput,
				customError: c.validity.customError,
				patternMismatch: c.validity.patternMismatch,
				rangeOverflow: Hv.validity.rangeOverflow,
				rangeUnderflow: Hv.validity.rangeUnderflow,
				stepMismatch: Hv.validity.stepMismatch,
				tooLong: c.validity.tooLong,
				tooShort: c.validity.tooShort,
				typeMismatch: c.validity.typeMismatch,
				valueMissing: c.validity.valueMissing,
				valid: l
			}
		};
		e.updateValidation(d), t === "native" && !Hv.validity.valid && c.setCustomValidity(Hv.validationMessage);
	});
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/numberfield/useNumberFieldState.mjs
function Wv(e) {
	let { minValue: t, maxValue: n, step: r, formatOptions: i, value: a, defaultValue: o = NaN, onChange: s, locale: c, isDisabled: l, isReadOnly: u, commitBehavior: d = "snap" } = e;
	a === null && (a = NaN);
	let f = (0, R.useCallback)((e) => r === void 0 || isNaN(r) ? Rt(e, t, n) : Bt(e, t, n, r), [
		r,
		t,
		n
	]);
	a !== void 0 && !isNaN(a) && d === "snap" && (a = f(a)), !isNaN(o) && d === "snap" && (o = f(o));
	let [p, m] = od(a, isNaN(o) ? NaN : o, s), [h] = (0, R.useState)(p), [g, _] = (0, R.useState)(() => isNaN(p) ? "" : new St(c, i).format(p)), v = (0, R.useMemo)(() => new Dt(c, i), [c, i]), y = (0, R.useMemo)(() => v.getNumberingSystem(g), [v, g]), b = (0, R.useMemo)(() => new St(c, {
		...i,
		numberingSystem: y
	}), [
		c,
		i,
		y
	]), x = (0, R.useMemo)(() => b.resolvedOptions(), [b]), S = (0, R.useCallback)((e) => isNaN(e) || e === null ? "" : b.format(e), [b]), C = Jg({
		...e,
		value: p
	}), w = r !== void 0 && !isNaN(r) ? r : 1;
	x.style === "percent" && (r === void 0 || isNaN(r)) && (w = .01);
	let [T, E] = (0, R.useState)(p), [D, O] = (0, R.useState)(c), [k, A] = (0, R.useState)(i);
	Object.is(p, T) && c === D && Gv(i, k) || (_(S(p)), E(p), O(c), A(i));
	let j = (0, R.useMemo)(() => v.parse(g), [v, g]), M = (e) => {
		let t = e === void 0 ? g : e, n = j;
		if (e !== void 0 && (n = v.parse(t)), !t.length) {
			m(NaN), _(a === void 0 ? "" : S(p));
			return;
		}
		if (isNaN(n)) {
			_(S(p));
			return;
		}
		let r = d === "snap" ? f(n) : n;
		r = v.parse(S(r));
		let i = r !== p;
		m(r), _(S(a === void 0 ? r : p)), i && C.commitValidation();
	}, N = (e, r = 0) => {
		let i = j;
		if (isNaN(i)) return Bt(isNaN(r) ? 0 : r, t, n, w);
		{
			let r = Bt(i, t, n, w);
			return e === "+" && r > i || e === "-" && r < i ? r : Bt(Kv(e, i, w), t, n, w);
		}
	}, P = () => {
		let e = N("+", t);
		e === p && _(S(e)), m(e), C.commitValidation();
	}, ee = () => {
		let e = N("-", n);
		e === p && _(S(e)), m(e), C.commitValidation();
	}, F = () => {
		n != null && (m(Bt(n, t, n, w)), C.commitValidation());
	}, I = () => {
		t != null && (m(t), C.commitValidation());
	}, L = (0, R.useMemo)(() => !l && !u && (isNaN(j) || n === void 0 || isNaN(n) || Bt(j, t, n, w) > j || Kv("+", j, w) <= n), [
		l,
		u,
		t,
		n,
		w,
		j
	]), te = (0, R.useMemo)(() => !l && !u && (isNaN(j) || t === void 0 || isNaN(t) || Bt(j, t, n, w) < j || Kv("-", j, w) >= t), [
		l,
		u,
		t,
		n,
		w,
		j
	]), ne = (e) => v.isValidPartialNumber(e, t, n);
	return {
		...C,
		validate: ne,
		increment: P,
		incrementToMax: F,
		decrement: ee,
		decrementToMin: I,
		canIncrement: L,
		canDecrement: te,
		minValue: t,
		maxValue: n,
		numberValue: j,
		defaultNumberValue: isNaN(o) ? h : o,
		setNumberValue: m,
		setInputValue: _,
		inputValue: g,
		commit: M
	};
}
function Gv(e, t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r of n) if (t[r] !== e[r]) return !1;
	return !0;
}
function Kv(e, t, n) {
	let r = e === "+" ? t + n : t - n;
	if (t % 1 != 0 || n % 1 != 0) {
		let i = t.toString().split("."), a = n.toString().split("."), o = i[1] && i[1].length || 0, s = a[1] && a[1].length || 0, c = 10 ** Math.max(o, s);
		t = Math.round(t * c), n = Math.round(n * c), r = e === "+" ? t + n : t - n, r /= c;
	}
	return r;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/NumberField.mjs
var qv = /*#__PURE__*/ (0, R.createContext)(null), Jv = /*#__PURE__*/ (0, R.createContext)(null), Yv = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, qv);
	let { validationBehavior: n } = We(e_) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = yt(), a = Wv({
		...e,
		locale: i,
		validationBehavior: r
	}), o = (0, R.useRef)(null), [s, c] = Ge(!e["aria-label"] && !e["aria-labelledby"]), { labelProps: l, groupProps: u, inputProps: d, incrementButtonProps: f, decrementButtonProps: p, descriptionProps: m, errorMessageProps: h, ...g } = Vv({
		...Ke(e),
		label: c,
		validationBehavior: r
	}, a, o), _ = He({
		...e,
		values: {
			state: a,
			isDisabled: e.isDisabled || !1,
			isInvalid: g.isInvalid || !1,
			isRequired: e.isRequired || !1,
			isReadOnly: e.isReadOnly || !1
		},
		defaultClassName: "react-aria-NumberField"
	}), v = K(e, { global: !0 });
	return delete v.id, /*#__PURE__*/ R.createElement(Ve, { values: [
		[Jv, a],
		[f_, u],
		[m_, {
			...d,
			ref: o
		}],
		[$e, {
			...l,
			ref: s
		}],
		[Oi, { slots: {
			increment: f,
			decrement: p
		} }],
		[Mi, { slots: {
			description: m,
			errorMessage: h
		} }],
		[Pi, g]
	] }, /*#__PURE__*/ R.createElement(G.div, {
		...v,
		..._,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-invalid": g.isInvalid || void 0
	}), e.name && /*#__PURE__*/ R.createElement("input", {
		type: "hidden",
		name: e.name,
		form: e.form,
		value: isNaN(a.numberValue) ? "" : a.numberValue,
		disabled: e.isDisabled || void 0
	}));
}), Xv = /*#__PURE__*/ (0, R.createContext)({}), Zv = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, Qv = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, Xv);
	let { hoverProps: n, isHovered: r } = Di(e), { isFocused: i, isFocusVisible: a, focusProps: o } = xi({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), s = !!e["aria-invalid"] && e["aria-invalid"] !== "false", c = He({
		...e,
		values: {
			isHovered: r,
			isFocused: i,
			isFocusVisible: a,
			isDisabled: e.disabled || !1,
			isInvalid: s
		},
		defaultClassName: "react-aria-TextArea"
	});
	return /*#__PURE__*/ R.createElement(G.textarea, {
		...U(Zv(e), o, n),
		...c,
		ref: t,
		"data-focused": i || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": r || void 0,
		"data-focus-visible": a || void 0,
		"data-invalid": s || void 0
	});
}), $v = /*#__PURE__*/ (0, R.createContext)(null), ey = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, $v);
	let { validationBehavior: n } = We(e_) || {}, r = e.validationBehavior ?? n ?? "native", i = (0, R.useRef)(null);
	[e, i] = W(e, i, cd);
	let [a, o] = Ge(!e["aria-label"] && !e["aria-labelledby"]), [s, c] = (0, R.useState)("input"), { labelProps: l, inputProps: u, descriptionProps: d, errorMessageProps: f, ...p } = __({
		...Ke(e),
		inputElementType: s,
		label: o,
		validationBehavior: r
	}, i), m = (0, R.useCallback)((e) => {
		i.current = e, e && c(e instanceof HTMLTextAreaElement ? "textarea" : "input");
	}, [i]), h = He({
		...e,
		values: {
			isDisabled: e.isDisabled || !1,
			isInvalid: p.isInvalid,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TextField"
	}), g = K(e, { global: !0 });
	return delete g.id, /*#__PURE__*/ R.createElement(G.div, {
		...g,
		...h,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": p.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, /*#__PURE__*/ R.createElement(Ve, { values: [
		[$e, {
			...l,
			ref: a
		}],
		[m_, {
			...u,
			ref: m
		}],
		[Xv, {
			...u,
			ref: m
		}],
		[f_, {
			role: "presentation",
			isInvalid: p.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[Mi, { slots: {
			description: d,
			errorMessage: f
		} }],
		[Pi, p]
	] }, h.children));
}), ty = vl({
	slots: {
		group: ["flex items-center rounded-(--field-radius) pe-1 outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2", Tl],
		input: "min-w-0 flex-1 bg-transparent font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) tabular-nums outline-none placeholder:text-(color:--field-placeholder,var(--color-muted))",
		start: "flex shrink-0 items-center text-muted",
		stepper: "flex shrink-0 cursor-default items-center justify-center rounded-sm p-1 text-muted outline-0 data-[disabled]:text-bleed/24 data-[hovered]:bg-bleed/4 data-[pressed]:bg-bleed/12"
	},
	variants: {
		variant: {
			raised: { group: "bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] shadow-field [--shadow-raised-color:var(--field-shadow)]" },
			filled: { group: "bg-bleed/8 shadow-none" }
		},
		size: {
			medium: {
				input: "py-(--field-padding-y) ps-(--field-padding-x)",
				start: "ps-[calc(var(--field-padding-x)-2px)]"
			},
			small: {
				input: "py-(--field-small-padding-y) ps-(--field-small-padding-x)",
				start: "ps-[calc(var(--field-small-padding-x)-2px)]",
				stepper: "p-0.5"
			}
		},
		isFocusWithin: {
			false: { group: "outline-0" },
			true: { group: "outline-2" }
		},
		isInvalid: { true: { group: "outline-danger shadow-invalid forced-colors:outline-1 forced-colors:outline-[Mark]" } },
		isDisabled: { true: {
			group: "bg-bleed/12 shadow-none",
			input: "text-muted forced-colors:text-[GrayText]"
		} }
	},
	compoundVariants: [{
		variant: "filled",
		isDisabled: !0,
		class: { group: "bg-bleed/4" }
	}],
	defaultVariants: {
		variant: "raised",
		size: "medium"
	}
});
function ny({ label: e, description: t, errorMessage: n, placeholder: r, variant: i, size: a, start: o, ...s }) {
	return (0, Q.jsx)(Yv, {
		...s,
		className: xl(s.className, wl),
		children: ({ isInvalid: s, isDisabled: c }) => {
			let l = ty({
				isInvalid: s,
				isDisabled: c,
				variant: i,
				size: a
			});
			return (0, Q.jsxs)(Q.Fragment, { children: [
				e && (0, Q.jsx)(El, {
					className: "pb-0.5",
					children: e
				}),
				(0, Q.jsxs)(p_, {
					className: (e) => l.group(e),
					children: [
						o && (0, Q.jsx)("span", {
							className: l.start(),
							children: o
						}),
						(0, Q.jsx)(g_, {
							placeholder: r,
							className: l.input({ className: o ? "ps-1.5" : void 0 })
						}),
						(0, Q.jsx)(ki, {
							slot: "decrement",
							className: l.stepper(),
							children: (0, Q.jsx)(Vl, {})
						}),
						(0, Q.jsx)(ki, {
							slot: "increment",
							className: l.stepper(),
							children: (0, Q.jsx)(Hl, {})
						})
					]
				}),
				t && (0, Q.jsx)(Dl, { children: t }),
				(0, Q.jsx)(Ol, { children: n })
			] });
		}
	});
}
// ../ui/lib/TextField.js
var ry = vl({
	base: ["w-full rounded-(--field-radius) font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) placeholder:text-(color:--field-placeholder,var(--color-muted)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2", Tl],
	variants: {
		variant: {
			raised: "bg-(--field-fill,var(--color-raised)) shadow-field [--shadow-raised-color:var(--field-shadow)]",
			filled: "bg-bleed/8 shadow-none"
		},
		size: {
			medium: "px-(--field-padding-x) py-(--field-padding-y)",
			small: "px-(--field-small-padding-x) py-(--field-small-padding-y)"
		},
		isFocused: {
			false: "outline-0",
			true: "outline-2"
		},
		isInvalid: { true: "outline-danger shadow-invalid forced-colors:outline-1 forced-colors:outline-[Mark]" },
		isDisabled: { true: "bg-bleed/12 text-muted shadow-none forced-colors:text-[GrayText]" }
	},
	compoundVariants: [{
		variant: "filled",
		isDisabled: !0,
		class: "bg-bleed/4"
	}],
	defaultVariants: {
		variant: "raised",
		size: "medium"
	}
}), iy = vl({
	base: "pointer-events-none absolute inset-y-0 flex items-center text-muted",
	variants: { size: {
		medium: "start-[calc(var(--field-padding-x)-2px)]",
		small: "start-[calc(var(--field-small-padding-x)-2px)]"
	} },
	defaultVariants: { size: "medium" }
}), ay = {
	medium: "ps-[calc(var(--field-padding-x)+1.25rem)]",
	small: "ps-[calc(var(--field-small-padding-x)+1.125rem)]"
};
function oy({ label: e, description: t, errorMessage: n, placeholder: r, isMultiline: i = !1, rows: a = 4, variant: o, size: s, start: c, ...l }) {
	return (0, Q.jsxs)(ey, {
		...l,
		className: xl(l.className, wl),
		children: [
			e && (0, Q.jsx)(El, {
				className: "pb-0.5",
				children: e
			}),
			i ? (0, Q.jsx)(Qv, {
				placeholder: r,
				rows: a,
				className: (e) => ry({
					...e,
					variant: o,
					size: s,
					className: "resize-y leading-[1.5]"
				})
			}) : c ? (0, Q.jsxs)("span", {
				className: "relative flex",
				children: [(0, Q.jsx)("span", {
					className: iy({ size: s }),
					children: c
				}), (0, Q.jsx)(g_, {
					placeholder: r,
					className: (e) => ry({
						...e,
						variant: o,
						size: s,
						className: ay[s ?? "medium"]
					})
				})]
			}) : (0, Q.jsx)(g_, {
				placeholder: r,
				className: (e) => ry({
					...e,
					variant: o,
					size: s
				})
			}),
			t && (0, Q.jsx)(Dl, { children: t }),
			(0, Q.jsx)(Ol, { children: n })
		]
	});
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ar-AE.mjs
var sy = {};
sy = {
	colorSwatchPicker: "تغييرات الألوان",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "حدد عنصرًا",
	tableResizer: "أداة تغيير الحجم"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/bg-BG.mjs
var cy = {};
cy = {
	colorSwatchPicker: "Цветови мостри",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Изберете предмет",
	tableResizer: "Преоразмерител"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/cs-CZ.mjs
var ly = {};
ly = {
	colorSwatchPicker: "Vzorky barev",
	dropzoneLabel: "Místo pro přetažení",
	selectPlaceholder: "Vyberte položku",
	tableResizer: "Změna velikosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/da-DK.mjs
var uy = {};
uy = {
	colorSwatchPicker: "Farveprøver",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Vælg et element",
	tableResizer: "Størrelsesændring"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/de-DE.mjs
var dy = {};
dy = {
	colorSwatchPicker: "Farbfelder",
	dropzoneLabel: "Ablegebereich",
	selectPlaceholder: "Element wählen",
	tableResizer: "Größenanpassung"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/el-GR.mjs
var fy = {};
fy = {
	colorSwatchPicker: "Χρωματικά δείγματα",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Επιλέξτε ένα αντικείμενο",
	tableResizer: "Αλλαγή μεγέθους"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/en-US.mjs
var py = {};
py = {
	selectPlaceholder: "Select an item",
	tableResizer: "Resizer",
	dropzoneLabel: "DropZone",
	colorSwatchPicker: "Color swatches"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/es-ES.mjs
var my = {};
my = {
	colorSwatchPicker: "Muestras de colores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Seleccionar un artículo",
	tableResizer: "Cambiador de tamaño"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/et-EE.mjs
var hy = {};
hy = {
	colorSwatchPicker: "Värvinäidised",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Valige üksus",
	tableResizer: "Suuruse muutja"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/fi-FI.mjs
var gy = {};
gy = {
	colorSwatchPicker: "Värimallit",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Valitse kohde",
	tableResizer: "Koon muuttaja"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/fr-FR.mjs
var _y = {};
_y = {
	colorSwatchPicker: "Échantillons de couleurs",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Sélectionner un élément",
	tableResizer: "Redimensionneur"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/he-IL.mjs
var vy = {};
vy = {
	colorSwatchPicker: "דוגמיות צבע",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "בחר פריט",
	tableResizer: "שינוי גודל"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/hr-HR.mjs
var yy = {};
yy = {
	colorSwatchPicker: "Uzorci boja",
	dropzoneLabel: "Zona spuštanja",
	selectPlaceholder: "Odaberite stavku",
	tableResizer: "Promjena veličine"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/hu-HU.mjs
var by = {};
by = {
	colorSwatchPicker: "Színtárak",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Válasszon ki egy elemet",
	tableResizer: "Átméretező"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/it-IT.mjs
var xy = {};
xy = {
	colorSwatchPicker: "Campioni di colore",
	dropzoneLabel: "Zona di rilascio",
	selectPlaceholder: "Seleziona un elemento",
	tableResizer: "Ridimensionamento"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ja-JP.mjs
var Sy = {};
Sy = {
	colorSwatchPicker: "カラースウォッチ",
	dropzoneLabel: "ドロップゾーン",
	selectPlaceholder: "項目を選択",
	tableResizer: "サイズ変更ツール"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ko-KR.mjs
var Cy = {};
Cy = {
	colorSwatchPicker: "색상 견본",
	dropzoneLabel: "드롭 영역",
	selectPlaceholder: "항목 선택",
	tableResizer: "크기 조정기"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/lt-LT.mjs
var wy = {};
wy = {
	colorSwatchPicker: "Spalvų pavyzdžiai",
	dropzoneLabel: "„DropZone“",
	selectPlaceholder: "Pasirinkite elementą",
	tableResizer: "Dydžio keitiklis"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/lv-LV.mjs
var Ty = {};
Ty = {
	colorSwatchPicker: "Krāsu paraugi",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izvēlēties vienumu",
	tableResizer: "Izmēra mainītājs"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/nb-NO.mjs
var Ey = {};
Ey = {
	colorSwatchPicker: "Fargekart",
	dropzoneLabel: "Droppsone",
	selectPlaceholder: "Velg et element",
	tableResizer: "Størrelsesendrer"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/nl-NL.mjs
var Dy = {};
Dy = {
	colorSwatchPicker: "kleurstalen",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecteer een item",
	tableResizer: "Resizer"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pl-PL.mjs
var Oy = {};
Oy = {
	colorSwatchPicker: "Próbki kolorów",
	dropzoneLabel: "Strefa upuszczania",
	selectPlaceholder: "Wybierz element",
	tableResizer: "Zmiana rozmiaru"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pt-BR.mjs
var ky = {};
ky = {
	colorSwatchPicker: "Amostras de cores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecione um item",
	tableResizer: "Redimensionador"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pt-PT.mjs
var Ay = {};
Ay = {
	colorSwatchPicker: "Amostras de cores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecione um item",
	tableResizer: "Redimensionador"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ro-RO.mjs
var jy = {};
jy = {
	colorSwatchPicker: "Specimene de culoare",
	dropzoneLabel: "Zonă de plasare",
	selectPlaceholder: "Selectați un element",
	tableResizer: "Instrument de redimensionare"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ru-RU.mjs
var My = {};
My = {
	colorSwatchPicker: "Цветовые образцы",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Выберите элемент",
	tableResizer: "Средство изменения размера"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sk-SK.mjs
var Ny = {};
Ny = {
	colorSwatchPicker: "Vzorkovníky farieb",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Vyberte položku",
	tableResizer: "Nástroj na zmenu veľkosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sl-SI.mjs
var Py = {};
Py = {
	colorSwatchPicker: "Barvne palete",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izberite element",
	tableResizer: "Spreminjanje velikosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sr-SP.mjs
var Fy = {};
Fy = {
	colorSwatchPicker: "Uzorci boje",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izaberite stavku",
	tableResizer: "Promena veličine"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sv-SE.mjs
var Iy = {};
Iy = {
	colorSwatchPicker: "Färgrutor",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Välj en artikel",
	tableResizer: "Storleksändrare"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/tr-TR.mjs
var Ly = {};
Ly = {
	colorSwatchPicker: "Renk örnekleri",
	dropzoneLabel: "Bırakma Bölgesi",
	selectPlaceholder: "Bir öğe seçin",
	tableResizer: "Yeniden boyutlandırıcı"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/uk-UA.mjs
var Ry = {};
Ry = {
	colorSwatchPicker: "Зразки кольорів",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Виберіть елемент",
	tableResizer: "Засіб змінення розміру"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/zh-CN.mjs
var zy = {};
zy = {
	colorSwatchPicker: "颜色色板",
	dropzoneLabel: "放置区域",
	selectPlaceholder: "选择一个项目",
	tableResizer: "尺寸调整器"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/zh-TW.mjs
var By = {};
By = {
	colorSwatchPicker: "色票",
	dropzoneLabel: "放置區",
	selectPlaceholder: "選取項目",
	tableResizer: "大小調整器"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intlStrings.mjs
var Vy = {};
Vy = {
	"ar-AE": sy,
	"bg-BG": cy,
	"cs-CZ": ly,
	"da-DK": uy,
	"de-DE": dy,
	"el-GR": fy,
	"en-US": py,
	"es-ES": my,
	"et-EE": hy,
	"fi-FI": gy,
	"fr-FR": _y,
	"he-IL": vy,
	"hr-HR": yy,
	"hu-HU": by,
	"it-IT": xy,
	"ja-JP": Sy,
	"ko-KR": Cy,
	"lt-LT": wy,
	"lv-LV": Ty,
	"nb-NO": Ey,
	"nl-NL": Dy,
	"pl-PL": Oy,
	"pt-BR": ky,
	"pt-PT": Ay,
	"ro-RO": jy,
	"ru-RU": My,
	"sk-SK": Ny,
	"sl-SI": Py,
	"sr-SP": Fy,
	"sv-SE": Iy,
	"tr-TR": Ly,
	"uk-UA": Ry,
	"zh-CN": zy,
	"zh-TW": By
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/select/useSelect.mjs
var Hy = /* @__PURE__ */ new WeakMap();
function Uy(e, t, n) {
	let { keyboardDelegate: r, isDisabled: i, isRequired: a, name: o, form: s, validationBehavior: c = "aria" } = e, l = yh({
		usage: "search",
		sensitivity: "base"
	}), u = (0, R.useMemo)(() => r || new _h(t.collection, t.disabledKeys, n, l), [
		r,
		t.collection,
		t.disabledKeys,
		l,
		n
	]), { menuTriggerProps: d, menuProps: f } = eh({
		isDisabled: i,
		type: "listbox"
	}, t, n), { keyboardProps: p } = zr({
		shortcuts: {
			ArrowLeft: () => {
				if (t.selectionManager.selectionMode === "multiple") return !1;
				let e = t.selectedKey == null ? u.getFirstKey?.() : u.getKeyAbove?.(t.selectedKey);
				e != null && t.setSelectedKey(e);
			},
			ArrowRight: () => {
				if (t.selectionManager.selectionMode === "multiple") return !1;
				let e = t.selectedKey == null ? u.getFirstKey?.() : u.getKeyBelow?.(t.selectedKey);
				e != null && t.setSelectedKey(e);
			}
		},
		allowRepeats: !0,
		onKeyDown: e.onKeyDown,
		onKeyUp: e.onKeyUp
	}), { typeSelectProps: m } = fh({
		keyboardDelegate: u,
		selectionManager: t.selectionManager,
		onTypeSelect(e) {
			t.setSelectedKey(e);
		}
	}), { isInvalid: h, validationErrors: g, validationDetails: _ } = t.displayValidation, { labelProps: v, fieldProps: y, descriptionProps: b, errorMessageProps: x } = t_({
		...e,
		labelElementType: "span",
		isInvalid: h,
		errorMessage: e.errorMessage || g
	});
	t.selectionManager.selectionMode === "multiple" && (m = {});
	let S = K(e, { labelable: !0 }), C = U(m, d, y), w = Me();
	return Hy.set(t, {
		isDisabled: i,
		isRequired: a,
		name: o,
		form: s,
		validationBehavior: c
	}), {
		labelProps: {
			...v,
			onClick: () => {
				e.isDisabled || (n.current?.focus(), fr("keyboard"));
			}
		},
		triggerProps: U(S, {
			...C,
			isDisabled: i,
			onKeyDown: me(C.onKeyDown, p.onKeyDown),
			onKeyUp: p.onKeyUp,
			"aria-labelledby": [
				w,
				C["aria-labelledby"],
				C["aria-label"] && !C["aria-labelledby"] ? C.id : null
			].filter(Boolean).join(" "),
			onFocus(n) {
				t.isFocused || (e.onFocus && e.onFocus(n), e.onFocusChange && e.onFocusChange(!0), t.setFocused(!0));
			},
			onBlur(n) {
				t.isOpen || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
			}
		}),
		valueProps: { id: w },
		menuProps: {
			...f,
			onAction: void 0,
			autoFocus: t.focusStrategy || !0,
			shouldSelectOnPressUp: !0,
			shouldFocusOnHover: !0,
			disallowEmptySelection: !0,
			linkBehavior: "selection",
			onBlur: (n) => {
				q(n.currentTarget, n.relatedTarget) || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
			},
			"aria-labelledby": [y["aria-labelledby"], C["aria-label"] && !y["aria-labelledby"] ? C.id : null].filter(Boolean).join(" ")
		},
		descriptionProps: b,
		errorMessageProps: x,
		isInvalid: h,
		validationErrors: g,
		validationDetails: _,
		hiddenSelectProps: {
			isDisabled: i,
			name: o,
			label: e.label,
			state: t,
			triggerRef: n,
			form: s
		}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/select/HiddenSelect.mjs
function Wy(e, t, n) {
	let r = Hy.get(t) || {}, { autoComplete: i, name: a = r.name, form: o = r.form, isDisabled: s = r.isDisabled } = e, { validationBehavior: c, isRequired: l } = r, { visuallyHiddenProps: u } = Ip({ style: {
		position: "fixed",
		top: 0,
		left: 0
	} });
	n_(e.selectRef, t.defaultValue, t.setValue), r_({
		validationBehavior: c,
		focus: () => n.current?.focus()
	}, t, e.selectRef);
	let d = t.setValue, f = (0, R.useCallback)((e) => {
		let t = J(e);
		t.multiple ? d(Array.from(t.selectedOptions, (e) => e.value)) : d(e.currentTarget.value);
	}, [d]);
	return {
		containerProps: {
			...u,
			"aria-hidden": !0,
			"data-react-aria-prevent-focus": !0,
			"data-a11y-ignore": "aria-hidden-focus"
		},
		inputProps: { style: { display: "none" } },
		selectProps: {
			tabIndex: -1,
			autoComplete: i,
			disabled: s,
			multiple: t.selectionManager.selectionMode === "multiple",
			required: c === "native" && l,
			name: a,
			form: o,
			value: t.value ?? "",
			onChange: f,
			onInput: f
		}
	};
}
function Gy(e) {
	let { state: t, triggerRef: n, label: r, name: i, form: a, isDisabled: o } = e, s = (0, R.useRef)(null), c = (0, R.useRef)(null), { containerProps: l, selectProps: u } = Wy({
		...e,
		selectRef: t.collection.size <= 300 ? s : c
	}, t, n), d = Array.isArray(t.value) ? t.value : [t.value];
	if (t.collection.size <= 300) return /*#__PURE__*/ R.createElement("div", {
		...l,
		"data-testid": "hidden-select-container"
	}, /*#__PURE__*/ R.createElement("label", null, r, /*#__PURE__*/ R.createElement("select", {
		...u,
		ref: s
	}, /*#__PURE__*/ R.createElement("option", {
		value: "",
		label: "\xA0"
	}, "\xA0"), [...t.collection.getKeys()].map((e) => {
		let n = t.collection.getItem(e);
		if (n && n.type === "item") return /*#__PURE__*/ R.createElement("option", {
			key: n.key,
			value: n.key
		}, n.textValue);
	}), t.collection.size === 0 && i && d.map((e, t) => /*#__PURE__*/ R.createElement("option", {
		key: t,
		value: e ?? ""
	})))));
	if (i) {
		let { validationBehavior: e } = Hy.get(t) || {};
		d.length === 0 && (d = [null]);
		let n = d.map((t, n) => {
			let r = {
				type: "hidden",
				autoComplete: u.autoComplete,
				name: i,
				form: a,
				disabled: o,
				value: t ?? ""
			};
			return e === "native" ? /*#__PURE__*/ R.createElement("input", {
				key: n,
				...r,
				ref: n === 0 ? c : null,
				style: { display: "none" },
				type: "text",
				required: n === 0 && u.required,
				onChange: () => {}
			}) : /*#__PURE__*/ R.createElement("input", {
				key: n,
				...r,
				ref: n === 0 ? c : null
			});
		});
		return /*#__PURE__*/ R.createElement(R.Fragment, null, n);
	}
	return null;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/select/useSelectState.mjs
function Ky(e) {
	let { selectionMode: t = "single", shouldCloseOnSelect: n = t === "single" } = e, r = qp(e), [i, a] = (0, R.useState)(null), o = (0, R.useMemo)(() => e.defaultValue === void 0 ? t === "single" ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
		e.defaultValue,
		e.defaultSelectedKey,
		t
	]), [s, c] = od((0, R.useMemo)(() => e.value === void 0 ? t === "single" ? e.selectedKey : void 0 : e.value, [
		e.value,
		e.selectedKey,
		t
	]), o, e.onChange), l = t === "single" && Array.isArray(s) ? s[0] : s, u = (n) => {
		if (t === "single") {
			let t = Array.isArray(n) ? n[0] ?? null : n;
			c(t), t !== l && e.onSelectionChange?.(t);
		} else {
			let e = [];
			Array.isArray(n) ? e = n : n != null && (e = [n]), c(e);
		}
	}, d = yg({
		...e,
		selectionMode: t,
		disallowEmptySelection: t === "single",
		allowDuplicateSelectionEvents: !0,
		selectedKeys: (0, R.useMemo)(() => qy(l), [l]),
		onSelectionChange: (e) => {
			if (e !== "all") {
				if (t === "single") {
					let t = e.values().next().value ?? null;
					u(t);
				} else u([...e]);
				n && r.close(), m.commitValidation();
			}
		}
	}), f = d.selectionManager.firstSelectedKey, p = (0, R.useMemo)(() => [...d.selectionManager.selectedKeys].map((e) => d.collection.getItem(e)).filter((e) => e != null), [d.selectionManager.selectedKeys, d.collection]), m = Jg({
		...e,
		value: Array.isArray(l) && l.length === 0 ? null : l
	}), [h, g] = (0, R.useState)(!1), [_] = (0, R.useState)(l);
	return {
		...m,
		...d,
		...r,
		value: l,
		defaultValue: o ?? _,
		setValue: u,
		selectedKey: f,
		setSelectedKey: u,
		selectedItem: p[0] ?? null,
		selectedItems: p,
		defaultSelectedKey: e.defaultSelectedKey ?? (e.selectionMode === "single" ? _ : null),
		focusStrategy: i,
		open(t = null) {
			(d.collection.size !== 0 || e.allowsEmptyCollection) && (a(t), r.open());
		},
		toggle(t = null) {
			(d.collection.size !== 0 || e.allowsEmptyCollection) && (a(t), r.toggle());
		},
		isFocused: h,
		setFocused: g
	};
}
function qy(e) {
	if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useListFormatter.mjs
function Jy(e = {}) {
	let { locale: t } = yt();
	return (0, R.useMemo)(() => new Intl.ListFormat(t, e), [t, e]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Select.mjs
function Yy(e) {
	return e && e.__esModule ? e.default : e;
}
var Xy = /*#__PURE__*/ (0, R.createContext)(null), Zy = /*#__PURE__*/ (0, R.createContext)(null), Qy = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, Xy);
	let { children: n, isDisabled: r = !1, isInvalid: i = !1, isRequired: a = !1 } = e, o = (0, R.useMemo)(() => typeof n == "function" ? n({
		isOpen: !1,
		isDisabled: r,
		isInvalid: i,
		isRequired: a,
		isFocused: !1,
		isFocusVisible: !1,
		defaultChildren: null
	}) : n, [
		n,
		r,
		i,
		a
	]);
	return /*#__PURE__*/ R.createElement(ou, { content: o }, (n) => /*#__PURE__*/ R.createElement(eb, {
		props: e,
		collection: n,
		selectRef: t
	}));
}), $y = [
	$e,
	Oi,
	Mi
];
function eb({ props: e, selectRef: t, collection: n }) {
	let { validationBehavior: r } = We(e_) || {}, i = e.validationBehavior ?? r ?? "native", a = Ky({
		...e,
		collection: n,
		children: void 0,
		validationBehavior: i
	}), { isFocusVisible: o, focusProps: s } = xi({ within: !0 }), c = (0, R.useRef)(null), [l, u] = Ge(!e["aria-label"] && !e["aria-labelledby"]), { labelProps: d, triggerProps: f, valueProps: p, menuProps: m, descriptionProps: h, errorMessageProps: g, hiddenSelectProps: _, ...v } = Uy({
		...Ke(e),
		label: u,
		validationBehavior: i
	}, a, c), y = (0, R.useMemo)(() => ({
		isOpen: a.isOpen,
		isFocused: a.isFocused,
		isFocusVisible: o,
		isDisabled: e.isDisabled || !1,
		isInvalid: v.isInvalid || !1,
		isRequired: e.isRequired || !1
	}), [
		a.isOpen,
		a.isFocused,
		o,
		e.isDisabled,
		v.isInvalid,
		e.isRequired
	]), b = He({
		...e,
		values: y,
		defaultClassName: "react-aria-Select"
	}), x = K(e, { global: !0 });
	delete x.id;
	let S = (0, R.useRef)(null);
	return /*#__PURE__*/ R.createElement(Ve, { values: [
		[Xy, e],
		[Zy, a],
		[tb, p],
		[$e, {
			...d,
			ref: l,
			elementType: "span"
		}],
		[Oi, {
			...f,
			ref: c,
			isPressed: a.isOpen,
			autoFocus: e.autoFocus
		}],
		[rm, a],
		[Zp, {
			trigger: "Select",
			triggerRef: c,
			scrollRef: S,
			placement: "bottom start",
			"aria-labelledby": m["aria-labelledby"],
			clearContexts: $y
		}],
		[Sg, {
			...m,
			ref: S
		}],
		[Cg, a],
		[Mi, { slots: {
			description: h,
			errorMessage: g
		} }],
		[Pi, v]
	] }, /*#__PURE__*/ R.createElement(G.div, {
		...U(x, b, s),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": a.isFocused || void 0,
		"data-focus-visible": o || void 0,
		"data-open": a.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": v.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, b.children, /*#__PURE__*/ R.createElement(Gy, {
		..._,
		autoComplete: e.autoComplete
	})));
}
var tb = /*#__PURE__*/ (0, R.createContext)(null), nb = /*#__PURE__*/ Ze(function(e, t) {
	[e, t] = W(e, t, tb);
	let n = (0, R.useContext)(Zy), { placeholder: r } = We(Xy), i = n.selectedItems.map((e) => {
		let t = e.props?.children;
		return typeof t == "function" && (t = t({
			isHovered: !1,
			isPressed: !1,
			isSelected: !1,
			isFocused: !1,
			isFocusVisible: !1,
			isDisabled: !1,
			selectionMode: "single",
			selectionBehavior: "toggle"
		})), t;
	}), a = Jy(), o = (0, R.useMemo)(() => n.selectedItems.map((e) => e?.textValue), [n.selectedItems]), s = n.selectionManager.selectionMode, c = (0, R.useMemo)(() => s === "single" ? o[0] ?? "" : a.format(o), [
		s,
		a,
		o
	]), l = (0, R.useMemo)(() => {
		if (s === "single") return i[0];
		let e = a.formatToParts(o);
		if (e.length === 0) return null;
		let t = 0;
		return e.map((e) => e.type === "element" ? /*#__PURE__*/ R.createElement(R.Fragment, { key: t }, i[t++]) : e.value);
	}, [
		s,
		a,
		o,
		i
	]), u = Ru(Yy(Vy), "react-aria-components"), d = He({
		...e,
		defaultChildren: l ?? r ?? u.format("selectPlaceholder"),
		defaultClassName: "react-aria-SelectValue",
		values: {
			selectedItem: n.selectedItems[0]?.value ?? null,
			selectedItems: (0, R.useMemo)(() => n.selectedItems.map((e) => e.value ?? null), [n.selectedItems]),
			selectedText: c,
			isPlaceholder: n.selectedItems.length === 0,
			state: n
		}
	}), f = K(e, { global: !0 });
	return /*#__PURE__*/ R.createElement(G.span, {
		ref: t,
		...f,
		...d,
		"data-placeholder": n.selectedItems.length === 0 || void 0
	}, /*#__PURE__*/ R.createElement(Mi.Provider, { value: void 0 }, d.children));
}), rb = vl({
	extend: bl,
	base: "flex w-full cursor-default items-center gap-2 rounded-(--field-radius) text-left font-(family-name:--typeface-body) text-control font-(--weight-medium) text-(color:--field-text,var(--color-ink)) [-webkit-tap-highlight-color:transparent] in-data-[show-focus]:outline-2",
	variants: {
		variant: {
			raised: "bg-(--field-fill,var(--color-raised)) shadow-field [--shadow-raised-color:var(--field-shadow)]",
			filled: "bg-bleed/8 shadow-none"
		},
		size: {
			medium: "py-(--field-padding-y) pr-2 pl-(--field-padding-x)",
			small: "py-(--field-small-padding-y) pr-1.5 pl-(--field-small-padding-x)"
		},
		isInvalid: { true: "shadow-invalid forced-colors:outline-1 forced-colors:outline-[Mark]" },
		isDisabled: { true: "bg-bleed/12 text-muted shadow-none forced-colors:text-[GrayText]" }
	},
	compoundVariants: [{
		variant: "filled",
		isDisabled: !0,
		class: "bg-bleed/4"
	}],
	defaultVariants: {
		variant: "raised",
		size: "medium"
	}
});
function ib({ label: e, description: t, errorMessage: n, items: r, children: i, variant: a, size: o, start: s, ...c }) {
	return (0, Q.jsx)(Qy, {
		...c,
		className: xl(c.className, wl),
		children: ({ isInvalid: c }) => (0, Q.jsxs)(Q.Fragment, { children: [
			e && (0, Q.jsx)(El, {
				className: "pb-0.5",
				children: e
			}),
			(0, Q.jsxs)(ki, {
				className: (e) => rb({
					...e,
					isInvalid: c,
					variant: a,
					size: o
				}),
				children: [
					s && (0, Q.jsx)("span", {
						className: "-ms-0.5 -me-0.5 flex shrink-0 items-center text-muted",
						children: s
					}),
					(0, Q.jsx)(nb, {
						className: "min-w-0 flex-1 truncate data-[placeholder]:text-(color:--field-placeholder,var(--color-muted))",
						children: ({ isPlaceholder: e, selectedText: t, defaultChildren: n }) => e ? n : t
					}),
					(0, Q.jsx)(Ul, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })
				]
			}),
			t && (0, Q.jsx)(Dl, { children: t }),
			(0, Q.jsx)(Ol, { children: n }),
			(0, Q.jsx)(Lg, {
				className: "max-w-[max(var(--trigger-width),20rem)] min-w-(--trigger-width)",
				children: (0, Q.jsx)(Mg, {
					items: r,
					children: i
				})
			})
		] })
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useModal.mjs
var ab = /*#__PURE__*/ R.createContext(null);
function ob(e) {
	let { children: t } = e, n = (0, R.useContext)(ab), [r, i] = (0, R.useState)(0), a = (0, R.useMemo)(() => ({
		parent: n,
		modalCount: r,
		addModal() {
			i((e) => e + 1), n && n.addModal();
		},
		removeModal() {
			i((e) => e - 1), n && n.removeModal();
		}
	}), [n, r]);
	return /*#__PURE__*/ R.createElement(ab.Provider, { value: a }, t);
}
function sb() {
	let e = (0, R.useContext)(ab);
	return { modalProviderProps: { "aria-hidden": e && e.modalCount > 0 ? !0 : void 0 } };
}
function cb(e) {
	let { modalProviderProps: t } = sb();
	return /*#__PURE__*/ R.createElement("div", {
		"data-overlay-container": !0,
		...e,
		...t
	});
}
function lb(e) {
	return /*#__PURE__*/ R.createElement(ob, null, /*#__PURE__*/ R.createElement(cb, e));
}
function ub(e) {
	let t = Ee(), { portalContainer: n = t ? null : document.body, ...r } = e, { getContainer: i } = Wp();
	if (!e.portalContainer && i && (n = i()), R.useEffect(() => {
		if (n?.closest("[data-overlay-container]")) throw Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
	}, [n]), !n) return null;
	let a = /*#__PURE__*/ R.createElement(lb, r);
	return /*#__PURE__*/ ai.createPortal(a, n);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/tooltip/useTooltipTriggerState.mjs
var db = 1500, fb = 500, pb = {}, mb = 0, hb = !1, gb = null, _b = null;
function vb(e = {}) {
	let { delay: t = db, closeDelay: n = fb } = e, { isOpen: r, open: i, close: a } = qp(e), [o, s] = (0, R.useState)(!1), c = (0, R.useMemo)(() => `${++mb}`, []), l = (0, R.useRef)(null), u = (0, R.useRef)(a), d = () => {
		pb[c] = m;
	}, f = () => {
		for (let e in pb) e !== c && (pb[e](!0, !0), delete pb[e]);
	}, p = (e) => {
		l.current && clearTimeout(l.current), l.current = null, f(), d(), s(!!e), hb = !0, i(), gb &&= (clearTimeout(gb), null), _b &&= (clearTimeout(_b), null);
	}, m = (e, t) => {
		s(!!t), e || n <= 0 ? (l.current && clearTimeout(l.current), l.current = null, u.current()) : l.current ||= setTimeout(() => {
			l.current = null, u.current();
		}, n), gb &&= (clearTimeout(gb), null), hb && (_b && clearTimeout(_b), _b = setTimeout(() => {
			delete pb[c], _b = null, hb = !1;
		}, Math.max(fb, n)));
	}, h = () => {
		f(), d(), !r && !hb ? (gb && clearTimeout(gb), gb = setTimeout(() => {
			gb = null, hb = !0, p(!1);
		}, t)) : r || p(!0);
	};
	return (0, R.useEffect)(() => {
		u.current = a;
	}, [a]), (0, R.useEffect)(() => () => {
		l.current && clearTimeout(l.current), pb[c] && delete pb[c];
	}, [c]), {
		isOpen: r,
		shouldSkipAnimation: o,
		open: (e) => {
			!e && t > 0 && !l.current ? h() : p(hb);
		},
		close: m
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/tooltip/useTooltip.mjs
function yb(e, t) {
	let n = K(e, { labelable: !0 }), { hoverProps: r } = Di({
		onHoverStart: () => t?.open(!0),
		onHoverEnd: () => t?.close()
	});
	return { tooltipProps: U(n, r, { role: "tooltip" }) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/tooltip/useTooltipTrigger.mjs
function bb(e, t, n) {
	let { isDisabled: r, trigger: i, shouldCloseOnPress: a = !0 } = e, o = Me(), s = (0, R.useRef)(!1), c = (0, R.useRef)(!1), l = () => {
		(s.current || c.current) && t.open(c.current);
	}, u = (e) => {
		!s.current && !c.current && t.close(e);
	};
	(0, R.useEffect)(() => {
		let e = (e) => {
			n && n.current && e.key === "Escape" && (e.stopPropagation(), t.close(!0));
		};
		if (t.isOpen) return document.addEventListener("keydown", e, !0), () => {
			document.removeEventListener("keydown", e, !0);
		};
	}, [n, t]);
	let d = () => {
		i !== "focus" && (dr() === "pointer" ? s.current = !0 : s.current = !1, l());
	}, f = () => {
		i !== "focus" && (c.current = !1, s.current = !1, u());
	}, p = () => {
		a && (c.current = !1, s.current = !1, u(!0));
	}, m = () => {
		ur() && (c.current = !0, l());
	}, h = () => {
		c.current = !1, s.current = !1, u(!0);
	}, { hoverProps: g } = Di({
		isDisabled: r,
		onHoverStart: d,
		onHoverEnd: f
	}), { focusableProps: _ } = Wr({
		isDisabled: r,
		onFocus: m,
		onBlur: h
	}, n);
	return {
		triggerProps: {
			"aria-describedby": t.isOpen ? o : void 0,
			...U(_, g, {
				onPointerDown: p,
				onKeyDown: p
			}),
			tabIndex: void 0
		},
		tooltipProps: { id: o }
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Tooltip.mjs
var xb = /*#__PURE__*/ (0, R.createContext)(null), Sb = /*#__PURE__*/ (0, R.createContext)(null);
function Cb(e) {
	let t = vb(e), n = (0, R.useRef)(null), { triggerProps: r, tooltipProps: i } = bb(e, t, n);
	return /*#__PURE__*/ R.createElement(Ve, { values: [[xb, t], [Sb, {
		...i,
		triggerRef: n
	}]] }, /*#__PURE__*/ R.createElement(Ur, {
		...r,
		ref: n
	}, e.children));
}
var wb = /*#__PURE__*/ (0, R.forwardRef)(function({ UNSTABLE_portalContainer: e, ...t }, n) {
	[t, n] = W(t, n, Sb);
	let r = (0, R.useContext)(xb), i = vb(t), a = t.isOpen != null || t.defaultOpen != null || !r ? i : r, o = Yp(n, a.isOpen), s = t.isExiting || !a.shouldSkipAnimation && o || !1;
	return !a.isOpen && !s ? null : /*#__PURE__*/ R.createElement(ub, { portalContainer: e }, /*#__PURE__*/ R.createElement(Tb, {
		...t,
		tooltipRef: n,
		isExiting: s
	}));
});
function Tb(e) {
	let t = (0, R.useContext)(xb), n = (0, R.useRef)(null), { overlayProps: r, arrowProps: i, placement: a, triggerAnchorPoint: o } = Yd({
		placement: e.placement || "top",
		targetRef: e.triggerRef,
		overlayRef: e.tooltipRef,
		arrowRef: n,
		offset: e.offset,
		crossOffset: e.crossOffset,
		isOpen: t.isOpen,
		arrowBoundaryOffset: e.arrowBoundaryOffset,
		shouldFlip: e.shouldFlip,
		containerPadding: e.containerPadding,
		onClose: () => t.close(!0)
	}), s = Jp(e.tooltipRef, !!a), c = e.isEntering || !t.shouldSkipAnimation && s || !1, l = He({
		...e,
		defaultClassName: "react-aria-Tooltip",
		values: {
			placement: a,
			isEntering: c,
			isExiting: e.isExiting,
			state: t
		}
	});
	e = U(e, r);
	let { tooltipProps: u } = yb(e, t), d = K(e, { global: !0 });
	return /*#__PURE__*/ R.createElement(G.div, {
		...U(d, l, u),
		ref: e.tooltipRef,
		style: {
			...r.style,
			"--trigger-anchor-point": o ? `${o.x}px ${o.y}px` : void 0,
			...l.style
		},
		"data-placement": a ?? void 0,
		"data-entering": c || void 0,
		"data-exiting": e.isExiting || void 0
	}, /*#__PURE__*/ R.createElement(fd.Provider, { value: {
		...i,
		placement: a,
		ref: n
	} }, l.children));
}
// ../ui/lib/Keyboard.js
var Eb = (0, R.createContext)("raised"), Db = vl({
	base: "font-(family-name:--typeface-body) whitespace-nowrap",
	variants: { variant: {
		raised: "mx-[0.25ch] inline-block min-w-[calc(1lh+var(--keyboard-padding-y)*2)] text-center rounded-(--keyboard-radius) bg-(--keyboard-fill,var(--color-raised)) px-(--keyboard-padding-x) py-(--keyboard-padding-y) text-(color:--keyboard-text,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--keyboard-shadow)]",
		plain: "text-current/64"
	} }
}), Ob = {
	"⌘": {
		width: 12,
		path: "M4.5 4.5V2.75A1.75 1.75 0 1 0 2.75 4.5H9.25A1.75 1.75 0 1 0 7.5 2.75V9.25A1.75 1.75 0 1 0 9.25 7.5H2.75A1.75 1.75 0 1 0 4.5 9.25Z"
	},
	"⌥": {
		width: 12,
		path: "M1 2H4L8 10H11M7.5 2H11"
	},
	"⇧": {
		width: 12,
		path: "M6 1L11 6.5H8.25V11H3.75V6.5H1Z"
	},
	"⌃": {
		width: 12,
		path: "M2 6L6 2L10 6"
	},
	"←": {
		width: 12,
		path: "M11 6H1M5 2L1 6L5 10"
	},
	"→": {
		width: 12,
		path: "M1 6H11M7 2L11 6L7 10"
	},
	"↑": {
		width: 12,
		path: "M6 11V1M2 5L6 1L10 5"
	},
	"↓": {
		width: 12,
		path: "M6 1V11M2 7L6 11L10 7"
	},
	"↵": {
		width: 12,
		path: "M11 1.5V7H1M4.5 3.5L1 7L4.5 10.5"
	},
	"⏎": {
		width: 12,
		path: "M11 1.5V7H1M4.5 3.5L1 7L4.5 10.5"
	},
	"⇥": {
		width: 12,
		path: "M1 6H9.5M6 2.5L9.5 6L6 9.5M11.25 1.5V10.5"
	},
	"⌫": {
		width: 14,
		path: "M4.5 1.5H13V10.5H4.5L1 6ZM7 4L10.5 8M10.5 4L7 8"
	},
	"⌦": {
		width: 14,
		path: "M9.5 1.5H1V10.5H9.5L13 6ZM3.5 4L7 8M7 4L3.5 8"
	}
}, kb = RegExp(`[${Object.keys(Ob).join("")}]|[^${Object.keys(Ob).join("")}]+`, "gu"), Ab = (e) => (e.match(kb) ?? []).map((e) => e.trim()).filter(Boolean), jb = "not-first:ms-[0.2em]";
function Mb(e) {
	return typeof e == "string" ? Ab(e).map((e, t) => {
		let n = Ob[e];
		return n ? (0, Q.jsxs)("span", {
			className: jb,
			children: [(0, Q.jsx)("svg", {
				"aria-hidden": "true",
				viewBox: `0 0 ${n.width} 12`,
				className: "inline-block h-[1cap] overflow-visible align-baseline",
				style: { width: `calc(1cap * ${n.width / 12})` },
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: (0, Q.jsx)("path", { d: n.path })
			}), (0, Q.jsx)("span", {
				className: "sr-only",
				children: e
			})]
		}, t) : (0, Q.jsx)("span", {
			className: jb,
			children: e
		}, t);
	}) : e;
}
function Nb({ variant: e, children: t, ...n }) {
	let r = We(ud)?.id != null, i = (0, R.useContext)(Eb);
	return (0, Q.jsx)(dd, {
		"aria-hidden": r || void 0,
		...n,
		className: Db({
			variant: e ?? i,
			className: n.className
		}),
		children: Mb(t)
	});
}
// ../ui/lib/Tooltip.js
var Pb = vl({
	base: "max-w-64 rounded-(--tooltip-radius) bg-(--tooltip-fill,var(--color-inverse)) px-(--tooltip-padding-x) py-(--tooltip-padding-y) font-(family-name:--typeface-body) text-label text-(color:--tooltip-text,var(--color-paper)) [&_kbd]:ms-2",
	variants: {
		isEntering: { true: "animate-enter motion-reduce:animate-fade-in" },
		isExiting: { true: "animate-fade-out" }
	}
});
function Fb({ showArrow: e = !1, children: t, ...n }) {
	return (0, Q.jsxs)(wb, {
		offset: 8,
		...n,
		className: Ue(n.className, (e, t) => Pb({
			...t,
			className: e
		})),
		children: [e && (0, Q.jsx)(pd, {
			className: "group",
			children: (0, Q.jsx)("svg", {
				"aria-hidden": "true",
				width: 10,
				height: 5,
				viewBox: "0 0 10 5",
				className: "block fill-inverse group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90",
				children: (0, Q.jsx)("path", { d: "M0 0 5 5 10 0Z" })
			})
		}), (0, Q.jsx)(Eb.Provider, {
			value: "plain",
			children: t
		})]
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useToggleButton.mjs
function Ib(e, t, n) {
	let { isSelected: r } = t, { isPressed: i, buttonProps: a } = yi({
		...e,
		onPress: me(t.toggle, e.onPress)
	}, n);
	return {
		isPressed: i,
		isSelected: r,
		isDisabled: e.isDisabled || !1,
		buttonProps: U(a, { "aria-pressed": r })
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/toolbar/useToolbar.mjs
function Lb(e, t) {
	let { "aria-label": n, "aria-labelledby": r, orientation: i = "horizontal" } = e, [a, o] = (0, R.useState)(!1);
	H(() => {
		o(!!(t.current && t.current.parentElement?.closest("[role=\"toolbar\"]")));
	});
	let { direction: s } = yt(), c = s === "rtl" && i === "horizontal", l = Cf(t), u = (e) => {
		if (q(e.currentTarget, J(e))) {
			if (i === "horizontal" && e.key === "ArrowRight" || i === "vertical" && e.key === "ArrowDown") c ? l.focusPrevious() : l.focusNext();
			else if (i === "horizontal" && e.key === "ArrowLeft" || i === "vertical" && e.key === "ArrowUp") c ? l.focusNext() : l.focusPrevious();
			else if (e.key === "Tab") {
				d.current = cn(), e.shiftKey ? l.focusFirst() : l.focusLast();
				return;
			} else return;
			e.stopPropagation(), e.preventDefault();
		}
	}, d = (0, R.useRef)(null), f = (e) => {
		!q(e.currentTarget, e.relatedTarget) && !d.current && (d.current = J(e));
	}, p = (e) => {
		d.current && !q(e.currentTarget, e.relatedTarget) && q(t.current, J(e)) && (d.current?.focus(), d.current = null);
	};
	return { toolbarProps: {
		...K(e, { labelable: !0 }),
		role: a ? "group" : "toolbar",
		"aria-orientation": i,
		"aria-label": n,
		"aria-labelledby": n == null ? r : void 0,
		onKeyDownCapture: a ? void 0 : u,
		onFocusCapture: a ? void 0 : p,
		onBlurCapture: a ? void 0 : f
	} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useToggleButtonGroup.mjs
function Rb(e, t, n) {
	let { isDisabled: r } = e, { toolbarProps: i } = Lb(e, n);
	return { groupProps: {
		...i,
		role: t.selectionMode === "single" ? "radiogroup" : i.role,
		"aria-disabled": r
	} };
}
function zb(e, t, n) {
	let r = {
		isSelected: t.selectedKeys.has(e.id),
		defaultSelected: !1,
		setSelected(n) {
			t.setSelected(e.id, n);
		},
		toggle() {
			t.toggleKey(e.id);
		}
	}, { isPressed: i, isSelected: a, isDisabled: o, buttonProps: s } = Ib({
		...e,
		id: void 0,
		isDisabled: e.isDisabled || t.isDisabled
	}, r, n);
	return t.selectionMode === "single" && (s.role = "radio", s["aria-checked"] = r.isSelected, delete s["aria-pressed"]), {
		isPressed: i,
		isSelected: a,
		isDisabled: o,
		buttonProps: s
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/switch/useSwitch.mjs
function Bb(e, t, n) {
	let { labelProps: r, inputProps: i, isSelected: a, ...o } = l_(e, t, n);
	return {
		labelProps: r,
		inputProps: {
			...i,
			role: "switch",
			checked: a
		},
		isSelected: a,
		...o
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Switch.mjs
var Vb = /*#__PURE__*/ (0, R.createContext)(null), Hb = /*#__PURE__*/ (0, R.createContext)(null), Ub = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	let { inputRef: n = null, ...r } = e;
	[e, t] = W(r, t, Vb);
	let i = ze((0, R.useMemo)(() => Fe(n, e.inputRef === void 0 ? null : e.inputRef), [n, e.inputRef])), a = u_(e), o = Bb({
		...Ke(e),
		children: typeof e.children == "function" || e.children
	}, a, i);
	return /*#__PURE__*/ R.createElement(Ve, { values: [[Hb, a], [Wb, {
		...o,
		inputRef: i,
		defaultClassName: "react-aria-Switch"
	}]] }, /*#__PURE__*/ R.createElement(Gb, {
		...e,
		ref: t
	}));
}), Wb = /*#__PURE__*/ (0, R.createContext)(null), Gb = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	let { labelProps: n, inputProps: r, isSelected: i, isDisabled: a, isReadOnly: o, isPressed: s, isInvalid: c, inputRef: l, defaultClassName: u, isRequired: d } = (0, R.useContext)(Wb), { isFocused: f, isFocusVisible: p, focusProps: m } = xi(), h = a || o, g = (0, R.useContext)(Hb), { hoverProps: _, isHovered: v } = Di({
		...e,
		isDisabled: h
	}), y = He({
		...e,
		defaultClassName: u,
		values: {
			isSelected: i,
			isPressed: s,
			isHovered: v,
			isFocused: f,
			isFocusVisible: p,
			isDisabled: a,
			isReadOnly: o,
			isInvalid: c,
			isRequired: d || !1,
			state: g
		}
	}), b = K(e, { global: !0 });
	return delete b.id, delete b.onClick, /*#__PURE__*/ R.createElement(G.label, {
		...U(b, n, _, y),
		ref: t,
		slot: e.slot || void 0,
		"data-selected": i || void 0,
		"data-pressed": s || void 0,
		"data-hovered": v || void 0,
		"data-focused": f || void 0,
		"data-focus-visible": p || void 0,
		"data-disabled": a || void 0,
		"data-readonly": o || void 0,
		"data-invalid": c || void 0,
		"data-required": d || void 0
	}, /*#__PURE__*/ R.createElement(Lp, { elementType: "span" }, /*#__PURE__*/ R.createElement("input", {
		...U(r, m),
		ref: l
	})), y.children);
}), Kb = vl({
	slots: {
		track: "relative my-[calc((1lh-1rem)/2)] flex w-7 shrink-0 items-center p-0.5 transition-colors duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2",
		on: "absolute inset-y-0 start-0.5 hidden w-2 items-center justify-center text-white on-off-labels:flex",
		off: "absolute inset-y-0 end-0.5 hidden w-2 items-center justify-center on-off-labels:flex",
		handle: "relative h-3 w-4 shrink-0 bg-(--switch-handle,var(--color-knob)) shadow-handle [transition:translate_var(--duration-slow)_var(--ease-spring),width_var(--duration-slow)_var(--ease-spring),background-color_200ms_var(--ease-standard)] forced-colors:bg-[ButtonText] motion-reduce:transition-none"
	},
	variants: {
		isSelected: {
			false: { track: "bg-[light-dark(color-mix(in_oklab,var(--bleed)_16%,transparent),var(--color-raised))] [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),var(--dark-edge))]" },
			true: {
				track: "bg-(--switch-on-fill,var(--color-tone-success)) forced-colors:bg-[Highlight]",
				handle: "translate-x-[calc(1.5rem-100%)] bg-(--switch-on-handle,var(--color-white)) forced-colors:bg-[HighlightText] rtl:translate-x-[calc(100%-1.5rem)]"
			}
		},
		isHovered: { true: { handle: "w-4.5" } },
		isPressed: { true: { handle: "w-5" } },
		isDisabled: {
			false: { track: "inset-shadow-well" },
			true: {
				track: "bg-bleed/12 forced-colors:border-[GrayText]",
				on: "text-muted",
				handle: "bg-[light-dark(var(--color-white),color-mix(in_oklab,var(--color-knob)_50%,transparent))] shadow-none forced-colors:bg-[GrayText]"
			}
		},
		shape: {
			rounded: {
				track: "rounded-(--switch-radius)",
				handle: "rounded-[calc(var(--switch-radius)-2px)]"
			},
			full: {
				track: "rounded-full",
				handle: "rounded-full"
			}
		}
	},
	defaultVariants: { shape: "rounded" }
}), qb = vl({
	slots: {
		base: "",
		text: "flex min-w-0 flex-col",
		description: "font-(family-name:--typeface-body) text-control text-muted"
	},
	variants: {
		placement: {
			start: "",
			end: { base: "flex-row-reverse justify-between gap-4" }
		},
		isInGroup: { true: { base: "border-t border-bleed/8 py-(--switch-group-padding-y) first:border-t-0 first:pt-0 last:pb-0" } }
	}
}), Jb = (0, R.createContext)(!1);
function Yb({ shape: e, placement: t, description: n, ...r }) {
	let i = (0, R.useContext)(Jb), a = (0, R.useId)(), o = (0, R.useId)(), s = qb({
		placement: t ?? (i ? "end" : "start"),
		isInGroup: i
	});
	return (0, Q.jsx)(Ub, {
		...r,
		"aria-labelledby": r["aria-labelledby"] ?? (n ? a : void 0),
		"aria-describedby": [r["aria-describedby"], n ? o : void 0].filter(Boolean).join(" ") || void 0,
		className: Ue(r.className, (e, t) => d_({
			...t,
			className: s.base({ className: e })
		})),
		children: Ue(r.children, (t, r) => {
			let i = Kb({
				...r,
				shape: e
			});
			return (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsxs)("span", {
				className: i.track({ className: bl({ isFocusVisible: r.isFocusVisible }) }),
				children: [
					(0, Q.jsx)("span", {
						"aria-hidden": !0,
						className: i.on(),
						children: (0, Q.jsx)("span", { className: "h-1.5 w-px rounded-full bg-current" })
					}),
					(0, Q.jsx)("span", {
						"aria-hidden": !0,
						className: i.off(),
						children: (0, Q.jsx)("span", { className: "size-1 rounded-full border border-muted" })
					}),
					(0, Q.jsx)("span", { className: i.handle() })
				]
			}), n ? (0, Q.jsxs)("span", {
				className: s.text(),
				children: [(0, Q.jsx)("span", {
					id: a,
					children: t
				}), (0, Q.jsx)("span", {
					id: o,
					className: s.description(),
					children: n
				})]
			}) : t] });
		})
	});
}
Sl();
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/toggle/useToggleGroupState.mjs
function Xb(e) {
	let { selectionMode: t = "single", disallowEmptySelection: n, isDisabled: r = !1 } = e, [i, a] = od((0, R.useMemo)(() => e.selectedKeys ? new Set(e.selectedKeys) : void 0, [e.selectedKeys]), (0, R.useMemo)(() => e.defaultSelectedKeys ? new Set(e.defaultSelectedKeys) : /* @__PURE__ */ new Set(), [e.defaultSelectedKeys]), e.onSelectionChange);
	return {
		selectionMode: t,
		isDisabled: r,
		selectedKeys: i,
		setSelectedKeys: a,
		toggleKey(e) {
			let r;
			t === "multiple" ? (r = new Set(i), r.has(e) && (!n || r.size > 1) ? r.delete(e) : r.add(e)) : r = new Set(i.has(e) && !n ? [] : [e]), a(r);
		},
		setSelected(e, t) {
			t !== i.has(e) && this.toggleKey(e);
		}
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/ToggleButtonGroup.mjs
var Zb = /*#__PURE__*/ (0, R.createContext)({}), Qb = /*#__PURE__*/ (0, R.createContext)(null), $b = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, Zb);
	let n = Xb(e), { groupProps: r } = Rb(e, n, t), i = He({
		...e,
		values: {
			orientation: e.orientation || "horizontal",
			isDisabled: n.isDisabled,
			state: n
		},
		defaultClassName: "react-aria-ToggleButtonGroup"
	}), a = K(e, { global: !0 });
	return /*#__PURE__*/ R.createElement(G.div, {
		...U(a, i, r),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || "horizontal",
		"data-disabled": e.isDisabled || void 0
	}, /*#__PURE__*/ R.createElement(Qb.Provider, { value: n }, /*#__PURE__*/ R.createElement(am, null, i.children)));
}), ex = /*#__PURE__*/ (0, R.createContext)({}), tx = /*#__PURE__*/ (0, R.forwardRef)(function(e, t) {
	[e, t] = W(e, t, ex);
	let n = (0, R.useContext)(Qb), r = u_(n && e.id != null ? {
		isSelected: n.selectedKeys.has(e.id),
		onChange(t) {
			n.setSelected(e.id, t);
		}
	} : e), { buttonProps: i, isPressed: a, isSelected: o, isDisabled: s } = n && e.id != null ? zb({
		...e,
		id: e.id
	}, n, t) : Ib({
		...e,
		id: e.id == null ? void 0 : String(e.id)
	}, r, t), { focusProps: c, isFocused: l, isFocusVisible: u } = xi(e), { hoverProps: d, isHovered: f } = Di({
		...e,
		isDisabled: s
	}), p = He({
		...e,
		id: void 0,
		values: {
			isHovered: f,
			isPressed: a,
			isFocused: l,
			isSelected: r.isSelected,
			isFocusVisible: u,
			isDisabled: s,
			state: r
		},
		defaultClassName: "react-aria-ToggleButton"
	}), m = K(e, { global: !0 });
	return delete m.id, delete m.onClick, /*#__PURE__*/ R.createElement(G.button, {
		...U(m, p, i, c, d),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": l || void 0,
		"data-disabled": s || void 0,
		"data-pressed": a || void 0,
		"data-selected": o || void 0,
		"data-hovered": f || void 0,
		"data-focus-visible": u || void 0
	}, /*#__PURE__*/ R.createElement(sm.Provider, { value: { isSelected: o } }, p.children));
}), nx = vl({
	base: "group/toggle isolate inline-flex w-fit gap-(--gap) rounded-(--toggle-button-group-radius) p-(--inset) [--divider:light-dark(color-mix(in_oklab,var(--bleed)_14%,transparent),color-mix(in_oklab,white_10%,transparent))] [--chosen-tint:var(--toggle-button-group-raised-chosen-fill,var(--color-chosen-tint))] [--chosen-edge:light-dark(color-mix(in_oklab,var(--bleed)_16%,transparent),var(--dark-edge))] [--chosen:var(--toggle-button-group-chosen-fill,var(--color-chosen))] [--inset:var(--toggle-button-group-inset)] forced-colors:border forced-colors:border-[ButtonBorder]",
	variants: {
		orientation: {
			horizontal: "",
			vertical: "flex-col"
		},
		width: {
			hug: "",
			fill: "w-full"
		},
		variant: {
			well: "bg-[light-dark(color-mix(in_oklab,var(--bleed)_8%,transparent),var(--color-raised))] [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),var(--dark-edge))]",
			raised: "bg-raised [--edge:var(--chosen-edge)]"
		},
		isDisabled: { false: "" }
	},
	compoundVariants: [
		{
			variant: "well",
			isDisabled: !1,
			class: "inset-shadow-well"
		},
		{
			variant: "raised",
			isDisabled: !1,
			class: "shadow-raised"
		},
		{
			variant: "raised",
			isDisabled: !0,
			class: "bg-bleed/8"
		}
	]
}), rx = vl({
	extend: bl,
	base: "relative inline-flex cursor-default items-center justify-center gap-1.5 group-data-[width=fill]/toggle:flex-1 rounded-[calc(var(--toggle-button-group-radius)-var(--inset,0px))] px-2.5 py-1 font-(family-name:--typeface-body) text-control font-(--toggle-button-group-font-weight) text-muted [&>svg]:my-[calc((1lh-1rem)/2)] transition-[color,background-color] duration-fast ease-standard group-data-[size=small]/toggle:px-2 group-data-[size=small]/toggle:py-0.5 motion-reduce:transition-none",
	variants: {
		isSelected: { true: "text-ink forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]" },
		isHovered: { true: "text-ink" },
		isDisabled: { true: "text-muted forced-colors:text-[GrayText]" },
		isInGroup: { false: "px-3 py-1.5" },
		variant: {
			well: "",
			raised: ""
		},
		hasIndicator: { false: "" }
	},
	compoundVariants: [
		{
			variant: "well",
			hasIndicator: !1,
			isSelected: !0,
			class: "bg-(--chosen) shadow-raised [--edge:var(--chosen-edge)]"
		},
		{
			variant: "well",
			hasIndicator: !1,
			isSelected: !0,
			isDisabled: !0,
			class: "bg-bleed/12 shadow-none"
		},
		{
			variant: "raised",
			isSelected: !0,
			class: "bg-(--chosen-tint) text-(color:--toggle-button-group-raised-chosen-text,var(--color-on-chosen-tint))"
		},
		{
			variant: "raised",
			isSelected: !0,
			isDisabled: !0,
			class: "bg-bleed/12 text-muted"
		},
		{
			variant: "well",
			hasIndicator: !1,
			isSelected: !1,
			isHovered: !0,
			class: "bg-bleed/4"
		},
		{
			variant: "raised",
			isSelected: !1,
			isHovered: !0,
			class: "bg-[light-dark(color-mix(in_oklab,var(--bleed)_4%,transparent),var(--color-panel))]"
		},
		{
			hasIndicator: !1,
			isInGroup: !0,
			class: "data-[hovered]:before:opacity-0! [[data-hovered]+&]:before:opacity-0!"
		},
		{
			isInGroup: !0,
			class: [
				"before:pointer-events-none before:absolute before:inset-y-1 before:left-[calc(var(--gap)/-2-0.5px)] before:w-px before:rounded-full before:bg-(--divider) before:opacity-0 before:transition-opacity before:duration-fast motion-reduce:before:transition-none",
				"group-data-[orientation=vertical]/toggle:before:inset-x-3 group-data-[orientation=vertical]/toggle:before:inset-y-auto group-data-[orientation=vertical]/toggle:before:top-[calc(var(--gap)/-2-0.5px)] group-data-[orientation=vertical]/toggle:before:h-px group-data-[orientation=vertical]/toggle:before:w-auto",
				"group-data-[divided]/toggle:not-first:before:opacity-100",
				"data-[selected]:before:opacity-0! data-[pressed]:before:opacity-0! [[data-selected]+&]:before:opacity-0! [[data-pressed]+&]:before:opacity-0!",
				"data-[focus-visible]:before:opacity-0! [[data-focus-visible]+&]:before:opacity-0! data-[show-focus]:before:opacity-0! [[data-show-focus]+&]:before:opacity-0!"
			]
		},
		{
			isInGroup: !0,
			class: "outline-0 data-[show-focus]:outline-0 after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-[inherit] after:outline-offset-2 after:outline-ink forced-colors:after:outline-[Highlight] data-[show-focus]:after:outline-2"
		},
		{
			isInGroup: !0,
			isFocusVisible: !0,
			class: "after:outline-2"
		}
	]
}), ix = "absolute top-0 left-0 -z-10 size-full rounded-[inherit] bg-(--chosen) shadow-raised [--edge:var(--chosen-edge)] transition-[translate,width,height] duration-base ease-move group-data-[disabled]/toggle:bg-bleed/12 group-data-[disabled]/toggle:shadow-none motion-reduce:transition-none", ax = (0, R.createContext)("well");
function ox() {
	let e = (0, R.useRef)(null);
	return (0, R.useLayoutEffect)(() => {
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				let t = e.current?.style;
				t && (t.translate = "", t.width = "", t.height = "");
			});
		});
		return () => cancelAnimationFrame(t);
	}, []), (0, Q.jsx)(cm, {
		ref: e,
		className: ix
	});
}
var sx = {
	0: "[--gap:0px]",
	1: "[--gap:1px]",
	2: "[--gap:2px]",
	4: "[--gap:4px]"
};
function cx({ size: e = "medium", selectionMode: t = "single", disallowEmptySelection: n = t === "single", gap: r = 2, hasDividers: i = !0, variant: a = t === "multiple" ? "raised" : "well", width: o = "hug", ...s }) {
	return (0, Q.jsx)(ax, {
		value: a,
		children: (0, Q.jsx)($b, {
			"data-size": e,
			"data-divided": i || void 0,
			"data-width": o,
			selectionMode: t,
			disallowEmptySelection: n,
			...s,
			className: Ue(s.className, (e, t) => nx({
				...t,
				variant: a,
				width: o,
				className: [sx[r], e]
			}))
		})
	});
}
function lx(e) {
	let t = (0, R.useContext)(Qb), n = (0, R.useContext)(ax), r = t?.selectionMode === "single" && n === "well";
	return (0, Q.jsx)(tx, {
		...e,
		className: Ue(e.className, (e, i) => rx({
			...i,
			isInGroup: t != null,
			variant: n,
			hasIndicator: r,
			className: e
		})),
		children: Ue(e.children, (e) => (0, Q.jsxs)(Q.Fragment, { children: [r && (0, Q.jsx)(ox, {}), e] }))
	});
}
// ../../node_modules/.pnpm/scheduler@0.28.0/node_modules/scheduler/cjs/scheduler.production.js
var ux = /* @__PURE__ */ d(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), dx = /* @__PURE__ */ d(((e, t) => {
	t.exports = ux();
})), fx = /* @__PURE__ */ d(((e) => {
	var t = dx(), n = ie(), r = ii();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function p(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function m(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function h(e) {
		var t = [null, null], n = p(e);
		return n === null || g(t, e, n.child, { foundSelf: !1 }), t;
	}
	function g(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && g(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function _(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, y = null;
	function b(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function x(e, t, n) {
		return e === n ? (y = e, !1) : e === t && (y !== null && (v = e), !0);
	}
	function S(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function C(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var w = Object.assign, T = Symbol.for("react.element"), E = Symbol.for("react.transitional.element"), D = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), A = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), M = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), F = Symbol.for("react.memo"), I = Symbol.for("react.lazy"), L = Symbol.for("react.activity"), te = Symbol.for("react.legacy_hidden"), ne = Symbol.for("react.memo_cache_sentinel"), re = Symbol.for("react.view_transition"), ae = Symbol.for("react.recoverable"), R = Symbol.iterator;
	function z(e) {
		return typeof e != "object" || !e ? null : (e = R && e[R] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var oe = Symbol.for("react.client.reference");
	function se(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === oe ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case O: return "Fragment";
			case A: return "Profiler";
			case k: return "StrictMode";
			case P: return "Suspense";
			case ee: return "SuspenseList";
			case L: return "Activity";
			case re: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case D: return "Portal";
			case M: return e.displayName || "Context";
			case j: return (e._context.displayName || "Context") + ".Consumer";
			case N:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case F: return t = e.displayName || null, t === null ? se(e.type) || "Memo" : t;
			case I:
				t = e._payload, e = e._init;
				try {
					return se(e(t));
				} catch {}
		}
		return null;
	}
	var ce = Array.isArray, B = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ue = [], de = -1;
	function fe(e) {
		return { current: e };
	}
	function pe(e) {
		0 > de || (e.current = ue[de], ue[de] = null, de--);
	}
	function me(e, t) {
		de++, ue[de] = e.current, e.current = t;
	}
	var H = fe(null), he = fe(null), ge = fe(null), _e = fe(null);
	function ve(e, t) {
		switch (me(ge, t), me(he, e), me(H, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? lp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = lp(t), e = up(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		pe(H), me(H, e);
	}
	function ye() {
		pe(H), pe(he), pe(ge);
	}
	function be(e) {
		var t = e.memoizedState;
		t !== null && (oh._currentValue = t.memoizedState, me(_e, e)), t = H.current;
		var n = up(t, e.type);
		t !== n && (me(he, e), me(H, n));
	}
	function xe(e) {
		he.current === e && (pe(H), pe(he)), _e.current === e && (pe(_e), oh._currentValue = le);
	}
	var Se, Ce;
	function we(e) {
		if (Se === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Se = t && t[1] || "", Ce = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Se + e + Ce;
	}
	var Te = !1;
	function Ee(e, t) {
		if (!e || Te) return "";
		Te = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Te = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? we(n) : "";
	}
	function De(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return we(e.type);
			case 16: return we("Lazy");
			case 13: return e.child !== t && t !== null ? we("Suspense Fallback") : we("Suspense");
			case 19: return we("SuspenseList");
			case 0:
			case 15: return Ee(e.type, !1);
			case 11: return Ee(e.type.render, !1);
			case 1: return Ee(e.type, !0);
			case 31: return we("Activity");
			case 30: return we("ViewTransition");
			default: return "";
		}
	}
	function Oe(e) {
		try {
			var t = "", n = null;
			do
				t += De(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ke = Object.prototype.hasOwnProperty, Ae = t.unstable_scheduleCallback, je = t.unstable_cancelCallback, Me = t.unstable_shouldYield, Ne = t.unstable_requestPaint, Pe = t.unstable_now, Fe = t.unstable_getCurrentPriorityLevel, Ie = t.unstable_ImmediatePriority, Le = t.unstable_UserBlockingPriority, Re = t.unstable_NormalPriority, U = t.unstable_LowPriority, ze = t.unstable_IdlePriority, Be = t.log, Ve = t.unstable_setDisableYieldValue, He = null, Ue = null;
	function We(e) {
		if (typeof Be == "function" && Ve(e), Ue && typeof Ue.setStrictMode == "function") try {
			Ue.setStrictMode(He, e);
		} catch {}
	}
	var W = Math.clz32 ? Math.clz32 : qe, Ge = Math.log, Ke = Math.LN2;
	function qe(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ge(e) / Ke | 0) | 0;
	}
	var Je = 256, G = 262144, Ye = 4194304;
	function Xe(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function Ze(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Xe(n))) : i = Xe(o) : i = Xe(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Xe(n))) : i = Xe(o)) : i = Xe(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Qe(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function $e(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - W(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function et(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function tt() {
		var e = Ye;
		return Ye <<= 1, !(Ye & 62914560) && (Ye = 4194304), e;
	}
	function nt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function rt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function it(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - W(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && at(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function at(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - W(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ot(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - W(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function K(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : st(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function st(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function ct(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function lt() {
		var e = V.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Sh(e.type)) : e;
	}
	function ut(e, t) {
		var n = V.p;
		try {
			return V.p = e, t();
		} finally {
			V.p = n;
		}
	}
	var dt = Math.random().toString(36).slice(2), ft = "__reactFiber$" + dt, pt = "__reactProps$" + dt, mt = "__reactContainer$" + dt, ht = "__reactEvents$" + dt, gt = "__reactListeners$" + dt, _t = "__reactHandles$" + dt, vt = "__reactResources$" + dt, yt = "__reactMarker$" + dt, bt = "__reactLoad$" + dt;
	function xt(e) {
		delete e[ft], delete e[pt], delete e[gt], delete e[_t];
	}
	function St(e) {
		var t;
		if (t = e[ft]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[mt] || n[ft]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = dm(e); e !== null;) {
					if (n = e[ft]) return n;
					e = dm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ct(e) {
		if (e = e[ft] || e[mt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function wt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Tt(e) {
		var t = e[vt];
		return t ||= e[vt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Et(e) {
		e[yt] = !0;
	}
	function Dt(e) {
		e[bt] = void 0;
	}
	var Ot = /* @__PURE__ */ new Set(), kt = {};
	function At(e, t) {
		jt(e, t), jt(e + "Capture", t);
	}
	function jt(e, t) {
		for (kt[e] = t, e = 0; e < t.length; e++) Ot.add(t[e]);
	}
	var Mt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Nt = {}, Pt = {};
	function Ft(e) {
		return ke.call(Pt, e) ? !0 : ke.call(Nt, e) ? !1 : Mt.test(e) ? Pt[e] = !0 : (Nt[e] = !0, !1);
	}
	var It = !1;
	function Lt() {
		var e = It;
		return It = !1, e;
	}
	function Rt(e, t, n) {
		if (Ft(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function zt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Bt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Vt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Ht(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Ut(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Wt(e) {
		if (!e._valueTracker) {
			var t = Ht(e) ? "checked" : "value";
			e._valueTracker = Ut(e, t, "" + e[t]);
		}
	}
	function Gt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Ht(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var Kt = /[\n"\\]/g;
	function qt(e) {
		return e.replace(Kt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Jt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Vt(t)) : e.value !== "" + Vt(t) && (e.value = "" + Vt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Xt(e, Vt(n)) : o === "number" && e.value == t ? Xt(e, Vt(e.value)) : Xt(e, Vt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Vt(s) : e.removeAttribute("name");
	}
	function Yt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Wt(e);
				return;
			}
			n = n == null ? "" : "" + Vt(n), t = t == null ? n : "" + Vt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Wt(e);
	}
	function Xt(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function Zt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Vt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Qt(e, t, n) {
		t != null && (t = "" + Vt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Vt(n);
	}
	function $t(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ce(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Vt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Wt(e);
	}
	function en(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var tn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function nn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || tn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function rn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", It = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (nn(e, a, r), It = !0);
		} else for (var o in t) t.hasOwnProperty(o) && nn(e, o, t[o]);
	}
	function an(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var on = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), sn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function q(e) {
		return sn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function cn() {}
	var J = null;
	function ln(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var un = null, dn = null;
	function fn(e) {
		var t = Ct(e);
		if (t && (e = t.stateNode)) {
			var n = e[pt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Jt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + qt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[pt] || null;
								if (!a) throw Error(i(90));
								Jt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Gt(r);
					}
					break a;
				case "textarea":
					Qt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Zt(e, !!n.multiple, t, !1);
			}
		}
	}
	var pn = !1;
	function mn(e, t, n) {
		if (pn) return e(t, n);
		pn = !0;
		try {
			return e(t);
		} finally {
			if (pn = !1, (un !== null || dn !== null) && (Fd(), un && (t = un, e = dn, dn = un = null, fn(t), e))) for (t = 0; t < e.length; t++) fn(e[t]);
		}
	}
	function hn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[pt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var gn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, _n = !1;
	if (gn) try {
		var vn = {};
		Object.defineProperty(vn, "passive", { get: function() {
			_n = !0;
		} }), window.addEventListener("test", vn, vn), window.removeEventListener("test", vn, vn);
	} catch {
		_n = !1;
	}
	var yn = null, bn = null, xn = null;
	function Sn() {
		if (xn) return xn;
		var e, t = bn, n = t.length, r, i = "value" in yn ? yn.value : yn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return xn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Cn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function wn() {
		return !0;
	}
	function Tn() {
		return !1;
	}
	function En(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? wn : Tn, this.isPropagationStopped = Tn, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = wn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = wn);
			},
			persist: function() {},
			isPersistent: wn
		}), t;
	}
	var Dn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, On = En(Dn), kn = w({}, Dn, {
		view: 0,
		detail: 0
	}), An = En(kn), jn, Mn, Nn, Pn = w({}, kn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Gn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Nn && (Nn && e.type === "mousemove" ? (jn = e.screenX - Nn.screenX, Mn = e.screenY - Nn.screenY) : Mn = jn = 0, Nn = e), jn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Mn;
		}
	}), Fn = En(Pn), In = En(w({}, Pn, { dataTransfer: 0 })), Ln = En(w({}, kn, { relatedTarget: 0 })), Rn = En(w({}, Dn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), zn = En(w({}, Dn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Bn = En(w({}, Dn, { data: 0 })), Vn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Hn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Un = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Wn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Un[e]) ? !!t[e] : !1;
	}
	function Gn() {
		return Wn;
	}
	var Kn = En(w({}, kn, {
		key: function(e) {
			if (e.key) {
				var t = Vn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Cn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Gn,
		charCode: function(e) {
			return e.type === "keypress" ? Cn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Cn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), qn = En(w({}, Pn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Jn = En(w({}, Dn, { submitter: 0 })), Yn = En(w({}, kn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Gn
	})), Xn = En(w({}, Dn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Zn = En(w({}, Pn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Qn = En(w({}, Dn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), $n = [
		9,
		13,
		27,
		32
	], er = gn && "CompositionEvent" in window, tr = null;
	gn && "documentMode" in document && (tr = document.documentMode);
	var nr = gn && "TextEvent" in window && !tr, rr = gn && (!er || tr && 8 < tr && 11 >= tr), ir = " ", ar = !1;
	function or(e, t) {
		switch (e) {
			case "keyup": return $n.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function sr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var cr = !1;
	function lr(e, t) {
		switch (e) {
			case "compositionend": return sr(t);
			case "keypress": return t.which === 32 ? (ar = !0, ir) : null;
			case "textInput": return e = t.data, e === ir && ar ? null : e;
			default: return null;
		}
	}
	function ur(e, t) {
		if (cr) return e === "compositionend" || !er && or(e, t) ? (e = Sn(), xn = bn = yn = null, cr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return rr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var dr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function fr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!dr[e.type] : t === "textarea";
	}
	function pr(e, t, n, r) {
		un ? dn ? dn.push(r) : dn = [r] : un = r, t = Kf(t, "onChange"), 0 < t.length && (n = new On("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var mr = null, hr = null;
	function gr(e) {
		Rf(e, 0);
	}
	function _r(e) {
		if (Gt(wt(e))) return e;
	}
	function vr(e, t) {
		if (e === "change") return t;
	}
	var yr = !1;
	if (gn) {
		var br;
		if (gn) {
			var xr = "oninput" in document;
			if (!xr) {
				var Sr = document.createElement("div");
				Sr.setAttribute("oninput", "return;"), xr = typeof Sr.oninput == "function";
			}
			br = xr;
		} else br = !1;
		yr = br && (!document.documentMode || 9 < document.documentMode);
	}
	function Cr() {
		mr && (mr.detachEvent("onpropertychange", wr), hr = mr = null);
	}
	function wr(e) {
		if (e.propertyName === "value" && _r(hr)) {
			var t = [];
			pr(t, hr, e, ln(e)), mn(gr, t);
		}
	}
	function Tr(e, t, n) {
		e === "focusin" ? (Cr(), mr = t, hr = n, mr.attachEvent("onpropertychange", wr)) : e === "focusout" && Cr();
	}
	function Er(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return _r(hr);
	}
	function Dr(e, t) {
		if (e === "click") return _r(t);
	}
	function Or(e, t) {
		if (e === "input" || e === "change") return _r(t);
	}
	function kr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Ar = typeof Object.is == "function" ? Object.is : kr;
	function jr(e, t) {
		if (Ar(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ke.call(t, i) || !Ar(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Mr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Nr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Pr(e, t) {
		var n = Nr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Nr(n);
		}
	}
	function Fr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Fr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Ir(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Mr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Mr(e.document);
		}
		return t;
	}
	function Lr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Rr = gn && "documentMode" in document && 11 >= document.documentMode, zr = null, Br = null, Vr = null, Hr = !1;
	function Ur(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Hr || zr == null || zr !== Mr(r) || (r = zr, "selectionStart" in r && Lr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Vr && jr(Vr, r) || (Vr = r, r = Kf(Br, "onSelect"), 0 < r.length && (t = new On("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = zr)));
	}
	function Wr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Gr = {
		animationend: Wr("Animation", "AnimationEnd"),
		animationiteration: Wr("Animation", "AnimationIteration"),
		animationstart: Wr("Animation", "AnimationStart"),
		transitionrun: Wr("Transition", "TransitionRun"),
		transitionstart: Wr("Transition", "TransitionStart"),
		transitioncancel: Wr("Transition", "TransitionCancel"),
		transitionend: Wr("Transition", "TransitionEnd")
	}, Kr = {}, qr = {};
	gn && (qr = document.createElement("div").style, "AnimationEvent" in window || (delete Gr.animationend.animation, delete Gr.animationiteration.animation, delete Gr.animationstart.animation), "TransitionEvent" in window || delete Gr.transitionend.transition);
	function Jr(e) {
		if (Kr[e]) return Kr[e];
		if (!Gr[e]) return e;
		var t = Gr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in qr) return Kr[e] = t[n];
		return e;
	}
	var Yr = Jr("animationend"), Xr = Jr("animationiteration"), Zr = Jr("animationstart"), Qr = Jr("transitionrun"), $r = Jr("transitionstart"), ei = Jr("transitioncancel"), ti = Jr("transitionend"), ni = /* @__PURE__ */ new Map(), ri = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ri.push("scrollEnd");
	function ai(e, t) {
		ni.set(e, t), At(t, [e]);
	}
	var oi = 0;
	function si(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = gd.identifierPrefix;
		var n = oi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ci(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = wd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function li(e, t) {
		return e = ci(e), t = ci(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var ui = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, di = [], fi = 0, pi = 0;
	function mi() {
		for (var e = fi, t = pi = fi = 0; t < e;) {
			var n = di[t];
			di[t++] = null;
			var r = di[t];
			di[t++] = null;
			var i = di[t];
			di[t++] = null;
			var a = di[t];
			if (di[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && vi(n, i, a);
		}
	}
	function hi(e, t, n, r) {
		di[fi++] = e, di[fi++] = t, di[fi++] = n, di[fi++] = r, pi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function gi(e, t, n, r) {
		return hi(e, t, n, r), yi(e);
	}
	function _i(e, t) {
		return hi(e, null, null, t), yi(e);
	}
	function vi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - W(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function yi(e) {
		if (50 < Td) throw Td = 0, Ed = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var bi = {};
	function xi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Si(e, t, n, r) {
		return new xi(e, t, n, r);
	}
	function Ci(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function wi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Si(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ti(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ei(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ci(r) && (s = 1);
		else if (typeof r == "string") s = Km(e, n, H.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case L: return e = Si(31, n, t, a), e.elementType = L, e.lanes = o, e;
			case O: return Di(n.children, a, o, t);
			case k:
				s = 8, a |= 24;
				break;
			case A: return e = Si(12, n, t, a | 2), e.elementType = A, e.lanes = o, e;
			case P: return e = Si(13, n, t, a), e.elementType = P, e.lanes = o, e;
			case ee: return e = Si(19, n, t, a), e.elementType = ee, e.lanes = o, e;
			case te:
			case re: return e = a | 32, e = Si(30, n, t, e), e.elementType = re, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case M:
						s = 10;
						break a;
					case j:
						s = 9;
						break a;
					case N:
						s = 11;
						break a;
					case F:
						s = 14;
						break a;
					case I:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Si(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Di(e, t, n, r) {
		return e = Si(7, e, r, t), e.lanes = n, e;
	}
	function Oi(e, t, n) {
		return e = Si(6, e, null, t), e.lanes = n, e;
	}
	function ki(e) {
		var t = Si(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ai(e, t, n) {
		return t = Si(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var ji = /* @__PURE__ */ new WeakMap();
	function Mi(e, t) {
		if (typeof e == "object" && e) {
			var n = ji.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Oe(t)
			}, ji.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Oe(t)
		};
	}
	var Ni = [], Pi = 0, Fi = null, Ii = 0, Li = [], Ri = 0, zi = null, Bi = 1, Vi = "";
	function Hi(e, t) {
		Ni[Pi++] = Ii, Ni[Pi++] = Fi, Fi = e, Ii = t;
	}
	function Ui(e, t, n) {
		Li[Ri++] = Bi, Li[Ri++] = Vi, Li[Ri++] = zi, zi = e;
		var r = Bi;
		e = Vi;
		var i = 32 - W(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - W(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Bi = 1 << 32 - W(t) + i | n << i | r, Vi = a + e;
		} else Bi = 1 << a | n << i | r, Vi = e;
	}
	function Wi(e) {
		e.return !== null && (Hi(e, 1), Ui(e, 1, 0));
	}
	function Gi(e) {
		for (; e === Fi;) Fi = Ni[--Pi], Ni[Pi] = null, Ii = Ni[--Pi], Ni[Pi] = null;
		for (; e === zi;) zi = Li[--Ri], Li[Ri] = null, Vi = Li[--Ri], Li[Ri] = null, Bi = Li[--Ri], Li[Ri] = null;
	}
	function Ki(e, t) {
		Li[Ri++] = Bi, Li[Ri++] = Vi, Li[Ri++] = zi, Bi = t.id, Vi = t.overflow, zi = e;
	}
	var qi = null, Ji = null, Y = !1, Yi = null, Xi = !1, Zi = Error(i(519));
	function Qi(e) {
		throw ia(Mi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Zi;
	}
	function $i(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ft] = e, t[pt] = r, n) {
			case "dialog":
				zf("cancel", t), zf("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				zf("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < If.length; n++) zf(If[n], t);
				break;
			case "source":
				zf("error", t);
				break;
			case "img":
			case "image":
			case "link":
				zf("error", t), zf("load", t);
				break;
			case "details":
				zf("toggle", t);
				break;
			case "input":
				zf("invalid", t), Yt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				zf("invalid", t);
				break;
			case "textarea": zf("invalid", t), $t(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Qf(t.textContent, n) ? (r.popover != null && (zf("beforetoggle", t), zf("toggle", t)), r.onScroll != null && zf("scroll", t), r.onScrollEnd != null && zf("scrollend", t), r.onClick != null && (t.onclick = cn), t = !0) : t = !1, t || Qi(e, !0);
	}
	function ea(e) {
		for (qi = e.return; qi;) switch (qi.tag) {
			case 5:
			case 31:
			case 13:
				Xi = !1;
				return;
			case 27:
			case 3:
				Xi = !0;
				return;
			default: qi = qi.return;
		}
	}
	function ta(e) {
		if (e !== qi) return !1;
		if (!Y) return ea(e), Y = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || fp(e.type, e.memoizedProps)), n = !n), n && Ji && Qi(e), ea(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ji = um(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ji = um(e);
		} else t === 27 ? (t = Ji, xp(e.type) ? (e = lm, lm = null, Ji = e) : Ji = t) : Ji = qi ? cm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function na() {
		Ji = qi = null, Y = !1;
	}
	function ra() {
		var e = Yi;
		return e !== null && (cd === null ? cd = e : cd.push.apply(cd, e), Yi = null), e;
	}
	function ia(e) {
		Yi === null ? Yi = [e] : Yi.push(e);
	}
	var aa = fe(null), oa = null, sa = null;
	function ca(e, t, n) {
		me(aa, t._currentValue), t._currentValue = n;
	}
	function la(e) {
		e._currentValue = aa.current, pe(aa);
	}
	function ua(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function da(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ua(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ua(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ua(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function fa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Ar(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === _e.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [oh] : e.push(oh));
			}
			a = a.return;
		}
		return e !== null && da(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function pa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Ar(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ma(e) {
		oa = e, sa = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ha(e) {
		return _a(oa, e);
	}
	function ga(e, t) {
		return oa === null && ma(e), _a(e, t);
	}
	function _a(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, sa === null) {
			if (e === null) throw Error(i(308));
			sa = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else sa = sa.next = t;
		return n;
	}
	var va = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ya = t.unstable_scheduleCallback, ba = t.unstable_NormalPriority, xa = {
		$$typeof: M,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Sa() {
		return {
			controller: new va(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ca(e) {
		e.refCount--, e.refCount === 0 && ya(ba, function() {
			e.controller.abort();
		});
	}
	function wa(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ta = null;
	function Ea(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Da = null, Oa = 0, ka = 0, Aa = null;
	function ja(e, t) {
		if (Da === null) {
			var n = Da = [];
			Oa = 0, ka = jf(), Aa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Oa++, t.then(Ma, Ma), t;
	}
	function Ma() {
		if (--Oa === 0 && (Ta = null, Da !== null)) {
			Aa !== null && (Aa.status = "fulfilled");
			var e = Da;
			Da = null, ka = 0, Aa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Na(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Pa = B.S;
	B.S = function(e, t) {
		if (dd = Pe(), typeof t == "object" && t && typeof t.then == "function" && ja(e, t), Ta !== null) for (var n = _f; n !== null;) wa(n, Ta), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = _f; r !== null;) wa(r, n), r = r.next;
			if (ka !== 0) {
				r = Ta, r === null && (r = Ta = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Pa !== null && Pa(e, t);
	};
	var Fa = fe(null);
	function Ia() {
		var e = Fa.current;
		return e === null ? $.pooledCache : e;
	}
	function La(e, t) {
		t === null ? me(Fa, Fa.current) : me(Fa, t.pool);
	}
	function Ra() {
		var e = Ia();
		return e === null ? null : {
			parent: xa._currentValue,
			pool: e
		};
	}
	var za = Error(i(460)), Ba = Error(i(474)), Va = Error(i(542)), Ha = { then: function() {} };
	function Ua(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Wa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(cn, cn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ja(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(cn, cn);
				else {
					if (e = $, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ja(e), e;
				}
				throw Ka = t, za;
		}
	}
	function Ga(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Ka = e, za) : e;
		}
	}
	var Ka = null;
	function qa() {
		if (Ka === null) throw Error(i(459));
		var e = Ka;
		return Ka = null, e;
	}
	function Ja(e) {
		if (e === za || e === Va) throw Error(i(483));
	}
	var Ya = null, Xa = 0;
	function Za(e) {
		var t = Xa;
		return Xa += 1, Ya === null && (Ya = []), Wa(Ya, e, t);
	}
	function Qa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function $a(e, t) {
		throw t.$$typeof === T ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function eo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = wi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Oi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === O ? (e = d(e, t, n.props.children, r, n.key), Qa(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === I && Ga(i) === t.type) ? (t = a(t, n.props), Qa(t, n), t.return = e, t) : (t = Ei(n.type, n.key, n.props, null, e.mode, r), Qa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ai(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Di(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Oi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case E: return n = Ei(t.type, t.key, t.props, null, e.mode, n), Qa(n, t), n.return = e, n;
					case D: return t = Ai(t, e.mode, n), t.return = e, t;
					case I: return t = Ga(t), f(e, t, n);
				}
				if (ce(t) || z(t)) return t = Di(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Za(t), n);
				if (t.$$typeof === M) return f(e, ga(e, t), n);
				$a(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case E: return n.key === i ? l(e, t, n, r) : null;
					case D: return n.key === i ? u(e, t, n, r) : null;
					case I: return n = Ga(n), p(e, t, n, r);
				}
				if (ce(n) || z(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Za(n), r);
				if (n.$$typeof === M) return p(e, t, ga(e, n), r);
				$a(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case E: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case D: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case I: return r = Ga(r), m(e, t, n, r, i);
				}
				if (ce(r) || z(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Za(r), i);
				if (r.$$typeof === M) return m(e, t, n, ga(t, r), i);
				$a(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Y && Hi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Y && Hi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Y && Hi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Y && Hi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Y && Hi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Y && Hi(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === O && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case E:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === O) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), Qa(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === I && Ga(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Qa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === O ? (c = Di(o.props.children, e.mode, c, o.key), Qa(c, o), c.return = e, e = c) : (c = Ei(o.type, o.key, o.props, null, e.mode, c), Qa(c, o), c.return = e, e = c);
						}
						return s(e);
					case D:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ai(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case I: return o = Ga(o), _(e, r, o, c);
				}
				if (ce(o)) return h(e, r, o, c);
				if (z(o)) {
					if (l = z(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, Za(o), c);
				if (o.$$typeof === M) return _(e, r, ga(e, o), c);
				$a(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Oi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Xa = 0;
				var i = _(e, t, n, r);
				return Ya = null, i;
			} catch (t) {
				if (t === za || t === Va) throw t;
				var a = Si(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var to = eo(!0), no = eo(!1), ro = !1;
	function io(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ao(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function oo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function so(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Ku & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = yi(e), vi(e, null, n), t;
		}
		return hi(e, r, t, n), yi(e);
	}
	function co(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ot(e, n);
		}
	}
	function lo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var uo = !1;
	function fo() {
		if (uo) {
			var e = Aa;
			if (e !== null) throw e;
		}
	}
	function po(e, t, n, r) {
		uo = !1;
		var i = e.updateQueue;
		ro = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Ju & f) === f : (r & f) === f) {
					f !== 0 && f === ka && (uo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break a;
								d = w({}, d, f);
								break a;
							case 2: ro = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), nd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function mo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function ho(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) mo(n[e], t);
	}
	var go = fe(null), _o = fe(0);
	function vo(e, t) {
		e = ed, me(_o, e), me(go, t), ed = e | t.baseLanes;
	}
	function yo() {
		me(_o, ed), me(go, go.current);
	}
	function bo() {
		ed = _o.current, pe(go), pe(_o);
	}
	var xo = fe(null), So = null;
	function Co(e) {
		var t = e.alternate;
		me(Oo, Oo.current & 1), me(xo, e), So === null && (t === null || go.current !== null || t.memoizedState !== null) && (So = e);
	}
	function wo(e) {
		me(Oo, Oo.current), me(xo, e), So === null && (So = e);
	}
	function To(e) {
		e.tag === 22 ? (me(Oo, Oo.current), me(xo, e), So === null && (So = e)) : Eo();
	}
	function Eo() {
		me(Oo, Oo.current), me(xo, xo.current);
	}
	function Do(e) {
		pe(xo), So === e && (So = null), pe(Oo);
	}
	var Oo = fe(0);
	function ko(e, t) {
		me(xo, xo.current), me(Oo, t);
	}
	function Ao(e) {
		pe(Oo), pe(xo), So === e && (So = null);
	}
	function jo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || am(n) || om(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Mo = 0, No = null, Po = null, Fo = null, Io = !1, Lo = !1, Ro = !1, zo = 0, Bo = 0, Vo = null, Ho = 0;
	function Uo() {
		throw Error(i(321));
	}
	function Wo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ar(e[n], t[n])) return !1;
		return !0;
	}
	function Go(e, t, n, r, i, a) {
		return Mo = a, No = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, B.H = e === null || e.memoizedState === null ? X : cc, Ro = !1, a = n(r, i), Ro = !1, Lo && (a = qo(t, n, r, i)), Ko(e), a;
	}
	function Ko(e) {
		B.H = sc;
		var t = Po !== null && Po.next !== null;
		if (Mo = 0, Fo = Po = No = null, Io = !1, Bo = 0, Vo = null, t) throw Error(i(300));
		e === null || wc || (e = e.dependencies, e !== null && pa(e) && (wc = !0));
	}
	function qo(e, t, n, r) {
		No = e;
		var a = 0;
		do {
			if (Lo && (Vo = null), Bo = 0, Lo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Fo = Po = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			B.H = lc, o = t(n, r);
		} while (Lo);
		return o;
	}
	function Jo() {
		var e = B.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ts(t) : t, e = e.useState()[0], (Po === null ? null : Po.memoizedState) !== e && (No.flags |= 1024), t;
	}
	function Yo() {
		var e = zo !== 0;
		return zo = 0, e;
	}
	function Xo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Zo(e) {
		if (Io) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Io = !1;
		}
		Mo = 0, Fo = Po = No = null, Lo = !1, Bo = zo = 0, Vo = null;
	}
	function Qo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Fo === null ? No.memoizedState = Fo = e : Fo = Fo.next = e, Fo;
	}
	function $o() {
		if (Po === null) {
			var e = No.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Po.next;
		var t = Fo === null ? No.memoizedState : Fo.next;
		if (t !== null) Fo = t, Po = e;
		else {
			if (e === null) throw No.alternate === null ? Error(i(467)) : Error(i(310));
			Po = e, e = {
				memoizedState: Po.memoizedState,
				baseState: Po.baseState,
				baseQueue: Po.baseQueue,
				queue: Po.queue,
				next: null
			}, Fo === null ? No.memoizedState = Fo = e : Fo = Fo.next = e;
		}
		return Fo;
	}
	function es() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ts(e) {
		var t = Bo;
		return Bo += 1, Vo === null && (Vo = []), e = Wa(Vo, e, t), t = No, (Fo === null ? t.memoizedState : Fo.next) === null && (t = t.alternate, B.H = t === null || t.memoizedState === null ? X : cc), e;
	}
	function ns(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ts(e);
			if (e.$$typeof === ae) return;
			if (e.$$typeof === M) return ha(e);
		}
		throw Error(i(438, String(e)));
	}
	function rs(e) {
		var t = null, n = No.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = No.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = es(), No.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ne;
		return t.index++, n;
	}
	function is(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function as(e) {
		return os($o(), Po, e);
	}
	function os(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Mo & f) === f : (Ju & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ka && (d = !0);
					else if ((Mo & p) === p) {
						u = u.next, p === ka && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, No.lanes |= p, nd |= p;
					f = u.action, Ro && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, No.lanes |= f, nd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Ar(o, e.memoizedState) && (wc = !0, d && (n = Aa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ss(e) {
		var t = $o(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Ar(o, t.memoizedState) || (wc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function cs(e, t, n) {
		var r = No, a = $o(), o = Y;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Ar((Po || a).memoizedState, n);
		if (s && (a.memoizedState = n, wc = !0), a = a.queue, Ns(ds.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Fo !== null && !!(Fo.memoizedState.tag & 1), Os(e ? 9 : 8, { destroy: void 0 }, us.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, $ === null) throw Error(i(349));
			o || Mo & 127 || ls(r, t, n);
		}
		return n;
	}
	function ls(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = No.updateQueue, t === null ? (t = es(), No.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function us(e, t, n, r) {
		t.value = n, t.getSnapshot = r, fs(t) && ps(e);
	}
	function ds(e, t, n) {
		return n(function() {
			fs(t) && ps(e);
		});
	}
	function fs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ar(e, n);
		} catch {
			return !0;
		}
	}
	function ps(e) {
		var t = _i(e, 2);
		t !== null && Ad(t, e, 2);
	}
	function ms(e) {
		var t = Qo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Ro) {
				We(!0);
				try {
					n();
				} finally {
					We(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: is,
			lastRenderedState: e
		}, t;
	}
	function hs(e, t, n, r) {
		return e.baseState = n, os(e, Po, typeof r == "function" ? r : is);
	}
	function gs(e, t, n, r, a) {
		if (ic(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			B.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, _s(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function _s(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = B.T, o = {};
			o.types = a === null ? null : a.types, B.T = o;
			try {
				var s = n(i, r), c = B.S;
				c !== null && c(o, s), vs(e, t, s);
			} catch (n) {
				bs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), B.T = a;
			}
		} else try {
			a = n(i, r), vs(e, t, a);
		} catch (n) {
			bs(e, t, n);
		}
	}
	function vs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ys(e, t, n);
		}, function(n) {
			return bs(e, t, n);
		}) : ys(e, t, n);
	}
	function ys(e, t, n) {
		t.status = "fulfilled", t.value = n, xs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, _s(e, n)));
	}
	function bs(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, xs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function xs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Ss(e, t) {
		return t;
	}
	function Cs(e, t) {
		if (Y) {
			var n = $.formState;
			if (n !== null) {
				a: {
					var r = No;
					if (Y) {
						if (Ji) {
							b: {
								for (var i = Ji, a = Xi; i.nodeType !== 8;) if (!a || (i = cm(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Ji = cm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Qi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Qo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ss,
			lastRenderedState: t
		}, n.queue = r, n = tc.bind(null, No, r), r.dispatch = n, r = ms(!1), a = rc.bind(null, No, !1, r.queue), r = Qo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = gs.bind(null, No, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ws(e) {
		return Ts($o(), Po, e);
	}
	function Ts(e, t, n) {
		if (t = os(e, t, Ss)[0], e = as(is)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ts(t);
		} catch (e) {
			throw e === za ? Va : e;
		}
		else r = t;
		t = $o();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (No.flags |= 2048, Os(9, { destroy: void 0 }, Es.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Es(e, t) {
		e.action = t;
	}
	function Ds(e) {
		var t = $o(), n = Po;
		if (n !== null) return Ts(t, n, e);
		$o(), t = t.memoizedState, n = $o();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Os(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = No.updateQueue, t === null && (t = es(), No.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ks() {
		return $o().memoizedState;
	}
	function As(e, t, n, r) {
		var i = Qo();
		No.flags |= e, i.memoizedState = Os(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function js(e, t, n, r) {
		var i = $o();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Po !== null && r !== null && Wo(r, Po.memoizedState.deps) ? i.memoizedState = Os(t, a, n, r) : (No.flags |= e, i.memoizedState = Os(1 | t, a, n, r));
	}
	function Ms(e, t) {
		As(8390656, 8, e, t);
	}
	function Ns(e, t) {
		js(2048, 8, e, t);
	}
	function Ps(e) {
		No.flags |= 4;
		var t = No.updateQueue;
		if (t === null) t = es(), No.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Fs(e) {
		var t = $o().memoizedState;
		return Ps({
			ref: t,
			nextImpl: e
		}), function() {
			if (Ku & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Is(e, t) {
		return js(4, 2, e, t);
	}
	function Ls(e, t) {
		return js(4, 4, e, t);
	}
	function Rs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function zs(e, t, n) {
		n = n == null ? null : n.concat([e]), js(4, 4, Rs.bind(null, t, e), n);
	}
	function Bs() {}
	function Vs(e, t) {
		var n = $o();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Wo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Hs(e, t) {
		var n = $o();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Wo(t, r[1])) return r[0];
		if (r = e(), Ro) {
			We(!0);
			try {
				e();
			} finally {
				We(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Us(e, t, n) {
		return n === void 0 || Mo & 1073741824 && !(Ju & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Od(), No.lanes |= e, nd |= e, n);
	}
	function Ws(e, t, n, r) {
		return Ar(n, t) ? n : go.current === null ? !(Mo & 106) || Mo & 1073741824 && !(Ju & 261930) ? (wc = !0, e.memoizedState = n) : (e = Od(), No.lanes |= e, nd |= e, t) : (e = Us(e, n, r), Ar(e, t) || (wc = !0), e);
	}
	function Gs(e, t, n, r, i) {
		var a = V.p;
		V.p = a !== 0 && 8 > a ? a : 8;
		var o = B.T, s = {};
		s.types = o === null ? null : o.types, B.T = s, rc(e, !1, t, n);
		try {
			var c = i(), l = B.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? nc(e, t, Na(c, r), Dd(e)) : nc(e, t, r, Dd(e));
		} catch (n) {
			nc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Dd());
		} finally {
			V.p = a, o !== null && s.types !== null && (o.types = s.types), B.T = o;
		}
	}
	function Ks() {}
	function qs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Js(e).queue;
		Gs(e, a, t, le, n === null ? Ks : function() {
			return Ys(e), n(r);
		});
	}
	function Js(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: le,
			baseState: le,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: is,
				lastRenderedState: le
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: is,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ys(e) {
		var t = Js(e);
		t.next === null && (t = e.alternate.memoizedState), nc(e, t.next.queue, {}, Dd());
	}
	function Xs() {
		return ha(oh);
	}
	function Zs() {
		return $o().memoizedState;
	}
	function Qs() {
		return $o().memoizedState;
	}
	function $s(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Dd();
					e = oo(n);
					var r = so(t, e, n);
					r !== null && (Ad(r, t, n), co(r, t, n)), t = { cache: Sa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ec(e, t, n) {
		var r = Dd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e) ? ac(t, n) : (n = gi(e, t, n, r), n !== null && (Ad(n, e, r), oc(n, t, r)));
	}
	function tc(e, t, n) {
		nc(e, t, n, Dd());
	}
	function nc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ic(e)) ac(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ar(s, o)) return hi(e, t, i, 0), $ === null && mi(), !1;
			} catch {}
			if (n = gi(e, t, i, r), n !== null) return Ad(n, e, r), oc(n, t, r), !0;
		}
		return !1;
	}
	function rc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: jf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e)) {
			if (t) throw Error(i(479));
		} else t = gi(e, n, r, 2), t !== null && Ad(t, e, 2);
	}
	function ic(e) {
		var t = e.alternate;
		return e === No || t !== null && t === No;
	}
	function ac(e, t) {
		Lo = Io = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function oc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ot(e, n);
		}
	}
	var sc = {
		readContext: ha,
		use: ns,
		useCallback: Uo,
		useContext: Uo,
		useEffect: Uo,
		useImperativeHandle: Uo,
		useLayoutEffect: Uo,
		useInsertionEffect: Uo,
		useMemo: Uo,
		useReducer: Uo,
		useRef: Uo,
		useState: Uo,
		useDebugValue: Uo,
		useDeferredValue: Uo,
		useTransition: Uo,
		useSyncExternalStore: Uo,
		useId: Uo,
		useHostTransitionStatus: Uo,
		useFormState: Uo,
		useActionState: Uo,
		useOptimistic: Uo,
		useMemoCache: Uo,
		useCacheRefresh: Uo,
		useEffectEvent: Uo
	}, X = {
		readContext: ha,
		use: ns,
		useCallback: function(e, t) {
			return Qo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ha,
		useEffect: Ms,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), As(4194308, 4, Rs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return As(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			As(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Qo();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ro) {
				We(!0);
				try {
					e();
				} finally {
					We(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Qo();
			if (n !== void 0) {
				var i = n(t);
				if (Ro) {
					We(!0);
					try {
						n(t);
					} finally {
						We(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ec.bind(null, No, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Qo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = ms(e);
			var t = e.queue, n = tc.bind(null, No, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			return Us(Qo(), e, t);
		},
		useTransition: function() {
			var e = ms(!1);
			return e = Gs.bind(null, No, e.queue, !0, !1), Qo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = No, a = Qo();
			if (Y) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), $ === null) throw Error(i(349));
				Ju & 127 || ls(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ms(ds.bind(null, r, o, e), [e]), r.flags |= 2048, Os(9, { destroy: void 0 }, us.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Qo(), t = $.identifierPrefix;
			if (Y) {
				var n = Vi, r = Bi;
				n = (r & ~(1 << 32 - W(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = zo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Ho++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Xs,
		useFormState: Cs,
		useActionState: Cs,
		useOptimistic: function(e) {
			var t = Qo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = rc.bind(null, No, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: rs,
		useCacheRefresh: function() {
			return Qo().memoizedState = $s.bind(null, No);
		},
		useEffectEvent: function(e) {
			var t = Qo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Ku & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, cc = {
		readContext: ha,
		use: ns,
		useCallback: Vs,
		useContext: ha,
		useEffect: Ns,
		useImperativeHandle: zs,
		useInsertionEffect: Is,
		useLayoutEffect: Ls,
		useMemo: Hs,
		useReducer: as,
		useRef: ks,
		useState: function() {
			return as(is);
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			return Ws($o(), Po.memoizedState, e, t);
		},
		useTransition: function() {
			var e = as(is)[0], t = $o().memoizedState;
			return [typeof e == "boolean" ? e : ts(e), t];
		},
		useSyncExternalStore: cs,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: ws,
		useActionState: ws,
		useOptimistic: function(e, t) {
			return hs($o(), Po, e, t);
		},
		useMemoCache: rs,
		useCacheRefresh: Qs,
		useEffectEvent: Fs
	}, lc = {
		readContext: ha,
		use: ns,
		useCallback: Vs,
		useContext: ha,
		useEffect: Ns,
		useImperativeHandle: zs,
		useInsertionEffect: Is,
		useLayoutEffect: Ls,
		useMemo: Hs,
		useReducer: ss,
		useRef: ks,
		useState: function() {
			return ss(is);
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			var n = $o();
			return Po === null ? Us(n, e, t) : Ws(n, Po.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ss(is)[0], t = $o().memoizedState;
			return [typeof e == "boolean" ? e : ts(e), t];
		},
		useSyncExternalStore: cs,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: Ds,
		useActionState: Ds,
		useOptimistic: function(e, t) {
			var n = $o();
			return Po === null ? (n.baseState = e, [e, n.queue.dispatch]) : hs(n, Po, e, t);
		},
		useMemoCache: rs,
		useCacheRefresh: Qs,
		useEffectEvent: Fs
	};
	function uc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var dc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Dd(), i = oo(r);
			i.payload = t, n != null && (i.callback = n), t = so(e, i, r), t !== null && (Ad(t, e, r), co(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Dd(), i = oo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = so(e, i, r), t !== null && (Ad(t, e, r), co(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Dd(), r = oo(n);
			r.tag = 2, t != null && (r.callback = t), t = so(e, r, n), t !== null && (Ad(t, e, n), co(t, e, n));
		}
	};
	function fc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !jr(n, r) || !jr(i, a) : !0;
	}
	function pc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && dc.enqueueReplaceState(t, t.state, null);
	}
	function mc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = w({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Z(e) {
		ui(e);
	}
	function hc(e) {
		console.error(e);
	}
	function gc(e) {
		ui(e);
	}
	function _c(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function vc(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function yc(e, t, n) {
		return n = oo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			_c(e, t);
		}, n;
	}
	function bc(e) {
		return e = oo(e), e.tag = 3, e;
	}
	function xc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				vc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			vc(t, n, r), typeof i != "function" && (md === null ? md = /* @__PURE__ */ new Set([this]) : md.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Sc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && fa(t, n, a, !0), n = xo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return So === null ? Hd() : n.alternate === null && td === 0 && (td = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), df(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), df(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return df(e, r, a), Hd(), !1;
		}
		if (Y) return t = xo.current, t === null ? (r !== Zi && (t = Error(i(423), { cause: r }), ia(Mi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Mi(r, n), a = yc(e.stateNode, r, a), lo(e, a), td !== 4 && (td = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Zi && (e = Error(i(422), { cause: r }), ia(Mi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Mi(o, n), sd === null ? sd = [o] : sd.push(o), td !== 4 && (td = 2), t === null) return !0;
		r = Mi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = yc(n.stateNode, r, e), lo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (md === null || !md.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = bc(a), xc(a, e, n, r), lo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Cc = Error(i(461)), wc = !1;
	function Tc(e, t, n, r) {
		t.child = e === null ? no(t, null, n, r) : to(t, e.child, n, r);
	}
	function Ec(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return ma(t), r = Go(e, t, n, o, a, i), s = Yo(), e !== null && !wc ? (Xo(e, t, i), el(e, t, i)) : (Y && s && Wi(t), t.flags |= 1, Tc(e, t, r, i), t.child);
	}
	function Dc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ci(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Oc(e, t, a, r, i)) : (e = Ei(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !tl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? jr : n, n(o, r) && e.ref === t.ref) return el(e, t, i);
		}
		return t.flags |= 1, e = wi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Oc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (jr(a, r) && e.ref === t.ref) {
				if (wc = !1, t.pendingProps = r = a, tl(e, i)) e.flags & 131072 && (wc = !0);
				else return t.lanes = e.lanes, el(e, t, i);
			}
		}
		return Ic(e, t, n, r, i);
	}
	function kc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return jc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && La(t, a === null ? null : a.cachePool), a === null ? yo() : vo(t, a), To(t);
			else return r = t.lanes = 536870912, jc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && La(t, null), yo(), Eo()) : (La(t, a.cachePool), vo(t, a), Eo(), t.memoizedState = null);
		return Tc(e, t, i, n), t.child;
	}
	function Ac(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function jc(e, t, n, r, i) {
		var a = Ia();
		return a = a === null ? null : {
			parent: xa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && La(t, null), yo(), To(t), e !== null && fa(e, t, r, !0), t.childLanes = i, null;
	}
	function Mc(e, t) {
		return t = Gc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Nc(e, t, n) {
		return to(t, e.child, null, n), e = Mc(t, t.pendingProps), e.flags |= 2, Do(t), t.memoizedState = null, e;
	}
	function Pc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (Y) {
				if (r.mode === "hidden") return e = Mc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Ac(null, e);
				if (wo(t), (e = Ji) ? (e = im(e, Xi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: zi === null ? null : {
						id: Bi,
						overflow: Vi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ki(e), n.return = t, t.child = n, qi = t, Ji = null)) : e = null, e === null) throw Qi(t);
				return t.lanes = 536870912, null;
			}
			return Mc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (wo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Nc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (wc || fa(e, t, n, !1), a = (n & e.childLanes) !== 0, wc || a) {
				if (go.current === null) {
					if (r = $, r !== null && (s = K(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, _i(e, s), Ad(r, e, s), Cc;
					Hd();
				}
				t = Nc(e, t, n);
			} else e = o.treeContext, Ji = cm(s.nextSibling), qi = t, Y = !0, Yi = null, Xi = !1, e !== null && Ki(t, e), t = Mc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = wi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Fc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Ic(e, t, n, r, i) {
		return ma(t), n = Go(e, t, n, r, void 0, i), r = Yo(), e !== null && !wc ? (Xo(e, t, i), el(e, t, i)) : (Y && r && Wi(t), t.flags |= 1, Tc(e, t, n, i), t.child);
	}
	function Lc(e, t, n, r, i, a) {
		return ma(t), t.updateQueue = null, n = qo(t, r, n, i), Ko(e), r = Yo(), e !== null && !wc ? (Xo(e, t, a), el(e, t, a)) : (Y && r && Wi(t), t.flags |= 1, Tc(e, t, n, a), t.child);
	}
	function Rc(e, t, n, r, i) {
		if (ma(t), t.stateNode === null) {
			var a = bi, o = n.contextType;
			typeof o == "object" && o && (a = ha(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = dc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, io(t), o = n.contextType, a.context = typeof o == "object" && o ? ha(o) : bi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (uc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && dc.enqueueReplaceState(a, a.state, null), po(t, r, a, i), fo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = mc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = bi, typeof u == "object" && u && (o = ha(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && pc(t, a, r, o), ro = !1;
			var f = t.memoizedState;
			a.state = f, po(t, r, a, i), fo(), l = t.memoizedState, s || f !== l || ro ? (typeof d == "function" && (uc(t, n, d, r), l = t.memoizedState), (c = ro || fc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ao(e, t), o = t.memoizedProps, u = mc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = bi, typeof l == "object" && l && (c = ha(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && pc(t, a, r, c), ro = !1, f = t.memoizedState, a.state = f, po(t, r, a, i), fo();
			var p = t.memoizedState;
			o !== d || f !== p || ro || e !== null && e.dependencies !== null && pa(e.dependencies) ? (typeof s == "function" && (uc(t, n, s, r), p = t.memoizedState), (u = ro || fc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && pa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Fc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = to(t, e.child, null, i), t.child = to(t, null, n, i)) : Tc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = el(e, t, i), e;
	}
	function zc(e, t, n, r) {
		return na(), t.flags |= 256, Tc(e, t, n, r), t.child;
	}
	var Bc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Vc(e) {
		return {
			baseLanes: e,
			cachePool: Ra()
		};
	}
	function Hc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ad), e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Oo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (Y) {
				if (i ? Co(t) : Eo(), (e = Ji) ? (e = im(e, Xi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: zi === null ? null : {
						id: Bi,
						overflow: Vi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ki(e), n.return = t, t.child = n, qi = t, Ji = null)) : e = null, e === null) throw Qi(t);
				return t.lanes = om(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Eo(), i = t.mode, a = Gc({
				mode: "hidden",
				children: a
			}, i), r = Di(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Vc(n), r.childLanes = Hc(e, o, n), t.memoizedState = Bc, Ac(null, r)) : (Co(t), Wc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return qc(e, t, a, o, r, c, s, n);
		}
		return i ? (Eo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = wi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = Di(i, a, n, null), i.flags |= 2) : i = wi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Ac(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Vc(n) : (a = i.cachePool, a === null ? a = Ra() : (s = xa._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Hc(e, o, n), t.memoizedState = Bc, Ac(e.child, r)) : (Co(t), n = e.child, e = n.sibling, n = wi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Wc(e, t) {
		return t = Gc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Gc(e, t) {
		return e = Si(22, e, null, t), e.lanes = 0, e;
	}
	function Kc(e, t, n) {
		return to(t, e.child, null, n), e = Wc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function qc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Co(t), t.flags &= -257, Kc(e, t, c)) : t.memoizedState === null ? (Eo(), o = a.fallback, s = t.mode, a = Gc({
			mode: "visible",
			children: a.children
		}, s), o = Di(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, to(t, e.child, null, c), a = t.child, a.memoizedState = Vc(c), a.childLanes = Hc(e, r, c), t.memoizedState = Bc, Ac(null, a)) : (Eo(), t.child = e.child, t.flags |= 128, null);
		if (Co(t), om(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, ia({
				value: a,
				source: null,
				stack: null
			})), Kc(e, t, c);
		}
		if (wc || fa(e, t, c, !1), r = (c & e.childLanes) !== 0, wc || r) {
			if (go.current !== null) return Kc(e, t, c);
			if (r = $, r !== null && (a = K(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, _i(e, a), Ad(r, e, a), Cc;
			return am(o) || Hd(), Kc(e, t, c);
		}
		return am(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Ji = cm(o.nextSibling), qi = t, Y = !0, Yi = null, Xi = !1, e !== null && Ki(t, e), t = Wc(t, a.children), t.flags |= 134221824, t);
	}
	function Jc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ua(e.return, t, n);
	}
	function Yc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && jo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function Xc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Zc(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Oo.current;
		if (t.flags & 128) return ko(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ko(t, o), i === "backwards" && e !== null ? (Zc(e), Tc(e, t, r, n), Zc(e)) : Tc(e, t, r, n), r = Y ? Ii : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Jc(e, n, t);
			else if (e.tag === 19) Jc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = Yc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Zc(t)), Xc(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && jo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Xc(t, !0, n, null, a, r);
				break;
			case "together":
				Xc(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Yc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Xc(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function $c(e, t, n) {
		var r = t.pendingProps;
		return ca(t, t.type, r.value), Tc(e, t, r.children, n), t.child;
	}
	function el(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), nd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (fa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = wi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = wi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function tl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && pa(e)));
	}
	function nl(e, t, n) {
		switch (t.tag) {
			case 3:
				ve(t, t.stateNode.containerInfo), ca(t, xa, e.memoizedState.cache), na();
				break;
			case 27:
			case 5:
				be(t);
				break;
			case 4:
				ve(t, t.stateNode.containerInfo);
				break;
			case 10:
				ca(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, wo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Co(t), t.flags |= 128, null;
					r = fa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Uc(e, t, n) : (Co(t), e = el(e, t, n), e === null ? null : e.sibling);
				}
				Co(t);
				break;
			case 19:
				if (t.flags & 128) return Qc(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (fa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Qc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ko(t, Oo.current), r) break;
				return null;
			case 22: return t.lanes = 0, kc(e, t, n, t.pendingProps);
			case 24: ca(t, xa, e.memoizedState.cache);
		}
		return el(e, t, n);
	}
	function rl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) wc = !0;
			else {
				if (!tl(e, n) && !(t.flags & 128)) return wc = !1, nl(e, t, n);
				wc = !!(e.flags & 131072);
			}
		} else wc = !1, Y && t.flags & 1048576 && Ui(t, Ii, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ga(t.elementType), t.type = e, typeof e == "function") Ci(e) ? (r = mc(e, r), t.tag = 1, t = Rc(null, t, e, r, n)) : (t.tag = 0, t = Ic(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === N) {
								t.tag = 11, t = Ec(null, t, e, r, n);
								break a;
							}
							if (a === F) {
								t.tag = 14, t = Dc(null, t, e, r, n);
								break a;
							}
							if (a === M) {
								t.tag = 10, t.type = e, t = $c(null, t, n);
								break a;
							}
						}
						throw t = se(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Ic(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = mc(r, t.pendingProps), Rc(e, t, r, a, n);
			case 3:
				a: {
					if (ve(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ao(e, t), po(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ca(t, xa, r), r !== o.cache && da(t, [xa], n, !0), fo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = zc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Mi(Error(i(424)), t), ia(a), t = zc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Ji = cm(e.firstChild), qi = t, Y = !0, Yi = null, Xi = !0, n = no(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (na(), r === a) {
							t = el(e, t, n);
							break a;
						}
						Tc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Fc(e, t), e === null ? (n = Mm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Y || (t.stateNode = dp(t.type, t.pendingProps, ge.current, t)) : t.memoizedState = Mm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return be(t), e === null && Y && (r = t.stateNode = mm(t.type, t.pendingProps, ge.current), qi = t, Xi = !0, a = Ji, xp(t.type) ? (lm = a, Ji = cm(r.firstChild)) : Ji = a), Tc(e, t, t.pendingProps.children, n), Fc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Y && ((a = r = Ji) && (r = nm(r, t.type, t.pendingProps, Xi), r === null ? a = !1 : (t.stateNode = r, qi = t, Ji = cm(r.firstChild), Xi = !1, a = !0)), a || Qi(t)), be(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, fp(a, o) ? r = null : s !== null && fp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Go(e, t, Jo, null, null, n), oh._currentValue = a), Fc(e, t), Tc(e, t, r, n), t.child;
			case 6: return e === null && Y && ((e = n = Ji) && (n = rm(n, t.pendingProps, Xi), n === null ? e = !1 : (t.stateNode = n, qi = t, Ji = null, e = !0)), e || Qi(t)), null;
			case 13: return Uc(e, t, n);
			case 4: return ve(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = to(t, null, r, n) : Tc(e, t, r, n), t.child;
			case 11: return Ec(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Fc(e, t), Tc(e, t, r, n), t.child;
			case 8: return Tc(e, t, t.pendingProps.children, n), t.child;
			case 12: return Tc(e, t, t.pendingProps.children, n), t.child;
			case 10: return $c(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, ma(t), a = ha(a), r = r(a), t.flags |= 1, Tc(e, t, r, n), t.child;
			case 14: return Dc(e, t, t.type, t.pendingProps, n);
			case 15: return Oc(e, t, t.type, t.pendingProps, n);
			case 19: return Qc(e, t, n);
			case 31: return Pc(e, t, n);
			case 22: return kc(e, t, n, t.pendingProps);
			case 24: return ma(t), r = ha(xa), e === null ? (a = Ia(), a === null && (a = $, o = Sa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, io(t), ca(t, xa, a)) : ((e.lanes & n) !== 0 && (ao(e, t), po(t, null, null, n), fo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ca(t, xa, r), r !== a.cache && da(t, [xa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ca(t, xa, r))), Tc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Y && Wi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Fc(e, t), Tc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function il(e) {
		e.flags |= 4;
	}
	function al(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? qm(t, r) : qm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (zd()) e.flags |= 8192;
				else throw Ka = Ha, Ba;
			}
		} else e.flags &= -16777217;
	}
	function ol(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Jm(t)) {
			if (zd()) e.flags |= 8192;
			else throw Ka = Ha, Ba;
		}
	}
	function sl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : tt(), e.lanes |= t, od |= t);
	}
	function cl(e, t) {
		if (!Y) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function ll(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function ul(e, t, n) {
		var r = t.pendingProps;
		switch (Gi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return ll(t), null;
			case 1: return ll(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), la(xa), ye(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ta(t) ? il(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ra())), ll(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (il(t), o === null ? (ll(t), al(t, a, null, r, n)) : (ll(t), ol(t, o))) : o ? o === e.memoizedState ? (ll(t), t.flags &= -16777217) : (il(t), ll(t), ol(t, o)) : (e = e.memoizedProps, e !== r && il(t), ll(t), al(t, a, e, r, n)), null;
			case 27:
				if (xe(t), n = ge.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && il(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ll(t), t.subtreeFlags &= -33554433, null;
					}
					e = H.current, ta(t) ? $i(t, e) : (e = mm(a, r, n), t.stateNode = e, il(t));
				}
				return ll(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (xe(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && il(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ll(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = H.current, ta(t)) $i(t, o);
					else {
						var s = cp(ge.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[ft] = t, o[pt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (tp(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && il(t);
					}
				}
				return ll(t), t.subtreeFlags &= -33554433, al(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && il(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ge.current, ta(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = qi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[ft] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Qf(e.nodeValue, n)), e || Qi(t, !0);
					} else e = cp(e).createTextNode(r), e[ft] = t, t.stateNode = e;
				}
				return ll(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ta(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[ft] = t;
						} else na(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ll(t), e = !1;
					} else n = ra(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Do(t), t) : (Do(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return ll(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ta(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[ft] = t;
						} else na(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ll(t), a = !1;
					} else a = ra(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Do(t), t) : (Do(t), null);
				}
				return Do(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), sl(t, t.updateQueue), ll(t), null);
			case 4: return ye(), e === null && Hf(t.stateNode.containerInfo), t.flags |= 67108864, ll(t), null;
			case 10: return la(t.type), ll(t), null;
			case 19:
				if (Ao(t), r = t.memoizedState, r === null) return ll(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) cl(r, !1);
					else {
						if (td !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = jo(e), o !== null) {
								for (t.flags |= 128, cl(r, !1), e = o.updateQueue, t.updateQueue = e, sl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ti(n, e), n = n.sibling;
								return ko(t, Oo.current & 1 | 2), Y && Hi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Pe() > fd && (t.flags |= 128, a = !0, cl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = jo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, sl(t, e), cl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !Y) return ll(t), null;
						} else 2 * Pe() - r.renderingStartTime > fd && n !== 536870912 && (t.flags |= 128, a = !0, cl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					a: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break a;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Pe(), e.sibling = null, o = Oo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || Y ? ko(t, o) : (n = o, me(xo, t), me(Oo, n), So === null && (So = t)), Y && Hi(t, r.treeForkCount), e;
				}
				return ll(t), null;
			case 22:
			case 23: return Do(t), bo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (ll(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ll(t), n = t.updateQueue, n !== null && sl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && pe(Fa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), la(xa), ll(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, ll(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function dl(e, t) {
		switch (Gi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return la(xa), ye(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return xe(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Do(t), t.alternate === null) throw Error(i(340));
					na();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Do(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					na();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Ao(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return ye(), null;
			case 10: return la(t.type), null;
			case 22:
			case 23: return Do(t), bo(), e !== null && pe(Fa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return la(xa), null;
			case 25: return null;
			default: return null;
		}
	}
	function fl(e, t) {
		switch (Gi(t), t.tag) {
			case 3:
				la(xa), ye();
				break;
			case 26:
			case 27:
			case 5:
				xe(t);
				break;
			case 4:
				ye();
				break;
			case 31:
				t.memoizedState !== null && Do(t);
				break;
			case 13:
				Do(t);
				break;
			case 19:
				Ao(t);
				break;
			case 10:
				la(t.type);
				break;
			case 22:
			case 23:
				Do(t), bo(), e !== null && pe(Fa);
				break;
			case 24: la(xa);
		}
	}
	function pl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			uf(t, t.return, e);
		}
	}
	function ml(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								uf(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			uf(t, t.return, e);
		}
	}
	function hl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				ho(t, n);
			} catch (t) {
				uf(e, e.return, t);
			}
		}
	}
	function gl(e, t, n) {
		n.props = mc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			uf(e, t, n);
		}
	}
	function _l(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = si(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Np(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Pp(e);
							f(e.child, !1, Zp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			uf(e, t, n);
		}
	}
	function vl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				uf(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				uf(e, t, n);
			}
			else n.current = null;
		}
	}
	function yl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) $p(e.stateNode, t[n]);
	}
	function bl(e) {
		for (var t = e.return; t !== null && (Sl(t) && $p(e.stateNode, t.stateNode), !Q(t));) t = t.return;
	}
	function xl(e) {
		for (var t = e.return; t !== null && (Sl(t) && em(e.stateNode, t.stateNode), !Q(t));) t = t.return;
	}
	function Q(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Sl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Cl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			uf(e, e.return, t);
		}
	}
	function wl(e, t, n) {
		try {
			var r = e.stateNode;
			rp(r, e.type, n, t), r[pt] = t;
		} catch (t) {
			uf(e, e.return, t);
		}
	}
	function Tl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && xp(e.type) || e.tag === 4;
	}
	function El(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Tl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && xp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Dl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = cn)), yl(e, r), It = !0;
		else if (i !== 4 && (i === 27 && (yl(e, r), r = null, xp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Dl(e, t, n, r), e = e.sibling; e !== null;) Dl(e, t, n, r), e = e.sibling;
	}
	function Ol(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), yl(e, r), It = !0;
		else if (i !== 4 && (i === 27 && (yl(e, r), r = null, xp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ol(e, t, n, r), e = e.sibling; e !== null;) Ol(e, t, n, r), e = e.sibling;
	}
	function kl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			tp(t, r, n), t[ft] = e, t[pt] = n;
		} catch (t) {
			uf(e, e.return, t);
		}
	}
	var Al = !1, jl = null;
	function Ml(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Al = !0);
	}
	var Nl = null;
	function Pl() {
		var e = Nl;
		return Nl = null, e;
	}
	var Fl = 0;
	function Il(e, t, n, r, i) {
		return Fl = 0, Ll(e.child, t, n, r, i);
	}
	function Ll(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Dp(o);
					r.push(s), s.view && (a = !0);
				} else a || Dp(o).view && (a = !0);
				Al = !0, wp(o, Fl === 0 ? t : t + "_" + Fl, n), Fl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Ll(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Rl(e, t) {
		for (; e !== null;) e.tag === 5 ? Tp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Rl(e.child, t), e = e.sibling;
	}
	function zl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (zl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = li(t.default, t.share), t !== "none" && (Il(e, n, t, null, !1) || Rl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Bl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = si(r, n), a = li(r.default, n.paired ? r.share : r.enter);
			a === "none" ? zl(e) : Il(e, i, a, null, !1) ? (zl(e), n.paired || t || kd(e, r.onEnter)) : Rl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Bl(e, t), e = e.sibling;
		else zl(e);
	}
	function Vl(e) {
		if (jl !== null && jl.size !== 0) {
			var t = jl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = li(n.default, n.share);
								if (a !== "none" && (Il(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, kd(e, n.onShare)) : Rl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Vl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Hl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = si(t, e.stateNode), r = jl === null ? void 0 : jl.get(n), i = li(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Il(e, n, i, null, !1) ? r === void 0 ? kd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, jl.delete(n), kd(e, t.onShare)) : Rl(e.child, !1)), jl !== null && Vl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Hl(e), e = e.sibling;
		else jl !== null && Vl(e);
	}
	function Ul(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = si(t, e.stateNode);
				t = li(t.default, t.update), e.flags &= -5, t !== "none" && Il(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Ul(e);
			e = e.sibling;
		}
	}
	function Wl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Rl(e.child, !1));
				}
				Wl(e);
			}
			e = e.sibling;
		}
	}
	function Gl(e) {
		if (e.tag === 30) e.stateNode.paired = null, Rl(e.child, !1), Wl(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Gl(e), e = e.sibling;
		else Wl(e);
	}
	function Kl(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Rl(e.child, !1) : e.subtreeFlags & 33554432 && Kl(e), e = e.sibling;
	}
	function ql(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Fl < a.length) {
					var l = a[Fl], u = Dp(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && wp(c, Fl === 0 ? n : n + "_" + Fl, i), s && e.flags & 4 || (Nl === null && (Nl = []), Nl.push(c, Fl === 0 ? r : r + "_" + Fl, t.memoizedProps)), Fl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ql(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Jl(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = si(n, r), a = li(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Op);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Fl = 0, i = ql(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || kd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Jl(e, t);
			e = e.sibling;
		}
	}
	var Yl = !1, Xl = !1, Zl = !1, Ql = !1, $l = typeof WeakSet == "function" ? WeakSet : Set, eu = null, tu = !1, nu = !1, ru = !1, iu = !1;
	function au(e, t, n) {
		if (e = e.containerInfo, op = hh, e = Ir(e), Lr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (sp = {
			focusedElem: e,
			selectionRange: r
		}, hh = !1, n = (n & 335544064) === n, eu = t, t = n ? 9270 : 1024; eu !== null;) {
			if (e = eu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Hl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Ml(e), ou(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Hl(r), ou(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Ml(e), ou(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, eu = r) : (n && Ul(e), ou(n));
			}
		}
		jl = null;
	}
	function ou(e) {
		for (; eu !== null;) {
			var t = eu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = mc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							uf(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) tm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								tm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = si(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = li(a.default, a.update), a !== "none" && Il(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, eu = r;
				break;
			}
			eu = t.return;
		}
	}
	function su(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Du(e, n), r & 4 && pl(5, n);
				break;
			case 1:
				if (Du(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						uf(n, n.return, e);
					}
					else {
						var i = mc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							uf(n, n.return, e);
						}
					}
				}
				r & 64 && hl(n), r & 512 && _l(n, n.return);
				break;
			case 3:
				if (Du(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						ho(e, t);
					} catch (e) {
						uf(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && kl(n);
			case 26:
			case 5:
				Du(e, n), t === null && r & 4 && Cl(n), r & 512 && _l(n, n.return);
				break;
			case 12:
				Du(e, n);
				break;
			case 31:
				Du(e, n), r & 4 && gu(e, n);
				break;
			case 13:
				Du(e, n), r & 4 && _u(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = mf.bind(null, n), sm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Yl, !r) {
					var a = t !== null && t.memoizedState !== null || Xl;
					t = Yl, i = Xl, Yl = r, (Xl = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), ku(e, n, r)) : Du(e, n), Yl = t, Xl = i;
				}
				break;
			case 30:
				Du(e, n), r & 512 && _l(n, n.return);
				break;
			case 7: r & 512 && _l(n, n.return);
			default: Du(e, n);
		}
	}
	function cu(e, t) {
		for (e = e.child; e !== null;) lu(e, t), e = e.sibling;
	}
	function lu(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					uf(e, e.return, t);
				}
				uu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, It = !0;
				} catch (t) {
					uf(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Cp(s, !0) : Cp(e.stateNode, !1);
				} catch (t) {
					uf(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && cu(e, t);
				break;
			default: cu(e, t);
		}
	}
	function uu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						lu(n, r);
						break a;
					case 22:
						n.memoizedState === null && uu(n, r);
						break a;
					default: uu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function du(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, du(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var fu = null, pu = !1;
	function mu(e, t, n) {
		for (n = n.child; n !== null;) hu(e, t, n), n = n.sibling;
	}
	function hu(e, t, n) {
		if (Ue && typeof Ue.onCommitFiberUnmount == "function") try {
			Ue.onCommitFiberUnmount(He, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Xl || vl(n, t), mu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Xl && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Xl || vl(n, t), xl(n);
				var r = fu, i = pu;
				xp(n.type) && (fu = n.stateNode, pu = !1), mu(e, t, n), hm(n.stateNode, n.type, n.memoizedProps), fu = r, pu = i;
				break;
			case 5: Xl || vl(n, t), xl(n);
			case 6:
				if (n.tag === 6 && xl(n), r = fu, i = pu, fu = null, mu(e, t, n), fu = r, pu = i, fu !== null) {
					if (pu) try {
						(fu.nodeType === 9 ? fu.body : fu.nodeName === "HTML" ? fu.ownerDocument.body : fu).removeChild(n.stateNode), It = !0;
					} catch (e) {
						uf(n, t, e);
					}
					else try {
						fu.removeChild(n.stateNode), It = !0;
					} catch (e) {
						uf(n, t, e);
					}
				}
				break;
			case 18:
				fu !== null && (pu ? (e = fu, Sp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Vh(e)) : Sp(fu, n.stateNode));
				break;
			case 4:
				r = fu, i = pu, fu = n.stateNode.containerInfo, pu = !0, mu(e, t, n), fu = r, pu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				ml(2, n, t), Xl || ml(4, n, t), mu(e, t, n);
				break;
			case 1:
				Xl || (vl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && gl(n, t, r)), mu(e, t, n);
				break;
			case 21:
				mu(e, t, n);
				break;
			case 22:
				Xl = (r = Xl) || n.memoizedState !== null, mu(e, t, n), Xl = r;
				break;
			case 30:
				vl(n, t), mu(e, t, n);
				break;
			case 7:
				Xl || vl(n, t), mu(e, t, n);
				break;
			default: mu(e, t, n);
		}
	}
	function gu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Vh(e);
			} catch (e) {
				uf(t, t.return, e);
			}
		}
	}
	function _u(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Vh(e);
		} catch (e) {
			uf(t, t.return, e);
		}
	}
	function vu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new $l()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new $l()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function yu(e, t) {
		var n = vu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = hf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function bu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (xp(l.type)) {
							fu = l.stateNode, pu = !1;
							break a;
						}
						break;
					case 5:
						fu = l.stateNode, pu = !1;
						break a;
					case 3:
					case 4:
						fu = l.stateNode.containerInfo, pu = !0;
						break a;
				}
				l = l.return;
			}
			if (fu === null) throw Error(i(160));
			hu(s, c, o), fu = null, pu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Su(t, e, n), t = t.sibling;
	}
	var xu = null;
	function Su(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				bu(t, e, n), Cu(e), a & 4 && (ml(3, e, e.return), pl(3, e), ml(5, e, e.return));
				break;
			case 1:
				bu(t, e, n), Cu(e), a & 512 && (Xl || r === null || vl(r, r.return)), a & 64 && Yl && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = xu, bu(t, e, n), Cu(e), a & 512 && (Xl || r === null || vl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (Yl) e.stateNode = dp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[yt] || r[ft] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), tp(r, t, n), r[ft] = e, Et(r), t = r;
												break a;
											case "link":
												if (o = Wm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), tp(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Wm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), tp(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[ft] = e, Et(r), t = r;
									}
									e.stateNode = t;
								}
							} else Yl || Gm(o, e.type, e.stateNode);
						} else e.stateNode = zm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && wl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || Xl || t.parentNode.removeChild(t)) : a.count--, n === null ? Yl || Gm(o, e.type, e.stateNode) : zm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				bu(t, e, n), Cu(e), a & 512 && (Xl || r === null || vl(r, r.return)), r !== null && a & 4 && wl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = Zl, Zl = !1, bu(t, e, n), Zl = o, Cu(e), a & 512 && (Xl || r === null || vl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						en(t, ""), It = !0;
					} catch (t) {
						uf(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, wl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (Ql = !0);
				break;
			case 6:
				if (bu(t, e, n), Cu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, It = !0;
					} catch (t) {
						uf(e, e.return, t);
					}
				}
				break;
			case 3:
				if (It = !1, Um = null, o = xu, xu = ym(t.containerInfo), bu(t, e, n), xu = o, Cu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Vh(t.containerInfo);
				} catch (t) {
					uf(e, e.return, t);
				}
				Ql && (Ql = !1, wu(e)), It = !1;
				break;
			case 4:
				a = Zl, Zl = Yl, r = Lt(), o = xu, xu = ym(e.stateNode.containerInfo), bu(t, e, n), Cu(e), xu = o, It && nu && (ru = !0), It = r, Zl = a;
				break;
			case 12:
				bu(t, e, n), Cu(e);
				break;
			case 31:
				bu(t, e, n), Cu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yu(e, t)));
				break;
			case 13:
				bu(t, e, n), Cu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (ud = Pe()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = Yl, l = Xl, u = Zl;
				Yl = c || o, Zl = u || o, Xl = l || s, bu(t, e, n), Xl = l, Zl = u, Yl = c, Cu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || Yl || Xl || (t = s || Xl, n = Yl, r = Xl, Yl = o || Yl, Xl = t, Ou(e, 2), Yl = n, Xl = r), !o && Zl || cu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, yu(e, n))));
				break;
			case 19:
				bu(t, e, n), Cu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yu(e, t)));
				break;
			case 30:
				a & 512 && (Xl || r === null || vl(r, r.return)), a = Lt(), o = nu, s = (n & 335544064) === n, c = e.memoizedProps, nu = s && li(c.default, c.update) !== "none", bu(t, e, n), Cu(e), s && r !== null && It && (e.flags |= 4), nu = o, It = a;
				break;
			case 21: break;
			case 7: a & 512 && (Xl || r === null || vl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: bu(t, e, n), Cu(e);
		}
	}
	function Cu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Tl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Sl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Q(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ol(e, El(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (en(l, ""), n.flags &= -33), Ol(e, El(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Dl(e, El(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				uf(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function wu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			wu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, hh = !0, t.reset(), hh = !1), e = e.sibling;
		}
	}
	function Tu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Eu(t, e), t = t.sibling;
		else Jl(t, !1);
	}
	function Eu(e, t) {
		var n = e.alternate;
		if (n === null) Bl(e, !1);
		else switch (e.tag) {
			case 3:
				if (iu = tu = !1, Pl(), Tu(t, e), !tu && !ru) {
					if (e = Nl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Tp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), iu = !0;
				}
				Nl = null;
				break;
			case 5:
				Tu(t, e);
				break;
			case 4:
				r = tu, tu = !1, Tu(t, e), tu && (ru = !0), tu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Tu(t, e) : Bl(e, !1));
				break;
			case 30:
				r = tu, i = Pl(), tu = !1, Tu(t, e), tu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = si(a, o), o = si(n.memoizedProps, o);
				var s = li(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Fl = 0, t = ql(e, n, t, o, s, a, !0), Fl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (kd(e, e.memoizedProps.onUpdate), Nl = i) : i !== null && (i.push.apply(i, Nl), Nl = i), tu = e.flags & 32 ? !0 : r;
				break;
			default: Tu(t, e);
		}
	}
	function Du(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) su(e, t.alternate, t), t = t.sibling;
	}
	function Ou(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					ml(4, n, n.return), Ou(n, r);
					break;
				case 1:
					vl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && gl(n, n.return, i), Ou(n, r);
					break;
				case 27: r & 2 && hm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					vl(n, n.return), n.tag !== 5 && n.tag !== 27 || xl(n), Ou(n, r);
					break;
				case 6:
					xl(n);
					break;
				case 26:
					vl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Xl || i.parentNode.removeChild(i), Ou(n, r);
					break;
				case 22:
					n.memoizedState === null && Ou(n, r);
					break;
				case 30:
					vl(n, n.return), Ou(n, r);
					break;
				case 7: vl(n, n.return);
				default: Ou(n, r);
			}
			e = e.sibling;
		}
	}
	function ku(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					ku(i, a, n), pl(4, a);
					break;
				case 1:
					if (ku(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						uf(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) mo(l[i], c);
						} catch (e) {
							uf(r, r.return, e);
						}
					}
					s && o & 64 && hl(a), _l(a, a.return);
					break;
				case 27: n & 2 && kl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || bl(a), ku(i, a, n), s && r === null && o & 4 && Cl(a), _l(a, a.return);
					break;
				case 6:
					bl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || Yl || Gm(ym(c.ownerDocument), a.type, c), ku(i, a, n), s && r === null && o & 4 && Cl(a), _l(a, a.return);
					break;
				case 12:
					ku(i, a, n);
					break;
				case 31:
					ku(i, a, n), s && o & 4 && gu(i, a);
					break;
				case 13:
					ku(i, a, n), s && o & 4 && _u(i, a);
					break;
				case 22:
					a.memoizedState === null && ku(i, a, n), _l(a, a.return);
					break;
				case 30:
					ku(i, a, n), _l(a, a.return);
					break;
				case 7: _l(a, a.return);
				default: ku(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Au(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ca(n));
	}
	function ju(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ca(e));
	}
	function Mu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Nu(e, t, n, r), t = t.sibling;
		else i && Kl(t);
	}
	function Nu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && Gl(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Mu(e, t, n, r), a & 2048 && pl(9, t);
				break;
			case 1:
				Mu(e, t, n, r);
				break;
			case 3:
				Mu(e, t, n, r), i && iu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ca(a)));
				break;
			case 12:
				if (a & 2048) {
					Mu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						uf(t, t.return, e);
					}
				} else Mu(e, t, n, r);
				break;
			case 31:
				Mu(e, t, n, r);
				break;
			case 13:
				Mu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Gl(t), o._visibility & 2 ? Mu(e, t, n, r) : (o._visibility |= 2, Pu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Gl(s), o._visibility & 2 ? Mu(e, t, n, r) : Fu(e, t)), a & 2048 && Au(s, t);
				break;
			case 24:
				Mu(e, t, n, r), a & 2048 && ju(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Rl(a.child, !0), Rl(t.child, !0))), Mu(e, t, n, r);
				break;
			default: Mu(e, t, n, r);
		}
	}
	function Pu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Pu(a, o, s, c, i), pl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Pu(a, o, s, c, i)) : u._visibility & 2 ? Pu(a, o, s, c, i) : Fu(a, o), i && l & 2048 && Au(o.alternate, o);
					break;
				case 24:
					Pu(a, o, s, c, i), i && l & 2048 && ju(o.alternate, o);
					break;
				default: Pu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Fu(n, r), i & 2048 && Au(r.alternate, r);
					break;
				case 24:
					Fu(n, r), i & 2048 && ju(r.alternate, r);
					break;
				default: Fu(n, r);
			}
			t = t.sibling;
		}
	}
	var Iu = 8192;
	function Lu(e, t, n) {
		if (e.subtreeFlags & Iu) for (e = e.child; e !== null;) Ru(e, t, n), e = e.sibling;
	}
	function Ru(e, t, n) {
		switch (e.tag) {
			case 26:
				Lu(e, t, n), e.flags & Iu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Xm(n, e)) : Zm(n, xu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Lu(e, t, n), e.flags & Iu && (e = e.stateNode, (t & 335544128) === t && Xm(n, e));
				break;
			case 3:
			case 4:
				var r = xu;
				xu = ym(e.stateNode.containerInfo), Lu(e, t, n), xu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Iu, Iu = 16777216, Lu(e, t, n), Iu = r) : Lu(e, t, n));
				break;
			case 30:
				if ((e.flags & Iu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, jl === null && (jl = /* @__PURE__ */ new Map()), jl.set(r, i);
				}
				Lu(e, t, n);
				break;
			default: Lu(e, t, n);
		}
	}
	function zu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Bu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				eu = r, Uu(r, e);
			}
			zu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Vu(e), e = e.sibling;
	}
	function Vu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e), e.flags & 2048 && ml(9, e, e.return);
				break;
			case 3:
				Bu(e);
				break;
			case 12:
				Bu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Hu(e)) : Bu(e);
				break;
			default: Bu(e);
		}
	}
	function Hu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				eu = r, Uu(r, e);
			}
			zu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					ml(8, t, t.return), Hu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Hu(t));
					break;
				default: Hu(t);
			}
			e = e.sibling;
		}
	}
	function Uu(e, t) {
		for (; eu !== null;) {
			var n = eu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					ml(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ca(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, eu = r;
			else a: for (n = e; eu !== null;) {
				r = eu;
				var i = r.sibling, a = r.return;
				if (du(r), r === n) {
					eu = null;
					break a;
				}
				if (i !== null) {
					i.return = a, eu = i;
					break a;
				}
				eu = a;
			}
		}
	}
	var Wu = {
		getCacheForType: function(e) {
			var t = ha(xa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ha(xa).controller.signal;
		}
	}, Gu = typeof WeakMap == "function" ? WeakMap : Map, Ku = 0, $ = null, qu = null, Ju = 0, Yu = 0, Xu = null, Zu = !1, Qu = !1, $u = !1, ed = 0, td = 0, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = null, cd = null, ld = !1, ud = 0, dd = 0, fd = Infinity, pd = null, md = null, hd = 0, gd = null, _d = null, vd = 0, yd = 0, bd = null, xd = null, Sd = null, Cd = null, wd = null, Td = 0, Ed = null;
	function Dd() {
		return Ku & 2 && Ju !== 0 ? Ju & -Ju : B.T === null ? lt() : jf();
	}
	function Od() {
		if (ad === 0) {
			if (!(Ju & 536870912) || Y) {
				var e = G;
				G <<= 1, !(G & 3932160) && (G = 262144), ad = e;
			} else ad = 536870912;
		}
		return e = xo.current, e !== null && (e.flags |= 32), ad;
	}
	function kd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Np(si(e.memoizedProps, n))), Cd === null && (Cd = []), Cd.push(t.bind(null, r));
		}
	}
	function Ad(e, t, n) {
		(e === $ && (Yu === 2 || Yu === 9) || e.cancelPendingCommit !== null) && (Ld(e, 0), Pd(e, Ju, ad, !1)), rt(e, n), Ku & 2 && e === $ || (e === $ && (!(Ku & 2) && (rd |= n), td === 4 && Pd(e, Ju, ad, !1)), Cf(e));
	}
	function jd(e, t, n) {
		if (Ku & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || Qe(e, t), a = r ? Gd(e, t) : Ud(e, t, !0), o = r;
		do {
			if (a === 0) {
				Qu && !r && Pd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Nd(n)) a = Ud(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = sd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Ld(c, s).flags |= 256), s = Ud(c, s, !1), s !== 2 && s !== 6) {
								if ($u && !l) {
									c.errorRecoveryDisabledLanes |= o, rd |= o, a = 4;
									break a;
								}
								o = cd, cd = a, o !== null && (cd === null ? cd = o : cd.push.apply(cd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Ld(e, 0), Pd(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Pd(r, t, ad, !Zu);
							break a;
						case 2:
							cd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = ud + 300 - Pe(), 10 < a)) {
						if (Pd(r, t, ad, !Zu), Ze(r, 0, !0) !== 0) break a;
						vd = t, r.timeoutHandle = hp(Md.bind(null, r, n, cd, pd, ld, t, ad, rd, od, Zu, o, "Throttled", -0, 0), a);
						break a;
					}
					Md(r, n, cd, pd, ld, t, ad, rd, od, Zu, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Cf(e);
	}
	function Md(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: cn
		}, jl = null, Ru(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = th.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? ud - Pe() : (a & 4194048) === a ? dd - Pe() : 0, m = $m(d, m), m !== null) ? (vd = a, e.cancelPendingCommit = m(Qd.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Pd(e, a, o, !l)) : Qd(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Nd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Ar(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Pd(e, t, n, r) {
		t = $e(e, t), t &= ~id, t &= ~rd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - W(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && at(e, n, t);
	}
	function Fd() {
		return Ku & 6 ? !0 : (wf(0, !1), !1);
	}
	function Id() {
		if (qu !== null) {
			if (Yu === 0) var e = qu.return;
			else e = qu, sa = oa = null, Zo(e), Ya = null, Xa = 0, e = qu;
			for (; e !== null;) fl(e.alternate, e), e = e.return;
			qu = null;
		}
	}
	function Ld(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, gp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), vd = 0, Id(), $ = e, qu = n = wi(e.current, null), Ju = t, Yu = 0, Xu = null, Zu = !1, Qu = Qe(e, t), $u = !1, od = ad = id = rd = nd = td = 0, cd = sd = null, ld = !1, ed = $e(e, t), mi(), n;
	}
	function Rd(e, t) {
		No = null, B.H = sc, t === za || t === Va ? (t = qa(), Yu = 3) : t === Ba ? (t = qa(), Yu = 4) : Yu = t === Cc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Xu = t, qu === null && (td = 1, _c(e, Mi(t, e.current)));
	}
	function zd() {
		var e = xo.current;
		return e === null ? !0 : (Ju & 4194048) === Ju ? So === null : (Ju & 62914560) === Ju || Ju & 536870912 ? e === So : !1;
	}
	function Bd() {
		var e = B.H;
		return B.H = sc, e === null ? sc : e;
	}
	function Vd() {
		var e = B.A;
		return B.A = Wu, e;
	}
	function Hd() {
		td = 4, Zu || (Ju & 4194048) !== Ju && xo.current !== null || (Qu = !0), !(nd & 134217727) && !(rd & 134217727) || $ === null || Pd($, Ju, ad, !1);
	}
	function Ud(e, t, n) {
		var r = Ku;
		Ku |= 2;
		var i = Bd(), a = Vd();
		($ !== e || Ju !== t) && (pd = null, Ld(e, t)), t = !1;
		var o = td;
		a: do
			try {
				if (Yu !== 0 && qu !== null) {
					var s = qu, c = Xu;
					switch (Yu) {
						case 8:
							Id(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							xo.current === null && (t = !0);
							var l = Yu;
							if (Yu = 0, Xu = null, Yd(e, s, c, l), n && Qu) {
								o = 0;
								break a;
							}
							break;
						default: l = Yu, Yu = 0, Xu = null, Yd(e, s, c, l);
					}
				}
				Wd(), o = td;
				break;
			} catch (t) {
				Rd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, sa = oa = null, Ku = r, B.H = i, B.A = a, qu === null && ($ = null, Ju = 0, mi()), o;
	}
	function Wd() {
		for (; qu !== null;) qd(qu);
	}
	function Gd(e, t) {
		var n = Ku;
		Ku |= 2;
		var r = Bd(), a = Vd();
		$ !== e || Ju !== t ? (pd = null, fd = Pe() + 500, Ld(e, t)) : Qu = Qe(e, t);
		a: do
			try {
				if (Yu !== 0 && qu !== null) {
					t = qu;
					var o = Xu;
					b: switch (Yu) {
						case 1:
							Yu = 0, Xu = null, Yd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Ua(o)) {
								Yu = 0, Xu = null, Jd(t);
								break;
							}
							t = function() {
								Yu !== 2 && Yu !== 9 || $ !== e || (Yu = 7), Cf(e);
							}, o.then(t, t);
							break a;
						case 3:
							Yu = 7;
							break a;
						case 4:
							Yu = 5;
							break a;
						case 7:
							Ua(o) ? (Yu = 0, Xu = null, Jd(t)) : (Yu = 0, Xu = null, Yd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (qu.tag) {
								case 26: s = qu.memoizedState;
								case 5:
								case 27:
									var c = qu;
									if (s ? Jm(s) : c.stateNode.complete) {
										Yu = 0, Xu = null;
										var l = c.sibling;
										if (l !== null) qu = l;
										else {
											var u = c.return;
											u === null ? qu = null : (qu = u, Xd(u));
										}
										break b;
									}
							}
							Yu = 0, Xu = null, Yd(e, t, o, 5);
							break;
						case 6:
							Yu = 0, Xu = null, Yd(e, t, o, 6);
							break;
						case 8:
							Id(), td = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Kd();
				break;
			} catch (t) {
				Rd(e, t);
			}
		while (1);
		return sa = oa = null, B.H = r, B.A = a, Ku = n, qu === null ? ($ = null, Ju = 0, mi(), td) : 0;
	}
	function Kd() {
		for (; qu !== null && !Me();) qd(qu);
	}
	function qd(e) {
		var t = rl(e.alternate, e, ed);
		e.memoizedProps = e.pendingProps, t === null ? Xd(e) : qu = t;
	}
	function Jd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Lc(n, t, t.pendingProps, t.type, void 0, Ju);
				break;
			case 11:
				t = Lc(n, t, t.pendingProps, t.type.render, t.ref, Ju);
				break;
			case 5:
				Zo(t);
				var r = t;
				r === qi && (Y ? (ea(r), r.tag === 5 && r.stateNode != null && (Ji = r.stateNode)) : (ea(r), Y = !0));
			default: fl(n, t), t = qu = Ti(t, ed), t = rl(n, t, ed);
		}
		e.memoizedProps = e.pendingProps, t === null ? Xd(e) : qu = t;
	}
	function Yd(e, t, n, r) {
		sa = oa = null, Zo(t), Ya = null, Xa = 0;
		var i = t.return;
		try {
			if (Sc(e, i, t, n, Ju)) {
				td = 1, _c(e, Mi(n, e.current)), qu = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw qu = i, t;
			td = 1, _c(e, Mi(n, e.current)), qu = null;
			return;
		}
		t.flags & 32768 ? (Y || r === 1 ? e = !0 : Qu || Ju & 536870912 ? e = !1 : (Zu = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = xo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Zd(t, e)) : Xd(t);
	}
	function Xd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Zd(t, Zu);
				return;
			}
			e = t.return;
			var n = ul(t.alternate, t, ed);
			if (n !== null) {
				qu = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				qu = t;
				return;
			}
			qu = t = e;
		} while (t !== null);
		td === 0 && (td = 5);
	}
	function Zd(e, t) {
		do {
			var n = dl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, qu = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				qu = e;
				return;
			}
			qu = e = n;
		} while (e !== null);
		td = 6, qu = null;
	}
	function Qd(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			sf();
		while (hd !== 0);
		if (Ku & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === $ && (qu = $ = null, Ju = 0), _d = t, gd = e, vd = n, bd = a, xd = r, $d(e, t, n, s, c, l, f);
		}
	}
	function $d(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (yd = s, s |= pi, it(e, n, s, r, i, a), Cd = null, (n & 335544064) === n ? (wd = Ea(e), r = 10262) : (wd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, gf(Re, function() {
			return cf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Al = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = B.T, B.T = null, i = V.p, V.p = 2, a = Ku, Ku |= 4;
			try {
				au(e, t, n);
			} finally {
				Ku = a, V.p = i, B.T = r;
			}
		}
		hd = 1, Al ? Sd = jp(o, e.containerInfo, wd, nf, rf, tf, af, cf, ef, null, null) : (nf(), rf(), af());
	}
	function ef(e) {
		if (hd !== 0) {
			var t = gd.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function tf() {
		hd === 3 && (hd = 0, Eu(_d, gd), hd = 4);
	}
	function nf() {
		if (hd === 1) {
			hd = 0;
			var e = gd, t = _d, n = vd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = B.T, B.T = null;
				var i = V.p;
				V.p = 2;
				var a = Ku;
				Ku |= 4;
				try {
					nu = ru = !1, Su(t, e, n), n = sp;
					var o = Ir(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Fr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Lr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Pr(s, h), v = Pr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					hh = !!op, sp = op = null;
				} finally {
					Ku = a, V.p = i, B.T = r;
				}
			}
			e.current = t, hd = 2;
		}
	}
	function rf() {
		if (hd === 2) {
			hd = 0;
			var e = gd, t = _d, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = B.T, B.T = null;
				var r = V.p;
				V.p = 2;
				var i = Ku;
				Ku |= 4;
				try {
					su(e, t.alternate, t);
				} finally {
					Ku = i, V.p = r, B.T = n;
				}
			}
			hd = 3;
		}
	}
	function af() {
		if (hd === 4 || hd === 3) {
			hd = 0;
			var e = Sd;
			Sd = null, Ne();
			var t = gd, n = _d, r = vd, i = xd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? hd = 5 : (hd = 0, _d = gd = null, of(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (md = null), ct(r), n = n.stateNode, Ue && typeof Ue.onCommitFiberRoot == "function") try {
				Ue.onCommitFiberRoot(He, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = B.T, a = V.p, V.p = 2, B.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					B.T = n, V.p = a;
				}
			}
			if (i = Cd, o = wd, wd = null, i !== null && (Cd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			vd & 3 && sf(), Cf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ed ? Td++ : (Td = 0, Ed = t) : (Td = 0, Ed = null), wf(0, !1);
		}
	}
	function of(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ca(t)));
	}
	function sf() {
		return Sd !== null && (Sd.skipTransition(), Sd = null), nf(), rf(), af(), cf();
	}
	function cf() {
		if (hd !== 5) return !1;
		var e = gd, t = yd;
		yd = 0;
		var n = ct(vd), r = B.T, a = V.p;
		try {
			V.p = 32 > n ? 32 : n, B.T = null, n = bd, bd = null;
			var o = gd, s = vd;
			if (hd = 0, _d = gd = null, vd = 0, Ku & 6) throw Error(i(331));
			var c = Ku;
			if (Ku |= 4, Vu(o.current), Nu(o, o.current, s, n), Ku = c, wf(0, !1), Ue && typeof Ue.onPostCommitFiberRoot == "function") try {
				Ue.onPostCommitFiberRoot(He, o);
			} catch {}
			return !0;
		} finally {
			V.p = a, B.T = r, of(e, t);
		}
	}
	function lf(e, t, n) {
		t = Mi(n, t), t = yc(e.stateNode, t, 2), e = so(e, t, 2), e !== null && (rt(e, 2), Cf(e));
	}
	function uf(e, t, n) {
		if (e.tag === 3) lf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				lf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (md === null || !md.has(r))) {
					e = Mi(n, e), n = bc(2), r = so(t, n, 2), r !== null && (xc(n, r, t, e), rt(r, 2), Cf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function df(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Gu();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || ($u = !0, i.add(n), e = ff.bind(null, e, t, n), t.then(e, e));
	}
	function ff(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, $ === e && (Ju & n) === n && (td === 4 || td === 3 && (Ju & 62914560) === Ju && 300 > Pe() - ud ? Ku & 2 ? id |= n : Ld(e, 0) : id |= n, od === Ju && (od = 0)), Cf(e);
	}
	function pf(e, t) {
		t === 0 && (t = tt()), e = _i(e, t), e !== null && (rt(e, t), Cf(e));
	}
	function mf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), pf(e, n);
	}
	function hf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), pf(e, n);
	}
	function gf(e, t) {
		return Ae(e, t);
	}
	var _f = null, vf = null, yf = !1, bf = !1, xf = !1, Sf = 0;
	function Cf(e) {
		e !== vf && e.next === null && (vf === null ? _f = vf = e : vf = vf.next = e), bf = !0, yf || (yf = !0, Af());
	}
	function wf(e, t) {
		if (!xf && bf) {
			xf = !0;
			do
				for (var n = !1, r = _f; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - W(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, kf(r, a));
						} else a = Ju, a = Ze(r, r === $ ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Qe(r, a) || (n = !0, kf(r, a));
					}
					r = r.next;
				}
			while (n);
			xf = !1;
		}
	}
	function Tf() {
		Ef();
	}
	function Ef() {
		bf = yf = !1;
		var e = 0;
		Sf !== 0 && mp() && (e = Sf);
		for (var t = Pe(), n = null, r = _f; r !== null;) {
			var i = r.next, a = Df(r, t);
			a === 0 ? (r.next = null, n === null ? _f = i : n.next = i, i === null && (vf = n)) : (n = r, (e !== 0 || a & 3) && (bf = !0)), r = i;
		}
		hd !== 0 && hd !== 5 || wf(e, !1), Sf !== 0 && (Sf = 0);
	}
	function Df(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - W(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = et(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = $, n = Ju, n = Ze(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Yu === 2 || Yu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && je(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Qe(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && je(r), ct(n)) {
				case 2:
				case 8:
					n = Le;
					break;
				case 32:
					n = Re;
					break;
				case 268435456:
					n = ze;
					break;
				default: n = Re;
			}
			return r = Of.bind(null, e), n = Ae(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && je(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Of(e, t) {
		if (hd !== 0 && hd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (sf() && e.callbackNode !== n) return null;
		var r = Ju;
		return r = Ze(e, e === $ ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (jd(e, r, t), Df(e, Pe()), e.callbackNode != null && e.callbackNode === n ? Of.bind(null, e) : null);
	}
	function kf(e, t) {
		if (sf()) return null;
		jd(e, t, !0);
	}
	function Af() {
		yp(function() {
			Ku & 6 ? Ae(Ie, Tf) : Ef();
		});
	}
	function jf() {
		if (Sf === 0) {
			var e = ka;
			e === 0 && (e = Je, Je <<= 1, !(Je & 261888) && (Je = 256)), Sf = e;
		}
		return Sf;
	}
	function Mf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : q(e);
	}
	function Nf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Mf((i[pt] || null).action), o = r.submitter;
			o && (t = (t = o[pt] || null) ? Mf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new On("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Sf !== 0) {
								var e = new FormData(i, o);
								qs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), qs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Pf = 0; Pf < ri.length; Pf++) {
		var Ff = ri[Pf];
		ai(Ff.toLowerCase(), "on" + (Ff[0].toUpperCase() + Ff.slice(1)));
	}
	ai(Yr, "onAnimationEnd"), ai(Xr, "onAnimationIteration"), ai(Zr, "onAnimationStart"), ai("dblclick", "onDoubleClick"), ai("focusin", "onFocus"), ai("focusout", "onBlur"), ai(Qr, "onTransitionRun"), ai($r, "onTransitionStart"), ai(ei, "onTransitionCancel"), ai(ti, "onTransitionEnd"), jt("onMouseEnter", ["mouseout", "mouseover"]), jt("onMouseLeave", ["mouseout", "mouseover"]), jt("onPointerEnter", ["pointerout", "pointerover"]), jt("onPointerLeave", ["pointerout", "pointerover"]), At("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), At("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), At("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), At("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), At("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), At("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var If = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Lf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(If));
	function Rf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ui(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ui(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function zf(e, t) {
		var n = t[ht];
		n === void 0 && (n = t[ht] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Uf(t, e, 2, !1), n.add(r));
	}
	function Bf(e, t, n) {
		var r = 0;
		t && (r |= 4), Uf(n, e, r, t);
	}
	var Vf = "_reactListening" + Math.random().toString(36).slice(2);
	function Hf(e) {
		if (!e[Vf]) {
			e[Vf] = !0, Ot.forEach(function(t) {
				t !== "selectionchange" && (Lf.has(t) || Bf(t, !1, e), Bf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Vf] || (t[Vf] = !0, Bf("selectionchange", !1, t));
		}
	}
	function Uf(e, t, n, r) {
		switch (Sh(t)) {
			case 2:
				var i = gh;
				break;
			case 8:
				i = _h;
				break;
			default: i = vh;
		}
		n = i.bind(null, t, n, e), i = void 0, !_n || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Wf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = St(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		mn(function() {
			var r = a, i = ln(n), s = [];
			a: {
				var c = ni.get(e);
				if (c !== void 0) {
					var l = On, u = e;
					switch (e) {
						case "keypress": if (Cn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Kn;
							break;
						case "focusin":
							u = "focus", l = Ln;
							break;
						case "focusout":
							u = "blur", l = Ln;
							break;
						case "beforeblur":
						case "afterblur":
							l = Ln;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Fn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = In;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Yn;
							break;
						case Yr:
						case Xr:
						case Zr:
							l = Rn;
							break;
						case ti:
							l = Xn;
							break;
						case "scroll":
						case "scrollend":
							l = An;
							break;
						case "wheel":
							l = Zn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = zn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = qn;
							break;
						case "submit":
							l = Jn;
							break;
						case "toggle":
						case "beforetoggle": l = Qn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = hn(m, p), g != null && d.push(Gf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== J && (u = n.relatedTarget || n.fromElement) && (St(u) || u[mt])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? St(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Fn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = qn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : wt(c), h = l == null ? u : wt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, St(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? C(c, l, qf) : null, c !== null && Jf(s, u, c, d, !1), l !== null && f !== null && Jf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? wt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = vr;
					else if (fr(c)) {
						if (yr) _ = Or;
						else {
							_ = Er;
							var v = Tr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && an(r.elementType) && (_ = vr) : _ = Dr;
					if (_ &&= _(e, r)) {
						pr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? wt(r) : window, e) {
					case "focusin":
						(fr(v) || v.contentEditable === "true") && (zr = v, Br = r, Vr = null);
						break;
					case "focusout":
						Vr = Br = zr = null;
						break;
					case "mousedown":
						Hr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Hr = !1, Ur(s, n, i);
						break;
					case "selectionchange": if (Rr) break;
					case "keydown":
					case "keyup": Ur(s, n, i);
				}
				var y;
				if (er) b: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break b;
						case "compositionend":
							b = "onCompositionEnd";
							break b;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break b;
					}
					b = void 0;
				}
				else cr ? or(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (rr && n.locale !== "ko" && (cr || b !== "onCompositionStart" ? b === "onCompositionEnd" && cr && (y = Sn()) : (yn = i, bn = "value" in yn ? yn.value : yn.textContent, cr = !0)), v = Kf(r, b), 0 < v.length && (b = new Bn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = sr(n), y !== null && (b.data = y)))), (y = nr ? lr(e, n) : ur(e, n)) && (b = Kf(r, "onBeforeInput"), 0 < b.length && (v = new Bn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Nf(s, e, r, n, i);
			}
			Rf(s, t);
		});
	}
	function Gf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Kf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = hn(e, n), i != null && r.unshift(Gf(e, i, a)), i = hn(e, t), i != null && r.push(Gf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function qf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Jf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = hn(n, a), l != null && o.unshift(Gf(n, l, c))) : i || (l = hn(n, a), l != null && o.push(Gf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Yf = /\r\n?/g, Xf = /\u0000|\uFFFD/g;
	function Zf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Yf, "\n").replace(Xf, "");
	}
	function Qf(e, t) {
		return t = Zf(t), Zf(e) === t;
	}
	function $f(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || en(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && en(e, "" + r);
				else return;
				break;
			case "className":
				zt(e, "class", r);
				break;
			case "tabIndex":
				zt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				zt(e, n, r);
				break;
			case "style":
				rn(e, r, o);
				return;
			case "data": if (t !== "object") {
				zt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = q(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $f(e, t, "name", a.name, a, null), $f(e, t, "formEncType", a.formEncType, a, null), $f(e, t, "formMethod", a.formMethod, a, null), $f(e, t, "formTarget", a.formTarget, a, null)) : ($f(e, t, "encType", a.encType, a, null), $f(e, t, "method", a.method, a, null), $f(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = q(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = cn);
				return;
			case "onScroll":
				r != null && zf("scroll", e);
				return;
			case "onScrollEnd":
				r != null && zf("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = q(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				zf("beforetoggle", e), zf("toggle", e), Rt(e, "popover", r);
				break;
			case "xlinkActuate":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Bt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Bt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Bt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Rt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = on.get(n) || n, Rt(e, n, r);
			else return;
		}
		It = !0;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				rn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") en(e, r);
				else if (typeof r == "number" || typeof r == "bigint") en(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && zf("scroll", e);
				return;
			case "onScrollEnd":
				r != null && zf("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = cn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!kt.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[pt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					It = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Rt(e, n, r);
				}
				return;
		}
		It = !0;
	}
	function tp(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				zf("error", e), zf("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $f(e, t, o, s, n, null);
					}
				}
				a && $f(e, t, "srcSet", n.srcSet, n, null), r && $f(e, t, "src", n.src, n, null);
				return;
			case "input":
				zf("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $f(e, t, r, d, n, null);
					}
				}
				Yt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in zf("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $f(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Zt(e, !!r, n, !0) : Zt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in zf("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $f(e, t, s, c, n, null);
				}
				$t(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: $f(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				zf("beforetoggle", e), zf("toggle", e), zf("cancel", e), zf("close", e);
				break;
			case "iframe":
			case "object":
				zf("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < If.length; r++) zf(If[r], e);
				break;
			case "image":
				zf("error", e), zf("load", e);
				break;
			case "details":
				zf("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": zf("error", e), zf("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $f(e, t, u, r, n, null);
				}
				return;
			default: if (an(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && ep(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $f(e, t, c, r, n, null));
	}
	var np = {};
	function rp(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $f(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (It = !0), o = m;
							break;
						case "name":
							m !== f && (It = !0), a = m;
							break;
						case "checked":
							m !== f && (It = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (It = !0), d = m;
							break;
						case "value":
							m !== f && (It = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (It = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $f(e, t, p, m, r, f);
					}
				}
				Jt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $f(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (It = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (It = !0), c = o;
						break;
					case "multiple": o !== l && (It = !0), s = o;
					default: o !== l && $f(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Zt(e, !!n, n ? [] : "", !1) : Zt(e, !!n, t, !0)) : Zt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: $f(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (It = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (It = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $f(e, t, s, a, r, o);
				}
				Qt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: $f(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (It = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: $f(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $f(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $f(e, t, u, p, r, m);
				}
				return;
			default: if (an(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && ep(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || ep(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $f(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $f(e, t, f, p, r, m);
	}
	function ip(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function ap() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ip(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ip(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var op = null, sp = null;
	function cp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function lp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function up(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function dp(e, t, n, r) {
		return n = cp(n).createElement(e), n[ft] = r, n[pt] = t, tp(n, e, t), Et(n), n;
	}
	function fp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var pp = null;
	function mp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== pp && (pp = e, !0) : (pp = null, !1);
	}
	var hp = typeof setTimeout == "function" ? setTimeout : void 0, gp = typeof clearTimeout == "function" ? clearTimeout : void 0, _p = typeof Promise == "function" ? Promise : void 0, vp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : hp, yp = typeof queueMicrotask == "function" ? queueMicrotask : _p === void 0 ? hp : function(e) {
		return _p.resolve(null).then(e).catch(bp);
	};
	function bp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function xp(e) {
		return e === "head";
	}
	function Sp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Vh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") gm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, gm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[yt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && gm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Vh(t);
	}
	function Cp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function wp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Tp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Ep(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Dp(e) {
		return Ep(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Op(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Ep(t, n, e);
	}
	function kp(e) {
		return e.documentElement.clientHeight;
	}
	function Ap(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function jp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (kp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Ym(f), u > Qm) {
									s.length = o;
									break;
								}
								f = new Promise(Ap.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Mp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Mp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Mp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Mp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Np(e) {
		return {
			name: e,
			group: new Mp("group", e),
			imagePair: new Mp("image-pair", e),
			old: new Mp("old", e),
			new: new Mp("new", e)
		};
	}
	function Pp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Pp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (zp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Lp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, Fp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Fp(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	Pp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = zp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Lp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Ip, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Ip(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
	}
	function Lp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Rp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function zp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Rp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Rp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Pp.prototype.dispatchEvent = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Lp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Lp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Pp.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, Bp, e, void 0, void 0);
	};
	function Bp(e, t) {
		return e.tag !== 6 && (e = _(e), fm(e, t));
	}
	Pp.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Vp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Bp(t[n], e); n--);
	};
	function Vp(e, t) {
		return t.push(e), !1;
	}
	Pp.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = _(e), e = cp(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Hp, e, void 0, void 0));
	};
	function Hp(e, t) {
		return e.tag !== 6 && (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Pp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Up, e, void 0, void 0);
	};
	function Up(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	Pp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
			for (var n = t = 0; n < Gp.length; n++) {
				var r = Gp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Gp[t++] = r;
			}
			Gp.length = t;
		}
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
	}
	var Gp = [], Kp = !1;
	function qp(e, t, n) {
		Gp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Kp || (Kp = !0, pm(function() {
			Kp = !1;
			var e = Gp;
			Gp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Pp.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Jp, e, void 0, void 0), e;
	};
	function Jp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Pp.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, Pp.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Vp, n, void 0, void 0);
		var r = _(t);
		if (n.length === 0) {
			if (n = r, m(this._fragmentFiber)) {
				a: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break a;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = h(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = _(n[0]), i = _(n[n.length - 1]);
		var a = m(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Yp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Yp(e, t, n, r, i) {
		var a = St(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) a: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break a;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			a: {
				for (a = t, t = p(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break a;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = C(n, a, S), t === null ? t = !1 : (f(t, !0, b, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = C(r, a, S), t === null ? t = !1 : (f(t, !0, x, a, r), a = v, y = v = null, t = a !== null)), t) : !1;
	}
	function Xp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Pp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Vp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = _(r), Xp(e, n);
				return;
			}
			if (r = _(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = _(a), Xp(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Zp(e, t) {
		return e = _(e), Qp(e, t), !1;
	}
	function Qp(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function $p(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Lp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Gp.length; i++) {
				var a = Gp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Gp[r++] = a);
			}
			Gp.length = r, n.observe(e);
		}), Qp(e, t));
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Lp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? qp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function tm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					tm(n), xt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function nm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[yt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function rm(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cm(e.nextSibling), e === null)) return null;
		return e;
	}
	function im(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function om(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lm = null;
	function um(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function dm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function fm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function pm(e) {
		vp(function() {
			vp(function(t) {
				return e(t);
			});
		});
	}
	function mm(e, t, n) {
		switch (t = cp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function hm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $f(e, t, r, null, np, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === cn && (e.onclick = null), xt(e);
	}
	function gm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		xt(e);
	}
	var _m = /* @__PURE__ */ new Map(), vm = /* @__PURE__ */ new Set();
	function ym(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var bm = V.d;
	V.d = {
		f: xm,
		r: Sm,
		D: Tm,
		C: Em,
		L: Dm,
		m: Om,
		X: Am,
		S: km,
		M: jm
	};
	function xm() {
		var e = bm.f(), t = Fd();
		return e || t;
	}
	function Sm(e) {
		var t = Ct(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ys(t) : bm.r(e);
	}
	var Cm = typeof document > "u" ? null : document;
	function wm(e, t, n) {
		var r = Cm;
		if (r && typeof t == "string" && t) {
			var i = qt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), vm.has(i) || (vm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), tp(t, "link", e), Et(t), r.head.appendChild(t)));
		}
	}
	function Tm(e) {
		bm.D(e), wm("dns-prefetch", e, null);
	}
	function Em(e, t) {
		bm.C(e, t), wm("preconnect", e, t);
	}
	function Dm(e, t, n) {
		bm.L(e, t, n);
		var r = Cm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + qt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + qt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + qt(n.imageSizes) + "\"]")) : i += "[href=\"" + qt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Nm(e);
					break;
				case "script": a = Lm(e);
			}
			if (!(_m.has(a) || (e = w({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), _m.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Pm(a)) || t === "script" && r.querySelector(Rm(a))))) {
				var o = r.createElement("link");
				tp(o, "link", e), t === "style" && (o[bt] = !0, o.onload = o.onerror = function() {
					Dt(o);
				}), Et(o), r.head.appendChild(o);
			}
		}
	}
	function Om(e, t) {
		bm.m(e, t);
		var n = Cm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + qt(r) + "\"][href=\"" + qt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Lm(e);
			}
			if (!_m.has(a) && (e = w({
				rel: "modulepreload",
				href: e
			}, t), _m.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Rm(a))) return;
				}
				r = n.createElement("link"), tp(r, "link", e), Et(r), n.head.appendChild(r);
			}
		}
	}
	function km(e, t, n) {
		bm.S(e, t, n);
		var r = Cm;
		if (r && e) {
			var i = Tt(r).hoistableStyles, a = Nm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Pm(a))) s.loading = 5;
				else {
					e = w({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = _m.get(a)) && Vm(e, n);
					var c = o = r.createElement("link");
					Et(c), tp(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Bm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Am(e, t) {
		bm.X(e, t);
		var n = Cm;
		if (n && e) {
			var r = Tt(n).hoistableScripts, i = Lm(e), a = r.get(i);
			a || (a = n.querySelector(Rm(i)), a || (e = w({
				src: e,
				async: !0
			}, t), (t = _m.get(i)) && Hm(e, t), a = n.createElement("script"), Et(a), tp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function jm(e, t) {
		bm.M(e, t);
		var n = Cm;
		if (n && e) {
			var r = Tt(n).hoistableScripts, i = Lm(e), a = r.get(i);
			a || (a = n.querySelector(Rm(i)), a || (e = w({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = _m.get(i)) && Hm(e, t), a = n.createElement("script"), Et(a), tp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t, n, r) {
		var a = (a = ge.current) ? ym(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Nm(n.href), t = Tt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Nm(n.href);
					var o = Tt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Pm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = _m.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, _m.set(e, o)), Im(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Lm(n), t = Tt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Nm(e) {
		return "href=\"" + qt(e) + "\"";
	}
	function Pm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Fm(e) {
		return w({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Im(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[bt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[bt] = !0, t.onload = t.onerror = Dt.bind(null, t), tp(t, "link", n), Et(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Lm(e) {
		return "[src=\"" + qt(e) + "\"]";
	}
	function Rm(e) {
		return "script[async]" + e;
	}
	function zm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + qt(n.href) + "\"]");
				if (r) return t.instance = r, Et(r), r;
				var a = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Et(r), tp(r, "style", a), Bm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Nm(n.href);
				var o = e.querySelector(Pm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Et(o), o;
				r = Fm(n), (a = _m.get(a)) && Vm(r, a), o = (e.ownerDocument || e).createElement("link"), Et(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), tp(o, "link", r), t.state.loading |= 4, Bm(o, n.precedence, e), t.instance = o;
			case "script": return o = Lm(n.src), (a = e.querySelector(Rm(o))) ? (t.instance = a, Et(a), a) : (r = n, (a = _m.get(o)) && (r = w({}, n), Hm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Et(a), tp(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Bm(r, n.precedence, e));
		return t.instance;
	}
	function Bm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Vm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Um = null;
	function Wm(e, t, n) {
		if (Um === null) {
			var r = /* @__PURE__ */ new Map(), i = Um = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Um, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[yt] || a[ft] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Gm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Km(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function qm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Jm(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Ym(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Xm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ym(t), e.suspenseyImages.push(t)), e = nh.bind(e), t.decode().then(e, e));
	}
	function Zm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Nm(r.href), a = t.querySelector(Pm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = th.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Et(a);
					return;
				}
				a = t.ownerDocument || t, r = Fm(r), (i = _m.get(i)) && Vm(r, i), a = a.createElement("link"), Et(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), tp(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = th.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Qm = 0;
	function $m(e, t) {
		return e.stylesheets && e.count === 0 && ih(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ih(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Qm === 0 && (Qm = 62500 * ap());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ih(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Qm ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function eh(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ih(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function th() {
		this.count--, eh(this);
	}
	function nh() {
		this.imgCount--, eh(this);
	}
	var rh = null;
	function ih(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, rh = /* @__PURE__ */ new Map(), t.forEach(ah, e), rh = null, th.call(e));
	}
	function ah(e, t) {
		if (!(t.state.loading & 4)) {
			var n = rh.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), rh.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = th.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var oh = {
		$$typeof: M,
		Provider: null,
		Consumer: null,
		_currentValue: le,
		_currentValue2: le,
		_threadCount: 0
	};
	function sh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = nt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = nt(0), this.hiddenUpdates = nt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ch(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new sh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Si(3, null, null, t), e.current = a, a.stateNode = e, t = Sa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, io(a), e;
	}
	function lh(e) {
		return e ? (e = bi, e) : bi;
	}
	function uh(e, t, n, r, i, a) {
		i = lh(i), r.context === null ? r.context = i : r.pendingContext = i, r = oo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = so(e, r, t), n !== null && (Ad(n, e, t), co(n, e, t));
	}
	function dh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function fh(e, t) {
		dh(e, t), (e = e.alternate) && dh(e, t);
	}
	function ph(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _i(e, 67108864);
			t !== null && Ad(t, e, 67108864), fh(e, 67108864);
		}
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Dd();
			t = st(t);
			var n = _i(e, t);
			n !== null && Ad(n, e, t), fh(e, t);
		}
	}
	var hh = !0;
	function gh(e, t, n, r) {
		var i = B.T;
		B.T = null;
		var a = V.p;
		try {
			V.p = 2, vh(e, t, n, r);
		} finally {
			V.p = a, B.T = i;
		}
	}
	function _h(e, t, n, r) {
		var i = B.T;
		B.T = null;
		var a = V.p;
		try {
			V.p = 8, vh(e, t, n, r);
		} finally {
			V.p = a, B.T = i;
		}
	}
	function vh(e, t, n, r) {
		if (hh) {
			var i = yh(r);
			if (i === null) Wf(e, t, r, bh, n), jh(e, r);
			else if (Nh(i, e, t, n, r)) r.stopPropagation();
			else if (jh(e, r), t & 4 && -1 < Ah.indexOf(e)) {
				for (; i !== null;) {
					var a = Ct(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Xe(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - W(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Cf(a), !(Ku & 6) && (fd = Pe() + 500, wf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = _i(a, 2), s !== null && Ad(s, a, 2), Fd(), fh(a, 2);
					}
					if (a = yh(r), a === null && Wf(e, t, r, bh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Wf(e, t, r, null, n);
		}
	}
	function yh(e) {
		return e = ln(e), xh(e);
	}
	var bh = null;
	function xh(e) {
		if (bh = null, e = St(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return bh = e, null;
	}
	function Sh(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Fe()) {
				case Ie: return 2;
				case Le: return 8;
				case Re:
				case U: return 32;
				case ze: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Ch = !1, wh = null, Th = null, Eh = null, Dh = /* @__PURE__ */ new Map(), Oh = /* @__PURE__ */ new Map(), kh = [], Ah = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function jh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				wh = null;
				break;
			case "dragenter":
			case "dragleave":
				Th = null;
				break;
			case "mouseover":
			case "mouseout":
				Eh = null;
				break;
			case "pointerover":
			case "pointerout":
				Dh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Oh.delete(t.pointerId);
		}
	}
	function Mh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ct(t), t !== null && ph(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Nh(e, t, n, r, i) {
		switch (t) {
			case "focusin": return wh = Mh(wh, e, t, n, r, i), !0;
			case "dragenter": return Th = Mh(Th, e, t, n, r, i), !0;
			case "mouseover": return Eh = Mh(Eh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Dh.set(a, Mh(Dh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Oh.set(a, Mh(Oh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ph(e) {
		var t = St(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, ut(e.priority, function() {
							mh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, ut(e.priority, function() {
							mh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Fh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = yh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				J = r, n.target.dispatchEvent(r), J = null;
			} else return t = Ct(n), t !== null && ph(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Ih(e, t, n) {
		Fh(e) && n.delete(t);
	}
	function Lh() {
		Ch = !1, wh !== null && Fh(wh) && (wh = null), Th !== null && Fh(Th) && (Th = null), Eh !== null && Fh(Eh) && (Eh = null), Dh.forEach(Ih), Oh.forEach(Ih);
	}
	function Rh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Ch || (Ch = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Lh)));
	}
	var zh = null;
	function Bh(e) {
		zh !== e && (zh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			zh === e && (zh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (xh(r || n) === null) continue;
					break;
				}
				var a = Ct(n);
				a !== null && (e.splice(t, 3), t -= 3, qs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Vh(e) {
		function t(t) {
			return Rh(t, e);
		}
		wh !== null && Rh(wh, e), Th !== null && Rh(Th, e), Eh !== null && Rh(Eh, e), Dh.forEach(t), Oh.forEach(t);
		for (var n = 0; n < kh.length; n++) {
			var r = kh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < kh.length && (n = kh[0], n.blockedOn === null);) Ph(n), n.blockedOn === null && kh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[pt] || null;
			if (typeof a == "function") o || Bh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[pt] || null) s = o.formAction;
					else if (xh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Bh(n);
			}
		}
	}
	function Hh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Uh(e) {
		this._internalRoot = e;
	}
	Wh.prototype.render = Uh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		uh(n, Dd(), e, t, null, null);
	}, Wh.prototype.unmount = Uh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			uh(e.current, 2, null, e, null, null), Fd(), t[mt] = null;
		}
	};
	function Wh(e) {
		this._internalRoot = e;
	}
	Wh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = lt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < kh.length && t !== 0 && t < kh[n].priority; n++);
			kh.splice(n, 0, e), n === 0 && Ph(e);
		}
	};
	var Gh = n.version;
	if (Gh !== "19.3.1") throw Error(i(527, Gh, "19.3.1"));
	V.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Kh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: B,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var qh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!qh.isDisabled && qh.supportsFiber) try {
			He = qh.inject(Kh), Ue = qh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Z, s = hc, c = gc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ch(e, 1, !1, null, null, n, r, null, o, s, c, Hh), e[mt] = t.current, Hf(e), new Uh(t);
	};
})), px = (/* @__PURE__ */ d(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = fx();
})))();
on();
var mx = "grid-template-columns", hx = "grid-template-rows", gx = [
	"stretch",
	"flex-start",
	"center",
	"flex-end",
	"baseline"
], _x = [
	"flex-start",
	"center",
	"flex-end",
	"space-between",
	"space-around",
	"space-evenly"
], vx = [
	"stretch",
	"start",
	"center",
	"end"
], yx = (e) => /* @__PURE__ */ (0, Q.jsx)(Sx, { ...e }, e.value), bx = {
	"arrow-left-and-right": oe,
	"arrow-left-arrow-right": se,
	"arrow-up-and-down": ce,
	"line-3-horizontal": V,
	"rectangle-split-3x1": le,
	ruler: ue
}, xx = (e) => {
	let t = bx[e];
	return /* @__PURE__ */ (0, Q.jsx)(t, {});
};
function Sx({ label: e, icon: t, value: n, placeholder: r, onCommit: i }) {
	let [a, o] = (0, R.useState)(n), [s, c] = (0, R.useState)(!1), l = () => a !== n && c(i(a) === !1);
	return /* @__PURE__ */ (0, Q.jsx)(oy, {
		variant: "filled",
		size: "small",
		className: "min-w-0 flex-1",
		"aria-label": e,
		start: xx(t),
		placeholder: r,
		value: a,
		isInvalid: s,
		onChange: o,
		onBlur: l,
		onKeyDown: (e) => e.key === "Enter" && l()
	});
}
function Cx({ label: e, options: t, value: n, onChange: r }) {
	return /* @__PURE__ */ (0, Q.jsx)(cx, {
		"aria-label": e,
		size: "small",
		width: "fill",
		selectionMode: "single",
		disallowEmptySelection: !0,
		selectedKeys: [n],
		onSelectionChange: (e) => r([...e][0]),
		children: t.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(lx, {
			id: e,
			children: t
		}, e))
	});
}
function wx({ label: e, icon: t, options: n, value: r, onChange: i }) {
	let a = n.map((e) => ({
		id: e,
		name: e.replace("flex-", "").replace("-", " ")
	}));
	return /* @__PURE__ */ (0, Q.jsx)(ib, {
		variant: "filled",
		size: "small",
		className: "min-w-0 flex-1",
		"aria-label": e,
		start: xx(t),
		items: a,
		value: r,
		onChange: (e) => e !== null && i(String(e)),
		children: (e) => /* @__PURE__ */ (0, Q.jsx)(Fg, { children: e.name })
	});
}
var Tx = ({ children: e }) => /* @__PURE__ */ (0, Q.jsx)("div", {
	className: "flex gap-1.5",
	children: e
}), Ex = ({ children: e }) => /* @__PURE__ */ (0, Q.jsx)("div", {
	className: "flex flex-col gap-2 px-1 pt-1",
	children: e
});
function Dx({ api: e, element: t }) {
	let n = getComputedStyle(t), r = n.display.endsWith("grid") ? "grid" : n.display.endsWith("flex") ? "flex" : "block", i = t !== document.body && getComputedStyle(t.parentElement).display.endsWith("grid"), a = r === "grid" && e.geometry(t), o = t !== document.body && e.holdsText(t), s = n.flexDirection.startsWith("row"), c = /* @__PURE__ */ (0, Q.jsx)(yx, {
		label: "Gap",
		icon: "arrow-left-arrow-right",
		placeholder: "Gap",
		value: e.gapOf(t),
		onCommit: (n) => e.setGap(t, n)
	}), l = (n) => e.written(t, n).startsWith("subgrid"), u = (n) => e.written(t, n) === "none" ? "" : e.written(t, n);
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)(Cx, {
			label: "Layout",
			options: [
				["block", "Block"],
				["grid", "Grid"],
				["flex", "Flex"]
			],
			value: r,
			onChange: (n) => e.setLayout(t, n)
		}),
		r === "grid" && /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [!l(mx) && /* @__PURE__ */ (0, Q.jsxs)(Tx, { children: [/* @__PURE__ */ (0, Q.jsx)(ny, {
			variant: "filled",
			size: "small",
			className: "w-24 shrink-0",
			start: xx("rectangle-split-3x1"),
			"aria-label": "How many columns",
			minValue: 1,
			formatOptions: { maximumFractionDigits: 0 },
			value: a.columns.tracks.length,
			onChange: (n) => !Number.isNaN(n) && e.setCount(t, mx, n)
		}), /* @__PURE__ */ (0, Q.jsx)(yx, {
			label: "Column sizes",
			icon: "ruler",
			placeholder: "Columns",
			value: u(mx),
			onCommit: (n) => e.setValue(t, mx, n)
		})] }), /* @__PURE__ */ (0, Q.jsxs)(Tx, { children: [!l(hx) && /* @__PURE__ */ (0, Q.jsx)(yx, {
			label: "Row sizes",
			icon: "line-3-horizontal",
			placeholder: "Rows, auto",
			value: u(hx),
			onCommit: (n) => e.setValue(t, hx, n)
		}), c] })] }),
		r === "flex" && /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
			/* @__PURE__ */ (0, Q.jsx)(Cx, {
				label: "Direction",
				options: [["row", "Row"], ["column", "Column"]],
				value: n.flexDirection.split("-")[0],
				onChange: (n) => e.assign(t, "flex-direction", n)
			}),
			/* @__PURE__ */ (0, Q.jsxs)(Tx, { children: [/* @__PURE__ */ (0, Q.jsx)(wx, {
				label: "Align",
				icon: s ? "arrow-up-and-down" : "arrow-left-and-right",
				options: gx,
				value: n.alignItems === "normal" ? "stretch" : n.alignItems,
				onChange: (n) => e.assign(t, "align-items", n)
			}), /* @__PURE__ */ (0, Q.jsx)(wx, {
				label: "Justify",
				icon: s ? "arrow-left-and-right" : "arrow-up-and-down",
				options: _x,
				value: n.justifyContent === "normal" ? "flex-start" : n.justifyContent,
				onChange: (n) => e.assign(t, "justify-content", n)
			})] }),
			/* @__PURE__ */ (0, Q.jsx)(Tx, { children: c })
		] }),
		i && /* @__PURE__ */ (0, Q.jsxs)(Tx, { children: [/* @__PURE__ */ (0, Q.jsx)(wx, {
			label: "Across its columns",
			icon: "arrow-left-and-right",
			options: vx,
			value: vx.includes(n.justifySelf) ? n.justifySelf : "stretch",
			onChange: (n) => e.assign(t, "justify-self", n)
		}), /* @__PURE__ */ (0, Q.jsx)(wx, {
			label: "Down its rows",
			icon: "arrow-up-and-down",
			options: vx,
			value: vx.includes(n.alignSelf) ? n.alignSelf : "stretch",
			onChange: (n) => e.assign(t, "align-self", n)
		})] }),
		(o || r === "flex" || r === "grid" && i) && /* @__PURE__ */ (0, Q.jsxs)(Ex, { children: [
			r === "flex" && /* @__PURE__ */ (0, Q.jsx)(Yb, {
				isSelected: n.flexWrap === "wrap",
				onChange: (n) => e.assign(t, "flex-wrap", n ? "wrap" : "nowrap"),
				children: "Wrap"
			}),
			r === "grid" && i && /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Yb, {
				isSelected: l(mx),
				onChange: (n) => e.setSubgrid(t, mx, n),
				children: "Columns from its grid"
			}), /* @__PURE__ */ (0, Q.jsx)(Yb, {
				isSelected: l(hx),
				onChange: (n) => e.setSubgrid(t, hx, n),
				children: "Rows from its grid"
			})] }),
			o && /* @__PURE__ */ (0, Q.jsx)(Yb, {
				isSelected: e.fitted(t),
				onChange: (n) => e.setFit(t, n),
				children: "Fill width"
			})
		] })
	] });
}
function Ox({ api: e }) {
	let { selected: t, touch: n, several: r, from: i, copied: a } = e.state, o = t.at(-1), s = e.isMac ? "⌘" : "Ctrl ", c = e.count(), l = e.message(), u = [];
	for (let e = o?.parentElement; e && e !== document.documentElement; e = e.parentElement) u.unshift(e);
	let d = Object.entries(e.breakpoints()).filter(([, e]) => e <= innerWidth).map(([e, t]) => ({
		id: e,
		name: e === "base" ? "Every width" : `From ${e}, ${t}px`
	})), f = o && o !== document.body && e.geometry(o.parentElement), p = (e) => n ? null : /* @__PURE__ */ (0, Q.jsx)(Nb, { children: e });
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "relative flex max-h-full w-72 flex-col rounded-xl bg-overlay text-control text-ink shadow-overlay [--bleed:var(--overlay-bleed)]",
		children: [
			/* @__PURE__ */ (0, Q.jsxs)("header", {
				className: "flex cursor-grab touch-none items-center gap-1 p-2 active:cursor-grabbing",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center overflow-hidden pl-1",
						children: [
							!o && /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "px-1 font-medium",
								children: "Compose"
							}),
							u.slice(-2).map((t, n) => /* @__PURE__ */ (0, Q.jsxs)("span", {
								className: "flex min-w-0 shrink items-center text-muted",
								children: [/* @__PURE__ */ (0, Q.jsx)(Rl, {
									variant: "ghost",
									size: "small",
									className: "min-w-0 text-muted",
									onPress: () => e.select([t]),
									children: e.label(t)
								}), "›"]
							}, n)),
							o && /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "shrink-0 truncate px-2 font-medium",
								children: e.label(o)
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsxs)($h, { children: [/* @__PURE__ */ (0, Q.jsx)(Rl, {
						variant: "ghost",
						size: "small",
						"aria-label": "More",
						children: /* @__PURE__ */ (0, Q.jsx)(B, {})
					}), /* @__PURE__ */ (0, Q.jsxs)(zg, { children: [
						/* @__PURE__ */ (0, Q.jsxs)(Vg, {
							onAction: e.group,
							children: ["Group ", p(`${s}G`)]
						}),
						/* @__PURE__ */ (0, Q.jsxs)(Vg, {
							onAction: e.ungroup,
							children: ["Ungroup ", p(`⇧${s}G`)]
						}),
						/* @__PURE__ */ (0, Q.jsxs)(Vg, {
							onAction: e.duplicate,
							children: ["Duplicate ", p(`${s}D`)]
						}),
						f && /* @__PURE__ */ (0, Q.jsx)(Vg, {
							onAction: () => e.clearPlace(o),
							children: "Let the grid place it"
						}),
						n && /* @__PURE__ */ (0, Q.jsx)(Vg, {
							onAction: () => e.setSeveral(!r),
							children: r ? "Select one at a time" : "Select several"
						}),
						/* @__PURE__ */ (0, Q.jsx)(Hg, {}),
						/* @__PURE__ */ (0, Q.jsxs)(Vg, {
							onAction: e.undo,
							children: ["Undo ", p(`${s}Z`)]
						}),
						/* @__PURE__ */ (0, Q.jsxs)(Vg, {
							onAction: e.redo,
							children: ["Redo ", p(`⇧${s}Z`)]
						}),
						/* @__PURE__ */ (0, Q.jsx)(Vg, {
							onAction: e.reset,
							children: "Reset every change"
						}),
						/* @__PURE__ */ (0, Q.jsx)(Hg, {}),
						/* @__PURE__ */ (0, Q.jsxs)(Vg, {
							variant: "danger",
							onAction: e.remove,
							children: ["Delete ", p("⌫")]
						})
					] })] }),
					/* @__PURE__ */ (0, Q.jsxs)(Cb, { children: [/* @__PURE__ */ (0, Q.jsx)(Rl, {
						variant: "ghost",
						size: "small",
						"aria-label": "Close",
						onPress: () => e.toggle(!1),
						children: /* @__PURE__ */ (0, Q.jsx)(de, {})
					}), /* @__PURE__ */ (0, Q.jsx)(Fb, { children: "Close" })] })
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-h-0 flex-col gap-3 overflow-y-auto px-3 pb-3",
				children: [
					!o && /* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body text-muted",
						children: n ? "Double-tap an element to select it." : `Click an element to select it, and ${s.trim()}-click to add more.`
					}),
					t.length > 1 && /* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body text-muted",
						children: `${t.length} selected. ${n ? "Group them from the menu." : `${s}G groups them.`}`
					}),
					t.length === 1 && /* @__PURE__ */ (0, Q.jsx)(Dx, {
						api: e,
						element: o
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("footer", {
				className: "flex shrink-0 items-center gap-2 border-t border-bleed/8 p-2",
				children: [/* @__PURE__ */ (0, Q.jsx)(ib, {
					variant: "filled",
					size: "small",
					className: "min-w-0 flex-1",
					"aria-label": "The width changes apply from",
					items: d,
					value: d.some(({ id: e }) => e === i) ? i : "base",
					onChange: (t) => t !== null && e.setFrom(String(t)),
					children: (e) => /* @__PURE__ */ (0, Q.jsx)(Fg, { children: e.name })
				}), /* @__PURE__ */ (0, Q.jsx)(Rl, {
					variant: c ? "primary" : "secondary",
					size: "small",
					className: "w-32 shrink-0 tabular-nums",
					onPress: e.copy,
					children: a ? "Copied" : c ? `Copy ${c} ${c === 1 ? "change" : "changes"}` : "Copy changes"
				})]
			}),
			l && /* @__PURE__ */ (0, Q.jsx)("output", {
				className: `absolute right-0 rounded-lg bg-inverse px-3 py-1.5 text-label text-paper shadow-floating ${e.messageAbove() ? "bottom-full mb-2" : "top-full mt-2"}`,
				children: l
			})
		]
	});
}
function kx({ panel: e, opener: t, floats: n }) {
	let r = [(0, px.createRoot)(e), (0, px.createRoot)(t)];
	return (e) => {
		r[0].render(/* @__PURE__ */ (0, Q.jsx)(Up, {
			getContainer: () => n,
			children: /* @__PURE__ */ (0, Q.jsx)(Ox, { api: e })
		})), r[1].render(/* @__PURE__ */ (0, Q.jsx)(Rl, {
			variant: "secondary",
			shape: "full",
			onPress: () => e.toggle(!0),
			children: "Compose"
		}));
	};
}
// src/styles.js
var Ax = "\n@layer reset {\n  :host { all: initial; }\n}\n:host {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483646;\n  pointer-events: none;\n  color-scheme: light dark;\n  --select: oklch(0.55 0.2 255);\n  --grid: oklch(0.62 0.22 350);\n  --space: oklch(0.6 0.14 165);\n  font-family: var(--font-sans);\n  color: var(--color-ink);\n}\n[hidden] { display: none !important; }\n\n.layer > * { position: fixed; pointer-events: none; }\n.hover { border: 1px solid var(--select); opacity: 0.6; }\n.selected { border: 1.5px solid var(--select); }\n.strip { background: color-mix(in oklab, var(--grid) 5%, transparent); box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 55%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 55%, transparent); }\n.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 55%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 55%, transparent); }\n.quiet.strip { background: none; box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 30%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 30%, transparent); }\n.quiet.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 30%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 30%, transparent); }\n.badge {\n  pointer-events: auto;\n  translate: -50% -50%;\n  min-width: 16px;\n  padding: 0 4px;\n  border-radius: 4px;\n  background: var(--grid);\n  color: white;\n  font: 500 10px/16px ui-monospace, Menlo, monospace;\n  text-align: center;\n  white-space: nowrap;\n  cursor: text;\n  user-select: none;\n}\n.handle {\n  pointer-events: auto;\n  translate: -50% -50%;\n  width: 9px;\n  height: 9px;\n  border: 1.5px solid var(--select);\n  border-radius: 2px;\n  background: white;\n}\n.drop { background: var(--select); border-radius: 1px; }\n.landing { border: 1.5px dashed var(--select); border-radius: 3px; background: color-mix(in oklab, var(--select) 8%, transparent); }\n.badge.add { cursor: pointer; background: var(--color-raised); color: var(--color-ink); box-shadow: var(--shadow-raised); }\n.badge[data-axis='columns'] { cursor: ew-resize; }\n.grip {\n  pointer-events: auto;\n  translate: -50% -50%;\n  width: 12px;\n  height: 24px;\n  padding: 4px;\n  border-radius: 6px;\n  background: var(--space) content-box;\n  cursor: ew-resize;\n  touch-action: none;\n  opacity: 0.75;\n}\n.grip.wide { width: 24px; height: 12px; cursor: ns-resize; }\n.grip:hover { opacity: 1; }\n.band { background: color-mix(in oklab, var(--space) 22%, transparent); }\n.note { padding: 0 6px; border-radius: 4px; background: var(--space); color: white; font: 500 11px/18px ui-monospace, Menlo, monospace; }\n.tag {\n  translate: 0 -100%;\n  padding: 0 5px;\n  border-radius: 4px 4px 0 0;\n  background: var(--select);\n  color: white;\n  font: 500 10px/16px ui-monospace, Menlo, monospace;\n  white-space: nowrap;\n}\n\n.naming {\n  position: fixed;\n  translate: -50% -50%;\n  width: 120px;\n  padding: 4px 8px;\n  border-radius: var(--radius-lg);\n  background: var(--color-raised);\n  box-shadow: var(--shadow-raised);\n  font: 12px/20px var(--font-mono);\n  color: var(--color-ink);\n  pointer-events: auto;\n}\n\n.panel, .launcher, .floats > * { pointer-events: auto; }\n.panel, .launcher { position: fixed; }\n/* From the top, so the panel grows downwards as rows come and go and what's in it stays where it was */\n.panel { top: 16px; right: 16px; display: flex; max-height: calc(100dvh - 32px); user-select: none; }\n.launcher { left: 16px; bottom: 16px; }\n.handle, .badge, .grip { touch-action: none; }\n/* On a touch screen each takes a finger: 44px to press, whatever its size to look at */\n@media (pointer: coarse) {\n  .handle { width: 18px; height: 18px; border-radius: 5px; }\n  .handle::after, .grip::after, .badge::after { content: ''; position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; translate: -50% -50%; }\n}\n", jx = "grid-template-columns", Mx = "grid-template-rows", Nx = "minmax(0, 1fr)", Px = /^(img|svg|video|canvas|picture|iframe|input|button|select|textarea|object|embed)$/, Fx = (e) => parseFloat(e) || 0, Ix = (e, t, n) => Math.min(Math.max(e, t), n), Lx = (e) => JSON.stringify(e.map(([, , e]) => [...e])), Rx = (e) => /^-?\d+$/.test(e), zx = (e) => [...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()), Bx = (e) => [...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()), Vx = (e) => e.clientWidth - Fx(getComputedStyle(e).paddingLeft) - Fx(getComputedStyle(e).paddingRight), Hx = (e) => ({
	x: e.left + e.width / 2,
	y: e.top + e.height / 2
}), Ux = (e) => /^(?:minmax\(0(?:px)?,\s*)?(\d*\.?\d+)fr\)?$/.exec(e ?? "")?.[1], Wx = (e) => e.getBoundingClientRect(), Gx = (e) => Math.max(e / 2, 7), Kx = (e, t) => (e[t - 1].end + e[t].start) / 2, qx = (e) => typeof e == "number" ? `${e}px` : e, Jx = () => window.parchmentCompose && dispatchEvent(new CustomEvent("compose:change")), Yx = (e, t) => {
	for (; t.parentElement !== e;) t = t.parentElement;
	return t;
}, Xx = () => {
	let e = getComputedStyle(document.documentElement), t = { base: 0 };
	for (let [n, r] of [
		["sm", 40],
		["md", 48],
		["lg", 64],
		["xl", 80],
		["2xl", 96]
	]) {
		let i = e.getPropertyValue(`--breakpoint-${n}`).trim();
		t[n] = Math.round(i.endsWith("px") ? Fx(i) : (Fx(i) || r) * Fx(e.fontSize));
	}
	return t;
};
function Zx(e, t) {
	let n = getComputedStyle(e), r = e.getBoundingClientRect();
	return {
		columns: L(t.columns.tracks, {
			start: n.gridColumnStart,
			end: n.gridColumnEnd,
			from: r.left - Fx(n.marginLeft),
			to: r.right + Fx(n.marginRight)
		}),
		rows: L(t.rows.tracks, {
			start: n.gridRowStart,
			end: n.gridRowEnd,
			from: r.top - Fx(n.marginTop),
			to: r.bottom + Fx(n.marginBottom)
		})
	};
}
function Qx(e) {
	let t = getComputedStyle(e);
	if (!t.display.endsWith("grid")) return null;
	let n = e.getBoundingClientRect(), r = n.left + Fx(t.borderLeftWidth) + Fx(t.paddingLeft), i = n.top + Fx(t.borderTopWidth) + Fx(t.paddingTop), a = e.clientWidth - Fx(t.paddingLeft) - Fx(t.paddingRight), o = e.clientHeight - Fx(t.paddingTop) - Fx(t.paddingBottom), s = (t, n, r, i, a, o) => {
		if (n.startsWith("subgrid")) {
			let n = e.parentElement && Qx(e.parentElement);
			if (n?.[t].tracks.length) {
				let r = Zx(e, n)[t];
				return {
					tracks: n[t].tracks.slice(r.start - 1, r.end - 1),
					names: n[t].names.slice(r.start - 1, r.end),
					subgrid: !0
				};
			}
		}
		let s = A(n) ?? {
			sizes: [],
			names: [[]]
		}, c = r.endsWith("%") ? a * Fx(r) / 100 : Fx(r);
		return {
			tracks: N(s.sizes.map(Fx), {
				start: i,
				extent: a,
				gap: c,
				distribute: o
			}),
			names: s.names,
			subgrid: !1
		};
	};
	return {
		element: e,
		left: r,
		top: i,
		width: a,
		height: o,
		columns: s("columns", t.gridTemplateColumns, t.columnGap, r, a, t.justifyContent),
		rows: s("rows", t.gridTemplateRows, t.rowGap, i, o, t.alignContent)
	};
}
function $x(e, t) {
	if (e.style.getPropertyValue(t)) return e.style.getPropertyValue(t);
	let n = "", r = (i) => {
		for (let a of i) try {
			if (a instanceof CSSStyleRule) {
				let r = a.style.getPropertyValue(t);
				r && e.matches(a.selectorText) && (n = r);
			} else if (a instanceof CSSMediaRule && !matchMedia(a.conditionText).matches) continue;
			a.cssRules?.length && r(a.cssRules);
		} catch {}
	};
	for (let e of document.styleSheets) try {
		r(e.cssRules);
	} catch {}
	return n;
}
function eS(e) {
	let t = [
		"translate",
		"transition",
		"opacity",
		"z-index",
		"position"
	].map((t) => [t, e.style.getPropertyValue(t)]), n = matchMedia("(prefers-reduced-motion: reduce)").matches, r = () => {
		for (let [n, r] of t) r ? e.style.setProperty(n, r) : e.style.removeProperty(n);
		e.getAttribute("style") || e.removeAttribute("style");
	};
	return {
		landed() {
			return e.style.translate = "none", e.getBoundingClientRect();
		},
		hold(t, n) {
			let r = this.landed();
			return Object.assign(e.style, {
				translate: `${t - r.left}px ${n - r.top}px`,
				opacity: "0.85",
				transition: "none"
			}), getComputedStyle(e).position === "static" && (e.style.position = "relative"), e.style.zIndex = "2147483000", r;
		},
		settle() {
			let t = e.getBoundingClientRect(), i = this.landed();
			if (n || t.left === i.left && t.top === i.top) return r();
			e.style.translate = `${t.left - i.left}px ${t.top - i.top}px`, e.getBoundingClientRect(), Object.assign(e.style, {
				transition: "translate 0.16s ease-out",
				translate: "0px 0px",
				opacity: ""
			}), setTimeout(r, 180);
		}
	};
}
function tS(e) {
	let t = 5381;
	for (let n = 0; n < e.length; n++) t = (t * 33 ^ e.charCodeAt(n)) >>> 0;
	return `${e.length.toString(36)}-${t.toString(36)}`;
}
function nS(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n === !0 ? r.setAttribute(e, "") : n !== !1 && n != null && r.setAttribute(e, n);
	return r.append(...n.flat().filter((e) => e != null && e !== !1)), r;
}
function rS({ launcher: a = !0, shortcut: o = "alt+g", onToggle: s } = {}) {
	let c = t(o), l = {
		on: !1,
		selected: [],
		hover: null,
		press: null,
		drag: null,
		indicator: null,
		note: null,
		landing: null,
		tap: null,
		touch: matchMedia("(pointer: coarse)").matches,
		several: !1,
		from: "base",
		file: ""
	}, u = {
		styles: /* @__PURE__ */ new Map(),
		groups: /* @__PURE__ */ new Set(),
		copies: /* @__PURE__ */ new Map(),
		removed: [],
		deleted: [],
		moved: /* @__PURE__ */ new Map()
	}, d = {
		done: [],
		undone: [],
		batch: null
	}, f = nS("div", { "data-compose": !0 }), p = f.attachShadow({ mode: "open" }), m = nS("div", { class: "layer" }), h = nS("div", {
		class: "panel",
		hidden: !0
	}), v = nS("input", {
		class: "naming",
		hidden: !0,
		"aria-label": "Line name",
		placeholder: "Line name"
	}), y = nS("div", {
		class: "launcher",
		hidden: !a
	}), b = nS("div", { class: "floats" });
	p.append(nS("style", {}, ne), nS("style", {}, Ax), m, v, h, y, b);
	let x = kx({
		panel: h,
		opener: y,
		floats: b
	}), S = (e) => e.composedPath().some((e) => e === f || /^(astro-dev-toolbar|vite-error-overlay)$/.test(e.localName ?? "")), C = () => Xx()[l.from] <= innerWidth ? l.from : "base";
	function w(e) {
		return u.styles.has(e) || u.styles.set(e, {
			original: /* @__PURE__ */ new Map(),
			layers: /* @__PURE__ */ new Map()
		}), u.styles.get(e);
	}
	function E(e, t) {
		let { layers: n } = w(e);
		return n.has(t) || n.set(t, /* @__PURE__ */ new Map()), n.get(t);
	}
	function D(e, t) {
		let n = u.styles.get(e)?.layers, r = "";
		if (n) for (let [e, i] of Object.entries(Xx())) i <= innerWidth && n.get(e)?.get(t) && (r = n.get(e).get(t));
		return r;
	}
	function k(e, t) {
		let { original: n } = w(e);
		n.has(t) || n.set(t, e.style.getPropertyValue(t));
		let r = D(e, t) || n.get(t);
		e.style.removeProperty(t), r ? e.style.setProperty(t, r) : e.getAttribute("style") || e.removeAttribute("style");
	}
	function N(e, t, n, r = C()) {
		let { original: i } = w(e);
		i.has(t) || i.set(t, e.style.getPropertyValue(t));
		let a = E(e, r);
		n ? a.set(t, n) : a.delete(t), k(e, t);
	}
	function I(e, t, n) {
		if (N(e, t, n), !n) return;
		let r = getComputedStyle(e).getPropertyValue(t);
		N(e, t, ""), getComputedStyle(e).getPropertyValue(t) !== r && N(e, t, n);
	}
	let L = (e) => e.map((e) => [
		e,
		C(),
		new Map(E(e, C()))
	]), re = (e) => {
		for (let [t, n, r] of e) for (let e of /* @__PURE__ */ new Set([...E(t, n).keys(), ...r.keys()])) N(t, e, r.get(e) ?? "", n);
	};
	addEventListener("resize", () => {
		for (let [e, { layers: t }] of u.styles) for (let n of new Set([...t.values()].flatMap((e) => [...e.keys()]))) k(e, n);
		Ze();
	});
	let ie = () => O(u, {
		path: r(),
		width: innerWidth,
		breakpoints: Xx()
	});
	function ae(e) {
		if (d.batch) return d.batch.push(e);
		d.done.push(e), d.undone = [], ve();
	}
	function R(e) {
		let t = d.batch = [];
		try {
			e();
		} finally {
			d.batch = null;
		}
		t.length && ae({
			undo: () => t.toReversed().forEach((e) => e.undo()),
			redo: () => t.forEach((e) => e.redo())
		});
	}
	function z(e) {
		let t = L(e.map(([e]) => e));
		Lx(e) !== Lx(t) && ae({
			undo: () => re(e),
			redo: () => re(t)
		});
	}
	function oe(e, t) {
		let n = L(e);
		t(), Me(e), z(n), Ze();
	}
	function se(e, t, n) {
		let r = e.pop();
		r && (r[n](), t.push(r), ve(), pe(l.selected.filter((e) => e.isConnected)));
	}
	let ce = () => se(d.done, d.undone, "undo"), B = () => se(d.undone, d.done, "redo");
	function V(e, t, n) {
		n.columns && N(e, "grid-column", te(t.columns.names, n.columns.start, n.columns.end)), n.rows && N(e, "grid-row", te(t.rows.names, n.rows.start, n.rows.end));
	}
	function le(e) {
		let t = [...e.element.children].filter((e) => {
			let t = getComputedStyle(e);
			return t.display !== "none" && !/^(absolute|fixed)$/.test(t.position) && !(Rx(t.gridColumnStart) && Rx(t.gridRowStart));
		}), n = t.map((t) => Zx(t, e));
		t.forEach((t, r) => V(t, e, n[r]));
	}
	function ue(e, t) {
		let n = A(D(e, t) || $x(e, t));
		if (n?.sizes.length) return n;
		let r = A(getComputedStyle(e).getPropertyValue(t)) ?? {
			sizes: [],
			names: [[]]
		}, i = r.sizes.length > 1 && r.sizes.every((e) => Math.abs(Fx(e) - Fx(r.sizes[0])) < .5);
		return {
			sizes: r.sizes.map((e) => t === Mx ? "auto" : i ? Nx : e),
			names: r.names
		};
	}
	function de(e) {
		if (!(e instanceof Element) || e === f || e.closest("astro-dev-toolbar, vite-error-overlay")) return null;
		let t = e;
		for (; t.ownerSVGElement;) t = t.ownerSVGElement;
		for (; t.parentElement && getComputedStyle(t).display === "inline" && !Px.test(t.localName);) t = t.parentElement;
		return t === document.documentElement ? document.body : t;
	}
	function fe(e) {
		let t = l.selected.find((t) => t.contains(e));
		if (t) return t === e ? t : Yx(t, e);
		let n = l.selected.at(-1)?.parentElement;
		return n && n !== e && n.contains(e) ? Yx(n, e) : e;
	}
	function pe(e) {
		l.selected = e, Ze();
	}
	let me = (e) => u.groups.has(e) ? "group" : u.copies.has(e) ? `${e.localName} copy` : e.localName + (e.classList[0] ? `.${e.classList[0]}` : ""), H = /* @__PURE__ */ new Map();
	function he() {
		if (H.size) return;
		let e = (t, n) => {
			let r = [...t.children].filter((e) => e !== f);
			r.forEach((i, a) => {
				H.set(i, {
					id: `${n}/${a}`,
					parent: t,
					next: r[a + 1] ?? null,
					previous: r[a - 1] ?? null
				}), ge += i.localName + i.className, e(i, `${n}/${a}`);
			});
		};
		H.set(document.body, { id: "" }), e(document.body, "");
	}
	let ge = "", _e = (e, t) => H.get(e)?.id ?? (t.has(e) ? `n${[...t.keys()].indexOf(e)}` : null);
	function ve() {
		let { count: t, text: n } = ie();
		try {
			if (!d.done.length || !t) sessionStorage.removeItem(e());
			else {
				he();
				let t = new Map([...[...u.groups].map((e) => [e, { kind: "div" }]), ...[...u.copies].map(([e, t]) => [e, {
					kind: "copy",
					source: t,
					html: e.outerHTML
				}])].filter(([e]) => e.isConnected)), n = (e) => [...e.children].filter((e) => e !== f), r = new Map([...H].filter(([, e]) => e.parent).map(([, e]) => [e.parent, null]));
				for (let e of t.keys()) r.set(e, null);
				let i = [];
				for (let e of r.keys()) {
					let r = n(e).map((e) => _e(e, t)), a = [...H].filter(([, t]) => t.parent === e).map(([, e]) => e.id);
					r.join() !== a.join() && !r.includes(null) && i.push([_e(e, t), r]);
				}
				let a = (e) => e.filter(({ element: e }) => !e.isConnected && H.has(e)).map(({ element: e, described: t }) => ({
					id: H.get(e).id,
					described: t
				}));
				sessionStorage.setItem(e(), JSON.stringify({
					signature: tS(ge),
					made: [...t.values()],
					layouts: i,
					removed: a(u.removed),
					deleted: a(u.deleted),
					moved: [...u.moved.keys()].map((e) => H.get(e)?.id).filter(Boolean),
					styles: [...u.styles].map(([e, { layers: n }]) => [_e(e, t), [...n].map(([e, t]) => [e, [...t]])]).filter(([e]) => e !== null)
				}));
			}
		} catch {}
		Jx(), l.file && fetch("/__compose", {
			method: "POST",
			body: t ? n : ""
		}).catch(() => {});
	}
	function ye() {
		let t;
		try {
			t = JSON.parse(sessionStorage.getItem(e()));
		} catch {}
		if (!t) return;
		if (he(), t.signature !== tS(ge)) return sessionStorage.removeItem(e()), G("The page has changed, so the earlier changes were let go");
		let n = new Map([...H].map(([e, t]) => [t.id, e])), r = t.made.map(({ kind: e, html: t, source: r }, i) => {
			let a = document.createElement("template");
			a.innerHTML = e === "copy" ? t : "<div></div>";
			let o = a.content.firstElementChild;
			return n.set(`n${i}`, o), [
				o,
				e,
				r
			];
		}), i = t.layouts.map(([e]) => [n.get(e), [...n.get(e)?.children ?? []].filter((e) => e !== f)]), a = (e) => e.map(({ id: e, described: t }) => ({
			element: n.get(e),
			parent: H.get(n.get(e)).parent,
			described: t
		})), [o, s] = [a(t.removed), a(t.deleted)], c = () => {
			for (let [e, t, n] of r) t === "copy" ? u.copies.set(e, n) : u.groups.add(e);
			for (let [e, r] of t.layouts) n.get(e).append(...r.map((e) => n.get(e)));
			for (let { element: e } of [...o, ...s]) e.remove();
			u.removed.push(...o), u.deleted.push(...s);
			for (let e of t.moved) u.moved.set(n.get(e), H.get(n.get(e)));
			for (let [e, r] of t.styles) for (let [t, i] of r) for (let [r, a] of i) N(n.get(e), r, a, t);
		};
		c(), d.done.push({
			undo: () => {
				for (let [e, r] of t.styles) for (let [t, i] of r) for (let [r] of i) N(n.get(e), r, "", t);
				for (let [e, t] of i) H.has(e) && e.append(...t);
				for (let [e, t] of r) e.remove(), t === "copy" ? u.copies.delete(e) : u.groups.delete(e);
				for (let e of [u.removed, u.deleted]) e.length = 0;
				for (let e of t.moved) u.moved.delete(n.get(e));
			},
			redo: c
		});
	}
	function be() {
		let e = l.selected.toSorted((e, t) => e.compareDocumentPosition(t) & 4 ? -1 : 1), t = e[0]?.parentElement;
		if (!t || e.includes(document.body) || e.some((e) => e.parentElement !== t)) return G("Elements need the same parent to be grouped");
		he();
		let n = document.createElement("div"), r = e.map((e) => e.nextSibling), i = Qx(t), a = i && e.map((e) => Zx(e, i)), o = () => {
			t.insertBefore(n, e[0]), n.append(...e), u.groups.add(n);
		};
		R(() => {
			let s = L([n, ...e]);
			if (o(), i) {
				let t = (e) => ({
					start: Math.min(...a.map((t) => t[e].start)),
					end: Math.max(...a.map((t) => t[e].end))
				});
				V(n, i, {
					columns: t("columns"),
					rows: e.some((e) => D(e, "grid-row")) ? t("rows") : null
				});
				for (let t of e) N(t, "grid-column", ""), N(t, "grid-row", "");
			}
			ae({
				undo: () => {
					for (let n = e.length - 1; n >= 0; n--) t.insertBefore(e[n], r[n]);
					n.remove(), u.groups.delete(n);
				},
				redo: o
			}), z(s);
		}), pe([n]);
	}
	function xe() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement && e.children.length);
		if (!e.length) return G("Nothing here to ungroup");
		if (e.some(zx)) return G("Text of its own would be left loose");
		let t = [];
		he(), R(() => {
			for (let n of e) {
				let e = n.parentElement, r = n.nextSibling, i = [...n.childNodes], a = [...n.children], o = u.groups.has(n), s = {
					element: n,
					parent: e,
					described: T(n, Ce)
				}, c = Qx(e), l = Qx(n), d = c && Zx(n, c), f = a.map((e) => {
					if (!c) return null;
					let t = l && Zx(e, l), n = (e) => ({
						start: t[e].start + d[e].start - 1,
						end: t[e].end + d[e].start - 1
					});
					return {
						columns: l?.columns.subgrid ? n("columns") : d.columns,
						rows: l?.rows.subgrid ? n("rows") : null
					};
				}), p = L(a), m = () => {
					for (let t of i) e.insertBefore(t, n);
					n.remove(), o ? u.groups.delete(n) : u.removed.push(s);
				};
				m(), a.forEach((e, t) => {
					for (let t of ["grid-column", "grid-row"]) N(e, t, "");
					f[t] && V(e, c, f[t]);
				}), ae({
					undo: () => {
						e.insertBefore(n, r), n.append(...i), o ? u.groups.add(n) : u.removed.splice(u.removed.indexOf(s), 1);
					},
					redo: m
				}), z(p), t.push(...a);
			}
		}), pe(t);
	}
	function Se(e, t, n = e.parentElement) {
		let r = e.parentElement, i = e.nextSibling;
		if (n === r && (t === e || t === e.nextElementSibling)) return;
		he(), u.moved.has(e) || u.moved.set(e, H.get(e) ?? {
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let a = () => n.insertBefore(e, t);
		R(() => {
			let t = L([e]);
			if (a(), n !== r) {
				for (let t of ["grid-column", "grid-row"]) N(e, t, "");
				Qx(n) && N(e, "grid-column", "1 / -1");
			}
			ae({
				undo: () => r.insertBefore(e, i),
				redo: a
			}), z(t);
		});
	}
	let Ce = (e) => u.groups.has(e) || u.copies.has(e);
	function we() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement);
		if (!e.length) return G("Select something to duplicate");
		let t = [];
		he(), R(() => {
			for (let n of e) {
				let e = n.cloneNode(!0), r = () => {
					n.after(e), u.copies.set(e, T(n, Ce));
				};
				r(), ae({
					undo: () => {
						e.remove(), u.copies.delete(e);
					},
					redo: r
				}), t.push(e);
			}
		}), pe(t);
	}
	function Te() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement);
		if (!e.length) return G("Select something to delete");
		if (e.some((e) => u.groups.has(e))) return G("Ungroup it first, or what it holds goes too");
		he(), R(() => {
			for (let t of e) {
				let e = t.parentElement, n = t.nextSibling, r = u.copies.get(t), i = {
					element: t,
					parent: e,
					described: T(t, Ce)
				}, a = () => {
					t.remove(), r ? u.copies.delete(t) : u.deleted.push(i);
				};
				a(), ae({
					undo: () => {
						e.insertBefore(t, n), r ? u.copies.set(t, r) : u.deleted.splice(u.deleted.indexOf(i), 1);
					},
					redo: a
				});
			}
		}), pe([]);
	}
	function Ee(e, t) {
		let n = [...e.children];
		oe([e, ...n], () => {
			if (I(e, "display", t), t === "grid") {
				if ($x(e, jx) && $x(e, jx) !== "none") return;
				N(e, jx, `repeat(12, ${Nx})`);
				for (let e of n) {
					let t = getComputedStyle(e);
					t.gridColumnStart === "auto" && t.gridColumnEnd === "auto" && N(e, "grid-column", "1 / -1");
				}
			} else {
				for (let t of [jx, Mx]) N(e, t, "");
				for (let e of n) for (let t of ["grid-column", "grid-row"]) N(e, t, "");
				if (t !== "flex") for (let t of [
					"flex-direction",
					"flex-wrap",
					"align-items",
					"justify-content",
					"gap"
				]) N(e, t, "");
			}
		});
	}
	function De(e, t, n) {
		oe([e], () => I(e, t, j(M(ue(e, t), n, t === Mx ? "auto" : Nx))));
	}
	function Oe(e, t, n) {
		let r = n.trim();
		if (r && !CSS.supports(t, r)) return !1;
		oe([e], () => I(e, t, r));
	}
	let ke = (e) => /c(qi|qw)$|vw$/.test(D(e, "font-size"));
	function Ae(e) {
		let t = e.parentElement, n = t;
		for (; n && getComputedStyle(n).containerType === "normal";) n = n.parentElement;
		if (!n) {
			let e = t.getBoundingClientRect().width;
			N(t, "container-type", "inline-size"), Math.abs(t.getBoundingClientRect().width - e) > 1 ? N(t, "container-type", "") : n = t;
		}
		let r = n ? Vx(n) : innerWidth, i = document.createRange();
		i.selectNodeContents(e);
		for (let t = 0; t < 2; t++) {
			let t = Fx(getComputedStyle(e).fontSize) * Vx(e) / i.getBoundingClientRect().width;
			N(e, "font-size", `${Math.floor(t / r * 1e4) / 100}${n ? "cqi" : "vw"}`);
		}
	}
	function je(e, t) {
		let n = e.parentElement;
		oe([e, n], () => {
			if (t) return N(e, "white-space", "nowrap"), Ae(e);
			for (let t of ["font-size", "white-space"]) N(e, t, "");
			[...n.children].some(ke) || N(n, "container-type", "");
		});
	}
	function Me(e) {
		for (let t of e) t.isConnected && ke(t) && Ae(t);
	}
	function Ne(e, { space: t, side: n, axis: r }, i) {
		let a = getComputedStyle(document.documentElement), o = a.getPropertyValue("--spacing").trim(), s = o.endsWith("px") ? Fx(o) : (Fx(o) || .25) * Fx(a.fontSize), c = {
			left: "right",
			right: "left",
			top: "bottom",
			bottom: "top"
		}, u = t === "padding" ? `padding-${n}` : r === "columns" ? "column-gap" : "row-gap", d = t === "padding" ? `padding-${c[n]}` : r === "columns" ? "row-gap" : "column-gap", f = t === "padding" ? n === "left" || n === "right" : r === "columns", p = Fx(getComputedStyle(e).getPropertyValue(u)), m = L([e]), h = {
			spacing: !0,
			sides: [],
			move(r) {
				let a = (f ? r.clientX - i.x : r.clientY - i.y) * (n === "right" || n === "bottom" ? -1 : 1), _ = Math.max(0, Math.round((p + a) / s)), v = g(`${_}`, !!o);
				re(m), N(e, u, v), r.altKey && N(e, d, v), t === "gap" && Pe(e), h.sides = t === "padding" ? r.altKey ? [n, c[n]] : [n] : [], l.note = {
					left: r.clientX + 14,
					top: r.clientY - 14,
					text: `${_}`
				};
			},
			end() {
				l.note = null, z(m);
			}
		};
		return h;
	}
	function Pe(e) {
		let t = getComputedStyle(e), [n, r] = ["row-gap", "column-gap"].map((n) => D(e, n) || (t.getPropertyValue(n) === "normal" ? "0px" : t.getPropertyValue(n)));
		for (let t of ["row-gap", "column-gap"]) N(e, t, "");
		N(e, "gap", n === r ? n : `${n} ${r}`);
	}
	function Fe(e, t, n, r) {
		let i = t === "columns" ? jx : Mx, a = ue(e, i);
		a.names[n - 1] = r.trim().split(/\s+/).filter(Boolean);
		let o = j(a);
		if (!CSS.supports(i, o)) return G("A line can’t take that name");
		oe([e], () => I(e, i, o));
	}
	function Ie(e) {
		let t = l.selected.at(-1);
		if (!t?.parentElement || t === document.body) return;
		let [n, r] = {
			arrowleft: [-1, 0],
			arrowright: [1, 0],
			arrowup: [0, -1],
			arrowdown: [0, 1]
		}[e], i = Hx(t.getBoundingClientRect()), a = null, o = Infinity;
		for (let e of t.parentElement.children) {
			if (e === t || e === f || !e.getClientRects().length) continue;
			let s = Hx(e.getBoundingClientRect()), c = (s.x - i.x) * n + (s.y - i.y) * r, l = Math.abs((s.x - i.x) * r) + Math.abs((s.y - i.y) * n);
			c > 1 && c + l * 2 < o && ([a, o] = [e, c + l * 2]);
		}
		a && (a.scrollIntoView({ block: "nearest" }), pe([a]));
	}
	function Le(e, t) {
		let n = l.selected.at(-1), r = n?.parentElement;
		if (!r || n === document.body) return;
		let i = Qx(r), a = e === "arrowright" || e === "arrowdown";
		if (!i) {
			if (t) return;
			let e = a ? n.nextElementSibling?.nextElementSibling ?? null : n.previousElementSibling;
			return (e || a) && Se(n, e), Ze();
		}
		let o = e === "arrowleft" || e === "arrowright" ? "columns" : "rows", s = Zx(n, i), { start: c, end: u } = s[o], d = i[o].tracks.length + (o === "rows" ? 2 : 1), f = a ? 1 : -1;
		t ? s[o] = {
			start: c,
			end: Ix(u + f, c + 1, d)
		} : c + f >= 1 && u + f <= d && (s[o] = {
			start: c + f,
			end: u + f
		}), (s[o].start !== c || s[o].end !== u) && oe([...r.children], () => {
			le(i), V(n, i, s);
		});
	}
	function Re(e, t, n) {
		let r = Qx(e.parentElement), i = Zx(e, r), a = [...e.parentElement.children], o = L(a), s = !1, c = r.columns.tracks, u = r.rows.tracks, d = {
			columns: i.columns.end - i.columns.start,
			rows: i.rows.end - i.rows.start
		}, f = {
			column: F(c, t.x) - i.columns.start,
			row: F(u, t.y) - i.rows.start
		}, p = e.getBoundingClientRect(), m = n ? null : eS(e), h = null, g = a.filter((t) => t !== e && t.getClientRects().length && !/^(absolute|fixed)$/.test(getComputedStyle(t).position)).map((e) => ({
			element: e,
			rect: e.getBoundingClientRect(),
			lines: Zx(e, r)
		}));
		return {
			move(a) {
				let { clientX: _, clientY: v, altKey: y } = a, b = Math.max(r.left - _, _ - r.left - r.width, r.top - v, v - r.top - r.height) > 24;
				if (m && b) {
					re(o), s = !1, m.hold(p.left + _ - t.x, p.top + v - t.y), h = Be(e, a);
					return;
				}
				h = l.indicator = null;
				let x = {
					columns: { ...i.columns },
					rows: { ...i.rows }
				}, S = [], C = !n && !y && g.find(({ rect: e }) => _ >= e.left && _ <= e.right && v >= e.top && v <= e.bottom), w = C ? g.filter((e) => e.lines.rows.start === C.lines.rows.start).toSorted((e, t) => e.lines.columns.start - t.lines.columns.start) : [];
				if (C && w.length < c.length) {
					let e = [...w];
					e.splice(w.filter(({ rect: e }) => e.left + e.width / 2 < _).length, 0, null);
					let t = Math.floor(c.length / e.length);
					e.forEach((n, r) => {
						let i = {
							start: 1 + r * t,
							end: r === e.length - 1 ? c.length + 1 : 1 + (r + 1) * t
						};
						n ? S.push([n.element, {
							columns: i,
							rows: n.lines.rows
						}]) : Object.assign(x, {
							columns: i,
							rows: { ...C.lines.rows }
						});
					});
				} else if (n) n.x < 0 && (x.columns.start = Math.min(ee(c, _), i.columns.end - 1)), n.x > 0 && (x.columns.end = Math.max(ee(c, _), i.columns.start + 1)), n.y < 0 && (x.rows.start = Math.min(ee(u, v), i.rows.end - 1)), n.y > 0 && (x.rows.end = Math.max(ee(u, v, 24), i.rows.start + 1));
				else {
					let e = Ix(F(c, _) - f.column, 1, Math.max(1, c.length + 1 - d.columns)), t = Math.max(1, F(u, v, 24) - f.row);
					x.columns = {
						start: e,
						end: e + d.columns
					}, x.rows = {
						start: t,
						end: t + d.rows
					};
				}
				if (s || JSON.stringify(x) !== JSON.stringify(i)) {
					s = !0, re(o), le(r);
					for (let [e, t] of S) V(e, r, t);
					V(e, r, x);
				}
				if (!m) return;
				let T = m.hold(p.left + _ - t.x, p.top + v - t.y);
				l.landing = {
					left: T.left,
					top: T.top,
					width: T.width,
					height: T.height
				};
			},
			end() {
				if (l.landing = null, h) return Ve(e, h, m);
				m?.settle(), Me([e]), z(o);
			}
		};
	}
	function U(e, t, n) {
		let r = e.element, i = ue(r, jx), [a, o] = [Ux(i.sizes[t - 2]), Ux(i.sizes[t - 1])].map(Number);
		if (!a || !o) return null;
		let s = i.sizes[t - 2].startsWith("minmax"), c = [e.columns.tracks[t - 2], e.columns.tracks[t - 1]].map((e) => e.end - e.start), u = L([r]), d = !1;
		return {
			line: !0,
			move({ clientX: e }) {
				if (!d && Math.abs(e - n.x) < 4) return;
				d = !0;
				let f = a + o, p = Ix((c[0] + e - n.x) / (c[0] + c[1]), 0, 1), m = Ix(Math.round(p * f * 4) / 4, .25, f - .25), h = [...i.sizes];
				for (let [e, n] of [[t - 2, m], [t - 1, f - m]]) h[e] = s ? `minmax(0, ${n}fr)` : `${n}fr`;
				re(u), N(r, jx, j({
					sizes: h,
					names: i.names
				})), l.note = {
					left: e + 14,
					top: n.y + 18,
					text: `${m}fr ${f - m}fr`
				};
			},
			end() {
				l.note = null, z(u);
			}
		};
	}
	let ze = (e) => e === document.body || u.groups.has(e) || e.children.length > 0 && !Bx(e);
	function Be(e, { clientX: t, clientY: n, altKey: r }) {
		l.indicator = l.landing = null;
		let i = document.elementsFromPoint(t, n).find((t) => t !== f && t !== document.documentElement && !e.contains(t)), a = i && de(i);
		if (!a || e.contains(a)) return null;
		let o = (r) => {
			let i = Wx(r);
			return !r.contains(e) && Math.min(t - i.left, i.right - t, n - i.top, i.bottom - n) < 10;
		}, s = ze(a) && !(a !== document.body && o(a)) ? null : a, c = s ? s.parentElement : a;
		for (; c !== document.body && c.parentElement && o(c);) [s, c] = [c, c.parentElement];
		if (s === e) return null;
		if (Qx(c)) {
			let e = Wx(c);
			return l.landing = {
				left: e.left,
				top: e.top,
				width: e.width,
				height: e.height
			}, {
				parent: c,
				before: null
			};
		}
		let u = getComputedStyle(c), d = u.display.endsWith("flex") && u.flexDirection.startsWith("row"), p = [...c.children].filter((t) => t !== e && t !== f && t.getClientRects().length), m = s && !d && !r ? (t - Wx(s).left) / Wx(s).width : .5;
		if (m < 1 / 3 || m > 2 / 3) {
			let e = Wx(s);
			return l.indicator = {
				left: (m > 2 / 3 ? e.right : e.left) - 1,
				top: e.top,
				width: 2,
				height: e.height
			}, {
				pair: s,
				after: m > 2 / 3
			};
		}
		let h = (e) => d ? e.left + e.width / 2 : e.top + e.height / 2, g = p.find((e) => (d ? t : n) < h(Wx(e))) ?? null, _ = g ?? p.at(-1);
		if (!_) {
			let e = Wx(c);
			return l.landing = {
				left: e.left,
				top: e.top,
				width: e.width,
				height: e.height
			}, {
				parent: c,
				before: g
			};
		}
		let v = Wx(_);
		return l.indicator = d ? {
			left: (g ? v.left : v.right) - 1,
			top: v.top,
			width: 2,
			height: v.height
		} : {
			left: v.left,
			top: (g ? v.top : v.bottom) - 1,
			width: v.width,
			height: 2
		}, {
			parent: c,
			before: g
		};
	}
	function Ve(e, t, n) {
		l.indicator = l.landing = null;
		let r = e.getBoundingClientRect();
		t?.pair ? Ue(t.pair, e, t.after) : t && Se(e, t.before, t.parent), n.hold(r.left, r.top), n.settle();
	}
	function He(e, t) {
		let n = e.getBoundingClientRect(), r = eS(e), i;
		return {
			move(a) {
				r.hold(n.left + a.clientX - t.x, n.top + a.clientY - t.y), i = Be(e, a);
			},
			end: () => Ve(e, i, r)
		};
	}
	function Ue(e, t, n) {
		he();
		let r = e.parentElement, i = document.createElement("div"), a = n ? [e, t] : [t, e], o = [e, t].toSorted((e, t) => e.compareDocumentPosition(t) & 4 ? 1 : -1).map((e) => [
			e,
			e.parentElement,
			e.nextSibling
		]), s = () => {
			r.insertBefore(i, e), i.append(...a), u.groups.add(i);
		};
		R(() => {
			let e = L([i, ...a]);
			s(), N(i, "display", "grid"), N(i, jx, `repeat(12, ${Nx})`), N(a[0], "grid-column", "1 / span 6"), N(a[1], "grid-column", "7 / span 6");
			for (let e of a) N(e, "grid-row", "");
			ae({
				undo: () => {
					for (let [e, t, n] of o) t.insertBefore(e, n);
					i.remove(), u.groups.delete(i);
				},
				redo: s
			}), z(e);
		}), pe([t]);
	}
	function We(e, t) {
		let n = e.element;
		return n === document.body || !n.parentElement ? null : Qx(n.parentElement) ? Re(n, e, t) : t ? null : He(n, e);
	}
	let W = "", Ge = !1;
	function Ke() {
		if (Ge = l.on, !l.on) return;
		requestAnimationFrame(Ke), l.selected.some((e) => !e.isConnected) && pe(l.selected.filter((e) => e.isConnected));
		let e = [], t = (t, n, r) => e.push({
			kind: t,
			left: n.left,
			top: n.top,
			width: n.width,
			height: n.height,
			...r
		}), n = l.selected.at(-1), r = n?.parentElement && n !== document.body ? Qx(n.parentElement) : null, i = n ? Qx(n) : null, a = l.drag?.grid ? r : i ?? r;
		for (let e of [r, i]) {
			if (!e) continue;
			let n = e === a ? "" : " quiet";
			for (let r of e.columns.tracks) t(`strip${n}`, {
				left: r.start,
				top: e.top,
				width: r.end - r.start,
				height: e.height
			});
			for (let r of e.rows.tracks) t(`rule${n}`, {
				left: e.left,
				top: r.start,
				width: e.width,
				height: r.end - r.start
			});
		}
		l.hover && !l.drag && !l.selected.includes(l.hover) && t("hover", l.hover.getBoundingClientRect());
		for (let e of l.selected) t("selected", e.getBoundingClientRect());
		if (n) {
			let i = n.getBoundingClientRect();
			if (t("tag", {
				left: i.left,
				top: Math.max(i.top, 16),
				width: "auto",
				height: "auto"
			}, { text: me(n) }), r && !l.drag?.flow) for (let t of [
				-1,
				0,
				1
			]) for (let n of [
				-1,
				0,
				1
			]) (t || n) && e.push({
				kind: "handle",
				left: i.left + (t + 1) / 2 * i.width,
				top: i.top + (n + 1) / 2 * i.height,
				x: t,
				y: n
			});
		}
		if (a && (!l.drag || l.drag.line)) {
			let t = (t, n, r, i) => e.push({
				kind: "badge",
				left: r,
				top: i,
				axis: t,
				line: n,
				text: a[t].names[n - 1]?.join(" ") || `${n}`
			}), n = a.top > 28 ? a.top - 12 : a.top + 12, r = a.left > 28 ? a.left - 14 : a.left + 14;
			for (let e = 1; e <= a.columns.tracks.length + 1 && a.columns.tracks.length; e++) t("columns", e, P(a.columns.tracks, e), n);
			for (let e = 1; e <= a.rows.tracks.length + 1 && a.rows.tracks.length; e++) t("rows", e, r, P(a.rows.tracks, e));
			a.columns.tracks.length && !a.columns.subgrid && !l.drag && e.push({
				kind: "badge add",
				left: a.columns.tracks.at(-1).end + 22,
				top: n,
				add: "columns",
				text: "+"
			});
		}
		if (n?.children.length && (!l.drag || l.drag.spacing)) {
			let r = n.getBoundingClientRect(), a = getComputedStyle(n), o = {
				left: r.left + Fx(a.borderLeftWidth),
				right: r.right - Fx(a.borderRightWidth),
				top: r.top + Fx(a.borderTopWidth),
				bottom: r.bottom - Fx(a.borderBottomWidth)
			}, s = {
				left: Fx(a.paddingLeft),
				right: Fx(a.paddingRight),
				top: Fx(a.paddingTop),
				bottom: Fx(a.paddingBottom)
			}, c = {
				x: (Math.max(o.left, 0) + Math.min(o.right, innerWidth)) / 2,
				y: (Math.max(o.top, 0) + Math.min(o.bottom, innerHeight)) / 2
			}, u = (t, n, r, i) => e.push({
				kind: r ? "grip" : "grip wide",
				left: t,
				top: n,
				...i
			});
			for (let e of l.drag?.sides ?? []) {
				let n = e === "left" || e === "right";
				t("band", {
					left: e === "right" ? o.right - s.right : o.left,
					top: e === "bottom" ? o.bottom - s.bottom : o.top,
					width: n ? s[e] : o.right - o.left,
					height: n ? o.bottom - o.top : s[e]
				});
			}
			if (r.width > 64 && r.height > 64 && (u(o.left + Gx(s.left), c.y, !0, {
				space: "padding",
				side: "left"
			}), u(o.right - Gx(s.right), c.y, !0, {
				space: "padding",
				side: "right"
			}), u(c.x, o.top + Gx(s.top), !1, {
				space: "padding",
				side: "top"
			}), u(c.x, o.bottom - Gx(s.bottom), !1, {
				space: "padding",
				side: "bottom"
			})), i) {
				for (let e = 1; e < i.columns.tracks.length; e++) u(Kx(i.columns.tracks, e), c.y, !0, {
					space: "gap",
					axis: "columns"
				});
				for (let e = 1; e < i.rows.tracks.length; e++) u(c.x, Kx(i.rows.tracks, e), !1, {
					space: "gap",
					axis: "rows"
				});
			} else if (a.display.endsWith("flex")) {
				let e = a.flexDirection.startsWith("row"), t = [...n.children].filter((e) => e.getClientRects().length).map((e) => e.getBoundingClientRect());
				for (let n = 1; n < t.length; n++) {
					let [r, i] = [t[n - 1], t[n]];
					e ? u((r.right + i.left) / 2, c.y, !0, {
						space: "gap",
						axis: "columns"
					}) : u(c.x, (r.bottom + i.top) / 2, !1, {
						space: "gap",
						axis: "rows"
					});
				}
			}
		}
		l.landing && t("landing", l.landing), l.note && e.push({
			kind: "note",
			...l.note
		}), l.indicator && t("drop", l.indicator);
		let o = JSON.stringify(e);
		o !== W && (W = o, m.replaceChildren(...e.map(({ kind: e, left: t, top: n, width: r, height: i, text: a, ...o }) => {
			let s = nS("div", {
				class: e,
				style: `left:${t}px;top:${n}px;${r === void 0 ? "" : `width:${qx(r)};height:${qx(i)}`}`
			}, a ?? "");
			return e === "handle" && (s.style.cursor = `${o.y < 0 ? "n" : o.y > 0 ? "s" : ""}${o.x < 0 ? "w" : o.x > 0 ? "e" : ""}-resize`), Object.assign(s.dataset, o), s;
		})), m.grid = a);
	}
	m.addEventListener("pointerdown", (e) => {
		let { x: t, y: n } = e.target.dataset, r = l.selected.at(-1);
		if (e.target.matches(".grip") && r) e.preventDefault(), l.drag = Ne(r, e.target.dataset, {
			x: e.clientX,
			y: e.clientY
		});
		else if (e.target.matches(".badge") && m.grid) {
			let { axis: t, line: n, add: r } = e.target.dataset;
			if (e.preventDefault(), r) return De(m.grid.element, jx, m.grid.columns.tracks.length + 1);
			t === "columns" && !m.grid.columns.subgrid && (l.drag = U(m.grid, Number(n), {
				x: e.clientX,
				y: e.clientY
			}));
		} else e.target.matches(".handle") && r && (e.preventDefault(), l.drag = We({
			element: r,
			x: e.clientX,
			y: e.clientY
		}, {
			x: Number(t),
			y: Number(n)
		}), l.drag && (l.drag.grid = !0));
	}), m.addEventListener("dblclick", (e) => {
		let { axis: t, line: n } = e.target.dataset, r = m.grid;
		if (e.target.matches(".badge") && r && t) {
			if (r[t].subgrid) return G("Name this line on the grid it comes from");
			Object.assign(v.style, {
				left: e.target.style.left,
				top: e.target.style.top
			}), v.value = r[t].names[n - 1]?.join(" ") ?? "", v.hidden = !1, v.focus(), v.select(), v.commit = () => Fe(r.element, t, Number(n), v.value);
		}
	}), v.addEventListener("change", () => v.commit()), v.addEventListener("blur", () => v.hidden = !0), v.addEventListener("keydown", (e) => e.key === "Enter" && v.blur());
	let qe = "", Je;
	function G(e) {
		qe = e, clearTimeout(Je), Je = setTimeout(() => {
			qe = "", Ze();
		}, 2400), Ze();
	}
	let Ye = {
		state: l,
		isMac: n,
		message: () => qe,
		messageAbove: () => h.getBoundingClientRect().bottom + 56 > innerHeight,
		count: () => ie().count,
		breakpoints: Xx,
		setFrom(e) {
			l.from = e, Ze();
		},
		label: me,
		geometry: Qx,
		select: pe,
		toggle: ot,
		group: be,
		ungroup: xe,
		duplicate: we,
		remove: Te,
		reset: Qe,
		copy: $e,
		undo: () => d.done.length ? ce() : G("Nothing to undo"),
		redo: () => d.undone.length ? B() : G("Nothing to redo"),
		setLayout: Ee,
		setCount: De,
		setValue: Oe,
		setFit: je,
		fitted: ke,
		holdsText: Bx,
		written: (e, t) => D(e, t) || $x(e, t),
		assign: (e, t, n) => oe([e], () => I(e, t, n)),
		gapOf(e) {
			let t = getComputedStyle(e).gap;
			return _(D(e, "gap")) ?? (D(e, "gap") || (t === "normal" ? "" : t));
		},
		setGap: (e, t) => Oe(e, "gap", g(t, !!getComputedStyle(document.documentElement).getPropertyValue("--spacing"))),
		setSubgrid(e, t, n) {
			oe([e], () => N(e, t, n ? "subgrid" : D(e, t) === "subgrid" ? "" : "none"));
		},
		placeOf(e, t) {
			let { columns: n, rows: r } = Zx(e, t);
			return `Column ${n.start} / ${n.end}, row ${r.start} / ${r.end}`;
		},
		clearPlace(e) {
			if (!D(e, "grid-column") && !D(e, "grid-row")) return G("The grid already places it");
			oe([e], () => ["grid-column", "grid-row"].forEach((t) => N(e, t, "")));
		},
		setSeveral(e) {
			l.several = e, Ze();
		}
	}, Xe = !1;
	function Ze() {
		Xe || (Xe = !0, setTimeout(() => {
			Xe = !1, x(Ye);
		}));
	}
	function Qe() {
		if (!d.done.length) return G("Nothing to put back");
		for (; d.done.length;) {
			let e = d.done.pop();
			e.undo(), d.undone.push(e);
		}
		ve(), pe(l.selected.filter((e) => e.isConnected));
	}
	async function $e() {
		let { count: e, text: t } = ie();
		if (!e) return G("No changes to copy yet");
		try {
			await navigator.clipboard.writeText(t);
		} catch {
			let e = nS("textarea", { style: "position:fixed;opacity:0" });
			e.value = t, p.append(e), e.select(), document.execCommand("copy"), e.remove();
		}
		l.copied = !0, setTimeout(() => {
			l.copied = !1, Ze();
		}, 1600), Ze();
	}
	h.addEventListener("pointerdown", (e) => {
		if (!e.target.closest("header") || e.target.closest("button")) return;
		let t = h.getBoundingClientRect(), n = {
			x: e.clientX - t.left,
			y: e.clientY - t.top
		}, r = (e) => Object.assign(h.style, {
			left: `${Ix(e.clientX - n.x, 0, innerWidth - t.width)}px`,
			top: `${Ix(e.clientY - n.y, 0, innerHeight - 40)}px`,
			right: "auto",
			bottom: "auto"
		});
		addEventListener("pointermove", r), addEventListener("pointerup", () => removeEventListener("pointermove", r), { once: !0 });
	});
	let et = (e) => {
		l.on && !S(e) && (e.preventDefault(), e.stopPropagation());
	};
	function tt(e) {
		if (!l.on || S(e) || e.button !== 0) return;
		if (e.pointerType === "touch") return nt(e);
		et(e), p.activeElement?.blur();
		let t = de(e.target);
		if (!t) return;
		let n = l.selected.find((e) => e.contains(t));
		if (e.metaKey || e.ctrlKey || e.shiftKey) return pe(n ? l.selected.filter((e) => e !== n) : [...l.selected, fe(t)]);
		n || pe([fe(t)]), l.press = {
			element: n ?? l.selected[0],
			inside: n && n !== t ? Yx(n, t) : null,
			x: e.clientX,
			y: e.clientY
		};
	}
	function nt(e) {
		l.touch || (l.touch = !0, Ze());
		let t = de(e.target);
		if (!t) return;
		let { tap: n } = l, r = n && e.timeStamp - n.time < 350 && Math.hypot(e.clientX - n.x, e.clientY - n.y) < 30;
		l.tap = r ? null : {
			time: e.timeStamp,
			x: e.clientX,
			y: e.clientY
		};
		let i = l.selected.find((e) => e.contains(t));
		r ? (l.zoom = !0, p.activeElement?.blur(), l.press = null, l.several ? pe(i ? l.selected.filter((e) => e !== i) : [...l.selected, fe(t)]) : pe([fe(t)])) : i && (l.press = {
			element: i,
			inside: null,
			touch: !0,
			x: e.clientX,
			y: e.clientY
		});
	}
	function rt(e) {
		if (!l.on) return;
		if (l.drag) return l.drag.move(e);
		if (l.press) return Math.hypot(e.clientX - l.press.x, e.clientY - l.press.y) < 4 ? void 0 : (pe([l.press.element]), l.drag = We(l.press), l.drag && (l.drag[Qx(l.press.element.parentElement) ? "grid" : "flow"] = !0), l.press = l.drag ? l.press : null, l.drag?.move(e));
		let t = S(e) || e.pointerType === "touch" ? null : de(document.elementFromPoint(e.clientX, e.clientY));
		l.hover = t && fe(t);
	}
	function it() {
		l.drag ? (l.drag.end(), l.drag = null, Ze()) : l.press?.inside ? pe([l.press.inside]) : l.press && !l.press.touch && l.selected.length > 1 && pe([l.press.element]), l.press = null;
	}
	function at(e) {
		let t = e.metaKey || e.ctrlKey;
		if (c?.matches(e)) return e.preventDefault(), ot();
		if (!l.on) return;
		let n = e.composedPath()[0];
		if (!S(e) && (n.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(n.tagName))) return;
		if (S(e) && /^(INPUT|SELECT|TEXTAREA)$/.test(n.tagName)) return e.key === "Escape" && n.blur();
		let r = e.key.toLowerCase();
		if (S(e) && (e.composedPath().includes(b) || r.startsWith("arrow") || [
			"enter",
			"tab",
			" "
		].includes(r))) return;
		let i = l.selected.at(-1);
		if (t && r === "g") (e.shiftKey ? xe : be)();
		else if (t && r === "z") (e.shiftKey ? B : ce)();
		else if (t && r === "d") we();
		else if (t || e.altKey && !r.startsWith("arrow")) return;
		else if ((r === "delete" || r === "backspace") && i) Te();
		else if (r === "escape" && l.selected.length) pe([]);
		else if (r === "escape") ot(!1);
		else if (r === "enter" && i) {
			let t = e.shiftKey ? i === document.body ? null : i.parentElement : i.firstElementChild;
			t && pe([t]);
		} else if (r === "tab" && i) {
			let t = e.shiftKey ? i.previousElementSibling : i.nextElementSibling;
			t && t !== f && pe([t]);
		} else if (r.startsWith("arrow") && i) e.altKey ? Le(r, !0) : e.shiftKey ? Le(r, !1) : Ie(r);
		else return;
		e.preventDefault(), e.stopPropagation();
	}
	function ot(e = !l.on) {
		if (e !== l.on) {
			l.on = e, h.hidden = !e, y.hidden = e || !a, l.hover = l.press = l.drag = null, W = "", m.replaceChildren(), e && (f.isConnected || document.documentElement.append(f), Ze(), Ge || requestAnimationFrame(Ke));
			try {
				sessionStorage.setItem(i, e ? "1" : "");
			} catch {}
			s?.(e), Jx();
		}
	}
	addEventListener("pointerdown", tt, !0), addEventListener("pointermove", rt, !0), addEventListener("pointerup", it, !0), addEventListener("pointercancel", it, !0), addEventListener("touchmove", (e) => l.on && (l.press || l.drag) && e.cancelable && e.preventDefault(), {
		capture: !0,
		passive: !1
	}), addEventListener("touchend", (e) => {
		l.zoom && e.cancelable && e.preventDefault(), l.zoom = !1;
	}, {
		capture: !0,
		passive: !1
	}), addEventListener("keydown", at, !0);
	for (let e of [
		"click",
		"dblclick",
		"auxclick",
		"mousedown",
		"mouseup",
		"dragstart",
		"submit"
	]) addEventListener(e, et, !0);
	document.documentElement.append(f), Ze(), fetch("/__compose").then((e) => e.ok && e.headers.get("content-type") === null ? e.text() : "").then((e) => {
		l.file = /^[\w./-]+\.md$/.test(e) ? e : "", Ze();
	}).catch(() => {}), ye();
	try {
		sessionStorage.getItem("compose:on") && ot(!0);
	} catch {}
	let K = {
		toggle: ot,
		get active() {
			return l.on;
		},
		changes: () => ie(),
		commands() {
			let { count: e } = ie();
			return [{
				id: "compose",
				name: l.on ? "Close Compose" : "Compose this page",
				keys: c?.shown,
				run: () => ot()
			}, ...e ? [{
				id: "compose-copy",
				name: `Copy ${e} layout ${e === 1 ? "change" : "changes"}`,
				run: $e
			}, {
				id: "compose-reset",
				name: "Reset layout changes",
				run: Qe
			}] : []];
		}
	};
	return Jx(), K;
}
export { rS as start };
