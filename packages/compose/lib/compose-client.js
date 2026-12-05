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
function ee(e) {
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
function A({ sizes: e, names: t }) {
	if (!e.length) return "none";
	let n = (e) => t[e]?.length ? [`[${t[e].join(" ")}]`] : [], r = [...n(0)];
	for (let i = 0; i < e.length;) {
		let a = 1;
		for (; i + a < e.length && e[i + a] === e[i] && !t[i + a]?.length;) a++;
		r.push(a > 1 ? `repeat(${a}, ${e[i]})` : e[i]), i += a, r.push(...n(i));
	}
	return r.join(" ");
}
function te(e, t, n) {
	let r = [...e.sizes], i = e.names.map((e) => [...e]);
	for (; r.length < t;) r.push(r.at(-1) ?? n), i.splice(-1, 0, []);
	for (; r.length > Math.max(t, 1);) r.pop(), i.splice(-2, 1);
	return {
		sizes: r,
		names: i
	};
}
function j(e, { start: t, extent: n, gap: r = 0, distribute: i = "normal" }) {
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
function M(e, t) {
	return e.length ? t <= 1 ? e[0].start : t > e.length ? e.at(-1).end : (e[t - 2].end + e[t - 1].start) / 2 : 0;
}
function ne(e, t, n = 0) {
	if (!e.length) return 1;
	if (n && t > e.at(-1).end + n) return e.length + 2;
	let r = 1;
	for (let n = 2; n <= e.length + 1; n++) Math.abs(M(e, n) - t) < Math.abs(M(e, r) - t) && (r = n);
	return r;
}
function re(e, t, n = 0) {
	if (!e.length) return 0;
	if (n && t > e.at(-1).end + n) return e.length;
	let r = 0, i = ({ start: e, end: n }) => t < e ? e - t : t > n ? t - n : 0;
	return e.forEach((t, n) => {
		i(t) < i(e[r]) && (r = n);
	}), r;
}
var N = (e) => /^span \d+$/.test(e) ? Number(e.slice(5)) : null;
function ie(e, { start: t, end: n, from: r, to: i }) {
	let a = e.length, o = (e) => /^-?\d+$/.test(e) ? Number(e) > 0 ? Number(e) : a + 2 + Number(e) : null, s = o(t), c = o(n);
	if (s === null && c !== null && N(t) && (s = c - N(t)), s === null) {
		s = 1;
		for (let t = 2; t <= a; t++) e[t - 1].start <= r + 1 && (s = t);
	}
	if (c === null && N(n) && (c = s + N(n)), c === null) for (c = s + 1; c <= a && e[c - 2].end < i - 1;) c++;
	return s = Math.max(1, s), {
		start: s,
		end: Math.max(s + 1, c)
	};
}
function ae(e, t, n) {
	let r = (t) => e[t - 1]?.find((t) => e.filter((e) => e.includes(t)).length === 1), i = r(t) ?? t;
	return r(n) ? `${i} / ${r(n)}` : n - t === 1 && typeof i == "number" ? `${i}` : `${i} / span ${n - t}`;
}
// \0virtual:compose-panel-styles
var oe = "@layer reset;/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{*,:before,:after,::backdrop{--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}@layer theme{:host,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:.25rem;--font-weight-medium:500;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--ease-out:cubic-bezier(0, 0, .2, 1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--text-body:.875rem;--text-body--line-height:1.25rem;--text-control:.8125rem;--text-control--line-height:1.25rem;--text-label:.75rem;--text-label--line-height:1rem;--text-title:1.25rem;--text-title--line-height:1.375rem;--text-title--font-weight:var(--weight-bold);--text-title--letter-spacing:-.0125em;--text-reading-subheading:1rem;--text-reading-subheading--line-height:1.5rem;--text-reading-subheading--font-weight:var(--weight-bold);--text-reading-heading:1.25rem;--text-reading-heading--line-height:1.75rem;--text-reading-heading--font-weight:var(--weight-bold);--text-reading-heading--letter-spacing:-.0125em;--text-reading-display:1.5rem;--text-reading-display--line-height:2rem;--text-reading-display--font-weight:var(--weight-bold);--text-reading-display--letter-spacing:-.02em;--color-bleed:var(--bleed);--shadow-raised:inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color);--shadow-button:var(--button-secondary-shadow,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-lifted:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-primary:var(--button-primary-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-primary-lifted:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-primary-bevel:var(--button-primary-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--shadow-button-quiet:var(--button-quiet-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-quiet-lifted:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-quiet-bevel:var(--button-quiet-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--shadow-button-danger:var(--button-danger-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-danger-lifted:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-danger-bevel:var(--button-danger-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--animate-enter:enter .16s cubic-bezier(.2, .9, .3, 1);--animate-exit:exit .11s ease-in forwards;--animate-fade-in:fade-in .16s ease-out;--animate-fade-out:fade-out .11s ease-in forwards;--animate-indeterminate:indeterminate 1.6s cubic-bezier(.65, 0, .35, 1) infinite}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}:host{color-scheme:light dark}@media (pointer:coarse){:host{--text-control:1rem}}[data-placement=bottom]{--enter-y:-4px}[data-placement=top]{--enter-y:4px}[data-placement=left]{--enter-x:4px}[data-placement=right]{--enter-x:-4px}:host{--focus-ring-offset:2px;--button-radius:var(--radius-lg);--button-font-weight:var(--weight-medium);--button-padding-x:calc(var(--spacing) * 2);--button-padding-y:calc(var(--spacing) * 1.5);--button-small-padding-x:calc(var(--spacing) * 1.5);--button-small-padding-y:var(--spacing);--button-shadow:var(--shadow-raised-color);--button-filled-rim:.84;--button-filled-contact:67%;--button-filled-light:4%;--button-filled-depth:.02;--button-filled-depth-chroma:1.14;--button-filled-hover-light:12%;--button-filled-bevel:20%;--button-filled-highlight:.05;--button-filled-highlight-chroma:.85;--button-filled-highlight-bottom:80%;--button-filled-shade-dark:20%;--button-filled-top-line-dark:64%;--button-filled-bottom-line-dark:32%;--button-filled-bottom-line-dark-strength:80%;--button-danger-top-line-dark-strength:48%;--button-danger-bottom-line-dark-strength:36%;--button-press-scale:.975;--chip-radius:var(--radius-lg);--chip-medium-radius:var(--radius-lg);--chip-small-radius:var(--radius-md);--chip-padding-x:calc(var(--spacing) * 3);--chip-icon-padding-x:calc(var(--spacing) * 2);--chip-padding-y:calc(var(--spacing) * 1.5);--chip-medium-padding-x:calc(var(--spacing) * 2);--chip-medium-icon-padding-x:var(--spacing);--chip-medium-padding-y:var(--spacing);--chip-small-padding-x:calc(var(--spacing) * 1.5);--chip-small-icon-padding-x:calc(var(--spacing) * .75);--chip-small-padding-y:calc(var(--spacing) * .5);--chip-shadow:var(--shadow-raised-color);--chip-press-scale:.97;--file-badge-font-weight:var(--weight-bold);--file-badge-radius:var(--radius-sm);--file-badge-padding-x:var(--spacing);--keyboard-radius:var(--radius-sm);--keyboard-padding-x:calc(var(--spacing) * 1.5);--keyboard-padding-y:calc(var(--spacing) * .25);--keyboard-shadow:var(--shadow-raised-color);--toggle-button-group-radius:var(--radius-lg);--toggle-button-group-inset:calc(var(--spacing) * .75);--toggle-button-group-font-weight:var(--weight-medium);--toolbar-gap:var(--spacing);--field-radius:var(--radius-lg);--field-label-font-weight:var(--weight-medium);--field-padding-x:calc(var(--spacing) * 3);--field-padding-y:calc(var(--spacing) * 1.5);--field-small-padding-x:calc(var(--spacing) * 2.5);--field-small-padding-y:var(--spacing);--field-shadow:var(--shadow-raised-color);--checkbox-radius:var(--radius-sm);--checkbox-shadow:var(--shadow-raised-color);--checkbox-press-scale:.9;--radio-shadow:var(--shadow-raised-color);--radio-press-scale:.9;--switch-radius:var(--radius-md);--switch-group-padding-y:var(--list-divided-padding-y);--calendar-day-radius:var(--radius-md);--calendar-heading-font-weight:var(--weight-medium);--color-area-radius:var(--radius-lg);--color-slider-radius:var(--radius-lg);--color-swatch-picker-gap:calc(var(--spacing) * 2);--color-swatch-picker-item-radius:var(--radius-lg);--color-swatch-picker-item-size:calc(var(--spacing) * 8);--drop-zone-radius:var(--radius-lg);--drop-zone-padding:calc(var(--spacing) * 6);--avatar-font-weight:var(--weight-bold);--code-radius:var(--radius-xl);--grid-list-gap:calc(var(--spacing) * .5);--grid-list-columns:repeat(auto-fill, minmax(8rem, 1fr));--grid-list-item-radius:var(--radius-lg);--grid-list-item-padding-x:calc(var(--spacing) * 3);--grid-list-item-padding-y:calc(var(--spacing) * 1.5);--grid-list-tile-padding:calc(var(--spacing) * 2);--grid-list-tile-edge-width:1px;--swatch-radius:var(--radius-lg);--swatch-medium-radius:var(--radius-md);--swatch-field-radius:var(--radius-sm);--swatch-small-radius:3px;--table-radius:var(--radius-lg);--table-column-font-weight:var(--weight-medium);--table-cell-padding-x:calc(var(--spacing) * 3);--table-cell-padding-y:calc(var(--spacing) * 2.5);--table-compact-cell-padding-y:calc(var(--spacing) * 1.5);--tag-radius:var(--radius-lg);--tag-padding-x:calc(var(--spacing) * 2);--tag-padding-y:var(--spacing);--alert-radius:var(--radius-lg);--alert-title-font-weight:var(--weight-medium);--alert-padding:calc(var(--spacing) * 3);--card-radius:var(--radius-xl);--card-title-font-weight:var(--weight-medium);--card-figure-size:1.75rem;--card-figure-line-height:2rem;--card-figure-letter-spacing:-.02em;--card-padding:calc(var(--spacing) * 4);--card-gap:calc(var(--spacing) * 3);--card-figure-title-gap:var(--spacing);--card-figure-gap:calc(var(--spacing) * 6);--scribble-width:1.4375rem;--scribble-height:1rem;--list-item-gap:calc(var(--spacing) * 2);--list-divided-padding-y:calc(var(--spacing) * 3);--list-plain-gap:calc(var(--spacing) * 2);--empty-state-icon-radius:var(--radius-xl);--empty-state-title-font-weight:var(--weight-medium);--empty-state-padding-x:calc(var(--spacing) * 6);--empty-state-padding-y:calc(var(--spacing) * 12);--progress-bar-height:var(--spacing);--status-badge-font-weight:var(--weight-medium);--status-badge-padding-x:calc(var(--spacing) * 2);--status-badge-padding-y:calc(var(--spacing) * .5);--toast-radius:var(--radius-lg);--toast-title-font-weight:var(--weight-medium);--toast-shadow:var(--shadow-overlay-color);--aside-signpost-rule-width:2px;--aside-afterthought-rule-width:1px;--quote-font-family:var(--typeface-quote);--quote-font-size:1.5rem;--message-radius:var(--radius-lg);--message-padding-x:calc(var(--spacing) * 3);--message-padding-top:calc(var(--spacing) * 1.5);--message-padding-bottom:calc(var(--spacing) * 1.5);--message-list-gap:calc(var(--spacing) * 6);--suggestions-gap:calc(var(--spacing) * 2);--source-radius:calc(infinity * 1px);--sources-gap:calc(var(--spacing) * 1.5);--sources-row-gap:calc(var(--spacing) * 1.5);--source-gap:var(--spacing);--source-padding-x:calc(var(--spacing) * 1.5);--source-padding-y:calc(var(--spacing) * .5);--source-max-width:calc(var(--spacing) * 64);--activity-gap:calc(var(--spacing) * 2);--activity-group-gap:calc(var(--spacing) * 1.5);--activity-group-triangle-gap:var(--spacing);--activity-group-indent:calc(var(--spacing) * 3);--activity-group-padding-top:calc(var(--spacing) * 1.5);--reasoning-gap:calc(var(--spacing) * 2);--reasoning-mark-gap:calc(var(--spacing) * 2);--reasoning-triangle-gap:var(--spacing);--reasoning-indent:calc(var(--reasoning-mark-gap) + 7.5px);--reasoning-padding-top:calc(var(--activity-group-padding-top) + 3.75px);--approval-radius:calc(var(--radius-lg) + var(--approval-padding));--approval-padding:calc(var(--spacing) * 2);--approval-gap:calc(var(--spacing) * 2);--option-radius:var(--radius-sm);--option-selected-font-weight:var(--weight-medium);--option-list-padding:var(--spacing);--option-padding-x:calc(var(--spacing) * 3);--option-padding-y:calc(var(--spacing) * 1.5);--dialog-padding:calc(var(--spacing) * 6);--dialog-popover-padding:calc(var(--spacing) * 4);--dialog-heading-padding-right:calc(var(--spacing) * 10);--modal-radius:var(--radius-xl);--modal-max-height:100%;--modal-shadow:var(--shadow-overlay-color);--popover-radius:var(--radius-lg);--popover-shadow:var(--shadow-overlay-color);--drawer-radius:var(--radius-xl);--drawer-push-width:calc(var(--spacing) * 80);--drawer-shadow:var(--shadow-overlay-color);--tooltip-radius:var(--radius-lg);--tooltip-padding-x:calc(var(--spacing) * 2.5);--tooltip-padding-y:calc(var(--spacing) * 1.5);--breadcrumbs-font-weight:var(--weight-medium);--disclosure-header-font-weight:var(--weight-medium);--disclosure-header-padding-y:calc(var(--spacing) * 4);--disclosure-header-small-padding-y:calc(var(--spacing) * 1.5);--disclosure-panel-padding-bottom:calc(var(--spacing) * 4);--navigation-width:calc(var(--spacing) * 60);--navigation-height:100dvh;--navigation-padding-x:calc(var(--spacing) * 3);--navigation-padding-y:calc(var(--spacing) * 6);--navigation-tree-item-radius:var(--radius-lg);--navigation-tree-item-font-weight:var(--weight-medium);--navigation-tree-item-padding-x:calc(var(--spacing) * 3);--navigation-tree-item-padding-y:calc(var(--spacing) * 1.5);--link-radius:var(--radius-sm);--link-underline-offset:2px;--pagination-current-radius:var(--radius-lg);--pagination-gap:var(--spacing);--tabs-gap:calc(var(--spacing) * 5);--tab-list-gap:calc(var(--spacing) * 6);--tab-font-weight:var(--weight-medium)}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.static{position:static}.inset-0{inset:0}.inset-y-0{inset-block:0}.start-0\\.5{inset-inline-start:calc(var(--spacing) * .5)}.start-\\[calc\\(var\\(--field-padding-x\\)-2px\\)\\]{inset-inline-start:calc(var(--field-padding-x) - 2px)}.start-\\[calc\\(var\\(--field-small-padding-x\\)-2px\\)\\]{inset-inline-start:calc(var(--field-small-padding-x) - 2px)}.end-0\\.5{inset-inline-end:calc(var(--spacing) * .5)}.top-0{top:0}.top-full{top:100%}.right-0{right:0}.bottom-full{bottom:100%}.left-0{left:0}.isolate{isolation:isolate}.-z-10{z-index:calc(10 * -1)}.z-0{z-index:0}.col-span-full{grid-column:1/-1}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-0{margin:0}.m-auto{margin:auto}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-\\[0\\.25ch\\]{margin-inline:.25ch}.my-1\\.5{margin-block:calc(var(--spacing) * 1.5)}.my-\\[calc\\(\\(1lh-1rem\\)\\/2\\)\\]{margin-block:calc(.5lh - .5rem)}.-ms-0\\.5{margin-inline-start:calc(var(--spacing) * -.5)}.-me-0\\.5{margin-inline-end:calc(var(--spacing) * -.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.\\!grid{display:grid!important}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.table{display:table}.size-1{width:var(--spacing);height:var(--spacing)}.size-3{width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-full{width:100%;height:100%}.h-\\(--progress-bar-height\\){height:var(--progress-bar-height)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-3{height:calc(var(--spacing) * 3)}.h-\\[1cap\\]{height:1cap}.h-full{height:100%}.max-h-\\[inherit\\]{max-height:inherit}.max-h-full{max-height:100%}.min-h-0{min-height:0}.w-2{width:calc(var(--spacing) * 2)}.w-2\\/5{width:40%}.w-4{width:calc(var(--spacing) * 4)}.w-7{width:calc(var(--spacing) * 7)}.w-24{width:calc(var(--spacing) * 24)}.w-32{width:calc(var(--spacing) * 32)}.w-72{width:calc(var(--spacing) * 72)}.w-fit{width:fit-content}.w-full{width:100%}.w-px{width:1px}.max-w-64{max-width:calc(var(--spacing) * 64)}.max-w-\\[max\\(var\\(--trigger-width\\)\\,20rem\\)\\]{max-width:max(var(--trigger-width), 20rem)}.min-w-\\(--trigger-width\\){min-width:var(--trigger-width)}.min-w-0{min-width:0}.min-w-52{min-width:calc(var(--spacing) * 52)}.min-w-\\[calc\\(1lh\\+var\\(--keyboard-padding-y\\)\\*2\\)\\]{min-width:calc(1lh + var(--keyboard-padding-y) * 2)}.flex-1{flex:1}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.-rotate-90{rotate:-90deg}.animate-indeterminate{animation:var(--animate-indeterminate)}.animate-spin{animation:var(--animate-spin)}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.touch-none{touch-action:none}.resize{resize:both}.resize-y{resize:vertical}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row-reverse{flex-direction:row-reverse}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-start{justify-content:flex-start}.gap-\\(--gap\\){gap:var(--gap)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-\\[round\\(1em\\*4\\/13\\,1px\\)\\]{gap:round(.307692em,1px)}.gap-x-3{column-gap:calc(var(--spacing) * 3)}.gap-x-8{column-gap:calc(var(--spacing) * 8)}.gap-y-1\\.5{row-gap:calc(var(--spacing) * 1.5)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-\\(--button-radius\\){border-radius:var(--button-radius)}.rounded-\\(--checkbox-radius\\){border-radius:var(--checkbox-radius)}.rounded-\\(--field-radius\\){border-radius:var(--field-radius)}.rounded-\\(--keyboard-radius\\){border-radius:var(--keyboard-radius)}.rounded-\\(--option-radius\\){border-radius:var(--option-radius)}.rounded-\\(--popover-radius\\){border-radius:var(--popover-radius)}.rounded-\\(--switch-radius\\){border-radius:var(--switch-radius)}.rounded-\\(--toggle-button-group-radius\\){border-radius:var(--toggle-button-group-radius)}.rounded-\\(--tooltip-radius\\){border-radius:var(--tooltip-radius)}.rounded-\\[calc\\(var\\(--button-radius\\)\\+var\\(--tray\\)\\)\\]{border-radius:calc(var(--button-radius) + var(--tray))}.rounded-\\[calc\\(var\\(--switch-radius\\)-2px\\)\\]{border-radius:calc(var(--switch-radius) - 2px)}.rounded-\\[calc\\(var\\(--toggle-button-group-radius\\)-var\\(--inset\\,0px\\)\\)\\]{border-radius:calc(var(--toggle-button-group-radius) - var(--inset,0px))}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-bleed\\/8{border-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.border-bleed\\/8{border-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.border-muted{border-color:var(--color-muted)}.bg-\\(--checkbox-fill\\,var\\(--color-raised\\)\\){background-color:var(--checkbox-fill,var(--color-raised))}.bg-\\(--chosen\\){background-color:var(--chosen)}.bg-\\(--field-fill\\,var\\(--color-raised\\)\\){background-color:var(--field-fill,var(--color-raised))}.bg-\\(--keyboard-fill\\,var\\(--color-raised\\)\\){background-color:var(--keyboard-fill,var(--color-raised))}.bg-\\(--popover-fill\\,var\\(--color-overlay\\)\\){background-color:var(--popover-fill,var(--color-overlay))}.bg-\\(--progress-bar-fill\\,var\\(--color-ink\\)\\){background-color:var(--progress-bar-fill,var(--color-ink))}.bg-\\(--switch-handle\\,var\\(--color-knob\\)\\){background-color:var(--switch-handle,var(--color-knob))}.bg-\\(--tooltip-fill\\,var\\(--color-inverse\\)\\){background-color:var(--tooltip-fill,var(--color-inverse))}.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,black_24\\%\\,transparent\\)\\)\\]{background-color:light-dark(var(--bleed),#0000003d)}@supports (color:color-mix(in lab, red, red)){.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,black_24\\%\\,transparent\\)\\)\\]{background-color:light-dark(color-mix(in oklab,var(--bleed) 8%,transparent),oklab(0% none none/.24))}}.bg-\\[light-dark\\(var\\(--color-raised\\)\\,var\\(--color-surface\\)\\)\\]{background-color:light-dark(var(--color-raised),var(--color-surface))}.bg-bleed\\/8{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/8{background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.bg-bleed\\/12{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/12{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.bg-current{background-color:currentColor}.bg-inverse{background-color:var(--color-inverse)}.bg-overlay{background-color:var(--color-overlay)}.bg-raised{background-color:var(--color-raised)}.bg-transparent{background-color:#0000}.fill-\\(--popover-fill\\,var\\(--color-overlay\\)\\){fill:var(--popover-fill,var(--color-overlay))}.fill-current{fill:currentColor}.fill-inverse{fill:var(--color-inverse)}.fill-none{fill:none}.stroke-current{stroke:currentColor}.stroke-0{stroke-width:0}.stroke-2{stroke-width:2px}.stroke-\\[1\\.5\\]{stroke-width:1.5px}.p-\\(--inset\\){padding:var(--inset)}.p-\\(--option-list-padding\\){padding:var(--option-list-padding)}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.px-\\(--field-padding-x\\){padding-inline:var(--field-padding-x)}.px-\\(--field-small-padding-x\\){padding-inline:var(--field-small-padding-x)}.px-\\(--keyboard-padding-x\\){padding-inline:var(--keyboard-padding-x)}.px-\\(--option-padding-x\\){padding-inline:var(--option-padding-x)}.px-\\(--tooltip-padding-x\\){padding-inline:var(--tooltip-padding-x)}.px-1{padding-inline:var(--spacing)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-\\[calc\\(var\\(--button-padding-x\\)\\+var\\(--tray\\)\\)\\]{padding-inline:calc(var(--button-padding-x) + var(--tray))}.px-\\[calc\\(var\\(--button-small-padding-x\\)\\+var\\(--tray\\)\\)\\]{padding-inline:calc(var(--button-small-padding-x) + var(--tray))}.px-\\[round\\(1em\\*4\\/13\\,1px\\)\\]{padding-inline:round(.307692em,1px)}.py-\\(--field-padding-y\\){padding-block:var(--field-padding-y)}.py-\\(--field-small-padding-y\\){padding-block:var(--field-small-padding-y)}.py-\\(--keyboard-padding-y\\){padding-block:var(--keyboard-padding-y)}.py-\\(--option-padding-y\\){padding-block:var(--option-padding-y)}.py-\\(--switch-group-padding-y\\){padding-block:var(--switch-group-padding-y)}.py-\\(--tooltip-padding-y\\){padding-block:var(--tooltip-padding-y)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-\\[calc\\(var\\(--button-padding-y\\)\\+var\\(--tray\\)\\)\\]{padding-block:calc(var(--button-padding-y) + var(--tray))}.py-\\[calc\\(var\\(--button-small-padding-y\\)\\+var\\(--tray\\)\\)\\]{padding-block:calc(var(--button-small-padding-y) + var(--tray))}.ps-\\(--field-padding-x\\){padding-inline-start:var(--field-padding-x)}.ps-\\(--field-small-padding-x\\){padding-inline-start:var(--field-small-padding-x)}.ps-1\\.5{padding-inline-start:calc(var(--spacing) * 1.5)}.ps-\\[calc\\(var\\(--field-padding-x\\)\\+1\\.25rem\\)\\]{padding-inline-start:calc(var(--field-padding-x) + 1.25rem)}.ps-\\[calc\\(var\\(--field-padding-x\\)-2px\\)\\]{padding-inline-start:calc(var(--field-padding-x) - 2px)}.ps-\\[calc\\(var\\(--field-small-padding-x\\)\\+1\\.125rem\\)\\]{padding-inline-start:calc(var(--field-small-padding-x) + 1.125rem)}.ps-\\[calc\\(var\\(--field-small-padding-x\\)-2px\\)\\]{padding-inline-start:calc(var(--field-small-padding-x) - 2px)}.pe-1{padding-inline-end:var(--spacing)}.pt-1{padding-top:var(--spacing)}.pr-1\\.5{padding-right:calc(var(--spacing) * 1.5)}.pr-2{padding-right:calc(var(--spacing) * 2)}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pl-\\(--field-padding-x\\){padding-left:var(--field-padding-x)}.pl-\\(--field-small-padding-x\\){padding-left:var(--field-small-padding-x)}.pl-1{padding-left:var(--spacing)}.pl-2{padding-left:calc(var(--spacing) * 2)}.text-center{text-align:center}.text-left{text-align:left}.align-baseline{vertical-align:baseline}.font-\\(family-name\\:--typeface-body\\){font-family:var(--typeface-body)}.text-body{font-size:var(--text-body);line-height:var(--tw-leading,var(--text-body--line-height))}.text-control{font-size:var(--text-control);line-height:var(--tw-leading,var(--text-control--line-height))}.text-label{font-size:var(--text-label);line-height:var(--tw-leading,var(--text-label--line-height))}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.font-\\(--button-font-weight\\){--tw-font-weight:var(--button-font-weight);font-weight:var(--button-font-weight)}.font-\\(--field-label-font-weight\\){--tw-font-weight:var(--field-label-font-weight);font-weight:var(--field-label-font-weight)}.font-\\(--toggle-button-group-font-weight\\){--tw-font-weight:var(--toggle-button-group-font-weight);font-weight:var(--toggle-button-group-font-weight)}.font-\\(--weight-medium\\){--tw-font-weight:var(--weight-medium);font-weight:var(--weight-medium)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.whitespace-nowrap{white-space:nowrap}.text-\\(color\\:--button-danger-text\\,var\\(--color-on-danger-fill\\)\\){color:var(--button-danger-text,var(--color-on-danger-fill))}.text-\\(color\\:--button-ghost-text\\,var\\(--color-ink\\)\\){color:var(--button-ghost-text,var(--color-ink))}.text-\\(color\\:--button-outline-text\\,var\\(--color-ink\\)\\){color:var(--button-outline-text,var(--color-ink))}.text-\\(color\\:--button-primary-text\\,var\\(--color-on-primary\\)\\){color:var(--button-primary-text,var(--color-on-primary))}.text-\\(color\\:--button-quiet-text\\,var\\(--color-on-quiet\\)\\){color:var(--button-quiet-text,var(--color-on-quiet))}.text-\\(color\\:--button-secondary-text\\,var\\(--color-ink\\)\\){color:var(--button-secondary-text,var(--color-ink))}.text-\\(color\\:--checkbox-mark\\,var\\(--color-ink\\)\\){color:var(--checkbox-mark,var(--color-ink))}.text-\\(color\\:--field-text\\,var\\(--color-ink\\)\\){color:var(--field-text,var(--color-ink))}.text-\\(color\\:--keyboard-text\\,var\\(--color-ink\\)\\){color:var(--keyboard-text,var(--color-ink))}.text-\\(color\\:--option-text\\,var\\(--color-ink\\)\\){color:var(--option-text,var(--color-ink))}.text-\\(color\\:--popover-text\\,var\\(--color-ink\\)\\){color:var(--popover-text,var(--color-ink))}.text-\\(color\\:--tooltip-text\\,var\\(--color-paper\\)\\){color:var(--tooltip-text,var(--color-paper))}.text-current\\/64{color:currentColor}@supports (color:color-mix(in lab, red, red)){.text-current\\/64{color:color-mix(in oklab, currentcolor 64%, transparent)}}.text-danger{color:var(--color-danger)}.text-ink{color:var(--color-ink)}.text-muted{color:var(--color-muted)}.text-paper{color:var(--color-paper)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.opacity-0{opacity:0}.opacity-16{opacity:.16}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_var\\(--edge\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button{--tw-shadow:var(--button-secondary-shadow,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-danger{--tw-shadow:var(--button-danger-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-primary{--tw-shadow:var(--button-primary-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-quiet{--tw-shadow:var(--button-quiet-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-field{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--field-fine-edge,transparent)), 0 0 0 1px var(--tw-shadow-color,var(--field-edge,var(--edge))), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-floating{--tw-shadow:inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-floating-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-floating-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-floating-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-floating-color)), 0 6px 12px -6px var(--tw-shadow-color,var(--shadow-floating-color)), 0 12px 24px -12px var(--tw-shadow-color,var(--shadow-floating-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-handle{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-handle-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-handle-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-handle-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-handle-color)), 0 6px 12px -6px var(--tw-shadow-color,var(--shadow-handle-color)), 0 12px 24px -12px var(--tw-shadow-color,var(--shadow-handle-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-overlay{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 8px 16px -12px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 12px 32px -24px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 12px 24px -6px var(--tw-shadow-color,var(--shadow-deep-color)), 0 24px 48px -12px var(--tw-shadow-color,var(--shadow-deep-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-raised{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-shadow-none{--tw-inset-shadow:inset 0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-shadow-well{--tw-inset-shadow:inset 0 1px 1px -.5px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 1px 3px -1px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 0 0 .5px var(--tw-inset-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-0{outline-style:var(--tw-outline-style);outline-width:0}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-\\(--focus-ring-offset\\){outline-offset:var(--focus-ring-offset)}.outline-offset-2{outline-offset:2px}.outline-\\(color\\:--field-focus-ring\\,var\\(--color-ink\\)\\){outline-color:var(--field-focus-ring,var(--color-ink))}.outline-ink{outline-color:var(--color-ink)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_1px_0_var\\(--edge\\)\\]{--tw-drop-shadow-size:drop-shadow(0 1px 0 var(--tw-drop-shadow-color,var(--edge)));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,box-shadow\\,opacity\\]{transition-property:background-color,box-shadow,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[color\\,background-color\\]{transition-property:color,background-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[scale\\,opacity\\,filter\\]{transition-property:scale,opacity,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[scale\\]{transition-property:scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[stroke-dashoffset\\]{transition-property:stroke-dashoffset;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\,width\\,height\\]{transition-property:translate,width,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-base{--tw-duration:var(--duration-base);transition-duration:var(--duration-base)}.duration-fast{--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}.ease-move{--tw-ease:var(--ease-move);transition-timing-function:var(--ease-move)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.ease-standard{--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.forced-color-adjust-none{forced-color-adjust:none}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[--bevel-line\\:light-dark\\(var\\(--bevel\\)\\,transparent\\)\\]{--bevel-line:light-dark(var(--bevel),transparent)}.\\[--bevel\\:color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bevel\\)\\)\\]{--bevel:var(--fill)}@supports (color:color-mix(in lab, red, red)){.\\[--bevel\\:color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bevel\\)\\)\\]{--bevel:color-mix(in oklab,var(--fill),white var(--button-filled-bevel))}}.\\[--bleed\\:var\\(--overlay-bleed\\)\\]{--bleed:var(--overlay-bleed)}.\\[--bleed\\:var\\(--raised-bleed\\)\\]{--bleed:var(--raised-bleed)}.\\[--bottom-line-strength\\:var\\(--button-danger-bottom-line-dark-strength\\)\\]{--bottom-line-strength:var(--button-danger-bottom-line-dark-strength)}.\\[--bottom-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bottom-line-dark\\)\\)_var\\(--bottom-line-strength\\,var\\(--button-filled-bottom-line-dark-strength\\)\\)\\,transparent\\)\\)\\]{--bottom-line:light-dark(transparent,var(--fill))}@supports (color:color-mix(in lab, red, red)){.\\[--bottom-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bottom-line-dark\\)\\)_var\\(--bottom-line-strength\\,var\\(--button-filled-bottom-line-dark-strength\\)\\)\\,transparent\\)\\)\\]{--bottom-line:light-dark(transparent,color-mix(in oklab,color-mix(in oklab,var(--fill),white var(--button-filled-bottom-line-dark)) var(--bottom-line-strength,var(--button-filled-bottom-line-dark-strength)),transparent))}}.\\[--button-ghost-text\\:var\\(--color-muted\\)\\]{--button-ghost-text:var(--color-muted)}.\\[--chosen-edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--chosen-edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.\\[--chosen-edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--chosen-edge:light-dark(color-mix(in oklab,var(--bleed) 16%,transparent),var(--dark-edge))}}.\\[--chosen-tint\\:var\\(--toggle-button-group-raised-chosen-fill\\,var\\(--color-chosen-tint\\)\\)\\]{--chosen-tint:var(--toggle-button-group-raised-chosen-fill,var(--color-chosen-tint))}.\\[--chosen\\:var\\(--toggle-button-group-chosen-fill\\,var\\(--color-chosen\\)\\)\\]{--chosen:var(--toggle-button-group-chosen-fill,var(--color-chosen))}.\\[--close\\:light-dark\\(transparent\\,var\\(--shadow-raised-color\\)\\)\\]{--close:light-dark(transparent,var(--shadow-raised-color))}.\\[--contact\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--shadow-raised-color\\)_var\\(--button-filled-contact\\)\\,transparent\\)\\,transparent\\)\\]{--contact:light-dark(var(--shadow-raised-color),transparent)}@supports (color:color-mix(in lab, red, red)){.\\[--contact\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--shadow-raised-color\\)_var\\(--button-filled-contact\\)\\,transparent\\)\\,transparent\\)\\]{--contact:light-dark(color-mix(in oklab,var(--shadow-raised-color) var(--button-filled-contact),transparent),transparent)}}.\\[--divider\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_14\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,white_10\\%\\,transparent\\)\\)\\]{--divider:light-dark(var(--bleed),#ffffff1a)}@supports (color:color-mix(in lab, red, red)){.\\[--divider\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_14\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,white_10\\%\\,transparent\\)\\)\\]{--divider:light-dark(color-mix(in oklab,var(--bleed) 14%,transparent),oklab(100% 0 5.96046e-8/.1))}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\)\\]{--edge:light-dark(var(--bleed),var(--bleed))}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),color-mix(in oklab,var(--bleed) 8%,transparent))}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,transparent\\)\\]{--edge:light-dark(var(--bleed),transparent)}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,transparent\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),transparent)}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),var(--dark-edge))}}.\\[--edge\\:light-dark\\(var\\(--rim\\)\\,transparent\\)\\]{--edge:light-dark(var(--rim),transparent)}.\\[--edge\\:var\\(--chosen-edge\\)\\]{--edge:var(--chosen-edge)}.\\[--fill-bottom\\:light-dark\\(oklch\\(from_var\\(--fill\\)_calc\\(l_-_var\\(--button-filled-depth\\)\\)_calc\\(c\\*var\\(--button-filled-depth-chroma\\)\\)_h\\)\\,var\\(--fill\\)\\)\\]{--fill-bottom:light-dark(oklch(from var(--fill) calc(l - var(--button-filled-depth)) calc(c*var(--button-filled-depth-chroma)) h),var(--fill))}.\\[--fill\\:var\\(--button-danger-fill\\,var\\(--color-danger-fill\\)\\)\\]{--fill:var(--button-danger-fill,var(--color-danger-fill))}.\\[--fill\\:var\\(--button-primary-fill\\,var\\(--color-primary\\)\\)\\]{--fill:var(--button-primary-fill,var(--color-primary))}.\\[--fill\\:var\\(--button-quiet-fill\\,var\\(--color-quiet\\)\\)\\]{--fill:var(--button-quiet-fill,var(--color-quiet))}.\\[--fine-edge\\:light-dark\\(transparent\\,var\\(--dark-edge\\)\\)\\]{--fine-edge:light-dark(transparent,var(--dark-edge))}.\\[--gap\\:0px\\]{--gap:0px}.\\[--gap\\:1px\\]{--gap:1px}.\\[--gap\\:2px\\]{--gap:2px}.\\[--gap\\:4px\\]{--gap:4px}.\\[--highlight-bottom\\:color-mix\\(in_oklab\\,var\\(--highlight\\)_var\\(--button-filled-highlight-bottom\\)\\,transparent\\)\\]{--highlight-bottom:var(--highlight)}@supports (color:color-mix(in lab, red, red)){.\\[--highlight-bottom\\:color-mix\\(in_oklab\\,var\\(--highlight\\)_var\\(--button-filled-highlight-bottom\\)\\,transparent\\)\\]{--highlight-bottom:color-mix(in oklab,var(--highlight) var(--button-filled-highlight-bottom),transparent)}}.\\[--highlight\\:light-dark\\(oklch\\(from_var\\(--bevel\\)_calc\\(l_\\+_var\\(--button-filled-highlight\\)\\)_calc\\(c\\*var\\(--button-filled-highlight-chroma\\)\\)_h\\)\\,transparent\\)\\]{--highlight:light-dark(oklch(from var(--bevel) calc(l + var(--button-filled-highlight)) calc(c*var(--button-filled-highlight-chroma)) h),transparent)}.\\[--inset\\:var\\(--toggle-button-group-inset\\)\\]{--inset:var(--toggle-button-group-inset)}.\\[--rim-deep\\:light-dark\\(transparent\\,var\\(--rim\\)\\)\\]{--rim-deep:light-dark(transparent,var(--rim))}.\\[--rim-shade\\:light-dark\\(var\\(--rim\\)\\,color-mix\\(in_oklab\\,var\\(--rim\\)_var\\(--button-filled-shade-dark\\)\\,transparent\\)\\)\\]{--rim-shade:light-dark(var(--rim),var(--rim))}@supports (color:color-mix(in lab, red, red)){.\\[--rim-shade\\:light-dark\\(var\\(--rim\\)\\,color-mix\\(in_oklab\\,var\\(--rim\\)_var\\(--button-filled-shade-dark\\)\\,transparent\\)\\)\\]{--rim-shade:light-dark(var(--rim),color-mix(in oklab,var(--rim) var(--button-filled-shade-dark),transparent))}}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_c_calc\\(h-16\\)\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) c calc(h - 16))}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_c_h\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) c h)}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_calc\\(c\\*0\\.84\\)_h\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) calc(c * .84) h)}.\\[--shadow-overlay-color\\:var\\(--popover-shadow\\)\\]{--shadow-overlay-color:var(--popover-shadow)}.\\[--shadow-raised-color\\:var\\(--button-shadow\\)\\]{--shadow-raised-color:var(--button-shadow)}.\\[--shadow-raised-color\\:var\\(--checkbox-shadow\\)\\]{--shadow-raised-color:var(--checkbox-shadow)}.\\[--shadow-raised-color\\:var\\(--field-shadow\\)\\]{--shadow-raised-color:var(--field-shadow)}.\\[--shadow-raised-color\\:var\\(--keyboard-shadow\\)\\]{--shadow-raised-color:var(--keyboard-shadow)}.\\[--top-line-strength\\:var\\(--button-danger-top-line-dark-strength\\)\\]{--top-line-strength:var(--button-danger-top-line-dark-strength)}.\\[--top-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-top-line-dark\\)\\)_var\\(--top-line-strength\\,100\\%\\)\\,transparent\\)\\)\\]{--top-line:light-dark(transparent,var(--fill))}@supports (color:color-mix(in lab, red, red)){.\\[--top-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-top-line-dark\\)\\)_var\\(--top-line-strength\\,100\\%\\)\\,transparent\\)\\)\\]{--top-line:light-dark(transparent,color-mix(in oklab,color-mix(in oklab,var(--fill),white var(--button-filled-top-line-dark)) var(--top-line-strength,100%),transparent))}}.\\[--tray\\:0px\\]{--tray:0px}.\\[--tray\\:var\\(--button-danger-tray\\,0px\\)\\]{--tray:var(--button-danger-tray,0px)}.\\[--tray\\:var\\(--button-primary-tray\\,0px\\)\\]{--tray:var(--button-primary-tray,0px)}.\\[--tray\\:var\\(--button-quiet-tray\\,0px\\)\\]{--tray:var(--button-quiet-tray,0px)}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[transition\\:translate_var\\(--duration-slow\\)_var\\(--ease-spring\\)\\,width_var\\(--duration-slow\\)_var\\(--ease-spring\\)\\,background-color_200ms_var\\(--ease-standard\\)\\]{transition:translate var(--duration-slow) var(--ease-spring),width var(--duration-slow) var(--ease-spring),background-color .2s var(--ease-standard)}:is(.\\*\\:transition-\\[scale\\]>*){transition-property:scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(.\\*\\:duration-fast>*){--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}:is(.\\*\\:ease-standard>*){--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.not-first\\:ms-\\[0\\.2em\\]:not(:first-child){margin-inline-start:.2em}.not-first\\:mt-1\\.5:not(:first-child){margin-top:calc(var(--spacing) * 1.5)}.not-first\\:border-t:not(:first-child){border-top-style:var(--tw-border-style);border-top-width:1px}.not-first\\:border-bleed\\/8:not(:first-child){border-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.not-first\\:border-bleed\\/8:not(:first-child){border-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.not-first\\:pt-1\\.5:not(:first-child){padding-top:calc(var(--spacing) * 1.5)}.not-data-disabled\\:shadow-raised:not([data-disabled]){--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.not-data-disabled\\:inset-shadow-well:not([data-disabled]),.group-not-data-disabled\\/choice\\:inset-shadow-well:is(:where(.group\\/choice):not([data-disabled]) *){--tw-inset-shadow:inset 0 1px 1px -.5px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 1px 3px -1px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 0 0 .5px var(--tw-inset-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-not-data-selected\\/choice\\:\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *){--edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.group-not-data-selected\\/choice\\:\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *){--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),var(--dark-edge))}}.group-not-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:light-dark(var(--bleed),var(--color-raised))}@supports (color:color-mix(in lab, red, red)){.group-not-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:light-dark(color-mix(in oklab,var(--bleed) 16%,transparent),var(--color-raised))}}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:scale-75:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-scale-x:75%;--tw-scale-y:75%;--tw-scale-z:75%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:opacity-0:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){opacity:0}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:blur-\\[3px\\]:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-blur:blur(3px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:duration-100:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-duration:.1s;transition-duration:.1s}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:ease-exit:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-ease:var(--ease-exit);transition-timing-function:var(--ease-exit)}@media (hover:hover){.group-hover\\/choice\\:group-not-data-disabled\\/choice\\:group-not-data-pressed\\/choice\\:w-4\\.5:is(:where(.group\\/choice):hover *):is(:where(.group\\/choice):not([data-disabled]) *):is(:where(.group\\/choice):not([data-pressed]) *){width:calc(var(--spacing) * 4.5)}}.group-has-focus-visible\\/choice\\:group-not-data-focused\\/choice\\:outline-2:is(:where(.group\\/choice):has(:focus-visible) *):is(:where(.group\\/choice):not([data-focused]) *){outline-style:var(--tw-outline-style);outline-width:2px}.group-data-disabled\\/choice\\:bg-\\[light-dark\\(var\\(--color-white\\)\\,color-mix\\(in_oklab\\,var\\(--color-knob\\)_50\\%\\,transparent\\)\\)\\]:is(:where(.group\\/choice)[data-disabled] *){background-color:light-dark(var(--color-white),var(--color-knob))}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/choice\\:bg-\\[light-dark\\(var\\(--color-white\\)\\,color-mix\\(in_oklab\\,var\\(--color-knob\\)_50\\%\\,transparent\\)\\)\\]:is(:where(.group\\/choice)[data-disabled] *){background-color:light-dark(var(--color-white),color-mix(in oklab,var(--color-knob) 50%,transparent))}}.group-data-disabled\\/choice\\:bg-bleed\\/12:is(:where(.group\\/choice)[data-disabled] *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/choice\\:bg-bleed\\/12:is(:where(.group\\/choice)[data-disabled] *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-disabled\\/choice\\:text-muted:is(:where(.group\\/choice)[data-disabled] *){color:var(--color-muted)}.group-data-disabled\\/choice\\:shadow-none:is(:where(.group\\/choice)[data-disabled] *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-disabled\\/field\\:text-muted:is(:where(.group\\/field)[data-disabled] *){color:var(--color-muted)}.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/4:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/4:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/12:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/12:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-disabled\\/field\\:not-in-data-readonly\\:shadow-none:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-focus-visible\\/choice\\:outline-2:is(:where(.group\\/choice)[data-focus-visible] *){outline-style:var(--tw-outline-style);outline-width:2px}.group-data-hovered\\/choice\\:group-not-data-pressed\\/choice\\:w-4\\.5:is(:where(.group\\/choice)[data-hovered] *):is(:where(.group\\/choice):not([data-pressed]) *){width:calc(var(--spacing) * 4.5)}.group-data-invalid\\/choice\\:group-not-data-disabled\\/choice\\:text-danger:is(:where(.group\\/choice)[data-invalid] *):is(:where(.group\\/choice):not([data-disabled]) *){color:var(--color-danger)}.group-data-invalid\\/choice\\:group-not-data-disabled\\/choice\\:shadow-invalid:is(:where(.group\\/choice)[data-invalid] *):is(:where(.group\\/choice):not([data-disabled]) *){--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-invalid\\/field\\:outline-danger:is(:where(.group\\/field)[data-invalid] *){outline-color:var(--color-danger)}.group-data-invalid\\/field\\:not-data-disabled\\:shadow-invalid:is(:where(.group\\/field)[data-invalid] *):not([data-disabled]),.group-data-invalid\\/field\\:group-not-data-disabled\\/field\\:not-in-data-readonly\\:shadow-invalid:is(:where(.group\\/field)[data-invalid] *):is(:where(.group\\/field):not([data-disabled]) *):not(:where([data-readonly]) *){--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-pressed\\/choice\\:w-5:is(:where(.group\\/choice)[data-pressed] *){width:calc(var(--spacing) * 5)}.group-data-pressed\\/choice\\:scale-\\(--checkbox-press-scale\\):is(:where(.group\\/choice)[data-pressed] *){scale:var(--checkbox-press-scale)}.group-data-selected\\/choice\\:translate-x-\\[calc\\(1\\.5rem-100\\%\\)\\]:is(:where(.group\\/choice)[data-selected] *){--tw-translate-x:calc(1.5rem - 100%);translate:var(--tw-translate-x) var(--tw-translate-y)}.group-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\(--switch-on-fill\\,var\\(--color-tone-success\\)\\):is(:where(.group\\/choice)[data-selected] *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:var(--switch-on-fill,var(--color-tone-success))}.group-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\(--switch-on-handle\\,var\\(--color-white\\)\\):is(:where(.group\\/choice)[data-selected] *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:var(--switch-on-handle,var(--color-white))}.group-data-\\[disabled\\]\\/toggle\\:bg-bleed\\/12:is(:where(.group\\/toggle)[data-disabled] *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-\\[disabled\\]\\/toggle\\:bg-bleed\\/12:is(:where(.group\\/toggle)[data-disabled] *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-\\[disabled\\]\\/toggle\\:shadow-none:is(:where(.group\\/toggle)[data-disabled] *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-\\[placement\\=bottom\\]\\:rotate-180:is(:where(.group)[data-placement=bottom] *){rotate:180deg}.group-data-\\[placement\\=left\\]\\:-rotate-90:is(:where(.group)[data-placement=left] *){rotate:-90deg}.group-data-\\[placement\\=right\\]\\:rotate-90:is(:where(.group)[data-placement=right] *){rotate:90deg}.group-data-\\[selected\\]\\:font-\\(--option-selected-font-weight\\):is(:where(.group)[data-selected] *){--tw-font-weight:var(--option-selected-font-weight);font-weight:var(--option-selected-font-weight)}.group-data-\\[size\\=small\\]\\/toggle\\:px-2:is(:where(.group\\/toggle)[data-size=small] *){padding-inline:calc(var(--spacing) * 2)}.group-data-\\[size\\=small\\]\\/toggle\\:py-0\\.5:is(:where(.group\\/toggle)[data-size=small] *){padding-block:calc(var(--spacing) * .5)}.group-data-\\[width\\=fill\\]\\/toggle\\:flex-1:is(:where(.group\\/toggle)[data-width=fill] *){flex:1}.placeholder\\:text-\\(color\\:--field-placeholder\\,var\\(--color-muted\\)\\)::placeholder{color:var(--field-placeholder,var(--color-muted))}.before\\:pointer-events-none:before{content:var(--tw-content);pointer-events:none}.before\\:absolute:before{content:var(--tw-content);position:absolute}.before\\:inset-\\(--tray\\):before{content:var(--tw-content);inset:var(--tray)}.before\\:inset-px:before{content:var(--tw-content);inset:1px}.before\\:inset-y-1:before{content:var(--tw-content);inset-block:var(--spacing)}.before\\:left-\\[calc\\(var\\(--gap\\)\\/-2-0\\.5px\\)\\]:before{content:var(--tw-content);left:calc(var(--gap) / -2 - .5px)}.before\\:-z-1:before{content:var(--tw-content);z-index:calc(1 * -1)}.before\\:w-px:before{content:var(--tw-content);width:1px}.before\\:rounded-\\(--button-radius\\):before{content:var(--tw-content);border-radius:var(--button-radius)}.before\\:rounded-\\[calc\\(var\\(--button-radius\\)-1px\\)\\]:before{content:var(--tw-content);border-radius:calc(var(--button-radius) - 1px)}.before\\:rounded-\\[inherit\\]:before{content:var(--tw-content);border-radius:inherit}.before\\:rounded-full:before{content:var(--tw-content);border-radius:3.40282e38px}.before\\:bg-\\(--divider\\):before{content:var(--tw-content);background-color:var(--divider)}.before\\:bg-\\[light-dark\\(var\\(--color-raised\\)\\,var\\(--color-surface\\)\\)\\]:before{content:var(--tw-content);background-color:light-dark(var(--color-raised),var(--color-surface))}.before\\:bg-linear-to-b:before{content:var(--tw-content);--tw-gradient-position:to bottom}@supports (background-image:linear-gradient(in lab, red, red)){.before\\:bg-linear-to-b:before{--tw-gradient-position:to bottom in oklab}}.before\\:bg-linear-to-b:before{background-image:linear-gradient(var(--tw-gradient-stops))}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{--tw-gradient-from:color-mix(in oklab,var(--fill),white var(--button-filled-light))}}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:to-\\(color\\:--fill-bottom\\):before{content:var(--tw-content);--tw-gradient-to:var(--fill-bottom);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:opacity-0:before{content:var(--tw-content);opacity:0}.before\\:shadow-button-danger-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-danger-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-button-primary-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-primary-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-button-quiet-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-quiet-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:transition-\\[background-color\\,box-shadow\\]:before{content:var(--tw-content);transition-property:background-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:transition-opacity:before{content:var(--tw-content);transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:duration-fast:before{content:var(--tw-content);--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}.before\\:ease-standard:before{content:var(--tw-content);--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.group-data-\\[divided\\]\\/toggle\\:not-first\\:before\\:opacity-100:is(:where(.group\\/toggle)[data-divided] *):not(:first-child):before{content:var(--tw-content);opacity:1}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:inset-x-3:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);inset-inline:calc(var(--spacing) * 3)}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:inset-y-auto:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);inset-block:auto}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:top-\\[calc\\(var\\(--gap\\)\\/-2-0\\.5px\\)\\]:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);top:calc(var(--gap) / -2 - .5px)}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:h-px:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);height:1px}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:w-auto:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);width:auto}.after\\:pointer-events-none:after{content:var(--tw-content);pointer-events:none}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:inset-0:after{content:var(--tw-content);inset:0}.after\\:z-1:after{content:var(--tw-content);z-index:1}.after\\:rounded-\\[inherit\\]:after{content:var(--tw-content);border-radius:inherit}.after\\:outline-offset-2:after{content:var(--tw-content);outline-offset:2px}.after\\:outline-ink:after{content:var(--tw-content);outline-color:var(--color-ink)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.first\\:pt-0:first-child{padding-top:0}.last\\:pb-0:last-child{padding-bottom:0}.focus-within\\:outline-2:focus-within,.focus\\:outline-2:focus,.focus-visible\\:not-data-focused\\:outline-2:focus-visible:not([data-focused]){outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:not-data-focused\\:before\\:opacity-0\\!:focus-visible:not([data-focused]):before{content:var(--tw-content);opacity:0!important}.focus-visible\\:not-data-focused\\:after\\:outline-2:focus-visible:not([data-focused]):after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}.active\\:cursor-grabbing:active{cursor:grabbing}@media (hover:hover){.hover\\:enabled\\:not-data-pending\\:bg-bleed\\/4:hover:enabled:not([data-pending]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:bg-bleed\\/4:hover:enabled:not([data-pending]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:bg-linear-to-r:hover:enabled:not([data-pending]){--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:bg-linear-to-r:hover:enabled:not([data-pending]){--tw-gradient-position:to right in oklab}}.hover\\:enabled\\:not-data-pending\\:bg-linear-to-r:hover:enabled:not([data-pending]){background-image:linear-gradient(var(--tw-gradient-stops))}.hover\\:enabled\\:not-data-pending\\:from-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:from-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:from-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:to-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:to-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:to-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:shadow-button-danger-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pending\\:shadow-button-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pending\\:shadow-button-primary-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pending\\:shadow-button-quiet-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pressed\\:bg-bleed\\/4:hover:enabled:not([data-pressed]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pressed\\:bg-bleed\\/4:hover:enabled:not([data-pressed]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\]:hover:enabled:not([data-selected]){background-color:light-dark(var(--bleed),var(--color-panel))}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\]:hover:enabled:not([data-selected]){background-color:light-dark(color-mix(in oklab,var(--bleed) 4%,transparent),var(--color-panel))}}.hover\\:enabled\\:not-data-selected\\:bg-bleed\\/4:hover:enabled:not([data-selected]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-selected\\:bg-bleed\\/4:hover:enabled:not([data-selected]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-selected\\:text-ink:hover:enabled:not([data-selected]){color:var(--color-ink)}.hover\\:enabled\\:before\\:opacity-0\\!:hover:enabled:before{content:var(--tw-content);opacity:0!important}.hover\\:enabled\\:not-data-pending\\:before\\:bg-linear-to-r:hover:enabled:not([data-pending]):before{content:var(--tw-content);--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:before\\:bg-linear-to-r:hover:enabled:not([data-pending]):before{--tw-gradient-position:to right in oklab}}.hover\\:enabled\\:not-data-pending\\:before\\:bg-linear-to-r:hover:enabled:not([data-pending]):before{background-image:linear-gradient(var(--tw-gradient-stops))}.hover\\:enabled\\:not-data-pending\\:before\\:from-bleed\\/4:hover:enabled:not([data-pending]):before{content:var(--tw-content);--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:before\\:from-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:before\\:from-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:before\\:to-bleed\\/4:hover:enabled:not([data-pending]):before{content:var(--tw-content);--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:before\\:to-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:before\\:to-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-from:color-mix(in oklab,var(--fill),white calc(var(--button-filled-hover-light) + var(--button-filled-light)))}}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{content:var(--tw-content);--tw-gradient-to:var(--fill)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-to:color-mix(in oklab,var(--fill),white var(--button-filled-hover-light))}}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}}:where([data-readonly]) .in-data-readonly\\:bg-transparent{background-color:#0000}:where([data-readonly]) .in-data-readonly\\:shadow-\\[0_0_0_\\.5px_var\\(--edge\\)\\]{--tw-shadow:0 0 0 .5px var(--tw-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}:where([data-required]) .in-data-required\\:after\\:ms-0\\.5:after{content:var(--tw-content);margin-inline-start:calc(var(--spacing) * .5)}:where([data-required]) .in-data-required\\:after\\:text-muted:after{content:var(--tw-content);color:var(--color-muted)}:where([data-required]) .in-data-required\\:after\\:content-\\[\\'\\*\\'_\\/_\\'\\'\\]:after{--tw-content:\"*\" / \"\";content:var(--tw-content)}:where([data-show-focus]) .in-data-\\[show-focus\\]\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.data-disabled\\:bg-bleed\\/4[data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:bg-bleed\\/4[data-disabled]{background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-disabled\\:bg-bleed\\/8[data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:bg-bleed\\/8[data-disabled]{background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.data-disabled\\:bg-bleed\\/12[data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:bg-bleed\\/12[data-disabled]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-disabled\\:text-bleed\\/24[data-disabled]{color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:text-bleed\\/24[data-disabled]{color:color-mix(in oklab, var(--bleed) 24%, transparent)}}.data-disabled\\:text-muted[data-disabled]{color:var(--color-muted)}.data-disabled\\:shadow-none[data-disabled]{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/4[data-disabled]:not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/4[data-disabled]:not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/12[data-disabled]:not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/12[data-disabled]:not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-disabled\\:not-in-data-readonly\\:shadow-none[data-disabled]:not(:where([data-readonly]) *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-disabled\\:before\\:content-none[data-disabled]:before{content:var(--tw-content);--tw-content:none;content:none}.data-entering\\:animate-enter[data-entering]{animation:var(--animate-enter)}.data-exiting\\:animate-exit[data-exiting]{animation:var(--animate-exit)}.data-exiting\\:animate-fade-out[data-exiting]{animation:var(--animate-fade-out)}.data-focus-visible\\:outline-2[data-focus-visible]{outline-style:var(--tw-outline-style);outline-width:2px}.data-focus-visible\\:after\\:outline-2[data-focus-visible]:after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}.data-focus-within\\:outline-2[data-focus-within],.data-focused\\:outline-2[data-focused]{outline-style:var(--tw-outline-style);outline-width:2px}.data-focused\\:not-data-pressed\\:bg-bleed\\/8[data-focused]:not([data-pressed]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-focused\\:not-data-pressed\\:bg-bleed\\/8[data-focused]:not([data-pressed]){background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.data-hovered\\:bg-bleed\\/4[data-hovered]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:bg-bleed\\/4[data-hovered]{background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:bg-linear-to-r[data-hovered]{--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.data-hovered\\:bg-linear-to-r[data-hovered]{--tw-gradient-position:to right in oklab}}.data-hovered\\:bg-linear-to-r[data-hovered]{background-image:linear-gradient(var(--tw-gradient-stops))}.data-hovered\\:from-bleed\\/4[data-hovered]{--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:from-bleed\\/4[data-hovered]{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:from-bleed\\/4[data-hovered]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:to-bleed\\/4[data-hovered]{--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:to-bleed\\/4[data-hovered]{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:to-bleed\\/4[data-hovered]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:shadow-button-danger-lifted[data-hovered]{--tw-shadow:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:shadow-button-lifted[data-hovered]{--tw-shadow:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:shadow-button-primary-lifted[data-hovered]{--tw-shadow:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:shadow-button-quiet-lifted[data-hovered]{--tw-shadow:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:not-data-pressed\\:bg-bleed\\/4[data-hovered]:not([data-pressed]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-pressed\\:bg-bleed\\/4[data-hovered]:not([data-pressed]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\][data-hovered]:not([data-selected]){background-color:light-dark(var(--bleed),var(--color-panel))}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\][data-hovered]:not([data-selected]){background-color:light-dark(color-mix(in oklab,var(--bleed) 4%,transparent),var(--color-panel))}}.data-hovered\\:not-data-selected\\:bg-bleed\\/4[data-hovered]:not([data-selected]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-selected\\:bg-bleed\\/4[data-hovered]:not([data-selected]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:not-data-selected\\:text-ink[data-hovered]:not([data-selected]){color:var(--color-ink)}.data-hovered\\:before\\:bg-linear-to-r[data-hovered]:before{content:var(--tw-content);--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.data-hovered\\:before\\:bg-linear-to-r[data-hovered]:before{--tw-gradient-position:to right in oklab}}.data-hovered\\:before\\:bg-linear-to-r[data-hovered]:before{background-image:linear-gradient(var(--tw-gradient-stops))}.data-hovered\\:before\\:from-bleed\\/4[data-hovered]:before{content:var(--tw-content);--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:before\\:from-bleed\\/4[data-hovered]:before{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:before\\:from-bleed\\/4[data-hovered]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:before\\:to-bleed\\/4[data-hovered]:before{content:var(--tw-content);--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:before\\:to-bleed\\/4[data-hovered]:before{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:before\\:to-bleed\\/4[data-hovered]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\][data-hovered]:not([data-pressed]):before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-from:color-mix(in oklab,var(--fill),white calc(var(--button-filled-hover-light) + var(--button-filled-light)))}}.data-hovered\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\][data-hovered]:not([data-pressed]):before{content:var(--tw-content);--tw-gradient-to:var(--fill)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-to:color-mix(in oklab,var(--fill),white var(--button-filled-hover-light))}}.data-hovered\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-invalid\\:outline-danger[data-invalid]{outline-color:var(--color-danger)}.data-invalid\\:not-data-disabled\\:not-in-data-readonly\\:shadow-invalid[data-invalid]:not([data-disabled]):not(:where([data-readonly]) *){--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-pressed\\:bg-bleed\\/12[data-pressed]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-pressed\\:bg-bleed\\/12[data-pressed]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-pressed\\:\\[--shadow-raised-color\\:transparent\\][data-pressed]{--shadow-raised-color:transparent}:is(.data-pressed\\:\\*\\:scale-\\(--button-press-scale\\)[data-pressed]>*){scale:var(--button-press-scale)}.data-pressed\\:before\\:from-\\(color\\:--fill\\)[data-pressed]:before{content:var(--tw-content);--tw-gradient-from:var(--fill);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-pressed\\:before\\:to-\\(color\\:--fill\\)[data-pressed]:before{content:var(--tw-content);--tw-gradient-to:var(--fill);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-pressed\\:before\\:shadow-none[data-pressed]:before{content:var(--tw-content);--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-selected\\:bg-\\(--chosen\\)[data-selected]{background-color:var(--chosen)}.data-selected\\:bg-\\(--chosen-tint\\)[data-selected]{background-color:var(--chosen-tint)}.data-selected\\:shadow-raised[data-selected]{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-selected\\:\\[--edge\\:var\\(--chosen-edge\\)\\][data-selected]{--edge:var(--chosen-edge)}.data-selected\\:not-data-disabled\\:text-\\(color\\:--toggle-button-group-raised-chosen-text\\,var\\(--color-on-chosen-tint\\)\\)[data-selected]:not([data-disabled]){color:var(--toggle-button-group-raised-chosen-text,var(--color-on-chosen-tint))}.data-selected\\:not-data-disabled\\:text-ink[data-selected]:not([data-disabled]){color:var(--color-ink)}.data-selected\\:data-disabled\\:bg-bleed\\/12[data-selected][data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-selected\\:data-disabled\\:bg-bleed\\/12[data-selected][data-disabled]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-selected\\:data-disabled\\:shadow-none[data-selected][data-disabled]{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-\\[focus-visible\\]\\:before\\:opacity-0\\![data-focus-visible]:before,.data-\\[hovered\\]\\:before\\:opacity-0\\![data-hovered]:before{content:var(--tw-content);opacity:0!important}.data-\\[placeholder\\]\\:text-\\(color\\:--field-placeholder\\,var\\(--color-muted\\)\\)[data-placeholder]{color:var(--field-placeholder,var(--color-muted))}.data-\\[pressed\\]\\:before\\:opacity-0\\![data-pressed]:before,.data-\\[selected\\]\\:before\\:opacity-0\\![data-selected]:before{content:var(--tw-content);opacity:0!important}.data-\\[show-focus\\]\\:outline-2[data-show-focus]{outline-style:var(--tw-outline-style);outline-width:2px}.data-\\[show-focus\\]\\:before\\:opacity-0\\![data-show-focus]:before{content:var(--tw-content);opacity:0!important}.data-\\[show-focus\\]\\:after\\:outline-2[data-show-focus]:after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}@media (prefers-reduced-motion:reduce){.motion-reduce\\:w-full{width:100%}.motion-reduce\\:animate-pulse{animation:var(--animate-pulse)}.motion-reduce\\:bg-ink\\/32{background-color:var(--color-ink)}@supports (color:color-mix(in lab, red, red)){.motion-reduce\\:bg-ink\\/32{background-color:color-mix(in oklab, var(--color-ink) 32%, transparent)}}.motion-reduce\\:transition-none{transition-property:none}.motion-reduce\\:\\[animation-duration\\:3s\\]{animation-duration:3s}:is(.motion-reduce\\:\\*\\:transition-none>*){transition-property:none}.motion-reduce\\:before\\:transition-none:before{content:var(--tw-content);transition-property:none}.motion-reduce\\:data-entering\\:animate-fade-in[data-entering]{animation:var(--animate-fade-in)}.motion-reduce\\:data-exiting\\:animate-fade-out[data-exiting]{animation:var(--animate-fade-out)}}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x:calc(100% * -1);scale:var(--tw-scale-x) var(--tw-scale-y)}.rtl\\:group-data-selected\\/choice\\:translate-x-\\[calc\\(100\\%-1\\.5rem\\)\\]:where(:dir(rtl),[dir=rtl],[dir=rtl] *):is(:where(.group\\/choice)[data-selected] *){--tw-translate-x:calc(100% - 1.5rem);translate:var(--tw-translate-x) var(--tw-translate-y)}@media (forced-colors:active){.forced-colors\\:border{border-style:var(--tw-border-style);border-width:1px}.forced-colors\\:border-\\[ButtonBorder\\]{border-color:buttonborder}.forced-colors\\:border-\\[ButtonText\\]{border-color:buttontext}.forced-colors\\:bg-\\[ButtonText\\]{background-color:buttontext}.forced-colors\\:outline-\\[Highlight\\]{outline-color:highlight}.forced-colors\\:group-data-disabled\\/choice\\:border-\\[GrayText\\]:is(:where(.group\\/choice)[data-disabled] *){border-color:graytext}.forced-colors\\:group-data-disabled\\/choice\\:bg-\\[GrayText\\]:is(:where(.group\\/choice)[data-disabled] *){background-color:graytext}.forced-colors\\:group-data-disabled\\/choice\\:text-\\[GrayText\\]:is(:where(.group\\/choice)[data-disabled] *),.forced-colors\\:group-data-disabled\\/field\\:text-\\[GrayText\\]:is(:where(.group\\/field)[data-disabled] *){color:graytext}.forced-colors\\:group-data-invalid\\/choice\\:group-not-data-disabled\\/choice\\:border-\\[Mark\\]:is(:where(.group\\/choice)[data-invalid] *):is(:where(.group\\/choice):not([data-disabled]) *){border-color:mark}.forced-colors\\:group-data-invalid\\/field\\:outline-1:is(:where(.group\\/field)[data-invalid] *){outline-style:var(--tw-outline-style);outline-width:1px}.forced-colors\\:group-data-invalid\\/field\\:outline-\\[Mark\\]:is(:where(.group\\/field)[data-invalid] *){outline-color:mark}.forced-colors\\:group-data-selected\\/choice\\:bg-\\[Highlight\\]:is(:where(.group\\/choice)[data-selected] *){background-color:highlight}.forced-colors\\:group-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\[HighlightText\\]:is(:where(.group\\/choice)[data-selected] *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:highlighttext}.forced-colors\\:after\\:outline-\\[Highlight\\]:after{content:var(--tw-content);outline-color:highlight}.forced-colors\\:data-disabled\\:border-\\[GrayText\\][data-disabled]{border-color:graytext}.forced-colors\\:data-disabled\\:text-\\[GrayText\\][data-disabled]{color:graytext}.forced-colors\\:data-focused\\:bg-\\[Highlight\\][data-focused]{background-color:highlight}.forced-colors\\:data-focused\\:text-\\[HighlightText\\][data-focused]{color:highlighttext}.forced-colors\\:data-invalid\\:outline-1[data-invalid]{outline-style:var(--tw-outline-style);outline-width:1px}.forced-colors\\:data-invalid\\:outline-\\[Mark\\][data-invalid]{outline-color:mark}.forced-colors\\:data-selected\\:bg-\\[Highlight\\][data-selected]{background-color:highlight}.forced-colors\\:data-selected\\:not-data-disabled\\:text-\\[HighlightText\\][data-selected]:not([data-disabled]){color:highlighttext}}.on-off-labels\\:flex:where([data-on-off-labels],[data-on-off-labels] *){display:flex}@media (prefers-contrast:more){.on-off-labels\\:flex{display:flex}}.\\[\\&_kbd\\]\\:ms-2 kbd{margin-inline-start:calc(var(--spacing) * 2)}.\\[\\&\\>kbd\\]\\:ms-auto>kbd{margin-inline-start:auto}.\\[\\&\\>kbd\\]\\:shrink-0>kbd{flex-shrink:0}.\\[\\&\\>svg\\]\\:my-\\[calc\\(\\(1lh-1rem\\)\\/2\\)\\]>svg{margin-block:calc(.5lh - .5rem)}:focus-visible:not([data-focused])+.\\[\\:focus-visible\\:not\\(\\[data-focused\\]\\)\\+\\&\\]\\:before\\:opacity-0\\!:before,:hover:enabled+.\\[\\:hover\\:enabled\\+\\&\\]\\:before\\:opacity-0\\!:before{content:var(--tw-content);opacity:0!important}:where(.\\[\\:where\\(\\&\\)\\]\\:relative){position:relative}:where(.\\[\\:where\\(\\&\\)\\]\\:w-fit){width:fit-content}:where(.\\[\\:where\\(\\&\\)\\]\\:w-full){width:100%}:where(.\\[\\:where\\(\\&\\)\\]\\:shrink-0){flex-shrink:0}[data-focus-visible]+.\\[\\[data-focus-visible\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-hovered]+.\\[\\[data-hovered\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-pressed]+.\\[\\[data-pressed\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-selected]+.\\[\\[data-selected\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-show-focus]+.\\[\\[data-show-focus\\]\\+\\&\\]\\:before\\:opacity-0\\!:before{content:var(--tw-content);opacity:0!important}[data-show-focus]>.\\[\\[data-show-focus\\]\\>\\&\\]\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}}@keyframes drawer-backdrop{0%{opacity:0}to{opacity:1}}@keyframes drawer-scale-back{to{transform:translateZ(-120px)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}@keyframes enter{0%{opacity:0;transform:translate(var(--enter-x,0), var(--enter-y,0)) scale(.97)}}@keyframes exit{to{opacity:0;transform:scale(.97)}}@keyframes fade-in{0%{opacity:0}}@keyframes fade-out{to{opacity:0}}@keyframes indeterminate{0%{translate:-100%}to{translate:250%}}", se = /* @__PURE__ */ d(((e) => {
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
	function ee(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var A = /\/+/g;
	function te(e, t) {
		return typeof e == "object" && e && e.key != null ? ee("" + e.key) : t.toString(36);
	}
	function j(e) {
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
	function M(e, r, i, a, o) {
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
				case d: return c = e._init, M(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + te(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(A, "$&/") + "/"), M(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(A, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + te(a, u), c += M(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + te(a, u++), c += M(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return M(j(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ne(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return M(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function re(e) {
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
	var N = typeof reportError == "function" ? reportError : function(e) {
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
	function ie(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, N);
		} catch (e) {
			N(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function ae(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ie(ae.bind(null, e));
	}
	var oe = {
		map: ne,
		forEach: function(e, t, n) {
			ne(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ne(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ne(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = oe, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = ae, e.cache = function(e) {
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
			_init: re
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ie, e.unstable_useCacheRefresh = function() {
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
})), ce = /* @__PURE__ */ d(((e, t) => {
	t.exports = se();
}));
// ../icons/lib/attributes.js
function le({ size: e = 16, label: t } = {}) {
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
// ../icons/lib/rendering.js
var ue = {
	secondary: .6,
	tertiary: .2
};
function de(e = "monochrome", t = []) {
	if (e === "hierarchical") return {
		"--icon-secondary-opacity": ue.secondary,
		"--icon-tertiary-opacity": ue.tertiary,
		"--icon-knockout": "currentColor"
	};
	if (e !== "palette") return {};
	let [n, r, i = r] = t;
	return {
		...n ? { color: n } : {},
		...r ? { "--icon-secondary": r } : {},
		...i ? { "--icon-tertiary": i } : {},
		"--icon-secondary-opacity": 1,
		"--icon-tertiary-opacity": 1,
		"--icon-knockout": "currentColor"
	};
}
// ../icons/lib/react/create-icon.js
var P = /* @__PURE__ */ p(ce(), 1);
function fe(e, t, n) {
	let r = (0, P.forwardRef)(function({ variant: e = "solid", size: r = 16, label: i, rendering: a, palette: o, style: s, ...c }, l) {
		let u = n[`${e}/${r}`];
		if (!u) throw Error(`No ${e} icon called ${t} drawn at ${r}px`);
		let d = de(a, o);
		return (0, P.createElement)("svg", {
			...le({
				size: r,
				label: i
			}),
			viewBox: u.viewBox,
			ref: l,
			...c,
			...s || Object.keys(d).length ? { style: {
				...d,
				...s
			} } : {},
			dangerouslySetInnerHTML: { __html: u.body }
		});
	});
	return r.displayName = e, r;
}
// ../icons/lib/react/icons/arrow-left-and-right.js
var pe = /*#__PURE__*/ fe("ArrowLeftAndRight", "arrow-left-and-right", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"12.4\" height=\"1.5\" x=\"1.8\" y=\"7.25\" rx=\".5\"/><path d=\"m1.318 7.646 2.828-2.828a.5.5 0 0 1 .707 0l.354.354a.5.5 0 0 1 0 .707L3.085 8l2.122 2.121a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0L1.318 8.354a.5.5 0 0 1 0-.708m13.364.708-2.828 2.828a.5.5 0 0 1-.707 0l-.354-.354a.5.5 0 0 1 0-.707L12.915 8l-2.122-2.121a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0l2.828 2.828a.5.5 0 0 1 0 .708\"/></g>"
} }), F = /*#__PURE__*/ fe("ArrowLeftArrowRight", "arrow-left-arrow-right", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><g transform=\"translate(4 6)\"><path d=\"M6.793 2.379 8.914 4.5 6.793 6.621a.5.5 0 0 0 0 .707l.353.354a.5.5 0 0 0 .708 0l2.828-2.828a.5.5 0 0 0 0-.708L7.854 1.318a.5.5 0 0 0-.708 0l-.353.354a.5.5 0 0 0 0 .707\"/><rect width=\"12\" height=\"1.5\" x=\"-2\" y=\"3.75\" rx=\".5\"/></g><g transform=\"translate(2 1)\"><path d=\"M3.207 2.379 1.086 4.5l2.121 2.121a.5.5 0 0 1 0 .707l-.353.354a.5.5 0 0 1-.708 0L-.682 4.854a.5.5 0 0 1 0-.708l2.828-2.828a.5.5 0 0 1 .708 0l.353.354a.5.5 0 0 1 0 .707\"/><rect width=\"12\" height=\"1.5\" y=\"3.75\" rx=\".5\"/></g></g>"
} }), I = /*#__PURE__*/ fe("ArrowUpAndDown", "arrow-up-and-down", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"1.5\" height=\"12.4\" x=\"7.25\" y=\"1.8\" rx=\".5\"/><path d=\"m8.354 1.318 2.828 2.828a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0L8 3.085 5.879 5.207a.5.5 0 0 1-.707 0l-.354-.354a.5.5 0 0 1 0-.707l2.828-2.828a.5.5 0 0 1 .708 0m-.708 13.364-2.828-2.828a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0L8 12.915l2.121-2.122a.5.5 0 0 1 .707 0l.354.354a.5.5 0 0 1 0 .707l-2.828 2.828a.5.5 0 0 1-.708 0\"/></g>"
} }), me = /*#__PURE__*/ fe("Ellipsis", "ellipsis", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><circle cx=\"3\" cy=\"8\" r=\"1.5\"/><circle cx=\"8\" cy=\"8\" r=\"1.5\"/><circle cx=\"13\" cy=\"8\" r=\"1.5\"/></g>"
} }), he = /*#__PURE__*/ fe("Line3Horizontal", "line-3-horizontal", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"3.25\" rx=\".5\"/><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"7.25\" rx=\".5\"/><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"11.25\" rx=\".5\"/></g>"
} }), ge = /*#__PURE__*/ fe("RectangleSplit3x1", "rectangle-split-3x1", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2.5 3H5v10H2.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m3.75 0h3.5v10h-3.5zM11 3h2.5a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H11z\"/>"
} }), _e = /*#__PURE__*/ fe("Ruler", "ruler", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2 4.5h12a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1M2.75 6h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3A.25.25 0 0 1 2.75 6m2.5 0h.5a.25.25 0 0 1 .25.25V7.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 5 7.5V6.25A.25.25 0 0 1 5.25 6m2.5 0h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3A.25.25 0 0 1 7.75 6m2.5 0h.5a.25.25 0 0 1 .25.25V7.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 10 7.5V6.25a.25.25 0 0 1 .25-.25m2.5 0h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3a.25.25 0 0 1 .25-.25\"/>"
} }), L = /*#__PURE__*/ fe("Xmark", "xmark", {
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
}), ve = /* @__PURE__ */ d(((e) => {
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
})), ye = /* @__PURE__ */ d(((e, t) => {
	t.exports = ve();
}));
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/chain.mjs
function be(...e) {
	return (...t) => {
		for (let n of e) typeof n == "function" && n(...t);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var R = typeof document < "u" ? P.useLayoutEffect : () => {}, xe = {
	prefix: String(Math.round(Math.random() * 1e10)),
	current: 0
}, Se = /*#__PURE__*/ P.createContext(xe), Ce = /*#__PURE__*/ P.createContext(!1);
typeof window < "u" && window.document && window.document.createElement;
var we = /* @__PURE__ */ new WeakMap();
function Te(e = !1) {
	let t = (0, P.useContext)(Se), n = (0, P.useRef)(null);
	if (n.current === null && !e) {
		let e = P.default.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner?.current;
		if (e) {
			let n = we.get(e);
			n == null ? we.set(e, {
				id: t.current,
				state: e.memoizedState
			}) : e.memoizedState !== n.state && (t.current = n.id, we.delete(e));
		}
		n.current = ++t.current;
	}
	return n.current;
}
function Ee(e) {
	let t = (0, P.useContext)(Se), n = Te(!!e), r = `react-aria${t.prefix}`;
	return e || `${r}-${n}`;
}
function De(e) {
	let t = P.useId(), [n] = (0, P.useState)(Me()), r = n ? "react-aria" : `react-aria${xe.prefix}`;
	return e || `${r}-${t}`;
}
var Oe = typeof P.useId == "function" ? De : Ee;
function ke() {
	return !1;
}
function Ae() {
	return !0;
}
function je(e) {
	return () => {};
}
function Me() {
	return typeof P.useSyncExternalStore == "function" ? P.useSyncExternalStore(je, ke, Ae) : (0, P.useContext)(Ce);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useValueEffect.mjs
function Ne(e) {
	let [t, n] = (0, P.useState)(e), r = (0, P.useRef)(t), i = (0, P.useRef)(null), a = (0, P.useRef)(() => {
		if (!i.current) return;
		let e = i.current.next();
		e.done ? i.current = null : r.current === e.value ? a.current() : n(e.value);
	});
	return R(() => {
		r.current = t, i.current && a.current();
	}), [t, (0, P.useCallback)((e) => {
		i.current = e(r.current), a.current();
	}, [a])];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useId.mjs
var Pe = !!(typeof window < "u" && window.document && window.document.createElement), Fe = /* @__PURE__ */ new Map(), Ie;
typeof FinalizationRegistry < "u" && (Ie = new FinalizationRegistry((e) => {
	Fe.delete(e);
}));
var Le = /* @__PURE__ */ new WeakMap();
function Re(e) {
	let [t, n] = (0, P.useState)(e), r = (0, P.useRef)(null), i = Oe(t), a = (0, P.useRef)(null), o = Le.get(a);
	if (Ie && o !== i && (o != null && Ie.unregister(a), Ie.register(a, i, a), Le.set(a, i)), Pe) {
		let e = Fe.get(i);
		e && !e.includes(r) ? e.push(r) : Fe.set(i, [r]);
	}
	return R(() => {
		let e = i;
		return () => {
			Ie && (Ie.unregister(a), Le.delete(a)), Fe.delete(e);
		};
	}, [i]), (0, P.useEffect)(() => {
		let e = r.current;
		return e && n(e), () => {
			e && (r.current = null);
		};
	}), i;
}
function ze(e, t) {
	if (e === t) return e;
	let n = Fe.get(e);
	if (n) return n.forEach((e) => e.current = t), t;
	let r = Fe.get(t);
	return r ? (r.forEach((t) => t.current = e), e) : t;
}
function Be(e = []) {
	let t = Re(), [n, r] = Ne(t), i = (0, P.useCallback)(() => {
		r(function* () {
			yield t, yield document.getElementById(t) ? t : void 0;
		});
	}, [t, r]);
	return R(i, [
		t,
		i,
		...e
	]), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/mergeRefs.mjs
function Ve(...e) {
	return e.length === 1 && e[0] ? e[0] : (t) => {
		let n = !1, r = e.map((e) => {
			let r = He(e, t);
			return n ||= typeof r == "function", r;
		});
		if (n) return () => {
			r.forEach((t, n) => {
				typeof t == "function" ? t() : He(e[n], null);
			});
		};
	};
}
function He(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
// ../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Ue(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Ue(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function We() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Ue(e)) && (r && (r += " "), r += t);
	return r;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/mergeProps.mjs
function z(...e) {
	let t = { ...e[0] };
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		for (let e in r) {
			let n = t[e], i = r[e];
			typeof n == "function" && typeof i == "function" && e[0] === "o" && e[1] === "n" && e.charCodeAt(2) >= 65 && e.charCodeAt(2) <= 90 ? t[e] = be(n, i) : (e === "className" || e === "UNSAFE_className") && typeof n == "string" && typeof i == "string" ? t[e] = We(n, i) : e === "id" && n && i ? t.id = ze(n, i) : e === "ref" && n && i ? t.ref = Ve(n, i) : t[e] = i === void 0 ? n : i;
		}
	}
	return t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useObjectRef.mjs
function Ge(e) {
	let t = (0, P.useRef)(null), n = (0, P.useRef)(void 0), r = (0, P.useCallback)((t) => {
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
	return (0, P.useMemo)(() => ({
		get current() {
			return t.current;
		},
		set current(e) {
			t.current = e, n.current &&= (n.current(), void 0), e != null && (n.current = r(e));
		}
	}), [r]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/utils.mjs
var Ke = Symbol("default");
function qe({ values: e, children: t }) {
	for (let [n, r] of e) t = /*#__PURE__*/ P.createElement(n.Provider, { value: r }, t);
	return t;
}
function B(e) {
	let { className: t, style: n, children: r, defaultClassName: i, defaultChildren: a, defaultStyle: o, values: s, render: c } = e;
	return (0, P.useMemo)(() => {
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
function Je(e, t) {
	return (n) => t(typeof e == "function" ? e(n) : e, n);
}
function Ye(e, t) {
	let n = (0, P.useContext)(e);
	if (t === null) return null;
	if (n && typeof n == "object" && "slots" in n && n.slots) {
		let e = t || Ke;
		if (!n.slots[e]) {
			let e = new Intl.ListFormat().format(Object.keys(n.slots).map((e) => `"${e}"`)), r = t ? `Invalid slot "${t}".` : "A slot prop is required.";
			throw Error(`${r} Valid slot names are ${e}.`);
		}
		return n.slots[e];
	}
	return n;
}
function Xe(e, t, n) {
	let { ref: r, ...i } = Ye(n, e.slot) || {}, a = Ge((0, P.useMemo)(() => Ve(t, r), [t, r])), o = z(i, e);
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
function Ze(e = !0) {
	let [t, n] = (0, P.useState)(e), r = (0, P.useRef)(!1), i = (0, P.useCallback)((e) => {
		r.current = !0, n(!!e);
	}, []);
	return R(() => {
		r.current || n(!1);
	}, []), [i, t];
}
function Qe(e) {
	let t = /^(data-.*)$/, n = {};
	for (let r in e) t.test(r) || (n[r] = e[r]);
	return n;
}
function $e(e, t, n) {
	let { render: r, ...i } = t, a = (0, P.useRef)(null), o = (0, P.useMemo)(() => Ve(n, a), [n, a]);
	R(() => {}, [e, r]);
	let s = {
		...i,
		ref: o
	};
	return r ? r(s, void 0) : /*#__PURE__*/ P.createElement(e, s);
}
var et = {}, V = new Proxy({}, { get(e, t) {
	if (typeof t != "string") return;
	let n = et[t];
	return n || (n = /*#__PURE__*/ (0, P.forwardRef)($e.bind(null, t)), et[t] = n), n;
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
var tt = /*#__PURE__*/ (0, P.createContext)(!1);
function nt(e) {
	if ((0, P.useContext)(tt)) return /*#__PURE__*/ P.createElement(P.Fragment, null, e.children);
	let t = /*#__PURE__*/ P.createElement(tt.Provider, { value: !0 }, e.children);
	return /*#__PURE__*/ P.createElement("template", null, t);
}
function rt(e) {
	let t = (t, n) => (0, P.useContext)(tt) ? null : e(t, n);
	return t.displayName = e.displayName || e.name, (0, P.forwardRef)(t);
}
function it() {
	return (0, P.useContext)(tt);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Label.mjs
var at = /*#__PURE__*/ (0, P.createContext)({}), ot = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, at);
	let { elementType: n = "label", ...r } = e, i = V[n];
	return /*#__PURE__*/ P.createElement(i, {
		className: "react-aria-Label",
		...r,
		ref: t
	});
}), st = /* @__PURE__ */ new Set(["id"]), ct = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-details"
]), lt = /* @__PURE__ */ new Set([
	"href",
	"hrefLang",
	"target",
	"rel",
	"download",
	"ping",
	"referrerPolicy"
]), ut = /* @__PURE__ */ new Set([
	"dir",
	"lang",
	"hidden",
	"inert",
	"translate",
	"suppressHydrationWarning"
]), dt = /* @__PURE__ */ new Set(/* @__PURE__ */ "onClick.onAuxClick.onContextMenu.onDoubleClick.onMouseDown.onMouseEnter.onMouseLeave.onMouseMove.onMouseOut.onMouseOver.onMouseUp.onTouchCancel.onTouchEnd.onTouchMove.onTouchStart.onPointerDown.onPointerMove.onPointerUp.onPointerCancel.onPointerEnter.onPointerLeave.onPointerOver.onPointerOut.onGotPointerCapture.onLostPointerCapture.onScroll.onWheel.onAnimationStart.onAnimationEnd.onAnimationIteration.onTransitionCancel.onTransitionEnd.onTransitionRun.onTransitionStart".split(".")), ft = /^(data-.*)$/;
function H(e, t = {}) {
	let { labelable: n, isLink: r, global: i, events: a = i, propNames: o } = t, s = {};
	for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (st.has(t) || n && ct.has(t) || r && lt.has(t) || i && ut.has(t) || a && (dt.has(t) || t.endsWith("Capture") && dt.has(t.slice(0, -7))) || o?.has(t) || ft.test(t)) && (s[t] = e[t]);
	return s;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLabels.mjs
function pt(e, t) {
	let { id: n, "aria-label": r, "aria-labelledby": i } = e;
	return n = Re(n), i && r ? i = [.../* @__PURE__ */ new Set([n, ...i.trim().split(/\s+/)])].join(" ") : i &&= i.trim().split(/\s+/).join(" "), !r && !i && t && (r = t), {
		id: n,
		"aria-label": r,
		"aria-labelledby": i
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/label/useLabel.mjs
function mt(e) {
	let { id: t, label: n, "aria-labelledby": r, "aria-label": i, labelElementType: a = "label" } = e;
	t = Re(t);
	let o = Re(), s = {};
	n && (r = r ? `${o} ${r}` : o, s = {
		id: o,
		htmlFor: a === "label" ? t : void 0
	});
	let c = pt({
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
var ht = /* @__PURE__ */ new Set([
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
]), gt = /* @__PURE__ */ new Set([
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
function _t(e) {
	if (Intl.Locale) {
		let t = new Intl.Locale(e).maximize(), n = typeof t.getTextInfo == "function" ? t.getTextInfo() : t.textInfo;
		if (n) return n.direction === "rtl";
		if (t.script) return ht.has(t.script);
	}
	let t = e.split("-")[0];
	return gt.has(t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useDefaultLocale.mjs
var vt = Symbol.for("react-aria.i18n.locale");
function yt() {
	let e = typeof window < "u" && window[vt] || typeof navigator < "u" && (navigator.language || navigator.userLanguage) || "en-US";
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = "en-US";
	}
	return {
		locale: e,
		direction: _t(e) ? "rtl" : "ltr"
	};
}
var bt = yt(), xt = /* @__PURE__ */ new Set();
function St() {
	bt = yt();
	for (let e of xt) e(bt);
}
function Ct() {
	let e = Me(), [t, n] = (0, P.useState)(bt);
	return (0, P.useEffect)(() => (xt.size === 0 && window.addEventListener("languagechange", St), xt.add(n), () => {
		xt.delete(n), xt.size === 0 && window.removeEventListener("languagechange", St);
	}), []), e ? {
		locale: typeof window < "u" && window[vt] || "en-US",
		direction: "ltr"
	} : t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/I18nProvider.mjs
var wt = /*#__PURE__*/ P.createContext(null);
function Tt() {
	let e = Ct();
	return (0, P.useContext)(wt) || e;
}
// ../../node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberFormatter.mjs
var Et = /* @__PURE__ */ new Map(), Dt = !1;
try {
	Dt = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var Ot = class {
	constructor(e, t = {}) {
		this.numberFormatter = kt(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		return t = !Dt && this.options.signDisplay != null ? At(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), t;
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
		return !Dt && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), e;
	}
};
function kt(e, t = {}) {
	let { numberingSystem: n } = t;
	n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`);
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (Et.has(r)) return Et.get(r);
	let i = new Intl.NumberFormat(e, t);
	return Et.set(r, i), i;
}
function At(e, t, n) {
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
var jt = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), Mt = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], Nt = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return Ft(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return Ft(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return Ft(this.locale, this.options, e).options.numberingSystem;
	}
}, Pt = /* @__PURE__ */ new Map();
function Ft(e, t, n) {
	let r = It(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of Mt) if (i !== r.options.numberingSystem) {
			let r = It(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function It(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = Pt.get(n);
	return r || (r = new Lt(e, t), Pt.set(n, r)), r;
}
var Lt = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = Bt(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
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
			return new Nt(this.locale, e).parse(new Ot(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && jt.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = Vt(e, ",", this.symbols.decimal), e = Vt(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = Vt(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = Vt(e, "'", this.symbols.group)), this.symbols.group === "'" && e.includes("’") && t && (e = Vt(e, "’", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = Vt(e, " ", this.symbols.group), e = Vt(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -Infinity, n = Infinity) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = Vt(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, Rt = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), zt = [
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
function Bt(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = zt.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: zt[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !Rt.has(e.type)).map((e) => Ht(e.value)), m = s.flatMap((e) => e.filter((e) => !Rt.has(e.type)).map((e) => Ht(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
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
function Vt(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function Ht(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useNumberFormatter.mjs
function Ut(e = {}) {
	let { locale: t } = Tt();
	return (0, P.useMemo)(() => new Ot(t, e), [t, e]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/number.mjs
function Wt(e, t = -Infinity, n = Infinity) {
	return Math.min(Math.max(e, t), n);
}
function Gt(e, t) {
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
function Kt(e, t, n, r) {
	t = Number(t), n = Number(n);
	let i = (e - (isNaN(t) ? 0 : t)) % r, a = Gt(Math.abs(i) * 2 >= r ? e + Math.sign(i) * (r - Math.abs(i)) : e - i, r);
	return isNaN(t) ? !isNaN(n) && a > n && (a = Math.floor(Gt(n / r, r)) * r) : a < t ? a = t : !isNaN(n) && a > n && (a = t + Math.floor(Gt((n - t) / r, r)) * r), a = Gt(a, r), a;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/progress/useProgressBar.mjs
function qt(e) {
	let { value: t = 0, minValue: n = 0, maxValue: r = 100, valueLabel: i, isIndeterminate: a, formatOptions: o = { style: "percent" } } = e, s = H(e, { labelable: !0 }), { labelProps: c, fieldProps: l } = mt({
		...e,
		labelElementType: "span"
	});
	t = Wt(t, n, r);
	let u = r - n, d = u === 0 ? 0 : (t - n) / u, f = Ut(o);
	if (!a && !i) {
		let e = o.style === "percent" ? d : t;
		i = f.format(e);
	}
	return {
		progressBarProps: z(s, {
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
var Jt = /*#__PURE__*/ (0, P.createContext)(null), Yt = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, Jt);
	let { value: n = 0, minValue: r = 0, maxValue: i = 100, isIndeterminate: a = !1 } = e;
	n = Wt(n, r, i);
	let [o, s] = Ze(!e["aria-label"] && !e["aria-labelledby"]), { progressBarProps: c, labelProps: l } = qt({
		...e,
		label: s
	}), u = i - r, d;
	a || (d = u === 0 ? 0 : (n - r) / u * 100);
	let f = B({
		...e,
		defaultClassName: "react-aria-ProgressBar",
		values: {
			percentage: d,
			valueText: c["aria-valuetext"],
			isIndeterminate: a
		}
	}), p = H(e, { global: !0 });
	return /*#__PURE__*/ P.createElement(V.div, {
		...z(p, f, c),
		ref: t,
		slot: e.slot || void 0
	}, /*#__PURE__*/ P.createElement(at.Provider, { value: {
		...l,
		ref: o,
		elementType: "span"
	} }, f.children));
}), Xt = 7e3, Zt = null;
function Qt(e, t = "assertive", n = Xt) {
	Zt ? Zt.announce(e, t, n) : (Zt = new en(), (typeof IS_REACT_ACT_ENVIRONMENT == "boolean" ? IS_REACT_ACT_ENVIRONMENT : typeof jest < "u") ? Zt.announce(e, t, n) : setTimeout(() => {
		Zt?.isAttached() && Zt?.announce(e, t, n);
	}, 100));
}
function $t(e) {
	Zt && Zt.clear(e);
}
var en = class {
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
	announce(e, t = "assertive", n = Xt) {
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
function tn(e) {
	e.focus({ preventScroll: !0 });
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/domHelpers.mjs
var U = (e) => an(e) ? e.document : on(e) ? e : e?.ownerDocument ?? (typeof document < "u" ? document : void 0), nn = (e) => U(e)?.defaultView ?? (typeof window < "u" ? window : void 0);
function rn(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function an(e) {
	return typeof e == "object" && !!e && "window" in e && e.window === e;
}
function on(e) {
	return rn(e) && e.nodeType === 9;
}
function sn(e) {
	return rn(e) && e.nodeType === 11 && "host" in e;
}
function cn(e, t, n, r) {
	if (n == null || e == null) return () => {};
	let i = Array.isArray(e) ? e : [e];
	for (let e of i) e.addEventListener(t, n, r);
	return () => {
		for (let e of i) e.removeEventListener(t, n, r);
	};
}
function ln(e, t, n, r) {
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
var un = !1;
function dn() {
	un = !0;
}
function fn() {
	return un;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function W(e, t) {
	if (!fn()) return t && e ? e.contains(t) : !1;
	if (!e || !t) return !1;
	let n = t;
	for (; n != null;) {
		if (n === e) return !0;
		n = typeof n.assignedElements != "function" && n.assignedSlot?.parentNode ? n.assignedSlot.parentNode : sn(n) ? n.host : n.parentNode;
	}
	return !1;
}
var G = (e = document) => {
	if (!fn()) return e.activeElement;
	let t = e.activeElement;
	for (; t && "shadowRoot" in t && t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
};
function K(e) {
	if (fn() && e.target instanceof Element && e.target.shadowRoot) {
		if ("composedPath" in e) return e.composedPath()[0] ?? null;
		if ("composedPath" in e.nativeEvent) return e.nativeEvent.composedPath()[0] ?? null;
	}
	return e.target;
}
function pn(e, t) {
	if (t === null) return [];
	t ??= nn(e);
	let n = [t];
	if (!fn() || !e || e === t) return n;
	let r = "getRootNode" in t ? t.getRootNode() : null, i = e.getRootNode() ?? null;
	for (; sn(i) && i !== r;) n.push(i), i = i.host.getRootNode();
	return n;
}
function mn(e) {
	if (!e) return !1;
	let t = e.getRootNode(), n = nn(e);
	if (!(t instanceof n.Document || t instanceof n.ShadowRoot)) return !1;
	let r = t.activeElement;
	return r != null && e.contains(r);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isElementVisible.mjs
var hn = typeof Element < "u" && "checkVisibility" in Element.prototype;
function gn(e) {
	let t = nn(e);
	if (!(e instanceof t.HTMLElement) && !(e instanceof t.SVGElement)) return !1;
	let { display: n, visibility: r } = e.style, i = n !== "none" && r !== "hidden" && r !== "collapse";
	if (i) {
		let { getComputedStyle: t } = nn(e), { display: n, visibility: r } = t(e);
		i = n !== "none" && r !== "hidden" && r !== "collapse";
	}
	return i;
}
function _n(e, t) {
	return !e.hasAttribute("hidden") && !e.hasAttribute("data-react-aria-prevent-focus") && (e.nodeName === "DETAILS" && t && t.nodeName !== "SUMMARY" ? e.hasAttribute("open") : !0);
}
function vn(e, t) {
	return hn ? e.checkVisibility({ visibilityProperty: !0 }) && !e.closest("[data-react-aria-prevent-focus]") : e.nodeName !== "#comment" && gn(e) && _n(e, t) && (!e.parentElement || vn(e.parentElement, e));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isFocusable.mjs
var yn = [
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
], bn = yn.join(":not([hidden]),") + ",[tabindex]:not([disabled]):not([hidden])";
yn.push("[tabindex]:not([tabindex=\"-1\"]):not([disabled])");
var xn = yn.join(":not([hidden]):not([tabindex=\"-1\"]),");
function Sn(e, t) {
	return e.matches(bn) && !wn(e) && (t?.skipVisibilityCheck || vn(e));
}
function Cn(e) {
	return e.matches(xn) && vn(e) && !wn(e);
}
function wn(e) {
	let t = e;
	for (; t != null;) {
		if (t instanceof nn(t).HTMLElement && t.inert) return !0;
		t = t.parentElement;
	}
	return !1;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/utils.mjs
function Tn(e) {
	let t = e;
	return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t;
}
function En(e, t) {
	Object.defineProperty(e, "target", { value: t }), Object.defineProperty(e, "currentTarget", { value: t });
}
function Dn(e) {
	let t = (0, P.useRef)({
		isFocused: !1,
		observer: null
	});
	return R(() => {
		let e = t.current;
		return () => {
			e.observer &&= (e.observer.disconnect(), null);
		};
	}, []), (0, P.useCallback)((n) => {
		let r = K(n);
		if (r instanceof HTMLButtonElement || r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement || r instanceof HTMLSelectElement) {
			t.current.isFocused = !0;
			let n = r;
			n.addEventListener("focusout", (r) => {
				if (t.current.isFocused = !1, n.disabled) {
					let t = Tn(r);
					e?.(t);
				}
				t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
			}, { once: !0 }), t.current.observer = new MutationObserver(() => {
				if (t.current.isFocused && n.disabled) {
					t.current.observer?.disconnect();
					let e = n === G() ? null : G();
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
var On = !1;
function kn(e) {
	for (; e && !Sn(e, { skipVisibilityCheck: !0 });) e = e.parentElement;
	let t = G(nn(e).document);
	if (!t || t === e) return;
	let n = e?.getRootNode(), r = n != null && sn(n) ? n : nn(e), i = (t) => t === e || rn(t) && W(e, t), a = (e) => e === t || t != null && rn(e) && W(t, e);
	On = !0;
	let o = !1, s = (e) => {
		(a(K(e)) || o) && e.stopImmediatePropagation();
	}, c = (n) => {
		(a(K(n)) || o) && (n.stopImmediatePropagation(), !e && !o && (o = !0, tn(t), d()));
	}, l = (e) => {
		(i(K(e)) || o) && e.stopImmediatePropagation();
	}, u = (e) => {
		(i(K(e)) || o) && (e.stopImmediatePropagation(), o || (o = !0, tn(t), d()));
	};
	r.addEventListener("blur", s, !0), r.addEventListener("focusout", c, !0), r.addEventListener("focusin", u, !0), r.addEventListener("focus", l, !0);
	let d = () => {
		cancelAnimationFrame(f), r.removeEventListener("blur", s, !0), r.removeEventListener("focusout", c, !0), r.removeEventListener("focusin", u, !0), r.removeEventListener("focus", l, !0), On = !1, o = !1;
	}, f = requestAnimationFrame(d);
	return d;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/platform.mjs
function An(e) {
	if (typeof window > "u" || window.navigator == null) return !1;
	let t = window.navigator.userAgentData?.brands;
	return Array.isArray(t) && t.some((t) => e.test(t.brand)) || e.test(window.navigator.userAgent);
}
function jn(e) {
	return typeof window < "u" && window.navigator != null && e.test(window.navigator.userAgentData?.platform || window.navigator.platform);
}
function Mn(e) {
	let t = null;
	return () => (t ??= e(), t);
}
var Nn = Mn(function() {
	return jn(/^Mac/i);
}), Pn = Mn(function() {
	return jn(/^iPhone/i);
}), Fn = Mn(function() {
	return jn(/^iPad/i) || Nn() && navigator.maxTouchPoints > 1;
}), In = Mn(function() {
	return Pn() || Fn();
}), Ln = Mn(function() {
	return Nn() || In();
}), Rn = Mn(function() {
	return An(/AppleWebKit/i) && (In() || !zn());
}), zn = Mn(function() {
	return An(/Chrome|CriOS|CrMo/i);
}), Bn = Mn(function() {
	return An(/Android/i);
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function Vn(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : Bn() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Hn(e) {
	return !Bn() && e.width === 0 && e.height === 0 || Bn() && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/openLink.mjs
var Un = /*#__PURE__*/ (0, P.createContext)({
	isNative: !0,
	open: Jn,
	useHref: (e) => e
});
function Wn() {
	return (0, P.useContext)(Un);
}
function Gn(e, t) {
	let n = e.getAttribute("target");
	return (!n || n === "_self") && e.origin === location.origin && !e.hasAttribute("download") && !t.metaKey && !t.ctrlKey && !t.altKey && !t.shiftKey;
}
function Kn(e, t, n = !0) {
	let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t, s = Rn() && Nn() && !Fn() ? new KeyboardEvent("keydown", {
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
	Kn.isOpening = n, tn(e), e.dispatchEvent(s), Kn.isOpening = !1;
}
Kn.isOpening = !1;
function qn(e, t) {
	if (e instanceof HTMLAnchorElement) t(e);
	else if (e.hasAttribute("data-href")) {
		let n = document.createElement("a");
		n.href = e.getAttribute("data-href"), e.hasAttribute("data-target") && (n.target = e.getAttribute("data-target")), e.hasAttribute("data-rel") && (n.rel = e.getAttribute("data-rel")), e.hasAttribute("data-download") && (n.download = e.getAttribute("data-download")), e.hasAttribute("data-ping") && (n.ping = e.getAttribute("data-ping")), e.hasAttribute("data-referrer-policy") && (n.referrerPolicy = e.getAttribute("data-referrer-policy")), e.appendChild(n), t(n), e.removeChild(n);
	}
}
function Jn(e, t) {
	qn(e, (e) => Kn(e, t));
}
function Yn(e) {
	let t = Wn().useHref(e?.href ?? ""), n = {};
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
function Xn(e, t, n, r) {
	!t.isNative && e.currentTarget instanceof HTMLAnchorElement && e.currentTarget.href && !e.isDefaultPrevented() && Gn(e.currentTarget, e) && n && (e.preventDefault(), t.open(e.currentTarget, e, n, r));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var Zn = null, Qn = /* @__PURE__ */ new Set(), $n = /* @__PURE__ */ new Map(), er = !1, tr = !1, nr = {
	Tab: !0,
	Escape: !0
};
function rr(e, t) {
	for (let n of Qn) n(e, t);
}
function ir(e) {
	return !(e.metaKey || !Nn() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function ar(e) {
	er = !0, !Kn.isOpening && ir(e) && (Zn = "keyboard", rr("keyboard", e));
}
function or(e) {
	Zn = "pointer", "pointerType" in e && e.pointerType, (e.type === "mousedown" || e.type === "pointerdown") && (er = !0, rr("pointer", e));
}
function sr(e) {
	!Kn.isOpening && Vn(e) && (er = !0, Zn = "virtual");
}
function cr(e) {
	if (On) return;
	let t = K(e), n = nn(t), r = U(t);
	t === n ? tr = !0 : t !== r && e.isTrusted && (!er && !tr && (Zn = "virtual", rr("virtual", e)), er = !1, tr = !1);
}
function lr() {
	On || (er = !1, tr = !0);
}
function ur(e) {
	let t = G(U(K(e)));
	queueMicrotask(() => {
		G(U(K(e))) !== t && gr("keyboard");
	});
}
function dr(e) {
	if (typeof window > "u" || typeof document > "u") return;
	let t = nn(e), n = U(e);
	if ($n.get(t)) return;
	let r = t.HTMLElement.prototype.focus;
	Reflect.defineProperty(t.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: function() {
			er = !0, r.apply(this, arguments);
		}
	}), n.addEventListener("keydown", ar, !0), n.addEventListener("keyup", ar, !0), n.addEventListener("click", sr, !0), n.addEventListener("invalid", ur, !0), t.addEventListener("focus", cr, !0), t.addEventListener("blur", lr, !1), typeof PointerEvent < "u" && (n.addEventListener("pointerdown", or, !0), n.addEventListener("pointermove", or, !0), n.addEventListener("pointerup", or, !0)), t.addEventListener("beforeunload", () => {
		fr(e);
	}, { once: !0 }), $n.set(t, { focus: r });
}
var fr = (e, t) => {
	let n = nn(e), r = U(e);
	t && r.removeEventListener("DOMContentLoaded", t), $n.has(n) && (Reflect.defineProperty(n.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: $n.get(n).focus
	}), r.removeEventListener("keydown", ar, !0), r.removeEventListener("keyup", ar, !0), r.removeEventListener("click", sr, !0), r.removeEventListener("invalid", ur, !0), n.removeEventListener("focus", cr, !0), n.removeEventListener("blur", lr, !1), typeof PointerEvent < "u" && (r.removeEventListener("pointerdown", or, !0), r.removeEventListener("pointermove", or, !0), r.removeEventListener("pointerup", or, !0)), $n.delete(n));
};
function pr(e) {
	let t = U(e), n;
	return t.readyState === "loading" ? (n = () => {
		dr(e);
	}, t.addEventListener("DOMContentLoaded", n)) : dr(e), () => fr(e, n);
}
typeof document < "u" && pr();
function mr() {
	return Zn !== "pointer";
}
function hr() {
	return Zn;
}
function gr(e) {
	Zn = e, rr(e, null);
}
var _r = /* @__PURE__ */ new Set([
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
function vr(e, t, n) {
	let r = n ? K(n) : void 0, i = U(r), a = nn(r), o = a === void 0 ? HTMLInputElement : a.HTMLInputElement, s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement, c = a === void 0 ? HTMLElement : a.HTMLElement, l = a === void 0 ? KeyboardEvent : a.KeyboardEvent, u = G(i);
	return e = e || u instanceof o && !_r.has(u.type) || u instanceof s || u instanceof c && u.isContentEditable, !(e && t === "keyboard" && n instanceof l && !nr[n.key]);
}
function yr(e, t, n) {
	dr(), (0, P.useEffect)(() => {
		if (n?.enabled === !1) return;
		let t = (t, r) => {
			vr(!!n?.isTextInput, t, r) && e(mr());
		};
		return Qn.add(t), () => {
			Qn.delete(t);
		};
	}, t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/runAfterTransition.mjs
var br = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Set();
function Sr(e) {
	return "propertyName" in e;
}
function Cr(e) {
	let t = K(e);
	if (!Sr(e) || !t) return;
	let n = br.get(t);
	n || (n = /* @__PURE__ */ new Set(), br.set(t, n), t.addEventListener("transitioncancel", wr, { once: !0 })), n.add(e.propertyName);
}
function wr(e) {
	let t = K(e);
	if (!Sr(e) || !t) return;
	let n = br.get(t);
	if (n && (n.delete(e.propertyName), n.size === 0 && (t.removeEventListener("transitioncancel", wr), br.delete(t)), br.size === 0)) for (let e of xr) e(!0), xr.delete(e);
}
function Tr() {
	cn(document, "transitionrun", Cr), cn(document, "transitionend", wr);
}
function Er() {
	for (let [e] of br) "isConnected" in e && !e.isConnected && br.delete(e);
}
typeof document < "u" && (document.readyState === "loading" ? cn(document, "DOMContentLoaded", Tr) : Tr());
function Dr(e) {
	let t = window.requestAnimationFrame(() => {
		if (Er(), br.size === 0) return e(!1);
		xr.add(e);
	});
	return () => {
		window.cancelAnimationFrame(t), xr.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/focusSafely.mjs
function Or(e) {
	if (!e.isConnected) return;
	let t = U(e);
	if (hr() === "virtual") {
		let n = G(t);
		Dr(() => {
			let r = G(t);
			(r === n || r === t.body) && e.isConnected && tn(e);
		});
	} else tn(e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocus.mjs
function kr(e) {
	let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: i } = e, a = (0, P.useCallback)((e) => {
		if (K(e) === e.currentTarget) return r && r(e), i && i(!1), !0;
	}, [r, i]), o = Dn(a), s = (0, P.useCallback)((e) => {
		let t = K(e), r = U(t), a = r ? G(r) : G();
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
function Ar(e) {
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
var jr = /* @__PURE__ */ new Set([
	"shift",
	"alt",
	"control",
	"meta",
	"mod"
]), Mr = [
	"Alt",
	"Control",
	"Meta",
	"Shift"
];
function Nr(e) {
	let t = /* @__PURE__ */ new Set();
	return e.alt && t.add("Alt"), e.shift && t.add("Shift"), e.ctrl && t.add("Control"), e.meta && t.add("Meta"), e.mod && t.add(Nn() ? "Meta" : "Control"), t;
}
function Pr(e) {
	let t = /* @__PURE__ */ new Set();
	return e.altKey && t.add("Alt"), e.ctrlKey && t.add("Control"), e.metaKey && t.add("Meta"), e.shiftKey && t.add("Shift"), t;
}
function Fr(e) {
	return Mr.filter((t) => e.has(t));
}
function Ir(e) {
	let t = e.split("+").reduce((e, t) => {
		let n = t.toLowerCase();
		return jr.has(n) ? n === "shift" ? e.shift = !0 : n === "alt" ? e.alt = !0 : n === "control" ? e.ctrl = !0 : n === "meta" ? e.meta = !0 : n === "mod" && (e.mod = !0) : e.key = t, e;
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
function Lr(e) {
	return e.toLowerCase();
}
var Rr = {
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
function zr(e) {
	let t = Lr(e);
	return Rr[t] ?? t;
}
function Br(e) {
	let t = Fr(Nr(e)), n = zr(e.key);
	return t.length > 0 ? `${t.join("+")}+${n}` : n;
}
function Vr(e) {
	let t = Fr(Pr(e)), n = Lr(e.key);
	return (t.length > 0 ? `${t.join("+")}+` : "") + n;
}
function Hr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e)) {
		let e = Ir(n);
		t.set(Br(e), r);
	}
	return (e) => {
		let n = Vr(e), r = t.get(n), i = r?.(e);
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
function Ur(e) {
	let { shortcuts: t, allowRepeats: n = !1, allowComposing: r = !1 } = e, i, a;
	if (t) {
		let o = Hr(t), s = Ar((e) => {
			W(e.currentTarget, K(e)) ? e.nativeEvent?.repeat && !n || e.nativeEvent?.isComposing && !r ? e.continuePropagation() : o(e) : e.continuePropagation();
		}), c = Ar((e) => {
			W(e.currentTarget, K(e)) && (e.nativeEvent?.repeat && !n || e.nativeEvent?.isComposing), e.continuePropagation();
		});
		i = e.onKeyDown ? be(e.onKeyDown, s) : s, a = e.onKeyUp ? be(e.onKeyUp, c) : c;
	} else i = Ar(e.onKeyDown), a = Ar(e.onKeyUp);
	return { keyboardProps: e.isDisabled ? {} : {
		onKeyDown: i,
		onKeyUp: a
	} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useSyncRef.mjs
function Wr(e, t) {
	R(() => {
		if (e && e.ref && t) return e.ref.current = t.current, () => {
			e.ref && (e.ref.current = null);
		};
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusable.mjs
var Gr = /*#__PURE__*/ P.createContext(null);
function Kr(e) {
	let t = (0, P.useContext)(Gr) || {};
	Wr(t, e);
	let { ref: n, ...r } = t;
	return r;
}
var qr = /*#__PURE__*/ P.forwardRef(function(e, t) {
	let { children: n, ...r } = e, i = Ge(t), a = {
		...r,
		ref: i
	};
	return /*#__PURE__*/ P.createElement(Gr.Provider, { value: a }, n);
});
function Jr(e, t) {
	let { focusProps: n } = kr(e), { keyboardProps: r } = Ur(e), i = z(n, r), a = Kr(t), o = e.isDisabled ? {} : a, s = (0, P.useRef)(e.autoFocus);
	(0, P.useEffect)(() => {
		s.current && t.current && Or(t.current), s.current = !1;
	}, [t]);
	let c = e.excludeFromTabOrder ? -1 : 0;
	return e.isDisabled && (c = void 0), { focusableProps: z({
		...i,
		tabIndex: c
	}, o) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/textSelection.mjs
var Yr = "default", Xr = "", Zr = /* @__PURE__ */ new WeakMap();
function Qr(e) {
	if (In() && Rn()) {
		if (Yr === "default") {
			let t = U(e);
			Xr = t.documentElement.style.webkitUserSelect, t.documentElement.style.webkitUserSelect = "none";
		}
		Yr = "disabled";
	} else if (e instanceof HTMLElement || e instanceof SVGElement) {
		let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		Zr.set(e, e.style[t]), e.style[t] = "none";
	}
}
function $r(e) {
	if (In() && Rn()) {
		if (Yr !== "disabled") return;
		Yr = "restoring", setTimeout(() => {
			Dr(() => {
				if (Yr === "restoring") {
					let t = U(e);
					t.documentElement.style.webkitUserSelect === "none" && (t.documentElement.style.webkitUserSelect = Xr || ""), Xr = "", Yr = "default";
				}
			});
		}, 300);
	} else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && Zr.has(e)) {
		let t = Zr.get(e), n = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		e.style[n] === "none" && (e.style[n] = t), e.getAttribute("style") === "" && e.removeAttribute("style"), Zr.delete(e);
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getMetaValue.mjs
function ei(e, t) {
	let n = nn(t), r = U(t);
	if (r == null || n == null) return;
	let i, a = `meta[name="${CSS.escape(e)}"], meta[property="${CSS.escape(e)}"]`, o = r.querySelector(a);
	return o && o instanceof n.HTMLMetaElement && (e === "csp-nonce" && o.nonce && (i ??= o.nonce || void 0), o.content && (i ??= o.content || void 0)), e === "csp-nonce" && (i ??= n.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0), i;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getNonce.mjs
var ti = /* @__PURE__ */ new WeakMap();
function ni(e) {
	let t = U(e), n = ti.get(t);
	return n ??= ei("csp-nonce", t), n !== void 0 && ti.set(t, n), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/context.mjs
var ri = P.createContext({ register: () => {} });
ri.displayName = "PressResponderContext";
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs
var ii = P.useInsertionEffect ?? R;
function ai(e) {
	let t = (0, P.useRef)(null);
	return ii(() => {
		t.current = e;
	}, [e]), (0, P.useCallback)((...e) => {
		let n = t.current;
		return n?.(...e);
	}, []);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function oi() {
	let e = (0, P.useRef)(/* @__PURE__ */ new Map()), t = (0, P.useCallback)((t, n, r, i) => {
		let a = i?.once ? (...t) => {
			e.current.delete(r), r(...t);
		} : r;
		e.current.set(r, {
			type: n,
			eventTarget: t,
			fn: a,
			options: i
		}), t.addEventListener(n, a, i);
	}, []), n = (0, P.useCallback)((t, n, r, i) => {
		let a = e.current.get(r)?.fn || r;
		t.removeEventListener(n, a, i), e.current.delete(r);
	}, []), r = (0, P.useCallback)(() => {
		e.current.forEach((e, t) => {
			n(e.eventTarget, e.type, t, e.options);
		});
	}, [n]);
	return (0, P.useEffect)(() => r, [r]), {
		addGlobalListener: t,
		removeGlobalListener: n,
		removeAllGlobalListeners: r
	};
}
// ../../node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom.production.js
var si = /* @__PURE__ */ d(((e) => {
	var t = ce();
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
})), ci = /* @__PURE__ */ d(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = si();
})), li = /* @__PURE__ */ p(ci(), 1);
function ui(e) {
	let t = (0, P.useContext)(ri);
	if (t) {
		let { register: n, ref: r, ...i } = t;
		e = z(i, e), n();
	}
	return Wr(t, e.ref), e;
}
var di = class {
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
}, fi = Symbol("linkClicked"), pi = "react-aria-pressable-style", mi = "data-react-aria-pressable";
function hi(e) {
	let { onPress: t, onPressChange: n, onPressStart: r, onPressEnd: i, onPressUp: a, onClick: o, isDisabled: s, isPressed: c, preventFocusOnPress: l, shouldCancelOnPointerExit: u, allowTextSelectionOnPress: d, ref: f, ...p } = ui(e), [m, h] = (0, P.useState)(!1), g = (0, P.useRef)({
		isPressed: !1,
		ignoreEmulatedMouseEvents: !1,
		didFirePressStart: !1,
		isTriggeringEvent: !1,
		activePointerId: null,
		target: null,
		isOverTarget: !1,
		pointerType: null,
		disposables: []
	}), { addGlobalListener: _, removeAllGlobalListeners: v } = oi(), y = (0, P.useCallback)((e, t) => {
		let i = g.current;
		if (s || i.didFirePressStart) return !1;
		let a = !0;
		if (i.isTriggeringEvent = !0, r) {
			let n = new di("pressstart", t, e);
			r(n), a = n.shouldStopPropagation;
		}
		return n && n(!0), i.isTriggeringEvent = !1, i.didFirePressStart = !0, h(!0), a;
	}, [
		s,
		r,
		n
	]), b = (0, P.useCallback)((e, r, a = !0) => {
		let o = g.current;
		if (!o.didFirePressStart) return !1;
		o.didFirePressStart = !1, o.isTriggeringEvent = !0;
		let c = !0;
		if (i) {
			let t = new di("pressend", r, e);
			i(t), c = t.shouldStopPropagation;
		}
		if (n && n(!1), h(!1), t && a && !s) {
			let n = new di("press", r, e);
			t(n), c &&= n.shouldStopPropagation;
		}
		return o.isTriggeringEvent = !1, c;
	}, [
		s,
		i,
		n,
		t
	]), x = ai(b), S = ai((0, P.useCallback)((e, t) => {
		let n = g.current;
		if (s) return !1;
		if (a) {
			n.isTriggeringEvent = !0;
			let r = new di("pressup", t, e);
			return a(r), n.isTriggeringEvent = !1, r.shouldStopPropagation;
		}
		return !0;
	}, [s, a])), C = (0, P.useCallback)((e) => {
		let t = g.current;
		if (t.isPressed && t.target) {
			t.didFirePressStart && t.pointerType != null && b(vi(t.target, e), t.pointerType, !1), t.isPressed = !1, t.isOverTarget = !1, t.activePointerId = null, t.pointerType = null, v(), d || $r(t.target);
			for (let e of t.disposables) e();
			t.disposables = [];
		}
	}, [
		d,
		v,
		b
	]), w = ai(C);
	(0, P.useEffect)(() => {
		s && g.current.isPressed && w({
			currentTarget: g.current.target,
			shiftKey: !1,
			ctrlKey: !1,
			metaKey: !1,
			altKey: !1
		});
	}, [s]);
	let T = (0, P.useCallback)((e) => {
		u && C(e);
	}, [u, C]), E = (0, P.useCallback)((e) => {
		s || o?.(e);
	}, [s, o]), D = (0, P.useCallback)((e, t) => {
		if (!s && o) {
			let n = new MouseEvent("click", e);
			En(n, t), o(Tn(n));
		}
	}, [s, o]), O = (0, P.useMemo)(() => {
		let e = g.current, t = {
			onKeyDown(t) {
				if (_i(t.nativeEvent, t.currentTarget) && W(t.currentTarget, K(t))) {
					bi(K(t), t.key) && t.preventDefault();
					let r = !0;
					!e.isPressed && !t.repeat && (e.target = t.currentTarget, e.isPressed = !0, e.pointerType = "keyboard", r = y(t, "keyboard"));
					let i = t.currentTarget;
					_(U(t.currentTarget), "keyup", be((t) => {
						_i(t, i) && !t.repeat && W(i, K(t)) && e.target && S(vi(e.target, t), "keyboard");
					}, n), !0), r && t.stopPropagation(), t.metaKey && Nn() && e.metaKeyEvents?.set(t.key, t.nativeEvent);
				} else t.key === "Meta" && (e.metaKeyEvents = /* @__PURE__ */ new Map());
			},
			onClick(t) {
				if ((!t || W(t.currentTarget, K(t))) && t && t.button === 0 && !e.isTriggeringEvent && !Kn.isOpening) {
					let n = !0;
					if (s && t.preventDefault(), !e.ignoreEmulatedMouseEvents && !e.isPressed && (e.pointerType === "virtual" || Vn(t.nativeEvent))) {
						let e = y(t, "virtual"), r = S(t, "virtual"), i = x(t, "virtual");
						E(t), n = e && r && i;
					} else if (e.isPressed && e.pointerType !== "keyboard") {
						let r = e.pointerType || t.nativeEvent.pointerType || "virtual", i = S(vi(t.currentTarget, t), r), a = x(vi(t.currentTarget, t), r, !0);
						n = i && a, e.isOverTarget = !1, E(t), w(t);
					}
					e.ignoreEmulatedMouseEvents = !1, n && t.stopPropagation();
				}
			}
		}, n = (t) => {
			if (e.isPressed && e.target && _i(t, e.target)) {
				bi(K(t), t.key) && t.preventDefault();
				let n = K(t), r = W(e.target, n);
				x(vi(e.target, t), "keyboard", r), r && D(t, e.target), v(), t.key !== "Enter" && gi(e.target) && W(e.target, n) && !t[fi] && (t[fi] = !0, Kn(e.target, t, !1)), e.isPressed = !1, e.metaKeyEvents?.delete(t.key);
			} else if (t.key === "Meta" && e.metaKeyEvents?.size) {
				let t = e.metaKeyEvents;
				e.metaKeyEvents = void 0;
				for (let n of t.values()) e.target?.dispatchEvent(new KeyboardEvent("keyup", n));
			}
		};
		if (typeof PointerEvent < "u") {
			t.onPointerDown = (t) => {
				if (t.button !== 0 || !W(t.currentTarget, K(t))) return;
				if (Hn(t.nativeEvent)) {
					e.pointerType = "virtual";
					return;
				}
				e.pointerType = t.pointerType;
				let i = !0;
				if (!e.isPressed) {
					e.isPressed = !0, e.isOverTarget = !0, e.activePointerId = t.pointerId, e.target = t.currentTarget, d || Qr(e.target), i = y(t, e.pointerType);
					let a = K(t);
					"releasePointerCapture" in a && ("hasPointerCapture" in a ? a.hasPointerCapture(t.pointerId) && a.releasePointerCapture(t.pointerId) : a.releasePointerCapture(t.pointerId)), _(U(t.currentTarget), "pointerup", n, !1), _(U(t.currentTarget), "pointercancel", r, !1);
				}
				i && t.stopPropagation();
			}, t.onMouseDown = (t) => {
				if (W(t.currentTarget, K(t)) && t.button === 0) {
					if (l) {
						let n = kn(t.target);
						n && e.disposables.push(n);
					}
					t.stopPropagation();
				}
			}, t.onPointerUp = (t) => {
				W(t.currentTarget, K(t)) && e.pointerType !== "virtual" && t.button === 0 && !e.isPressed && S(t, e.pointerType || t.pointerType);
			}, t.onPointerEnter = (t) => {
				t.pointerId === e.activePointerId && e.target && !e.isOverTarget && e.pointerType != null && (e.isOverTarget = !0, y(vi(e.target, t), e.pointerType));
			}, t.onPointerLeave = (t) => {
				t.pointerId === e.activePointerId && e.target && e.isOverTarget && e.pointerType != null && (e.isOverTarget = !1, x(vi(e.target, t), e.pointerType, !1), T(t));
			};
			let n = (t) => {
				if (t.pointerId === e.activePointerId && e.isPressed && t.button === 0 && e.target) {
					if (W(e.target, K(t)) && e.pointerType != null) {
						let n = !1, r = setTimeout(() => {
							e.isPressed && e.target instanceof HTMLElement && (n ? w(t) : (tn(e.target), e.target.click()));
						}, 80);
						_(t.currentTarget, "click", () => n = !0, !0), e.disposables.push(() => clearTimeout(r));
					} else w(t);
					e.isOverTarget = !1;
				}
			}, r = (e) => {
				w(e);
			};
			t.onDragStart = (e) => {
				W(e.currentTarget, K(e)) && w(e);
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
	return (0, P.useEffect)(() => {
		if (!f) return;
		let e = U(f.current);
		if (!e || !e.head || e.getElementById(pi)) return;
		let t = e.createElement("style");
		t.id = pi;
		let n = ni(e);
		n && (t.nonce = n), t.textContent = `
@layer {
  [${mi}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(), e.head.prepend(t);
	}, [f]), (0, P.useEffect)(() => {
		let e = g.current;
		return () => {
			d || $r(e.target ?? void 0);
			for (let t of e.disposables) t();
			e.disposables = [];
		};
	}, [d]), {
		isPressed: c || m,
		pressProps: z(p, O, { [mi]: !0 })
	};
}
function gi(e) {
	return e.tagName === "A" && e.hasAttribute("href");
}
function _i(e, t) {
	let { key: n, code: r } = e, i = t, a = i.getAttribute("role");
	return (n === "Enter" || n === " " || n === "Spacebar" || r === "Space") && !(i instanceof nn(i).HTMLInputElement && !Si(i, n) || i instanceof nn(i).HTMLTextAreaElement || i.isContentEditable) && !((a === "link" || !a && gi(i)) && n !== "Enter");
}
function vi(e, t) {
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
function yi(e) {
	return e instanceof HTMLInputElement ? !1 : e instanceof HTMLButtonElement ? e.type !== "submit" && e.type !== "reset" : !gi(e);
}
function bi(e, t) {
	return Nn() && t === "Enter" ? !1 : e instanceof HTMLInputElement ? t === "Enter" && (e.type === "checkbox" || e.type === "radio") ? !1 : !Si(e, t) : yi(e);
}
var xi = /* @__PURE__ */ new Set([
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
function Si(e, t) {
	return e.type === "checkbox" || e.type === "radio" ? t === " " : xi.has(e.type);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useButton.mjs
function Ci(e, t) {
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
	let { pressProps: _, isPressed: v } = hi({
		onPressStart: a,
		onPressEnd: o,
		onPressChange: c,
		onPress: i,
		onPressUp: s,
		onClick: d,
		isDisabled: r,
		preventFocusOnPress: l,
		ref: t
	}), { focusableProps: y } = Jr(e, t);
	u && (y.tabIndex = r ? -1 : y.tabIndex);
	let b = z(y, _, H(e, { labelable: !0 }));
	return {
		isPressed: v,
		buttonProps: z(g, b, {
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
function wi(e) {
	let { isDisabled: t, onBlurWithin: n, onFocusWithin: r, onFocusWithinChange: i } = e, a = (0, P.useRef)({ isFocusWithin: !1 }), { addGlobalListener: o, removeAllGlobalListeners: s } = oi(), c = (0, P.useCallback)((e) => {
		W(e.currentTarget, K(e)) && a.current.isFocusWithin && !W(e.currentTarget, e.relatedTarget) && (a.current.isFocusWithin = !1, s(), n && n(e), i && i(!1));
	}, [
		n,
		i,
		a,
		s
	]), l = Dn(c), u = (0, P.useCallback)((e) => {
		if (!W(e.currentTarget, K(e))) return;
		let t = K(e), n = U(t), s = G(n);
		if (!a.current.isFocusWithin && s === t) {
			r && r(e), i && i(!0), a.current.isFocusWithin = !0, l(e);
			let t = e.currentTarget;
			o(n, "focus", (e) => {
				let r = K(e);
				if (a.current.isFocusWithin && !W(t, r)) {
					let e = new n.defaultView.FocusEvent("blur", { relatedTarget: r });
					En(e, t);
					let i = Tn(e);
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
function Ti(e = {}) {
	let { autoFocus: t = !1, isTextInput: n, within: r } = e, i = (0, P.useRef)({
		isFocused: !1,
		isFocusVisible: t || mr()
	}), [a, o] = (0, P.useState)(!1), [s, c] = (0, P.useState)(() => i.current.isFocused && i.current.isFocusVisible), l = (0, P.useCallback)(() => c(i.current.isFocused && i.current.isFocusVisible), []), u = (0, P.useCallback)((e) => {
		i.current.isFocused = e, i.current.isFocusVisible = mr(), o(e), l();
	}, [l]);
	yr((e) => {
		i.current.isFocusVisible = e, l();
	}, [n, a], {
		enabled: a,
		isTextInput: n
	});
	let { focusProps: d } = kr({
		isDisabled: r,
		onFocusChange: u
	}), { focusWithinProps: f } = wi({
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
var Ei = !1, Di = 0;
function Oi() {
	Ei = !0, setTimeout(() => {
		Ei = !1;
	}, 500);
}
function ki(e) {
	e.pointerType === "touch" && Oi();
}
function Ai() {
	let e = U(null);
	if (e !== void 0) return Di === 0 && typeof PointerEvent < "u" && e.addEventListener("pointerup", ki), Di++, () => {
		Di--, !(Di > 0) && typeof PointerEvent < "u" && e.removeEventListener("pointerup", ki);
	};
}
function ji(e) {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e, [a, o] = (0, P.useState)(!1), s = (0, P.useRef)({
		isHovered: !1,
		ignoreEmulatedMouseEvents: !1,
		pointerType: "",
		target: null
	}).current;
	(0, P.useEffect)(Ai, []);
	let { addGlobalListener: c, removeAllGlobalListeners: l } = oi(), { hoverProps: u, triggerHoverEnd: d } = (0, P.useMemo)(() => {
		let e = (e, r) => {
			if (s.pointerType = r, i || r === "touch" || s.isHovered || !W(e.currentTarget, K(e))) return;
			s.isHovered = !0;
			let l = e.currentTarget;
			s.target = l, c(U(K(e)), "pointerover", (e) => {
				s.isHovered && s.target && !W(s.target, K(e)) && a(e, e.pointerType);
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
			Ei && t.pointerType === "mouse" || e(t, t.pointerType);
		}, u.onPointerLeave = (e) => {
			!i && W(e.currentTarget, K(e)) && a(e, e.pointerType);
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
	return (0, P.useEffect)(() => {
		i && d({ currentTarget: s.target }, s.pointerType);
	}, [i]), {
		hoverProps: u,
		isHovered: a
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Button.mjs
var Mi = /*#__PURE__*/ (0, P.createContext)({}), Ni = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, Mi);
	let n = e, { isPending: r } = n, { buttonProps: i, isPressed: a } = Ci(e, t);
	i = Fi(i, r);
	let { focusProps: o, isFocused: s, isFocusVisible: c } = Ti(e), { hoverProps: l, isHovered: u } = ji({
		...e,
		isDisabled: e.isDisabled || r
	}), d = {
		isHovered: u,
		isPressed: (n.isPressed || a) && !r,
		isFocused: s,
		isFocusVisible: c,
		isDisabled: e.isDisabled || !1,
		isPending: r ?? !1
	}, f = B({
		...e,
		values: d,
		defaultClassName: "react-aria-Button"
	}), p = Re(i.id), m = Re(), h = i["aria-labelledby"];
	r && (h ? h = `${h} ${m}` : i["aria-label"] && (h = `${p} ${m}`));
	let g = (0, P.useRef)(r);
	(0, P.useEffect)(() => {
		let e = { "aria-labelledby": h || p };
		(!g.current && s && r || g.current && s && !r) && Qt(e, "assertive"), g.current = r;
	}, [
		r,
		s,
		h,
		p
	]);
	let _ = H(e, { global: !0 });
	return delete _.onClick, /*#__PURE__*/ P.createElement(V.button, {
		...z(_, f, i, o, l),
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
	}, /*#__PURE__*/ P.createElement(Jt.Provider, { value: { id: m } }, f.children));
}), Pi = /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/;
function Fi(e, t) {
	if (t) {
		for (let t in e) t.startsWith("on") && !Pi.test(t) && (e[t] = void 0);
		e.href = void 0, e.target = void 0;
	}
	return e;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Text.mjs
var Ii = /*#__PURE__*/ (0, P.createContext)({}), Li = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, Ii);
	let { elementType: n = "span", ...r } = e, i = V[n];
	return /*#__PURE__*/ P.createElement(i, {
		className: "react-aria-Text",
		...r,
		ref: t
	});
}), Ri = /*#__PURE__*/ (0, P.createContext)(null), zi = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	return (0, P.useContext)(Ri)?.isInvalid ? /*#__PURE__*/ P.createElement(Bi, {
		...e,
		ref: t
	}) : null;
}), Bi = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	let n = (0, P.useContext)(Ri), { elementType: r, ...i } = e, a = H(i, { global: !0 }), o = B({
		...i,
		defaultClassName: "react-aria-FieldError",
		defaultChildren: n.validationErrors.length === 0 ? void 0 : n.validationErrors.join(" "),
		values: n
	});
	return o.children == null ? null : /*#__PURE__*/ P.createElement(Li, {
		slot: "errorMessage",
		elementType: r,
		...a,
		...o,
		ref: t
	});
}), Vi = Array.isArray, Hi = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (Vi(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Hi(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, Ui = /\s+/g, Wi = Array.isArray, Gi = (e) => typeof e != "string" || !e ? e : e.replace(Ui, " ").trim(), Ki = / {2}|[\t-\r\u00a0]/, qi = (e) => {
	let t = e.length;
	return t === 0 ? !1 : e.charCodeAt(0) === 32 || e.charCodeAt(t - 1) === 32 || Ki.test(e);
}, Ji = (e) => qi(e) ? Gi(e) : e, Yi = function() {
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
		let r = typeof e == "string" ? e : Hi(e);
		r && (t && (t += " "), t += r);
	}
	return t ? qi(t) ? Gi(t) : t : "";
}, Xi = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, q = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, Zi = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? Yi(n[e], r) : r;
	}
	return e;
}, Qi = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Wi(r) ? Qi(r, t) : r && t.push(r);
	}
}, $i = (...e) => {
	let t = [];
	return Qi(e, t), t;
}, ea = (e) => typeof e == "object" && !!e && !Wi(e), ta = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = Wi(t) || Wi(n) ? $i(n, t) : ea(t) && ea(n) ? ta(t, n) : ea(t) && typeof n == "string" ? ta(t, { base: n }) : typeof t == "string" && ea(n) ? ta({ base: t }, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, na = {
	twMerge: !0,
	twMergeConfig: {}
}, ra = 256, ia = /* @__PURE__ */ Symbol("tv-cache-miss"), aa = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", oa = /* @__PURE__ */ Symbol("tv-non-finite"), sa = (e, t) => {
	if (typeof t == "number" && !Number.isFinite(t)) throw oa;
	return t;
}, ca = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	let t = typeof e;
	if (t === "string") return e;
	if (t === "boolean") return e ? "true" : "false";
	if (t === "number" || t === "bigint") return String(e);
	if (t === "object") try {
		return JSON.stringify(e, sa);
	} catch {
		return null;
	}
	return null;
}, la = 0, ua = 1, da = 2, fa = 0, pa = 1, ma = 2, ha = 3, ga = 0, _a = 1, va = 2, ya = (e) => {
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, ba = (e) => typeof e == "number" && !Number.isFinite(e), xa = (e, t, n) => {
	try {
		return e.kinds[t] = ha, e.tokens[t] = JSON.stringify(n, sa), !0;
	} catch {
		return !1;
	}
}, Sa = (e, t, n) => {
	if (typeof n != "object" || !n) return e.kinds[t] = fa, e.tokens[t] = n, !0;
	if (Array.isArray(n)) {
		for (let r = 0; r < n.length; r++) {
			let i = n[r];
			if (typeof i == "object" && i) return xa(e, t, n);
			if (ba(i)) return !1;
		}
		return e.kinds[t] = pa, e.tokens[t] = n.slice(), !0;
	}
	if (ya(n)) {
		let r = [];
		for (let i in n) {
			let a = n[i];
			if (ba(a)) return !1;
			if (typeof a == "object" && a) return xa(e, t, n);
			if (typeof a == "bigint") return !1;
			r.push(i, a);
		}
		return e.kinds[t] = ma, e.tokens[t] = r, !0;
	}
	return xa(e, t, n);
}, Ca = (e, t, n) => {
	if (e === fa) return Object.is(t, n) ? ga : _a;
	if (typeof n != "object" || !n) return _a;
	if (e === pa) {
		let e = t;
		if (!Array.isArray(n) || n.length !== e.length) return _a;
		for (let t = 0; t < e.length; t++) if (!Object.is(e[t], n[t])) return _a;
		return ga;
	}
	if (e === ma) {
		if (Array.isArray(n) || !ya(n)) return _a;
		let e = t, r = 0;
		for (let t in n) {
			if (r >= e.length || e[r] !== t || !Object.is(e[r + 1], n[t])) return _a;
			r += 2;
		}
		return r === e.length ? ga : _a;
	}
	try {
		return JSON.stringify(n, sa) === t ? ga : _a;
	} catch {
		return va;
	}
}, wa = (e) => Array.isArray(e) ? e : void 0, Ta = (e, t, n) => {
	let r = wa(n);
	e.kinds[t] = r === void 0 ? fa : pa, e.tokens[t] = r === void 0 ? void 0 : r.slice();
}, Ea = (e, t, n) => {
	let r = 0;
	for (let n = 0; n < t.length; n++) {
		let { conditionKeys: i, source: a } = t[n];
		for (let t = 0; t < i.length; t++) if (!Sa(e, r++, a[i[t]])) return !1;
		if (!Sa(e, r++, a.class) || !Sa(e, r++, a.className)) return !1;
	}
	for (let t = 0; t < n.length; t++) {
		let { conditionKeys: i, source: a } = n[t];
		for (let t = 0; t < i.length; t++) if (!Sa(e, r++, a[i[t]])) return !1;
		if (Ta(e, r++, a.slots), !Sa(e, r++, a.class) || !Sa(e, r++, a.className)) return !1;
	}
	return e.kinds.length = r, e.tokens.length = r, !0;
}, Da = ({ kinds: e, tokens: t }, n, r) => {
	let i = e.length, a = 0, o;
	for (let r = 0; r < n.length; r++) {
		let { conditionKeys: s, source: c } = n[r];
		if (a + s.length + 2 > i) return _a;
		for (let n = 0; n < s.length; n++, a++) if (o = Ca(e[a], t[a], c[s[n]]), o !== ga) return o;
		if (o = Ca(e[a], t[a], c.class), o !== ga || (a++, o = Ca(e[a], t[a], c.className), o !== ga)) return o;
		a++;
	}
	for (let n = 0; n < r.length; n++) {
		let { conditionKeys: s, source: c } = r[n];
		if (a + s.length + 3 > i) return _a;
		for (let n = 0; n < s.length; n++, a++) if (o = Ca(e[a], t[a], c[s[n]]), o !== ga) return o;
		if (o = Ca(e[a], t[a], wa(c.slots)), o !== ga || (a++, o = Ca(e[a], t[a], c.class), o !== ga) || (a++, o = Ca(e[a], t[a], c.className), o !== ga)) return o;
		a++;
	}
	return a === i ? ga : _a;
}, Oa = () => {
	let e = null;
	return (t, n) => {
		if (e !== null) {
			let r = Da(e, t, n);
			if (r === ga) return la;
			if (r === va) return e = null, da;
		}
		let r = {
			kinds: [],
			tokens: []
		};
		return Ea(r, t, n) ? (e = r, ua) : (e = null, da);
	};
}, ka = /* @__PURE__ */ Symbol("tv-uncacheable"), Aa = () => ({
	children: /* @__PURE__ */ new Map(),
	hasLeaf: !1,
	leaf: void 0
}), ja = (e, t, n, r) => {
	let i = t[e];
	return n && n[e] !== void 0 && (i = n[e]), r && r[e] !== void 0 && (i = r[e]), i;
}, Ma = (e, t, n) => {
	let r = e.children.get(t);
	if (!r) {
		if (!n) return;
		r = Aa(), e.children.set(t, r);
	}
	return r;
}, Na = (e, t = ra) => {
	let n = Aa(), r = null, i = 0, a = /* @__PURE__ */ Object.create(null);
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
			let a = ca(ja(e[t], n, r, i));
			if (a === null) return ka;
			if (s = Ma(s, a, o), !s) return;
		}
		if (a) for (let e = 0; e < a.length; e++) {
			let t = a[e], c = ca(ja(t, n, r, i));
			if (c === null) return ka;
			if (s = Ma(s, t + "\0" + c, o), !s) return;
		}
		return s;
	};
	return {
		get(e, t, a) {
			let c = o(e, t, a), l = s(n, e, t, a, c, !1);
			if (l === ka) return ka;
			if (l && l.hasLeaf) return l.leaf;
			if (r) {
				let o = s(r, e, t, a, c, !1);
				if (o === ka) return ka;
				if (o && o.hasLeaf) {
					let r = s(n, e, t, a, c, !0);
					return r !== ka && r && (r.hasLeaf || i++, r.hasLeaf = !0, r.leaf = o.leaf), o.leaf;
				}
			}
			return ia;
		},
		set(e, a, c, l) {
			i >= t && (r = n, n = Aa(), i = 0);
			let u = o(e, a, c), d = s(n, e, a, c, u, !0);
			d !== ka && d && (d.hasLeaf || i++, d.hasLeaf = !0, d.leaf = l);
		},
		clear() {
			n = Aa(), r = null, i = 0;
		}
	};
}, Pa = (e) => (t, n) => aa(n) ? e.override(t, n.class, n.className) : t, Fa = () => ({
	base: void 0,
	variants: {},
	defaultVariants: {},
	slots: {},
	compoundVariants: [],
	compoundSlots: []
}), Ia = (e) => ({
	base: e.base,
	variants: e.variants ?? {},
	defaultVariants: e.defaultVariants ?? {},
	slots: e.slots ?? {},
	compoundVariants: e.compoundVariants ?? [],
	compoundSlots: e.compoundSlots ?? []
}), La = (e, t) => {
	let n = e.base != null || t.base != null ? Yi(e.base, t.base) : void 0, r = q(t.variants) ? e.variants : q(e.variants) ? t.variants : ta(t.variants, e.variants), i = q(t.defaultVariants) ? e.defaultVariants : {
		...e.defaultVariants,
		...t.defaultVariants
	}, a = q(e.slots), o = q(t.slots), s;
	s = a && o ? {} : a ? e.base == null ? { ...t.slots } : Zi({ base: e.base }, { ...t.slots }) : o ? t.base == null ? { ...e.slots } : Zi({ ...e.slots }, { base: t.base }) : Zi({ ...e.slots }, t.slots);
	let c = q(t.compoundVariants) ? e.compoundVariants : q(e.compoundVariants) ? t.compoundVariants : $i(e.compoundVariants, t.compoundVariants), l = q(t.compoundSlots) ? e.compoundSlots : q(e.compoundSlots) ? t.compoundSlots : $i(e.compoundSlots, t.compoundSlots);
	return {
		base: n,
		variants: r,
		defaultVariants: i,
		slots: s,
		compoundVariants: c,
		compoundSlots: l
	};
}, Ra = (e) => {
	let t = Fa();
	for (let n = 0; n < e.length; n++) t = La(t, Ia(e[n]));
	return t;
}, za = (e) => e ? Ji(Hi(e)) : "", Ba = (e) => {
	let t = za(e.class), n = za(e.className);
	return t ? n ? t + " " + n : t : n;
}, Va = (e, t, n) => {
	if (!n) return;
	let r = e[t];
	e[t] = r ? r + " " + n : n;
}, Ha = (e) => {
	let t = {}, n = [e.class, e.className];
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		if (typeof r == "string" || Array.isArray(r)) Va(t, "base", za(r));
		else if (r && typeof r == "object") for (let e in r) Va(t, e, za(r[e]));
	}
	return t;
}, Ua = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: q(a),
			normalizedFrom: null,
			normalized: null
		});
	}
	return n;
}, Wa = (e, t, n, r) => {
	let i;
	if (!r || typeof n == "string" || Array.isArray(n)) i = za(n);
	else if (n && typeof n == "object") {
		let e = {};
		for (let t in n) {
			let r = za(n[t]);
			r && (e[t] = r);
		}
		i = e;
	} else i = "";
	return (e.normalizedFrom ??= {})[t] = n, (e.normalized ??= {})[t] = i, i;
}, Ga = (e, t) => {
	for (let t = 0; t < e.length; t++) e[t].classes = null, e[t].slotClasses = null;
	for (let e = 0; e < t.length; e++) t[e].classes = null;
}, Ka = (e) => {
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
}, qa = (e) => {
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
}, Ja = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Ya = (e, t) => {
	let { extend: n = null, base: r, slots: i, variants: a = {}, compoundVariants: o = [], compoundSlots: s = [], defaultVariants: c = {} } = e, l = i !== void 0, u = l ? i : {}, d = n, f = null;
	if (Array.isArray(d)) {
		let e = d.filter(Boolean);
		e.length === 1 ? f = e[0] : e.length > 1 && (f = Ra(e));
	} else d != null && (f = d);
	let p = {
		...na,
		...t
	}, m = f?.base ? Yi(f.base, r) : r, h = f?.variants && !q(f.variants) ? ta(a, f.variants) : a, g = f?.defaultVariants && !q(f.defaultVariants) ? {
		...f.defaultVariants,
		...c
	} : c, _ = !f?.slots || q(f.slots), v = l ? _ && f?.base ? Yi(r, f.base) : typeof r == "string" || r == null ? r : Yi(r) : void 0, y = l ? {
		base: v,
		...u
	} : {}, b = _ ? y : Zi({ ...f?.slots }, q(y) ? { base: r } : y), x = !f?.compoundVariants || q(f.compoundVariants) ? o : $i(f?.compoundVariants, o), S = !f?.compoundSlots || q(f.compoundSlots) ? s : $i(f?.compoundSlots, s), C = Object.keys(h);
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
}, Xa = (e) => (e.compiledVariants === null && (e.compiledVariants = Ua(e.variants, e.variantKeys), e.compiledCompoundVariants = Ka(e.compoundVariants), e.compiledCompoundSlots = qa(e.compoundSlots), e.compiledCompoundSlotsBySlot = Ja(e.compiledCompoundSlots), e.slotKeys = Object.keys(e.slots)), e), Za = [], Qa = [], $a = (e, t, n, r) => {
	let i = t[e];
	return n && n[e] !== void 0 && (i = n[e]), r && r[e] !== void 0 && (i = r[e]), i;
}, eo = (e) => e == null || e === !1, to = (e, t) => {
	if (!Array.isArray(e)) return e === t || eo(e) && eo(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || eo(r) && eo(t)) return !0;
	}
	return !1;
}, no = (e, t) => `${Xi(e[t]) || "false"}`, ro = (e, t, n, r, i) => {
	if (e.isEmpty) return "";
	let a = r?.[e.key] ?? n?.[e.key];
	if (a === null) return "";
	let o = Xi(a);
	if (typeof o == "object") return "";
	let s = t?.[e.key], c = (o ?? Xi(s)) || "false", l = e.values[c];
	if (!l) return "";
	if (typeof l == "string") return l;
	let u = e.normalizedFrom;
	return u !== null && u[c] === l ? e.normalized[c] : Wa(e, c, l, i);
}, io = (e, t) => typeof e == "string" ? t === "base" ? e : "" : e[t] ?? "", ao = (e, t, n, r) => {
	let { conditionKeys: i, source: a } = e;
	for (let e = 0; e < i.length; e++) {
		let o = i[e];
		if (!to(a[o], $a(o, t, n, r))) return !1;
	}
	return !0;
}, oo = (e, t, n, r, i, a) => {
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = ro(s, r, i, void 0, !1);
		c && (e[t++] = c, a && (a[s.key] = c));
	}
	return t;
}, so = (e, t, n, r, i, a, o, s) => {
	for (let c = 0; c < r.length; c++) {
		let l = r[c], u = io(ro(l, i, a, o, !0), n);
		u && (e[t++] = u, s && (s[l.key] = u));
	}
	return t;
}, co = (e, t, n, r, i) => {
	for (let a = 0; a < n.length; a++) {
		let o = n[a], s = o.classes;
		s !== "" && ao(o, r, i) && (s === null && (s = o.classes = Ba(o.source)), s && (e[t++] = s));
	}
	return t;
}, lo = (e, t, n, r, i, a, o) => {
	for (let s = 0; s < r.length; s++) {
		let c = r[s], l = c.slotClasses;
		if (l !== null && !l[n] || !ao(c, i, a, o)) continue;
		l === null && (l = c.slotClasses = Ha(c.source));
		let u = l[n];
		u && (e[t++] = u);
	}
	return t;
}, uo = (e, t, n, r, i, a) => {
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = s.classes;
		c !== "" && ao(s, r, i, a) && (c === null && (c = s.classes = Ba(s.source)), c && (e[t++] = c));
	}
	return t;
}, fo = 0, po = 1, mo = 2, ho = (e, t) => {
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
}, go = (e, t, n, r) => {
	let i = po;
	for (let a in e) {
		let o = e[a];
		if (a === "class" || a === "className") {
			o != null && o !== "" && (i = mo);
			continue;
		}
		if (o === void 0) continue;
		if (t[a] === void 0) {
			if (r()[a]) return fo;
			continue;
		}
		let s = n[a];
		if (o === s) continue;
		if (o === null) return fo;
		let c = typeof o;
		if (c === typeof s && (c === "string" || c === "boolean") && o !== "" && s !== "") return fo;
		let l = Xi(o);
		if (typeof l == "object" || `${l || "false"}` !== no(n, a)) return fo;
	}
	return i;
}, _o = () => ({
	defaults: [],
	optionKeys: [],
	options: []
}), vo = (e, t, n) => {
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = no(t, i.key);
		n.defaults[r] = t[i.key], n.optionKeys[r] = a, n.options[r] = i.isEmpty ? void 0 : i.values[a];
	}
}, yo = (e, t, n) => {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (t[i.key] !== n.defaults[r] || !i.isEmpty && i.values[n.optionKeys[r]] !== n.options[r]) return !1;
	}
	return !0;
}, bo = (e, t) => {
	let { base: n, deferredError: r } = e, i = ia, a = Pa(t);
	return ((e) => {
		if (r) throw r;
		if (i === ia) {
			let e = za(n);
			Qa[0] = e, i = t.parts(Qa, +!!e);
		}
		return a(i, e);
	});
}, xo = (e, t) => {
	let { base: n, defaultVariants: r, deferredError: i, variantKeys: a, variants: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = Za, u = "", d = !1, f = null, p = null, m = null, h = Pa(t), g = 1, _ = null, v = null, y = () => {
		(c === null || s === null) && (Xa(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? Za, u = za(n), d = s.length > 0 || l.length > 0);
	}, b = () => f ??= ho(s, l), x = (e) => {
		let n = Qa, i = 0;
		return u && (n[i++] = u), i = oo(n, i, c, r, e), s.length > 0 && (i = co(n, i, s, r, e)), t.parts(n, i);
	}, S = () => {
		let e = (m ??= Oa())(s, l);
		return e === la || (Ga(s, l), e !== da && (p = null, _ = null, !0));
	}, C = () => (_ !== null && yo(c, r, v) || (_ = x(void 0), vo(c, r, v ??= _o())), _);
	return ((e) => {
		if (i) throw i;
		y();
		let t = e == null ? po : go(e, o, r, b);
		if (t !== fo) {
			let n;
			return d ? g > 0 ? (g = 0, n = x(e)) : n = S() ? C() : x(e) : (g = 0, n = C()), t === mo ? h(n, e) : n;
		}
		let n;
		if (g > 0) g--, n = x(e);
		else if (d && !S()) n = x(e);
		else {
			p ??= Na(a);
			let t = p.get(r, e);
			t === ka ? n = x(e) : t === ia ? (n = x(e), p.set(r, e, void 0, n)) : n = t;
		}
		return h(n, e);
	});
}, So = (e, t) => {
	let { defaultVariants: n, deferredError: r, slots: i, variantKeys: a, variants: o } = e, s = null, c = null, l = null, u = null, d = null, f = !1, p = null, m = null, h = null, g = null, _ = 1, v = null, y = null, b = null, x = () => {
		if (u !== null) return;
		(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Xa(e), s = e.compiledVariants, c = e.compiledCompoundVariants, l = e.compiledCompoundSlots;
		let r = e.compiledCompoundSlotsBySlot;
		u = e.slotKeys, f = c.length > 0 || l.length > 0, m = Pa(t);
		let a = Array(u.length);
		for (let e = 0; e < u.length; e++) {
			let o = u[e], l = r[o] ?? Za, d, p = "";
			a[e] = (e, r) => {
				let a = Qa, u = 0, m = i[o];
				return m !== d && (d = m, p = za(m)), p && (a[u++] = p), u = so(a, u, o, s, n, e, r), f && (u = lo(a, u, o, c, n, e, r), u = uo(a, u, l, n, e, r)), t.parts(a, u);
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
		let e = (g ??= Oa())(c, l);
		return e === la || (Ga(c, l), e !== da && (h = null, v = null, !0));
	}, w = () => p ??= ho(c, l), T = () => {
		if (!yo(s, n, y)) return !1;
		let e = u, t = b;
		for (let n = 0; n < e.length; n++) if (i[e[n]] !== t[n]) return !1;
		return !0;
	}, E = () => {
		if (v === null || !T()) {
			v = S(void 0), vo(s, n, y ??= _o());
			let e = u, t = b ??= [];
			for (let n = 0; n < e.length; n++) t[n] = i[e[n]];
		}
		return v;
	};
	return ((e) => {
		if (r) throw r;
		if (x(), (e == null ? po : go(e, o, n, w)) !== fo) return f ? _ > 0 ? (_ = 0, S(e)) : C() ? E() : S(e) : (_ = 0, E());
		if (_ > 0) return _--, S(e);
		if (f && !C()) return S(e);
		h ??= Na(a);
		let t = h.get(n, e);
		if (t === ka) return S(e);
		if (t !== ia) return t;
		let i = S(e);
		return h.set(n, e, void 0, i), i;
	});
}, Co = (e, t) => {
	if (e.mode === "plain") return bo(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? So(e, t) : xo(e, t), n(r)));
}, wo = (e, t) => {
	let n = {
		...e,
		...t
	};
	return e.twMergeConfig && t.twMergeConfig && (n.twMergeConfig = {
		...e.twMergeConfig,
		...t.twMergeConfig
	}), n;
}, To = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Eo = (e, t) => {
	let n = (n, r) => {
		let i = Ya(n, r), a = Co(i, e(i.config));
		return To(a, i), t ? t(a, i, To) : a;
	};
	return {
		tv: n,
		createTV: (e) => (t, r) => n(t, r && e ? wo(e, r) : r ?? e)
	};
}, Do = (e) => !e || e.indexOf(" ") === -1, Oo = (e, t) => {
	if (t === 0) return "";
	let n = e[0];
	for (let r = 1; r < t; r++) n += " " + e[r];
	return Ji(n);
}, ko = {
	parts: Oo,
	override: (e, t, n) => Yi(e, t, n)
}, Ao = (e) => {
	let t = (t) => Do(t) ? t : e(t);
	return {
		parts: (e, n) => t(Oo(e, n)),
		override: (e, n, r) => t(Yi(e, n, r))
	};
}, jo = Eo((e) => typeof e.twMerge == "function" ? Ao(e.twMerge) : ko);
jo.tv;
var Mo = jo.createTV, No = Mo(), Po = No({
	extend: No({
		base: "focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2",
		variants: { isFocusVisible: {
			false: "outline-0",
			true: "outline-2"
		} },
		defaultVariants: { isFocusVisible: !1 }
	}),
	base: "outline-offset-(--focus-ring-offset) outline-ink forced-colors:outline-[Highlight]"
});
function J(e, t) {
	return Je(e, (e) => e ? `${t} ${e}` : t);
}
// ../ui/lib/Field.js
var Y = ye(), Fo = No({ slots: {
	label: "w-fit cursor-default font-(family-name:--typeface-body) text-control font-(--field-label-font-weight) text-ink in-data-required:after:ms-0.5 in-data-required:after:text-muted in-data-required:after:content-['*'_/_'']",
	description: "font-(family-name:--typeface-body) text-control text-muted",
	error: "font-(family-name:--typeface-body) text-label text-danger"
} }), Io = Fo(), Lo = "group/field flex flex-col gap-1", Ro = "in-data-readonly:bg-transparent in-data-readonly:shadow-[0_0_0_.5px_var(--edge)]";
function zo(e) {
	return (0, Y.jsx)(ot, {
		...e,
		className: Io.label({ className: e.className })
	});
}
function Bo(e) {
	return (0, Y.jsx)(Li, {
		...e,
		slot: "description",
		className: Io.description({ className: e.className })
	});
}
function Vo(e) {
	return (0, Y.jsx)(zi, {
		...e,
		className: J(e.className, Io.error())
	});
}
No({
	slots: {
		base: "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5",
		label: "min-w-0 truncate",
		value: "font-(family-name:--typeface-body) whitespace-nowrap text-muted tabular-nums",
		track: "relative h-(--progress-bar-height) overflow-hidden rounded-full bg-bleed/12 inset-shadow-well",
		fill: "h-full rounded-full bg-(--progress-bar-fill,var(--color-ink)) transition-[width] duration-fast ease-standard motion-reduce:transition-none"
	},
	variants: {
		hasLabel: {
			true: {
				track: "col-span-full",
				value: "text-control"
			},
			false: { value: "text-label" }
		},
		isIndeterminate: { true: {
			track: "rtl:-scale-x-100",
			fill: "w-2/5 animate-indeterminate motion-reduce:w-full motion-reduce:animate-pulse motion-reduce:bg-ink/32"
		} }
	}
});
var Ho = No({
	slots: {
		base: "inline-flex shrink-0",
		svg: "size-full -rotate-90 fill-none stroke-current",
		track: "opacity-16",
		fill: "transition-[stroke-dashoffset] duration-fast ease-standard motion-reduce:transition-none"
	},
	variants: {
		size: {
			medium: {
				base: "size-4",
				svg: "stroke-2"
			},
			large: {
				base: "size-8",
				svg: "stroke-[1.5]"
			}
		},
		isIndeterminate: { true: { svg: "animate-spin motion-reduce:[animation-duration:3s]" } }
	},
	defaultVariants: { size: "medium" }
}), Uo = 6.5;
function Wo({ size: e, ...t }) {
	return (0, Y.jsx)(Yt, {
		...t,
		className: Je(t.className, (t, { isIndeterminate: n }) => Ho({
			size: e,
			isIndeterminate: n
		}).base({ className: t })),
		children: ({ percentage: t = 0, isIndeterminate: n }) => {
			let r = Ho({
				size: e,
				isIndeterminate: n
			});
			return (0, Y.jsxs)("svg", {
				"aria-hidden": "true",
				viewBox: "0 0 16 16",
				className: r.svg(),
				children: [(0, Y.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: Uo,
					className: r.track()
				}), (n || t > 0) && (0, Y.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: Uo,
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
var Go = No({
	extend: Po,
	base: [
		"z-0 cursor-default items-center font-(family-name:--typeface-body) font-(--button-font-weight) [--shadow-raised-color:var(--button-shadow)] forced-colors:border forced-colors:border-[ButtonBorder] motion-reduce:transition-none [:where(&)]:relative [:where(&)]:shrink-0",
		"*:transition-[scale] *:duration-fast *:ease-standard motion-reduce:*:transition-none",
		"before:absolute before:-z-1 before:transition-[background-color,box-shadow] before:duration-fast before:ease-standard motion-reduce:before:transition-none",
		"data-pressed:*:scale-(--button-press-scale)",
		"data-disabled:text-muted forced-colors:data-disabled:border-[GrayText] forced-colors:data-disabled:text-[GrayText]"
	],
	variants: {
		variant: {
			primary: [
				"text-(color:--button-primary-text,var(--color-on-primary))",
				"[--fill:var(--button-primary-fill,var(--color-primary))] [--tray:var(--button-primary-tray,0px)]",
				"[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_c_calc(h-16))]",
				"shadow-button-primary before:shadow-button-primary-bevel",
				"data-hovered:shadow-button-primary-lifted hover:enabled:not-data-pending:shadow-button-primary-lifted"
			],
			secondary: [
				"bg-[light-dark(var(--color-raised),var(--color-surface))] text-(color:--button-secondary-text,var(--color-ink)) shadow-button [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),transparent)] [--fine-edge:light-dark(transparent,var(--dark-edge))] before:bg-[light-dark(var(--color-raised),var(--color-surface))]",
				"data-hovered:shadow-button-lifted data-hovered:bg-linear-to-r data-hovered:from-bleed/4 data-hovered:to-bleed/4 data-hovered:before:bg-linear-to-r data-hovered:before:from-bleed/4 data-hovered:before:to-bleed/4",
				"hover:enabled:not-data-pending:shadow-button-lifted hover:enabled:not-data-pending:bg-linear-to-r hover:enabled:not-data-pending:from-bleed/4 hover:enabled:not-data-pending:to-bleed/4 hover:enabled:not-data-pending:before:bg-linear-to-r hover:enabled:not-data-pending:before:from-bleed/4 hover:enabled:not-data-pending:before:to-bleed/4"
			],
			quiet: [
				"text-(color:--button-quiet-text,var(--color-on-quiet))",
				"[--fill:var(--button-quiet-fill,var(--color-quiet))] [--tray:var(--button-quiet-tray,0px)]",
				"[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_calc(c*0.84)_h)]",
				"shadow-button-quiet before:shadow-button-quiet-bevel",
				"data-hovered:shadow-button-quiet-lifted hover:enabled:not-data-pending:shadow-button-quiet-lifted"
			],
			danger: [
				"text-(color:--button-danger-text,var(--color-on-danger-fill))",
				"[--fill:var(--button-danger-fill,var(--color-danger-fill))] [--tray:var(--button-danger-tray,0px)]",
				"[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_c_h)]",
				"shadow-button-danger before:shadow-button-danger-bevel",
				"[--top-line-strength:var(--button-danger-top-line-dark-strength)] [--bottom-line-strength:var(--button-danger-bottom-line-dark-strength)]",
				"data-hovered:shadow-button-danger-lifted hover:enabled:not-data-pending:shadow-button-danger-lifted"
			],
			outline: "text-(color:--button-outline-text,var(--color-ink)) shadow-[0_0_0_1px_var(--edge)] [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),color-mix(in_oklab,var(--bleed)_8%,transparent))] data-hovered:bg-bleed/4 hover:enabled:not-data-pending:bg-bleed/4",
			ghost: "text-(color:--button-ghost-text,var(--color-ink)) data-hovered:bg-bleed/4 hover:enabled:not-data-pending:bg-bleed/4"
		},
		shape: {
			rounded: "",
			full: "rounded-full"
		},
		size: {
			medium: "px-[calc(var(--button-padding-x)+var(--tray))] py-[calc(var(--button-padding-y)+var(--tray))]",
			small: "px-[calc(var(--button-small-padding-x)+var(--tray))] py-[calc(var(--button-small-padding-y)+var(--tray))]"
		},
		align: {
			center: "justify-center",
			start: "justify-start"
		},
		layout: {
			button: "inline-flex text-control transition-[background-color,box-shadow,opacity] duration-fast ease-standard",
			face: ""
		}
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
				"before:inset-(--tray)",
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
			shape: "full",
			class: "before:rounded-[inherit]"
		},
		{
			variant: [
				"secondary",
				"outline",
				"ghost"
			],
			class: "[--tray:0px] before:inset-px"
		},
		{
			variant: [
				"secondary",
				"outline",
				"ghost"
			],
			shape: "rounded",
			class: "rounded-(--button-radius) before:rounded-[calc(var(--button-radius)-1px)]"
		},
		{
			variant: [
				"secondary",
				"outline",
				"ghost"
			],
			shape: "full",
			class: "before:rounded-full"
		},
		{
			variant: [
				"primary",
				"quiet",
				"danger"
			],
			class: [
				"data-hovered:not-data-pressed:before:from-[color-mix(in_oklab,var(--fill),white_calc(var(--button-filled-hover-light)+var(--button-filled-light)))]",
				"data-hovered:not-data-pressed:before:to-[color-mix(in_oklab,var(--fill),white_var(--button-filled-hover-light))]",
				"hover:enabled:not-data-pending:not-data-pressed:before:from-[color-mix(in_oklab,var(--fill),white_calc(var(--button-filled-hover-light)+var(--button-filled-light)))]",
				"hover:enabled:not-data-pending:not-data-pressed:before:to-[color-mix(in_oklab,var(--fill),white_var(--button-filled-hover-light))]"
			]
		},
		{
			variant: [
				"primary",
				"secondary",
				"quiet",
				"danger"
			],
			class: "data-pressed:[--shadow-raised-color:transparent]"
		},
		{
			variant: [
				"primary",
				"quiet",
				"danger"
			],
			class: "data-pressed:before:from-(color:--fill) data-pressed:before:to-(color:--fill) data-pressed:before:shadow-none"
		},
		{
			variant: [
				"primary",
				"secondary",
				"quiet",
				"danger"
			],
			class: "data-disabled:bg-bleed/12 data-disabled:shadow-none data-disabled:before:content-none"
		}
	],
	defaultVariants: {
		variant: "primary",
		shape: "rounded",
		size: "medium",
		align: "center",
		layout: "button"
	}
}), Ko = "px-[round(1em*4/13,1px)]", qo = "inline-flex items-center gap-[round(1em*4/13,1px)] [&>svg]:my-[calc((1lh-1rem)/2)]", Jo = "opacity-0", Yo = "absolute inset-0 m-auto", Xo = (e) => typeof e == "string" || Array.isArray(e) && e.some((e) => typeof e == "string");
function Zo({ variant: e, shape: t, size: n, align: r, start: i, end: a, ...o }) {
	return (0, Y.jsx)(Ni, {
		...o,
		className: Je(o.className, (i) => Go({
			variant: e,
			shape: t,
			size: n,
			align: r,
			className: i
		})),
		children: Je(o.children, (e, { isPending: t }) => (0, Y.jsxs)(Y.Fragment, { children: [(0, Y.jsxs)("span", {
			className: t ? `${qo} ${Jo}` : qo,
			children: [
				i,
				Xo(e) ? (0, Y.jsx)("span", {
					className: Ko,
					children: e
				}) : e,
				a
			]
		}), t && (0, Y.jsx)(Wo, {
			"aria-label": "Pending",
			isIndeterminate: !0,
			className: Yo
		})] }))
	});
}
// ../ui/lib/glyphs.js
var Qo = "size-4 shrink-0 fill-none stroke-current stroke-[1.5]", $o = ({ className: e = Qo }) => (0, Y.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Y.jsx)("path", {
		d: "m3.5 8.5 3 3 6-7",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), es = ({ className: e = Qo }) => (0, Y.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Y.jsx)("path", {
		d: "M4 8h8",
		strokeLinecap: "round"
	})
}), ts = ({ className: e = Qo }) => (0, Y.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Y.jsx)("path", {
		d: "M8 4v8M4 8h8",
		strokeLinecap: "round"
	})
}), ns = ({ className: e = Qo }) => (0, Y.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Y.jsx)("path", {
		d: "m4 6 4 4 4-4",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), rs = ({ className: e = Qo }) => (0, Y.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, Y.jsx)("path", {
		d: "m6 4 4 4-4 4",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), is = class {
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
}, as = class extends is {
	filter(e, t, n) {
		let [r, i] = ls(e, t, this.firstChildKey, n), a = this.clone();
		return a.firstChildKey = r, a.lastChildKey = i, a;
	}
};
(class extends is {
	static {
		this.type = "header";
	}
});
var os = class extends is {
	static {
		this.type = "loader";
	}
}, ss = class extends as {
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
(class extends as {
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
var cs = class {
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
		let t = new this.constructor(), [n, r] = ls(this, t, this.firstKey, e);
		return t?.commit(n, r), t;
	}
	constructor() {
		this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.frozen = !1, this.itemCount = 0;
	}
};
function ls(e, t, n, r) {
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
var us = class {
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
}, ds = class e extends us {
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
}, fs = class extends us {
	constructor(e) {
		super(null), this.nodeType = 11, this.ownerDocument = this, this.dirtyNodes = /* @__PURE__ */ new Set(), this.isSSR = !1, this.nodeId = 0, this.nodesByProps = /* @__PURE__ */ new WeakMap(), this.keyOwners = /* @__PURE__ */ new Map(), this.nextCollection = null, this.subscriptions = /* @__PURE__ */ new Set(), this.queuedRender = !1, this.inSubscription = !1, this.collection = e, this.nextCollection = e;
	}
	get isConnected() {
		return !0;
	}
	createElement(e) {
		return new ds(e, this);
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
		for (let e of this.dirtyNodes) e instanceof ds && (!e.isConnected || e.isHidden) ? this.removeNode(e) : e.updateChildIndices();
		for (let e of this.dirtyNodes) e instanceof ds ? (e.isConnected && !e.isHidden && (e.updateNode(), this.addNode(e)), e.node && this.dirtyNodes.delete(e), e.isMutated = !1) : this.dirtyNodes.delete(e);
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
function ps(e) {
	let { children: t, items: n, idScope: r, addIdAndValue: i, dependencies: a = [] } = e, o = (0, P.useMemo)(() => void 0, [t]), s = (0, P.useMemo)(() => /* @__PURE__ */ new WeakMap(), [...a, o]);
	return (0, P.useMemo)(() => {
		if (n && typeof t == "function") {
			let e = [];
			for (let a of n) {
				let n = ms(a) ? a : null, o = n ? s.get(n) : null;
				if (!o) {
					o = t(a);
					let c = o.props.id ?? a?.key ?? a?.id;
					r != null && o.props.id == null && c != null && (c = r + ":" + c);
					let l = c ?? e.length;
					o = (0, P.cloneElement)(o, i ? {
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
function ms(e) {
	switch (typeof e) {
		case "object": return e != null;
		case "function":
		case "symbol": return !0;
		default: return !1;
	}
}
// ../../node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var hs = /* @__PURE__ */ d(((e) => {
	var t = ce();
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
})), gs = (/* @__PURE__ */ d(((e, t) => {
	t.exports = hs();
})))(), _s = /*#__PURE__*/ (0, P.createContext)(!1), vs = /*#__PURE__*/ (0, P.createContext)(null);
function ys(e) {
	if ((0, P.useContext)(vs)) return e.content;
	let { collection: t, document: n } = Cs(e.createCollection);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(nt, null, /*#__PURE__*/ P.createElement(vs.Provider, { value: n }, e.content)), /*#__PURE__*/ P.createElement(bs, {
		render: e.children,
		collection: t
	}));
}
function bs({ collection: e, render: t }) {
	return t(e);
}
function xs(e, t, n) {
	let r = Me(), i = (0, P.useRef)(r);
	i.current = r;
	let a = (0, P.useCallback)(() => i.current ? n() : t(), [t, n]);
	return (0, gs.useSyncExternalStore)(e, a);
}
var Ss = typeof P.useSyncExternalStore == "function" ? P.useSyncExternalStore : xs;
function Cs(e) {
	let [t] = (0, P.useState)(() => new fs(e?.() || new cs()));
	return {
		collection: Ss((0, P.useCallback)((e) => t.subscribe(e), [t]), (0, P.useCallback)(() => {
			let e = t.getCollection();
			return t.isSSR && t.resetAfterSSR(), e;
		}, [t]), (0, P.useCallback)(() => (t.isSSR = !0, t.getCollection()), [t])),
		document: t
	};
}
var ws = /*#__PURE__*/ (0, P.createContext)(null);
function Ts(e) {
	return class extends is {
		static {
			this.type = e;
		}
	};
}
function Es(e, t, n, r, i, a) {
	typeof e == "string" && (e = Ts(e));
	let o = (0, P.useCallback)((i) => {
		i?.setProps(t, n, e, r, a);
	}, [
		t,
		n,
		r,
		a,
		e
	]), s = (0, P.useContext)(ws);
	if (s) {
		let o = s.ownerDocument.nodesByProps.get(t);
		return o || (o = s.ownerDocument.createElement(e.type), o.setProps(t, n, e, r, a), s.appendChild(o), s.ownerDocument.updateCollection(), s.ownerDocument.nodesByProps.set(t, o)), i ? /*#__PURE__*/ P.createElement(ws.Provider, { value: o }, i) : null;
	}
	return /*#__PURE__*/ P.createElement(e.type, { ref: o }, i);
}
function Ds(e, t) {
	let n = ({ node: e }) => t(e.props, e.props.ref, e), r = (0, P.forwardRef)((r, i) => {
		let a = (0, P.useContext)(Gr);
		if (!(0, P.useContext)(_s)) {
			if (t.length >= 3) throw Error(t.name + " cannot be rendered outside a collection.");
			return t(r, i);
		}
		return Es(e, r, i, "children" in r ? r.children : null, null, (e) => /*#__PURE__*/ P.createElement(Gr.Provider, { value: a }, /*#__PURE__*/ P.createElement(n, { node: e })));
	});
	return r.displayName = t.name, r;
}
function Os(e) {
	return ps({
		...e,
		addIdAndValue: !0
	});
}
var ks = /*#__PURE__*/ (0, P.createContext)(null);
function As(e) {
	let t = (0, P.useContext)(ks), n = (t?.dependencies || []).concat(e.dependencies), r = e.idScope ?? t?.idScope, i = Os({
		...e,
		idScope: r,
		dependencies: n
	});
	return (0, P.useContext)(vs) && (i = /*#__PURE__*/ P.createElement(js, null, i)), t = (0, P.useMemo)(() => ({
		dependencies: n,
		idScope: r
	}), [r, ...n]), /*#__PURE__*/ P.createElement(ks.Provider, { value: t }, i);
}
function js({ children: e }) {
	let t = (0, P.useContext)(vs), n = (0, P.useMemo)(() => /*#__PURE__*/ P.createElement(vs.Provider, { value: null }, /*#__PURE__*/ P.createElement(_s.Provider, { value: !0 }, e)), [e]);
	return Me() ? /*#__PURE__*/ P.createElement(ws.Provider, { value: t }, n) : /*#__PURE__*/ (0, li.createPortal)(n, t);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Collection.mjs
var Ms = /*#__PURE__*/ (0, P.createContext)(null), Ns = {
	CollectionRoot({ collection: e, renderDropIndicator: t }) {
		return Ps(e, null, t);
	},
	CollectionBranch({ collection: e, parent: t, renderDropIndicator: n }) {
		return Ps(e, t, n);
	}
};
function Ps(e, t, n) {
	return ps({
		items: t ? e.getChildren(t.key) : e,
		dependencies: [n],
		children(t) {
			if (t.type === "content") return /*#__PURE__*/ P.createElement(P.Fragment, null);
			let r = t.render(t);
			return !n || t.type !== "item" ? r : /*#__PURE__*/ P.createElement(P.Fragment, null, n({
				type: "item",
				key: t.key,
				dropPosition: "before"
			}), r, Fs(e, t, n));
		}
	});
}
function Fs(e, t, n) {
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
			/*#__PURE__*/ (0, P.isValidElement)(t) && s.push(/*#__PURE__*/ (0, P.cloneElement)(t, { key: `${r.key}-after` })), r = r.parentKey == null ? null : e.getItem(r.parentKey);
		}
	}
	return s;
}
var Is = /*#__PURE__*/ (0, P.createContext)(Ns);
function Ls(e) {
	return (0, P.useMemo)(() => e == null ? null : /* @__PURE__ */ new Set([e]), [e]);
}
// ../../node_modules/.pnpm/@internationalized+string@3.2.10/node_modules/@internationalized/string/dist/private/LocalizedStringDictionary.mjs
var Rs = Symbol.for("react-aria.i18n.locale"), zs = Symbol.for("react-aria.i18n.strings"), Bs = void 0, Vs = class e {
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
		return t || (t = Hs(e, this.strings, this.defaultLocale), this.strings[e] = t), t;
	}
	static getGlobalDictionaryForPackage(t) {
		if (typeof window > "u") return null;
		let n = window[Rs];
		if (Bs === void 0) {
			let t = window[zs];
			if (!t) return null;
			Bs = {};
			for (let r in t) Bs[r] = new e({ [n]: t[r] }, n);
		}
		let r = Bs?.[t];
		if (!r) throw Error(`Strings for package "${t}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`);
		return r;
	}
};
function Hs(e, t, n = "en-US") {
	if (t[e]) return t[e];
	let r = Us(e), i = Ws(e);
	if (i && t[`${r}-${i}`]) return t[`${r}-${i}`];
	if (t[r]) return t[r];
	for (let e in t) if (e.startsWith(r + "-")) return t[e];
	return t[n];
}
function Us(e) {
	return Intl.Locale ? new Intl.Locale(e).language : e.split("-")[0];
}
function Ws(e) {
	if (Intl.Locale) return new Intl.Locale(e).script;
}
// ../../node_modules/.pnpm/@internationalized+string@3.2.10/node_modules/@internationalized/string/dist/private/LocalizedStringFormatter.mjs
var Gs = /* @__PURE__ */ new Map(), Ks = /* @__PURE__ */ new Map(), qs = class {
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
		let i = this.locale + ":" + n, a = Gs.get(i);
		return a || (a = new Intl.PluralRules(this.locale, { type: n }), Gs.set(i, a)), r = t[a.select(e)] || t.other, typeof r == "function" ? r() : r;
	}
	number(e) {
		let t = Ks.get(this.locale);
		return t || (t = new Intl.NumberFormat(this.locale), Ks.set(this.locale, t)), t.format(e);
	}
	select(e, t) {
		let n = e[t] || e.other;
		return typeof n == "function" ? n() : n;
	}
}, Js = /* @__PURE__ */ new WeakMap();
function Ys(e) {
	let t = Js.get(e);
	return t || (t = new Vs(e), Js.set(e, t)), t;
}
function Xs(e, t) {
	return t && Vs.getGlobalDictionaryForPackage(t) || Ys(e);
}
function Zs(e, t) {
	let { locale: n } = Tt(), r = Xs(e, t);
	return (0, P.useMemo)(() => new qs(n, r), [n, r]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/constants.mjs
var Qs = "react-aria-clear-focus", $s = "react-aria-focus";
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/virtualFocus.mjs
function ec(e) {
	let t = rc(U(e));
	t !== e && (t && tc(t, e), e && nc(e, t));
}
function tc(e, t) {
	e.dispatchEvent(new FocusEvent("blur", { relatedTarget: t })), e.dispatchEvent(new FocusEvent("focusout", {
		bubbles: !0,
		relatedTarget: t
	}));
}
function nc(e, t) {
	e.dispatchEvent(new FocusEvent("focus", { relatedTarget: t })), e.dispatchEvent(new FocusEvent("focusin", {
		bubbles: !0,
		relatedTarget: t
	}));
}
function rc(e) {
	let t = G(e), n = t?.getAttribute("aria-activedescendant");
	return n && e.getElementById(n) || t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/keyboard.mjs
var ic = 100, ac = 600, X = {
	isOpen: !1,
	screenWidth: 0,
	screenHeight: 0,
	screenAngle: 0,
	screenTimeout: 0,
	startTimeStamp: 0,
	endTimeStamp: 0,
	resizeTimeStamp: 0,
	resizeTimeout: 0
}, oc = /* @__PURE__ */ new Set([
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
function sc() {
	let e = Number(window.visualViewport?.width ?? window.innerWidth), t = Number(window.visualViewport?.height ?? window.innerHeight), n = Number(window.visualViewport?.scale ?? 1);
	return {
		width: e * n,
		height: t * n,
		angle: window.screen.orientation?.angle ?? 0
	};
}
function cc(e) {
	X.resizeTimeStamp <= e.timeStamp + 50 && (X.resizeTimeStamp = e.timeStamp + 150, window.clearTimeout(X.resizeTimeout), X.resizeTimeout = window.setTimeout(lc, 150));
}
function lc() {
	let e = ei("viewport");
	if (Bn() && e?.includes("overlays-content")) return;
	let t = performance.now(), n = sc(), r = t - X.startTimeStamp, i = X.screenHeight - n.height, a = X.screenAngle - n.angle;
	Math.abs(a) % 180 && X.screenWidth - n.height < ic && (X.screenWidth = n.width, X.screenHeight = n.height, X.screenAngle = n.angle, i = 0), r > ac && (window.clearTimeout(X.screenTimeout), X.screenTimeout = window.setTimeout(() => {
		let e = mc(document.hasFocus() ? G() : null), t = sc();
		Math.abs(X.screenAngle - t.angle) % 180 || X.isOpen && e || (X.screenWidth = t.width, X.screenHeight = t.height, X.screenAngle = t.angle, X.isOpen = !1);
	}, ac)), r <= ac && i >= ic && (X.endTimeStamp = t), X.isOpen = i >= ic;
}
function uc() {
	let e = sc(), t = X.screenAngle - e.angle;
	if (Math.abs(t) % 180 && !X.isOpen) {
		let e = X.screenWidth;
		X.screenWidth = X.screenHeight, X.screenHeight = e;
	}
	X.isOpen || (X.screenAngle = e.angle);
}
function dc(e) {
	let t = mc(K(e)), n = performance.now(), r = sc(), i = X.screenHeight - r.height;
	i < ic && t && (X.screenWidth = r.width, X.screenHeight = r.height, X.screenAngle = r.angle, X.startTimeStamp = n), t && window.clearTimeout(X.screenTimeout), i >= ic && t && (X.endTimeStamp = n);
}
function fc() {
	let e = sc();
	cn(window.visualViewport, "resize", Rn() ? lc : cc), cn(window.screen.orientation, "change", uc), cn(window, "focus", dc, {
		capture: !0,
		passive: !0
	}), X.screenWidth = e.width, X.screenHeight = e.height, X.screenAngle = e.angle;
}
typeof document < "u" && (document.readyState === "loading" ? cn(document, "DOMContentLoaded", fc) : fc());
function pc() {
	let e = ei("viewport");
	return Bn() && e?.includes("overlays-content") ? !1 : X.isOpen ? !0 : X.startTimeStamp ? X.endTimeStamp >= X.startTimeStamp ? !0 : performance.now() - X.startTimeStamp <= ac ? X.endTimeStamp > 0 || window.navigator.maxTouchPoints > 0 : !1 : window.navigator.maxTouchPoints > 0;
}
function mc(e) {
	if (!(e instanceof Element) || !Sn(e)) return !1;
	let t = e instanceof HTMLTextAreaElement, n = e instanceof HTMLElement && e.isContentEditable, r = e instanceof HTMLInputElement && !oc.has(e.type);
	return t || n || r;
}
function hc(e) {
	return Nn() ? e.metaKey : e.ctrlKey;
}
function gc() {
	return X.isOpen;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useEvent.mjs
function _c(e, t, n, r) {
	let i = ai(n), a = n == null;
	(0, P.useEffect)(() => {
		if (!(a || e.current == null)) return cn(e.current, t, i, r);
	}, [
		e,
		t,
		r,
		a
	]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/useControlledState.mjs
var vc = P.useInsertionEffect ?? P.useLayoutEffect;
function yc(e, t, n) {
	let [r, i] = (0, P.useState)(e || t), a = (0, P.useRef)(r), o = (0, P.useRef)(e !== void 0), s = e !== void 0;
	(0, P.useEffect)(() => {
		o.current, o.current = s;
	}, [s]);
	let c = s ? e : r;
	vc(() => {
		a.current = c;
	});
	let [, l] = (0, P.useReducer)(() => ({}), {});
	return [c, (0, P.useCallback)((e, ...t) => {
		let r = typeof e == "function" ? e(a.current) : e;
		Object.is(a.current, r) || (a.current = r, i(r), l(), n?.(r, ...t));
	}, [n])];
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Autocomplete.mjs
var bc = /*#__PURE__*/ (0, P.createContext)(null), xc = /*#__PURE__*/ (0, P.createContext)(null), Sc = /*#__PURE__*/ (0, P.createContext)({}), Cc = /*#__PURE__*/ (0, P.createContext)({}), wc = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	return [e, t] = Xe(e, t, Cc), /*#__PURE__*/ P.createElement(V.kbd, {
		dir: "ltr",
		...e,
		ref: t
	});
}), Tc = /*#__PURE__*/ (0, P.createContext)({ placement: "bottom" }), Ec = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, Tc);
	let n = e.placement, r = {
		position: "absolute",
		transform: n === "top" || n === "bottom" ? "translateX(-50%)" : "translateY(-50%)"
	};
	n != null && (r[n] = "100%");
	let i = B({
		...e,
		defaultClassName: "react-aria-OverlayArrow",
		values: { placement: n }
	});
	i.style && Object.keys(i.style).forEach((e) => i.style[e] === void 0 && delete i.style[e]);
	let a = H(e);
	return /*#__PURE__*/ P.createElement(V.div, {
		...a,
		...i,
		style: {
			...r,
			...i.style
		},
		ref: t,
		"data-placement": n
	});
}), Dc = class {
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
		if (!W(this.root, e)) throw Error("Cannot set currentNode to a node that is not contained by the root node.");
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
		return W(e, t) ? (t && (this.currentNode = t), t) : (this.currentNode = e, null);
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
function Oc(e, t, n, r) {
	return fn() ? new Dc(e, t, n, r) : e.createTreeWalker(t, n, r);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/ariaHideOutside.mjs
var kc = typeof HTMLElement < "u" && "inert" in HTMLElement.prototype;
function Ac(e) {
	return e.dataset.liveAnnouncer === "true" || e.dataset.reactAriaTopLayer !== void 0;
}
var jc = /* @__PURE__ */ new WeakMap(), Mc = [];
function Nc(e, t) {
	let n = nn(e?.[0]), r = t instanceof n.Element ? { root: t } : t, i = r?.root ?? document.body, a = r?.shouldUseInert && kc, o = new Set(e), s = /* @__PURE__ */ new Set(), c = (e) => a && e instanceof n.HTMLElement ? e.inert : e.getAttribute("aria-hidden") === "true", l = (e, t) => {
		a && e instanceof n.HTMLElement ? e.inert = t : t ? e.setAttribute("aria-hidden", "true") : (e.removeAttribute("aria-hidden"), e instanceof n.HTMLElement && (e.inert = !1));
	}, u = /* @__PURE__ */ new Set();
	if (fn()) {
		let t = i.getRootNode();
		for (let n of e) {
			let e = n.getRootNode();
			for (; sn(e) && e !== t;) u.add(e), e = e.host.getRootNode();
		}
	}
	let d = (e) => {
		for (let t of e.querySelectorAll("[data-live-announcer], [data-react-aria-top-layer]")) o.add(t);
		let t = (e) => {
			if (s.has(e) || o.has(e) || e.parentElement && s.has(e.parentElement) && e.parentElement.getAttribute("role") !== "row") return NodeFilter.FILTER_REJECT;
			for (let t of o) if (W(e, t)) return NodeFilter.FILTER_SKIP;
			return NodeFilter.FILTER_ACCEPT;
		}, n = Oc(U(e), e, NodeFilter.SHOW_ELEMENT, { acceptNode: t }), r = t(e);
		if (r === NodeFilter.FILTER_ACCEPT && f(e), r !== NodeFilter.FILTER_REJECT) {
			let e = n.nextNode();
			for (; e != null;) f(e), e = n.nextNode();
		}
	}, f = (e) => {
		let t = jc.get(e) ?? 0;
		c(e) && t === 0 || (t === 0 && l(e, !0), s.add(e), jc.set(e, t + 1));
	};
	Mc.length && Mc[Mc.length - 1].disconnect(), d(i);
	let p = new MutationObserver((e) => {
		for (let t of e) if (t.type === "childList") {
			if (t.target.isConnected && ![...o, ...s].some((e) => W(e, t.target))) for (let e of t.addedNodes) (e instanceof HTMLElement || e instanceof SVGElement) && Ac(e) ? o.add(e) : e instanceof Element && d(e);
			if (fn()) {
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
	if (fn()) for (let e of u) {
		let t = new MutationObserver((e) => {
			for (let t of e) if (t.type === "childList") {
				if (t.target.isConnected && ![...o, ...s].some((e) => W(e, t.target))) for (let e of t.addedNodes) (e instanceof HTMLElement || e instanceof SVGElement) && Ac(e) ? o.add(e) : e instanceof Element && d(e);
				if (fn()) {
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
	return Mc.push(h), () => {
		if (p.disconnect(), fn()) for (let e of m) e.disconnect();
		for (let e of s) {
			let t = jc.get(e);
			t != null && (t === 1 ? (l(e, !1), jc.delete(e)) : jc.set(e, t - 1));
		}
		h === Mc[Mc.length - 1] ? (Mc.pop(), Mc.length && Mc[Mc.length - 1].observe()) : Mc.splice(Mc.indexOf(h), 1);
	};
}
function Pc(e) {
	let t = Mc[Mc.length - 1];
	if (t && !t.visibleNodes.has(e)) return t.visibleNodes.add(e), () => {
		t.visibleNodes.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/calculatePosition.mjs
var Fc = {
	top: "top",
	bottom: "top",
	left: "left",
	right: "left"
}, Ic = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, Lc = {
	top: "left",
	left: "top"
}, Rc = {
	top: "height",
	left: "width"
}, zc = {
	width: "totalWidth",
	height: "totalHeight"
}, Bc = {}, Vc = () => typeof document < "u" ? window.visualViewport : null;
function Hc(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = {}, l = (t?.scale ?? 1) > 1;
	if (e.tagName === "BODY" || e.tagName === "HTML") {
		let l = document.documentElement;
		i = l.clientWidth, a = l.clientHeight, n = t?.width ?? i, r = t?.height ?? a, c.top = l.scrollTop || e.scrollTop, c.left = l.scrollLeft || e.scrollLeft, t && (o = Math.max(0, t.pageTop - (c.top ?? 0)), s = Math.max(0, t.pageLeft - (c.left ?? 0)));
	} else ({width: n, height: r, top: o, left: s} = $c(e, !1)), c.top = e.scrollTop, c.left = e.scrollLeft, i = n, a = r;
	return Rn() && (e.tagName === "BODY" || e.tagName === "HTML") && l && (c.top = 0, c.left = 0, o = t?.pageTop ?? 0, s = t?.pageLeft ?? 0), {
		width: n,
		height: r,
		totalWidth: i,
		totalHeight: a,
		scroll: c,
		top: o,
		left: s
	};
}
function Uc(e) {
	return {
		top: e.scrollTop,
		left: e.scrollLeft,
		width: e.scrollWidth,
		height: e.scrollHeight
	};
}
function Wc(e, t, n, r, i, a, o) {
	let s = i.scroll[e] ?? 0, c = r[Rc[e]], l = o[e] + r.scroll[Fc[e]] + a, u = o[e] + r.scroll[Fc[e]] + c - a, d = t - s + r.scroll[Fc[e]] + o[e] - r[Fc[e]], f = t - s + n + r.scroll[Fc[e]] + o[e] - r[Fc[e]];
	return d < l ? l - d : f > u ? Math.max(u - f, l - d) : 0;
}
function Gc(e) {
	let t = window.getComputedStyle(e);
	return {
		top: parseInt(t.marginTop, 10) || 0,
		bottom: parseInt(t.marginBottom, 10) || 0,
		left: parseInt(t.marginLeft, 10) || 0,
		right: parseInt(t.marginRight, 10) || 0
	};
}
function Kc(e) {
	if (Bc[e]) return Bc[e];
	let [t, n] = e.split(" "), r = Fc[t] || "right", i = Lc[r];
	Fc[n] || (n = "center");
	let a = Rc[r], o = Rc[i];
	return Bc[e] = {
		placement: t,
		crossPlacement: n,
		axis: r,
		crossAxis: i,
		size: a,
		crossSize: o
	}, Bc[e];
}
function qc(e, t, n, r, i, a, o, s, c, l, u) {
	let { placement: d, crossPlacement: f, axis: p, crossAxis: m, size: h, crossSize: g } = r, _ = {};
	_[m] = e[m] ?? 0, f === "center" ? _[m] += ((e[g] ?? 0) - (n[g] ?? 0)) / 2 : f !== m && (_[m] += (e[g] ?? 0) - (n[g] ?? 0)), _[m] += a;
	let v = e[m] - n[g] + c + l, y = e[m] + e[g] - c - l;
	if (_[m] = Wt(_[m], v, y), d === p) {
		let t = s ? u[h] : u[zc[h]];
		_[Ic[p]] = Math.floor(t - e[p] + i);
	} else _[p] = Math.floor(e[p] + e[h] + i);
	return _;
}
function Jc(e, t, n, r, i, a, o, s, c, l, u) {
	let d = (e.top == null ? c[zc.height] - (e.bottom ?? 0) - o : e.top) - (c.scroll.top ?? 0), f = l ? n.top : 0, p = {
		top: Math.max(t.top + f, (u?.offsetTop ?? t.top) + f),
		bottom: Math.min(t.top + t.height + f, (u?.offsetTop ?? 0) + (u?.height ?? 0))
	};
	return s === "top" ? Math.max(0, d + o - p.top - ((i.top ?? 0) + (i.bottom ?? 0) + a)) : Math.max(0, p.bottom - d - ((i.top ?? 0) + (i.bottom ?? 0) + a));
}
function Yc(e, t, n, r, i, a, o, s) {
	let { placement: c, axis: l, size: u } = a;
	return c === l ? Math.max(0, n[l] - (o.scroll[l] ?? 0) - (e[l] + (s ? t[l] : 0)) - (r[l] ?? 0) - r[Ic[l]] - i) : Math.max(0, e[u] + e[l] + (s ? t[l] : 0) - n[l] - n[u] + (o.scroll[l] ?? 0) - (r[l] ?? 0) - r[Ic[l]] - i);
}
function Xc(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _) {
	let v = Kc(e), { size: y, crossAxis: b, crossSize: x, placement: S, crossPlacement: C } = v, w = qc(t, s, n, v, u, d, l, f, m, h, c), T = u, E = Yc(s, l, t, i, a + u, v, c, g);
	if (o && n[y] > E) {
		let e = Kc(`${Ic[S]} ${C}`), r = qc(t, s, n, e, u, d, l, f, m, h, c);
		Yc(s, l, t, i, a + u, e, c, g) > E && (v = e, w = r, T = u);
	}
	let D = "bottom";
	v.axis === "top" ? v.placement === "top" ? D = "top" : v.placement === "bottom" && (D = "bottom") : v.crossAxis === "top" && (v.crossPlacement === "top" ? D = "bottom" : v.crossPlacement === "bottom" && (D = "top"));
	let O = Wc(b, w[b], n[x], s, c, a, l);
	w[b] += O;
	let k = Jc(w, s, l, f, i, a, n.height, D, c, g, _);
	p && p < k && (k = p), n.height = Math.min(n.height, k), w = qc(t, s, n, v, T, d, l, f, m, h, c), O = Wc(b, w[b], n[x], s, c, a, l), w[b] += O;
	let ee = {}, A = t[b] - w[b] - i[Fc[b]], te = A + .5 * t[x], j = m / 2 + h, M = Fc[b] === "left" ? (i.left ?? 0) + (i.right ?? 0) : (i.top ?? 0) + (i.bottom ?? 0), ne = n[x] - M - m / 2 - h;
	ee[b] = Wt(Wt(te, t[b] + m / 2 - (w[b] + i[Fc[b]]), t[b] + t[x] - m / 2 - (w[b] + i[Fc[b]])), j, ne), {placement: S, crossPlacement: C} = v, m ? A = ee[b] : C === "right" ? A += t[x] : C === "center" && (A += t[x] / 2);
	let re = S === "left" || S === "top" ? n[y] : 0, N = {
		x: S === "top" || S === "bottom" ? A : re,
		y: S === "left" || S === "right" ? A : re
	};
	return {
		position: w,
		maxHeight: k,
		arrowOffsetLeft: ee.left,
		arrowOffsetTop: ee.top,
		placement: S,
		triggerAnchorPoint: N
	};
}
function Zc(e) {
	let { placement: t, targetNode: n, overlayNode: r, scrollNode: i, padding: a, shouldFlip: o, boundaryElement: s, offset: c, crossOffset: l, maxHeight: u, arrowSize: d = 0, arrowBoundaryOffset: f = 0, targetRect: p } = e, m = Vc(), h = r instanceof HTMLElement ? tl(r) : document.documentElement, g = h === document.documentElement, _ = window.getComputedStyle(h).position, v = !!_ && _ !== "static", y = g ? $c(n, !1, p) : el(n, h, !1, p);
	if (!g) {
		let { marginTop: e, marginLeft: t } = window.getComputedStyle(n);
		y.top += parseInt(e, 10) || 0, y.left += parseInt(t, 10) || 0;
	}
	let b = $c(r, !0), x = Gc(r);
	b.width += (x.left ?? 0) + (x.right ?? 0), b.height += (x.top ?? 0) + (x.bottom ?? 0);
	let S = Uc(i), C = Hc(s, m), w = Hc(h, m), T;
	if ((s.tagName === "BODY" || s.tagName === "HTML") && !g) {
		let e = Qc(h, !1);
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
	} : el(s, h, !1);
	let E = W(s, h);
	return Xc(t, y, b, S, x, a, o, C, w, T, c, l, v, u, d, f, E, m);
}
function Qc(e, t) {
	let { top: n, left: r, width: i, height: a } = e.getBoundingClientRect();
	return t && e instanceof e.ownerDocument.defaultView.HTMLElement && (i = e.offsetWidth, a = e.offsetHeight), {
		top: n,
		left: r,
		width: i,
		height: a
	};
}
function $c(e, t, n) {
	let { top: r, left: i, width: a, height: o } = n || Qc(e, t), { scrollTop: s, scrollLeft: c, clientTop: l, clientLeft: u } = document.documentElement;
	return {
		top: r + s - l,
		left: i + c - u,
		width: a,
		height: o
	};
}
function el(e, t, n, r) {
	let i = window.getComputedStyle(e), a;
	if (i.position === "fixed") a = r || Qc(e, n);
	else {
		a = $c(e, n, r);
		let i = $c(t, n), o = window.getComputedStyle(t);
		i.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop, i.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft, a.top -= i.top, a.left -= i.left;
	}
	return a.top -= parseInt(i.marginTop, 10) || 0, a.left -= parseInt(i.marginLeft, 10) || 0, a;
}
function tl(e) {
	let t = e.offsetParent;
	if (t && t === document.body && window.getComputedStyle(t).position === "static" && !nl(t) && (t = document.documentElement), t == null) for (t = e.parentElement; t && !nl(t);) t = t.parentElement;
	return t || document.documentElement;
}
function nl(e) {
	let t = window.getComputedStyle(e);
	return t.transform !== "none" || /transform|perspective/.test(t.willChange) || t.filter !== "none" || t.contain === "paint" || "backdropFilter" in t && t.backdropFilter !== "none" || "WebkitBackdropFilter" in t && t.WebkitBackdropFilter !== "none";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useCloseOnScroll.mjs
var rl = /* @__PURE__ */ new WeakMap();
function il(e) {
	let { triggerRef: t, isOpen: n, onClose: r } = e;
	(0, P.useEffect)(() => !n || r === null ? void 0 : cn(pn(t.current), "scroll", (e) => {
		let n = K(e);
		if (!t.current || n instanceof Node && !W(n, t.current) || n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) return;
		let i = r || rl.get(t.current);
		i && i();
	}, !0), [
		n,
		r,
		t
	]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useResizeObserver.mjs
function al() {
	return window.ResizeObserver !== void 0;
}
function ol(e) {
	let { ref: t, box: n, onResize: r } = e, i = ai(r);
	(0, P.useEffect)(() => {
		let e = t?.current;
		if (e) {
			if (al()) {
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
var sl = typeof document < "u" ? window.visualViewport : null;
function cl(e) {
	let { direction: t } = Tt(), { arrowSize: n, targetRef: r, overlayRef: i, arrowRef: a, scrollRef: o = i, placement: s = "bottom", containerPadding: c = 12, shouldFlip: l = !0, boundaryElement: u = typeof document < "u" ? document.body : null, offset: d = 0, crossOffset: f = 0, shouldUpdatePosition: p = !0, isOpen: m = !0, onClose: h, maxHeight: g, arrowBoundaryOffset: _ = 0, getTargetRect: v } = e, [y, b] = (0, P.useState)(null), x = [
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
	], S = (0, P.useRef)(sl?.scale);
	(0, P.useEffect)(() => {
		m && (S.current = sl?.scale);
	}, [m]);
	let C = (0, P.useCallback)(() => {
		if (p === !1 || !m || !i.current || !r.current || !u || sl?.scale !== S.current) return;
		let e = null;
		if (o.current && mn(o.current)) {
			let t = G()?.getBoundingClientRect(), n = o.current.getBoundingClientRect();
			e = {
				type: "top",
				offset: (t?.top ?? 0) - n.top
			}, e.offset > n.height / 2 && (e.type = "bottom", e.offset = (t?.bottom ?? 0) - n.bottom);
		}
		let h = i.current;
		!g && i.current && (h.style.top = "0px", h.style.bottom = "", h.style.maxHeight = (window.visualViewport?.height ?? window.innerHeight) + "px");
		let y = Zc({
			placement: ul(s, t),
			overlayNode: i.current,
			targetNode: r.current,
			scrollNode: o.current || i.current,
			padding: c,
			shouldFlip: l,
			boundaryElement: u,
			offset: d,
			crossOffset: f,
			maxHeight: g,
			arrowSize: n ?? (a?.current ? Qc(a.current, !0).width : 0),
			arrowBoundaryOffset: _,
			targetRect: v?.(r.current)
		});
		if (!y.position) return;
		h.style.top = "", h.style.bottom = "", h.style.left = "", h.style.right = "", Object.keys(y.position).forEach((e) => h.style[e] = y.position[e] + "px"), h.style.maxHeight = y.maxHeight == null ? "" : y.maxHeight + "px";
		let x = G();
		if (e && x && o.current) {
			let t = x.getBoundingClientRect(), n = o.current.getBoundingClientRect(), r = t[e.type] - n[e.type];
			o.current.scrollTop += r - e.offset;
		}
		b(y);
	}, x);
	R(C, x), ll(C), ol({
		ref: i,
		onResize: C
	}), ol({
		ref: r,
		onResize: C
	});
	let w = (0, P.useRef)(!1);
	R(() => {
		let e, t = () => {
			w.current = !0, clearTimeout(e), e = setTimeout(() => {
				w.current = !1;
			}, 500), C();
		}, n = () => {
			w.current && t();
		};
		sl?.addEventListener("resize", t), sl?.addEventListener("scroll", n);
		let r = cn(pn(window), "scroll", n);
		return () => {
			sl?.removeEventListener("resize", t), sl?.removeEventListener("scroll", n), r();
		};
	}, [C]);
	let T = (0, P.useCallback)(() => {
		w.current || h?.();
	}, [h, w]);
	return il({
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
function ll(e) {
	R(() => (window.addEventListener("resize", e, !1), () => {
		window.removeEventListener("resize", e, !1);
	}), [e]);
}
function ul(e, t) {
	return t === "rtl" ? e.replace("start", "right").replace("end", "left") : e.replace("start", "left").replace("end", "right");
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/FocusScope.mjs
var dl = /*#__PURE__*/ P.createContext(null), fl = "react-aria-focus-scope-restore", pl = null;
function ml(e) {
	let { children: t, contain: n, restoreFocus: r, autoFocus: i } = e, a = (0, P.useRef)(null), o = (0, P.useRef)(null), s = (0, P.useRef)([]), { parentNode: c } = (0, P.useContext)(dl) || {}, l = (0, P.useMemo)(() => new Rl({ scopeRef: s }), [s]);
	R(() => {
		let e = c || zl.root;
		if (zl.getTreeNode(e.scopeRef) && pl && !Tl(pl, e.scopeRef)) {
			let t = zl.getTreeNode(pl);
			t && (e = t);
		}
		e.addChild(l), zl.addNode(l);
	}, [l, c]), R(() => {
		let e = zl.getTreeNode(s);
		e && (e.contain = !!n);
	}, [n]), R(() => {
		let e = a.current?.nextSibling, t = [], n = (e) => e.stopPropagation();
		for (; e && e !== o.current;) t.push(e), e.addEventListener(fl, n), e = e.nextSibling;
		return s.current = t, () => {
			for (let e of t) e.removeEventListener(fl, n);
		};
	}, [t]), Al(s, r, n), bl(s, n), Ml(s, r, n), kl(s, i), (0, P.useEffect)(() => {
		let e = G(U(s.current ? s.current[0] : void 0)), t = null;
		if (Sl(e, s.current)) {
			for (let n of zl.traverse()) n.scopeRef && Sl(e, n.scopeRef.current) && (t = n);
			t === zl.getTreeNode(s) && (pl = t.scopeRef);
		}
	}, [s]), R(() => () => {
		let e = zl.getTreeNode(s)?.parent?.scopeRef ?? null;
		s !== pl && !Tl(s, pl) || e && !zl.getTreeNode(e) || (pl = e), zl.removeTreeNode(s);
	}, [s]);
	let u = (0, P.useMemo)(() => hl(s), []), d = (0, P.useMemo)(() => ({
		focusManager: u,
		parentNode: l
	}), [l, u]);
	return /*#__PURE__*/ P.createElement(dl.Provider, { value: d }, /*#__PURE__*/ P.createElement("span", {
		"data-focus-scope-start": !0,
		hidden: !0,
		ref: a
	}), t, /*#__PURE__*/ P.createElement("span", {
		"data-focus-scope-end": !0,
		hidden: !0,
		ref: o
	}));
}
function hl(e) {
	return {
		focusNext(t = {}) {
			let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || G(U(n[0] ?? void 0)), c = n[0].previousElementSibling, l = Pl(gl(n), {
				tabbable: i,
				accept: o
			}, n);
			l.currentNode = Sl(s, n) ? s : c;
			let u = l.nextNode();
			return !u && a && (l.currentNode = c, u = l.nextNode()), u && El(u, !0), u;
		},
		focusPrevious(t = {}) {
			let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || G(U(n[0] ?? void 0)), c = n[n.length - 1].nextElementSibling, l = Pl(gl(n), {
				tabbable: i,
				accept: o
			}, n);
			l.currentNode = Sl(s, n) ? s : c;
			let u = l.previousNode();
			return !u && a && (l.currentNode = c, u = l.previousNode()), u && El(u, !0), u;
		},
		focusFirst(t = {}) {
			let n = e.current, { tabbable: r, accept: i } = t, a = Pl(gl(n), {
				tabbable: r,
				accept: i
			}, n);
			a.currentNode = n[0].previousElementSibling;
			let o = a.nextNode();
			return o && El(o, !0), o;
		},
		focusLast(t = {}) {
			let n = e.current, { tabbable: r, accept: i } = t, a = Pl(gl(n), {
				tabbable: r,
				accept: i
			}, n);
			a.currentNode = n[n.length - 1].nextElementSibling;
			let o = a.previousNode();
			return o && El(o, !0), o;
		}
	};
}
function gl(e) {
	return e[0].parentElement;
}
function _l(e) {
	let t = zl.getTreeNode(pl);
	for (; t && t.scopeRef !== e;) {
		if (t.contain) return !1;
		t = t.parent;
	}
	return !0;
}
function vl(e) {
	if (!e.form) return Array.from(U(e).querySelectorAll(`input[type="radio"][name="${CSS.escape(e.name)}"]`)).filter((e) => !e.form);
	let t = e.form.elements.namedItem(e.name), n = nn(e);
	return t instanceof n.RadioNodeList ? Array.from(t).filter((e) => e instanceof n.HTMLInputElement) : t instanceof n.HTMLInputElement ? [t] : [];
}
function yl(e) {
	if (e.checked) return !0;
	let t = vl(e);
	return t.length > 0 && !t.some((e) => e.checked);
}
function bl(e, t) {
	let n = (0, P.useRef)(void 0), r = (0, P.useRef)(void 0);
	R(() => {
		let i = e.current;
		if (!t) {
			r.current &&= (cancelAnimationFrame(r.current), void 0);
			return;
		}
		let a = U(i ? i[0] : void 0), o = (t) => {
			if (t.key !== "Tab" || t.altKey || t.ctrlKey || t.metaKey || !_l(e) || t.isComposing) return;
			let n = G(a), r = e.current;
			if (!r || !Sl(n, r)) return;
			let i = Pl(gl(r), { tabbable: !0 }, r);
			if (!n) return;
			i.currentNode = n;
			let o = t.shiftKey ? i.previousNode() : i.nextNode();
			o ||= (i.currentNode = t.shiftKey ? r[r.length - 1].nextElementSibling : r[0].previousElementSibling, t.shiftKey ? i.previousNode() : i.nextNode()), t.preventDefault(), o && (El(o, !0), o instanceof nn(o).HTMLInputElement && o.select());
		}, s = (t) => {
			(!pl || Tl(pl, e)) && Sl(K(t), e.current) ? (pl = e, n.current = K(t)) : _l(e) && !Cl(K(t), e) ? n.current ? El(n.current) : pl && pl.current && Ol(pl.current) : _l(e) && (n.current = K(t));
		}, c = (t) => {
			r.current && cancelAnimationFrame(r.current), r.current = requestAnimationFrame(() => {
				let r = hr(), i = (r === "virtual" || r === null) && Bn() && zn(), o = G(a);
				if (!i && o && _l(e) && !Cl(o, e)) {
					pl = e;
					let r = K(t);
					r && r.isConnected ? (n.current = r, El(n.current)) : pl.current && Ol(pl.current);
				}
			});
		};
		return a.addEventListener("keydown", o, !1), a.addEventListener("focusin", s, !1), i?.forEach((e) => e.addEventListener("focusin", s, !1)), i?.forEach((e) => e.addEventListener("focusout", c, !1)), () => {
			a.removeEventListener("keydown", o, !1), a.removeEventListener("focusin", s, !1), i?.forEach((e) => e.removeEventListener("focusin", s, !1)), i?.forEach((e) => e.removeEventListener("focusout", c, !1));
		};
	}, [e, t]), R(() => () => {
		r.current && cancelAnimationFrame(r.current);
	}, [r]);
}
function xl(e) {
	return Cl(e);
}
function Sl(e, t) {
	return !e || !t ? !1 : t.some((t) => W(t, e));
}
function Cl(e, t = null) {
	if (e instanceof Element && e.closest("[data-react-aria-top-layer]")) return !0;
	for (let { scopeRef: n } of zl.traverse(zl.getTreeNode(t))) if (n && Sl(e, n.current)) return !0;
	return !1;
}
function wl(e) {
	return Cl(e, pl);
}
function Tl(e, t) {
	let n = zl.getTreeNode(t)?.parent;
	for (; n;) {
		if (n.scopeRef === e) return !0;
		n = n.parent;
	}
	return !1;
}
function El(e, t = !1) {
	if (e != null && !t) try {
		Or(e);
	} catch {}
	else if (e != null) try {
		e.focus();
	} catch {}
}
function Dl(e, t = !0) {
	let n = e[0].previousElementSibling, r = gl(e), i = Pl(r, { tabbable: t }, e);
	i.currentNode = n;
	let a = i.nextNode();
	return t && !a && (r = gl(e), i = Pl(r, { tabbable: !1 }, e), i.currentNode = n, a = i.nextNode()), a;
}
function Ol(e, t = !0) {
	El(Dl(e, t));
}
function kl(e, t) {
	let n = P.useRef(t);
	(0, P.useEffect)(() => {
		n.current && (pl = e, !Sl(G(U(e.current ? e.current[0] : void 0)), pl.current) && e.current && Ol(e.current)), n.current = !1;
	}, [e]);
}
function Al(e, t, n) {
	R(() => {
		if (t || n) return;
		let r = e.current, i = U(r ? r[0] : void 0), a = (t) => {
			let n = K(t);
			Sl(n, e.current) ? pl = e : xl(n) || (pl = null);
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
function jl(e) {
	let t = zl.getTreeNode(pl);
	for (; t && t.scopeRef !== e;) {
		if (t.nodeToRestore) return !1;
		t = t.parent;
	}
	return t?.scopeRef === e;
}
function Ml(e, t, n) {
	let r = (0, P.useRef)(typeof document < "u" ? G(U(e.current ? e.current[0] : void 0)) : null);
	R(() => {
		let r = e.current, i = U(r ? r[0] : void 0);
		if (!t || n) return;
		let a = () => {
			(!pl || Tl(pl, e)) && Sl(G(i), e.current) && (pl = e);
		};
		return i.addEventListener("focusin", a, !1), r?.forEach((e) => e.addEventListener("focusin", a, !1)), () => {
			i.removeEventListener("focusin", a, !1), r?.forEach((e) => e.removeEventListener("focusin", a, !1));
		};
	}, [e, n]), R(() => {
		let r = U(e.current ? e.current[0] : void 0);
		if (!t) return;
		let i = (t) => {
			if (t.key !== "Tab" || t.altKey || t.ctrlKey || t.metaKey || !_l(e) || t.isComposing) return;
			let n = r.activeElement;
			if (!Cl(n, e) || !jl(e)) return;
			let i = zl.getTreeNode(e);
			if (!i) return;
			let a = i.nodeToRestore, o = Pl(r.body, { tabbable: !0 });
			o.currentNode = n;
			let s = t.shiftKey ? o.previousNode() : o.nextNode();
			if (a && a.isConnected && a !== r.body || (a = void 0, i.nodeToRestore = void 0), (!s || !Cl(s, e)) && a) {
				o.currentNode = a;
				do
					s = t.shiftKey ? o.previousNode() : o.nextNode();
				while (Cl(s, e));
				t.preventDefault(), t.stopPropagation(), s ? El(s, !0) : xl(a) ? El(a, !0) : n.blur();
			}
		};
		return n || r.addEventListener("keydown", i, !0), () => {
			n || r.removeEventListener("keydown", i, !0);
		};
	}, [
		e,
		t,
		n
	]), R(() => {
		let n = U(e.current ? e.current[0] : void 0);
		if (!t) return;
		let i = zl.getTreeNode(e);
		if (i) return i.nodeToRestore = r.current ?? void 0, () => {
			let r = zl.getTreeNode(e);
			if (!r) return;
			let i = r.nodeToRestore, a = G(n);
			if (t && i && (a && Cl(a, e) || a === n.body && jl(e))) {
				let t = zl.clone();
				requestAnimationFrame(() => {
					if (n.activeElement === n.body) {
						let n = t.getTreeNode(e);
						for (; n;) {
							if (n.nodeToRestore && n.nodeToRestore.isConnected) {
								Nl(n.nodeToRestore);
								return;
							}
							n = n.parent;
						}
						for (n = t.getTreeNode(e); n;) {
							if (n.scopeRef && n.scopeRef.current && zl.getTreeNode(n.scopeRef)) {
								let e = Dl(n.scopeRef.current, !0);
								if (e) {
									Nl(e);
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
function Nl(e) {
	e.dispatchEvent(new CustomEvent(fl, {
		bubbles: !0,
		cancelable: !0
	})) && El(e);
}
function Pl(e, t, n) {
	let r = t?.tabbable ? Cn : Sn, i = U(e?.nodeType === Node.ELEMENT_NODE ? e : null), a = Oc(i, e || i, NodeFilter.SHOW_ELEMENT, { acceptNode(e) {
		return W(t?.from, e) || t?.tabbable && e.tagName === "INPUT" && e.getAttribute("type") === "radio" && (!yl(e) || a.currentNode.tagName === "INPUT" && a.currentNode.type === "radio" && a.currentNode.name === e.name) ? NodeFilter.FILTER_REJECT : r(e) && (!n || Sl(e, n)) && (!t?.accept || t.accept(e)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	return t?.from && (a.currentNode = t.from), a;
}
function Fl(e, t = {}) {
	return {
		focusNext(n = {}) {
			let r = e.current;
			if (!r) return null;
			let { from: i, tabbable: a = t.tabbable, wrap: o = t.wrap, accept: s = t.accept } = n, c = i || G(U(r)), l = Pl(r, {
				tabbable: a,
				accept: s
			});
			W(r, c) && (l.currentNode = c);
			let u = l.nextNode();
			return !u && o && (l.currentNode = r, u = l.nextNode()), u && El(u, !0), u;
		},
		focusPrevious(n = t) {
			let r = e.current;
			if (!r) return null;
			let { from: i, tabbable: a = t.tabbable, wrap: o = t.wrap, accept: s = t.accept } = n, c = i || G(U(r)), l = Pl(r, {
				tabbable: a,
				accept: s
			});
			if (W(r, c)) l.currentNode = c;
			else {
				let e = Il(l);
				return e && El(e, !0), e ?? null;
			}
			let u = l.previousNode();
			if (!u && o) {
				l.currentNode = r;
				let e = Il(l);
				if (!e) return null;
				u = e;
			}
			return u && El(u, !0), u ?? null;
		},
		focusFirst(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = Pl(r, {
				tabbable: i,
				accept: a
			}).nextNode();
			return o && El(o, !0), o;
		},
		focusLast(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = Il(Pl(r, {
				tabbable: i,
				accept: a
			}));
			return o && El(o, !0), o ?? null;
		}
	};
}
function Il(e) {
	let t, n;
	do
		n = e.lastChild(), n && (t = n);
	while (n);
	return t;
}
var Ll = class e {
	constructor() {
		this.fastMap = /* @__PURE__ */ new Map(), this.root = new Rl({ scopeRef: null }), this.fastMap.set(null, this.root);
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
		let i = new Rl({ scopeRef: e });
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
		for (let e of this.traverse()) e !== t && t.nodeToRestore && e.nodeToRestore && t.scopeRef && t.scopeRef.current && Sl(e.nodeToRestore, t.scopeRef.current) && (e.nodeToRestore = t.nodeToRestore);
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
}, Rl = class {
	constructor(e) {
		this.children = /* @__PURE__ */ new Set(), this.contain = !1, this.scopeRef = e.scopeRef;
	}
	addChild(e) {
		this.children.add(e), e.parent = this;
	}
	removeChild(e) {
		this.children.delete(e), e.parent = void 0;
	}
}, zl = new Ll();
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useInteractOutside.mjs
function Bl(e) {
	let { ref: t, onInteractOutside: n, isDisabled: r, onInteractOutsideStart: i } = e, a = (0, P.useRef)({
		isPointerDown: !1,
		ignoreEmulatedMouseEvents: !1
	}), o = ai((e) => {
		n && Vl(e, t) && (i && i(e), a.current.isPointerDown = !0);
	}), s = ai((e) => {
		n && n(e);
	});
	(0, P.useEffect)(() => {
		let e = a.current;
		if (r) return;
		let n = t.current, i = U(n);
		if (typeof PointerEvent < "u") {
			let n = (n) => {
				e.isPointerDown && Vl(n, t) && s(n), e.isPointerDown = !1;
			};
			return i.addEventListener("pointerdown", o, !0), i.addEventListener("click", n, !0), () => {
				i.removeEventListener("pointerdown", o, !0), i.removeEventListener("click", n, !0);
			};
		}
	}, [t, r]);
}
function Vl(e, t) {
	if (e.button > 0) return !1;
	let n = K(e);
	if (n) {
		let e = n.ownerDocument;
		if (!e || !W(e.documentElement, n) || n.closest("[data-react-aria-top-layer]")) return !1;
	}
	return t.current ? !e.composedPath().includes(t.current) : !1;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useOverlay.mjs
var Hl = [];
function Ul(e, t) {
	let { onClose: n, shouldCloseOnBlur: r, isOpen: i, isDismissable: a = !1, isKeyboardDismissDisabled: o = !1, shouldCloseOnInteractOutside: s } = e, c = (0, P.useRef)(void 0);
	(0, P.useEffect)(() => {
		if (i && !Hl.includes(t)) return Hl.push(t), () => {
			let e = Hl.indexOf(t);
			e >= 0 && Hl.splice(e, 1);
		};
	}, [i, t]);
	let l = () => {
		Hl[Hl.length - 1] === t && n && n();
	}, u = (e) => {
		let n = Hl[Hl.length - 1];
		c.current = n, (!s || s(K(e))) && n === t && e.stopPropagation();
	}, d = (e) => {
		(!s || s(K(e))) && (Hl[Hl.length - 1] === t && e.stopPropagation(), c.current === t && l()), c.current = void 0;
	}, { keyboardProps: f } = Ur({ shortcuts: { Escape: () => {
		if (!o) l();
		else return !1;
	} } });
	Bl({
		ref: t,
		onInteractOutside: a && i ? d : void 0,
		onInteractOutsideStart: u
	});
	let { focusWithinProps: p } = wi({
		isDisabled: !r,
		onBlurWithin: (e) => {
			e.relatedTarget && !wl(e.relatedTarget) && (!s || s(e.relatedTarget)) && n?.();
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
function Wl(e, t) {
	if (!e) return !1;
	let n = window.getComputedStyle(e), r = document.scrollingElement || document.documentElement, i = /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
	return e === r && n.overflow !== "hidden" && (i = !0), i && t && (i = e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth), i;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getScrollParent.mjs
function Gl(e, t) {
	let n = e;
	for (Wl(n, t) && (n = n.parentElement); n && !Wl(n, t);) n = n.parentElement;
	return n || document.scrollingElement || document.documentElement;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/runAfterKeyboard.mjs
var Kl = 200, ql = 50, Jl = 600, Yl = /* @__PURE__ */ new WeakMap(), Xl = /* @__PURE__ */ new Set(), Zl = /* @__PURE__ */ new Set();
function Ql(e, t) {
	let n = gc();
	if (e !== n || t.aborted) for (let e of Zl) e(n), Zl.delete(e);
	if (!e && n && Rn() && !t.aborted) window.clearInterval(Yl.get(window)), Yl.set(window, $l(Kl));
	else {
		if (e !== n || t.aborted) for (let e of Xl) e(n), Xl.delete(e);
		(Zl.size + Xl.size <= 0 || t.aborted) && (window.clearInterval(Yl.get(window)), Yl.delete(window));
	}
}
function $l(e = Jl) {
	return window.setInterval(Ql, ql, gc(), AbortSignal.timeout(e));
}
function eu(e) {
	if (!pc()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = mc(document.hasFocus() ? G() : null);
			if (gc() === t || gc() && !t) return e(t);
			Zl.add(e), Yl.has(window) || Yl.set(window, $l());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), Zl.delete(e);
	};
}
function tu(e) {
	if (!pc()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = mc(document.hasFocus() ? G() : null);
			if (gc() === t) return e(t);
			Xl.add(e), Yl.has(window) || Yl.set(window, $l());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), Xl.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/usePreventScroll.mjs
var nu = typeof document < "u" && window.visualViewport, ru = 0, iu;
function au(e = {}) {
	let { isDisabled: t, UNSTABLE_overrideFocus: n } = e;
	R(() => {
		if (!t) return ru++, ru === 1 && (iu = In() && Rn() ? su() : ou(n)), () => {
			ru--, ru === 0 && iu();
		};
	}, [t, n]);
}
function ou(e) {
	let t = window.innerWidth - document.documentElement.clientWidth;
	return be(t > 0 && ("scrollbarGutter" in document.documentElement.style ? ln(document.documentElement, "scrollbar-gutter", "stable") : ln(document.documentElement, "padding-right", `${t}px`)), ln(document.documentElement, "overflow", "hidden"), e && lu(), e && pc() && cu());
}
function su() {
	let e = ln(document.documentElement, "overflow", "hidden"), t, n = !1, r = (e) => {
		let r = K(e);
		t = Wl(r, !0) ? r : Gl(r, !0), n = !1;
		let i = r.ownerDocument.defaultView.getSelection();
		i && !i.isCollapsed && i.containsNode(r, !0) && (n = !0), e.composedPath().some((e) => e instanceof HTMLInputElement && e.type === "range") && (n = !0), "selectionStart" in r && "selectionEnd" in r && r.selectionStart < r.selectionEnd && r.ownerDocument.activeElement === r && (n = !0);
	}, i = document.createElement("style"), a = ni();
	a && (i.nonce = a), i.textContent = "@layer {\n  * {\n    overscroll-behavior: contain;\n  }\n}", document.head.prepend(i);
	let o = (e) => {
		e.touches.length === 2 || n || (!t || t === document.documentElement || t === document.body || t.scrollHeight === t.clientHeight && t.scrollWidth === t.clientWidth) && e.preventDefault();
	}, s = lu(), c = be(cn(document, "touchstart", r, {
		passive: !1,
		capture: !0
	}), cn(document, "touchmove", o, {
		passive: !1,
		capture: !0
	}), cu());
	return () => {
		e(), c(), i.remove(), s();
	};
}
function cu() {
	return cn(document, "blur", (e) => {
		let t = K(e), n = e.relatedTarget;
		n && mc(n) ? n.focus() : n || (t.parentElement?.closest("[tabindex]"))?.focus({ preventScroll: !0 });
	}, !0);
}
function lu() {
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
					G() === this && uu(this);
				};
				eu((t) => t ? e() : tu(() => e()));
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
function uu(e) {
	let t = document.scrollingElement || document.documentElement, n = e;
	for (; n && n !== t && n.isConnected;) {
		let e = Gl(n);
		if (e !== document.documentElement && e !== document.body && e !== n) {
			let t = e.getBoundingClientRect(), r = n.getBoundingClientRect();
			if (r.top < t.top || r.bottom > t.top + n.clientHeight) {
				let n = t.bottom;
				nu && (n = Math.min(n, nu.offsetTop + nu.height));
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
function du(e, t) {
	let { triggerRef: n, popoverRef: r, groupRef: i, isNonModal: a, isKeyboardDismissDisabled: o, shouldCloseOnInteractOutside: s, ...c } = e, l = c.trigger === "SubmenuTrigger", { overlayProps: u, underlayProps: d } = Ul({
		isOpen: t.isOpen,
		onClose: t.close,
		shouldCloseOnBlur: !0,
		isDismissable: !a || l,
		isKeyboardDismissDisabled: o,
		shouldCloseOnInteractOutside: s
	}, i ?? r), { overlayProps: f, arrowProps: p, placement: m, triggerAnchorPoint: h } = cl({
		...c,
		targetRef: n,
		overlayRef: r,
		isOpen: t.isOpen,
		onClose: a && !l ? t.close : null,
		getTargetRect: c.getTargetRect ?? (t.point ? () => new DOMRect(t.point.x, t.point.y, 0, 0) : void 0)
	});
	au({ isDisabled: a || !t.isOpen }), (0, P.useEffect)(() => {
		if (t.isOpen && r.current) return a ? Pc(i?.current ?? r.current) : Nc([i?.current ?? r.current], { shouldUseInert: !0 });
	}, [
		a,
		t.isOpen,
		r,
		i
	]);
	let { focusWithinProps: g } = wi(e);
	return {
		popoverProps: z(u, f, g),
		arrowProps: p,
		underlayProps: d,
		placement: m,
		triggerAnchorPoint: h
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ar-AE.mjs
var fu = {};
fu = { dismiss: "تجاهل" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/bg-BG.mjs
var pu = {};
pu = { dismiss: "Отхвърляне" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/cs-CZ.mjs
var mu = {};
mu = { dismiss: "Odstranit" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/da-DK.mjs
var hu = {};
hu = { dismiss: "Luk" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/de-DE.mjs
var gu = {};
gu = { dismiss: "Schließen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/el-GR.mjs
var _u = {};
_u = { dismiss: "Απόρριψη" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/en-US.mjs
var vu = {};
vu = { dismiss: "Dismiss" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/es-ES.mjs
var yu = {};
yu = { dismiss: "Descartar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/et-EE.mjs
var bu = {};
bu = { dismiss: "Lõpeta" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/fi-FI.mjs
var xu = {};
xu = { dismiss: "Hylkää" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/fr-FR.mjs
var Su = {};
Su = { dismiss: "Rejeter" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/he-IL.mjs
var Cu = {};
Cu = { dismiss: "התעלם" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/hr-HR.mjs
var wu = {};
wu = { dismiss: "Odbaci" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/hu-HU.mjs
var Tu = {};
Tu = { dismiss: "Elutasítás" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/it-IT.mjs
var Eu = {};
Eu = { dismiss: "Ignora" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ja-JP.mjs
var Du = {};
Du = { dismiss: "閉じる" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ko-KR.mjs
var Ou = {};
Ou = { dismiss: "무시" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/lt-LT.mjs
var ku = {};
ku = { dismiss: "Atmesti" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/lv-LV.mjs
var Au = {};
Au = { dismiss: "Nerādīt" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/nb-NO.mjs
var ju = {};
ju = { dismiss: "Lukk" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/nl-NL.mjs
var Mu = {};
Mu = { dismiss: "Negeren" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pl-PL.mjs
var Nu = {};
Nu = { dismiss: "Zignoruj" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pt-BR.mjs
var Pu = {};
Pu = { dismiss: "Descartar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pt-PT.mjs
var Fu = {};
Fu = { dismiss: "Dispensar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ro-RO.mjs
var Iu = {};
Iu = { dismiss: "Revocare" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ru-RU.mjs
var Lu = {};
Lu = { dismiss: "Пропустить" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sk-SK.mjs
var Ru = {};
Ru = { dismiss: "Zrušiť" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sl-SI.mjs
var zu = {};
zu = { dismiss: "Opusti" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sr-SP.mjs
var Bu = {};
Bu = { dismiss: "Odbaci" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sv-SE.mjs
var Vu = {};
Vu = { dismiss: "Avvisa" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/tr-TR.mjs
var Hu = {};
Hu = { dismiss: "Kapat" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/uk-UA.mjs
var Uu = {};
Uu = { dismiss: "Скасувати" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/zh-CN.mjs
var Wu = {};
Wu = { dismiss: "取消" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/zh-TW.mjs
var Gu = {};
Gu = { dismiss: "關閉" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/intlStrings.mjs
var Ku = {};
Ku = {
	"ar-AE": fu,
	"bg-BG": pu,
	"cs-CZ": mu,
	"da-DK": hu,
	"de-DE": gu,
	"el-GR": _u,
	"en-US": vu,
	"es-ES": yu,
	"et-EE": bu,
	"fi-FI": xu,
	"fr-FR": Su,
	"he-IL": Cu,
	"hr-HR": wu,
	"hu-HU": Tu,
	"it-IT": Eu,
	"ja-JP": Du,
	"ko-KR": Ou,
	"lt-LT": ku,
	"lv-LV": Au,
	"nb-NO": ju,
	"nl-NL": Mu,
	"pl-PL": Nu,
	"pt-BR": Pu,
	"pt-PT": Fu,
	"ro-RO": Iu,
	"ru-RU": Lu,
	"sk-SK": Ru,
	"sl-SI": zu,
	"sr-SP": Bu,
	"sv-SE": Vu,
	"tr-TR": Hu,
	"uk-UA": Uu,
	"zh-CN": Wu,
	"zh-TW": Gu
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/visually-hidden/VisuallyHidden.mjs
var qu = {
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
function Ju(e = {}) {
	let { style: t, isFocusable: n } = e, [r, i] = (0, P.useState)(!1), { focusWithinProps: a } = wi({
		isDisabled: !n,
		onFocusWithinChange: (e) => i(e)
	}), o = (0, P.useMemo)(() => r ? t : t ? {
		...qu,
		...t
	} : qu, [r]);
	return { visuallyHiddenProps: {
		...a,
		style: o
	} };
}
function Yu(e) {
	let { children: t, elementType: n = "div", isFocusable: r, style: i, ...a } = e, { visuallyHiddenProps: o } = Ju(e);
	return /*#__PURE__*/ P.createElement(n, z(a, o), t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/DismissButton.mjs
function Z(e) {
	return e && e.__esModule ? e.default : e;
}
function Q(e) {
	let { onDismiss: t, ...n } = e, r = pt(n, Zs(Z(Ku), "@react-aria/overlays").format("dismiss")), i = () => {
		t && t();
	};
	return /*#__PURE__*/ P.createElement(Yu, null, /*#__PURE__*/ P.createElement("button", {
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
var Xu = /*#__PURE__*/ P.forwardRef(({ children: e, ...t }, n) => {
	let r = (0, P.useRef)(!1), i = (0, P.useContext)(ri), a = z(i || {}, {
		...t,
		register() {
			r.current = !0, i && i.register();
		}
	});
	return a.ref = Ge(n || i?.ref), Wr(i, a.ref), (0, P.useEffect)(() => {
		r.current ||= !0;
	}, []), /*#__PURE__*/ P.createElement(ri.Provider, { value: a }, e);
});
function Zu({ children: e }) {
	let t = (0, P.useMemo)(() => ({ register: () => {} }), []);
	return /*#__PURE__*/ P.createElement(ri.Provider, { value: t }, e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/PortalProvider.mjs
var Qu = /*#__PURE__*/ (0, P.createContext)({});
function $u(e) {
	let { getContainer: t } = e, { getContainer: n } = ed();
	return /*#__PURE__*/ P.createElement(Qu.Provider, { value: { getContainer: t === null ? void 0 : t ?? n } }, e.children);
}
function ed() {
	return (0, P.useContext)(Qu) ?? {};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/Overlay.mjs
var td = /*#__PURE__*/ P.createContext(null);
function nd(e) {
	let t = Me(), { portalContainer: n = t ? null : document.body, isExiting: r } = e, [i, a] = (0, P.useState)(!1), o = (0, P.useMemo)(() => ({
		contain: i,
		setContain: a
	}), [i, a]), { getContainer: s } = ed();
	if (!e.portalContainer && s && (n = s()), !n) return null;
	let c = e.children;
	return e.disableFocusManagement || (c = /*#__PURE__*/ P.createElement(ml, {
		restoreFocus: !0,
		contain: (e.shouldContainFocus || i) && !r
	}, c)), c = /*#__PURE__*/ P.createElement(td.Provider, { value: o }, /*#__PURE__*/ P.createElement(Zu, null, /*#__PURE__*/ P.createElement(Gr.Provider, { value: null }, c))), /*#__PURE__*/ li.createPortal(c, n);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/overlays/useOverlayTriggerState.mjs
function rd(e) {
	let [t, n] = yc(e.isOpen, e.defaultOpen || !1, e.onOpenChange), [r, i] = (0, P.useState)(null);
	return {
		isOpen: t,
		setOpen: n,
		open: (0, P.useCallback)(() => {
			n(!0);
		}, [n]),
		close: (0, P.useCallback)(() => {
			n(!1);
		}, [n]),
		toggle: (0, P.useCallback)(() => {
			n(!t);
		}, [n, t]),
		point: r,
		setPoint: i
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/animation.mjs
function id(e, t = !0, n) {
	let [r, i] = (0, P.useState)(!0), a = r && t;
	return R(() => {
		if (!t && e.current) return be(ln(e.current, "opacity", "0"), ln(e.current, "clip", "rect(0 0 0 0)"), ln(e.current, "clip-path", "inset(50%)"), ln(e.current, "mask-image", "linear-gradient(#0000, #0000)"));
	}, [e, t]), R(() => {
		if (a && e.current && "getAnimations" in e.current) for (let t of e.current.getAnimations()) t instanceof CSSTransition && t.cancel();
	}, [e, a]), od(e, a, n, (0, P.useCallback)(() => i(!1), [])), a;
}
function ad(e, t, n) {
	let [r, i] = (0, P.useState)(t ? "open" : "closed");
	switch (r) {
		case "open":
			t || i("exiting");
			break;
		case "closed":
		case "exiting": t && i("open");
	}
	let a = r === "exiting";
	return od(e, a, n, (0, P.useCallback)(() => {
		i((e) => e === "exiting" ? "closed" : e);
	}, [])), a;
}
function od(e, t, n, r) {
	let i = (0, P.useRef)(null), a = ai(n);
	R(() => {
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
				(0, li.flushSync)(() => {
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
var sd = /*#__PURE__*/ (0, P.createContext)(null), cd = /*#__PURE__*/ (0, P.createContext)(null), ld = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, sd);
	let n = (0, P.useContext)(pd), r = rd(e), i = e.isOpen != null || e.defaultOpen != null || !n ? r : n, a = ad(t, i.isOpen), o = e.isExiting || !e.shouldSkipAnimation && a || !1, s = it(), { direction: c } = Tt();
	if (s) {
		let t = e.children;
		return typeof t == "function" && (t = t({
			trigger: e.trigger || null,
			placement: "bottom",
			isEntering: !1,
			isExiting: !1,
			defaultChildren: null
		})), /*#__PURE__*/ P.createElement(P.Fragment, null, t);
	}
	return i && !i.isOpen && !o ? null : /*#__PURE__*/ P.createElement(ud, {
		...e,
		triggerRef: e.triggerRef,
		state: i,
		popoverRef: t,
		isExiting: o,
		dir: c
	});
});
function ud({ state: e, isExiting: t, UNSTABLE_portalContainer: n, clearContexts: r, ...i }) {
	let a = (0, P.useRef)(null), o = (0, P.useRef)(null), s = (0, P.useContext)(cd), c = s && i.trigger === "SubmenuTrigger", [l, u] = (0, P.useState)(!1), { popoverProps: d, underlayProps: f, arrowProps: p, placement: m, triggerAnchorPoint: h } = du({
		...i,
		offset: i.offset ?? 8,
		arrowRef: a,
		groupRef: c ? s : o
	}, e), g = i.popoverRef, _ = id(g, !!m && l), v = i.isEntering || !i.shouldSkipAnimation && _ || !1, y = B({
		...i,
		defaultClassName: "react-aria-Popover",
		values: {
			trigger: i.trigger || null,
			placement: m,
			isEntering: v,
			isExiting: t
		}
	}), b = !i.isNonModal || i.trigger === "SubmenuTrigger" || i.trigger === "PreviewTrigger", [x, S] = (0, P.useState)(i.trigger === "PreviewTrigger");
	R(() => {
		g.current && S(b && !g.current.querySelector("[role=dialog]"));
	}, [g, b]), (0, P.useEffect)(() => {
		x && i.trigger !== "PreviewTrigger" && (i.trigger !== "SubmenuTrigger" || hr() !== "pointer") && g.current && !mn(g.current) && Or(g.current);
	}, [
		x,
		g,
		i.trigger
	]);
	let C = (0, P.useMemo)(() => {
		let e = y.children;
		for (let t of [sd, ...r ?? []]) e = /*#__PURE__*/ P.createElement(t.Provider, { value: null }, e);
		return e;
	}, [y.children, r]), [w, T] = (0, P.useState)(null), E = (0, P.useCallback)(() => {
		i.triggerRef.current && T(i.triggerRef.current.getBoundingClientRect().width + "px");
	}, [i.triggerRef]);
	R(E, [E]), ol({
		ref: y.style?.["--trigger-width"] ? void 0 : i.triggerRef,
		onResize: E
	});
	let D = {
		...d.style,
		"--trigger-anchor-point": h ? `${h.x}px ${h.y}px` : void 0,
		...y.style,
		"--trigger-width": y.style?.["--trigger-width"] || w
	};
	R(() => eu(() => u(!0)), []);
	let O = /*#__PURE__*/ P.createElement(V.div, {
		...z(H(i, { global: !0 }), d),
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
	}, !i.isNonModal && /*#__PURE__*/ P.createElement(Q, { onDismiss: e.close }), /*#__PURE__*/ P.createElement(Tc.Provider, { value: {
		...p,
		placement: m,
		ref: a
	} }, C), /*#__PURE__*/ P.createElement(Q, { onDismiss: e.close }));
	return c ? /*#__PURE__*/ P.createElement(nd, {
		...i,
		shouldContainFocus: x && i.trigger !== "PreviewTrigger",
		isExiting: t,
		portalContainer: n ?? s?.current ?? void 0
	}, O) : /*#__PURE__*/ P.createElement(nd, {
		...i,
		shouldContainFocus: x && i.trigger !== "PreviewTrigger",
		isExiting: t,
		portalContainer: n
	}, !i.isNonModal && e.isOpen && /*#__PURE__*/ P.createElement("div", {
		"data-testid": "underlay",
		...f,
		style: {
			position: "fixed",
			inset: 0
		}
	}), /*#__PURE__*/ P.createElement("div", {
		ref: o,
		style: { display: "contents" }
	}, /*#__PURE__*/ P.createElement(cd.Provider, { value: o }, O)));
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/menu/useMenuTriggerState.mjs
function dd(e) {
	let t = rd(e), [n, r] = (0, P.useState)(null), [i, a] = (0, P.useState)([]), o = () => {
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
function fd(e, t, n) {
	let { type: r } = e, { isOpen: i } = t;
	(0, P.useEffect)(() => {
		n && n.current && rl.set(n.current, t.close);
	});
	let a;
	r === "menu" ? a = !0 : r === "listbox" && (a = "listbox");
	let o = Re();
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
var pd = /*#__PURE__*/ (0, P.createContext)(null), md = /*#__PURE__*/ (0, P.createContext)(null);
function hd(e) {
	let t = (0, P.useRef)({});
	return /*#__PURE__*/ P.createElement(md.Provider, { value: t }, e.children);
}
var gd = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	let { name: n, isVisible: r = !0, children: i, className: a, style: o, render: s, ...c } = e, [l, u] = (0, P.useState)(r ? "visible" : "hidden"), d = (0, P.useContext)(md);
	if (!d) throw Error("<SharedElement> must be rendered inside a <SharedElementTransition>");
	r && l === "hidden" && u("visible"), t = Ge(t), R(() => {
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
		} else e && r && !a ? (queueMicrotask(() => (0, li.flushSync)(() => u("entering"))), o = requestAnimationFrame(() => {
			o = null, u("visible");
		})) : e && !r && queueMicrotask(() => {
			i[n] ? (delete i[n], (0, li.flushSync)(() => u("exiting")), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => u("hidden")).catch(() => {})) : u("hidden");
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
	let f = B({
		children: i,
		className: a,
		style: o,
		render: s,
		values: {
			isEntering: l === "entering",
			isExiting: l === "exiting"
		}
	});
	return l === "hidden" ? null : /*#__PURE__*/ P.createElement(V.div, {
		...c,
		...f,
		ref: t,
		"data-entering": l === "entering" || void 0,
		"data-exiting": l === "exiting" || void 0
	});
}), _d = /*#__PURE__*/ (0, P.createContext)({ isSelected: !1 }), vd = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, _d);
	let { isSelected: n, ...r } = e;
	return /*#__PURE__*/ P.createElement(gd, {
		...r,
		ref: t,
		className: e.className || "react-aria-SelectionIndicator",
		name: "SelectionIndicator",
		isVisible: n
	});
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/separator/useSeparator.mjs
function yd(e) {
	let t = H(e, { labelable: !0 }), n;
	return e.orientation === "vertical" && (n = "vertical"), e.elementType === "hr" ? { separatorProps: t } : { separatorProps: {
		...t,
		role: "separator",
		"aria-orientation": n
	} };
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Separator.mjs
var bd = /*#__PURE__*/ (0, P.createContext)({}), xd = /*#__PURE__*/ Ds(class extends is {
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
	[e, t] = Xe(e, t, bd);
	let { elementType: n, orientation: r, style: i, className: a, slot: o, ...s } = e, c = n || "hr";
	c === "hr" && r === "vertical" && (c = "div");
	let l = V[c], { separatorProps: u } = yd({
		...s,
		elementType: n,
		orientation: r
	}), d = H(e, { global: !0 });
	return /*#__PURE__*/ P.createElement(l, {
		render: e.render,
		...z(d, u),
		style: i,
		className: a ?? "react-aria-Separator",
		ref: t,
		slot: o || void 0
	});
}), Sd = {};
Sd = { longPressMessage: "اضغط مطولاً أو اضغط على Alt + السهم لأسفل لفتح القائمة" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/bg-BG.mjs
var Cd = {};
Cd = { longPressMessage: "Натиснете продължително или натиснете Alt+ стрелка надолу, за да отворите менюто" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/cs-CZ.mjs
var wd = {};
wd = { longPressMessage: "Dlouhým stiskem nebo stisknutím kláves Alt + šipka dolů otevřete nabídku" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/da-DK.mjs
var Td = {};
Td = { longPressMessage: "Langt tryk eller tryk på Alt + pil ned for at åbne menuen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/de-DE.mjs
var Ed = {};
Ed = { longPressMessage: "Drücken Sie lange oder drücken Sie Alt + Nach-unten, um das Menü zu öffnen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/el-GR.mjs
var Dd = {};
Dd = { longPressMessage: "Πιέστε παρατεταμένα ή πατήστε Alt + κάτω βέλος για να ανοίξετε το μενού" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/en-US.mjs
var Od = {};
Od = { longPressMessage: "Long press or press Alt + ArrowDown to open menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/es-ES.mjs
var kd = {};
kd = { longPressMessage: "Mantenga pulsado o pulse Alt + flecha abajo para abrir el menú" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/et-EE.mjs
var Ad = {};
Ad = { longPressMessage: "Menüü avamiseks vajutage pikalt või vajutage klahve Alt + allanool" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/fi-FI.mjs
var jd = {};
jd = { longPressMessage: "Avaa valikko painamalla pohjassa tai näppäinyhdistelmällä Alt + Alanuoli" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/fr-FR.mjs
var Md = {};
Md = { longPressMessage: "Appuyez de manière prolongée ou appuyez sur Alt\xA0+\xA0Flèche vers le bas pour ouvrir le menu." };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/he-IL.mjs
var Nd = {};
Nd = { longPressMessage: "לחץ לחיצה ארוכה או הקש Alt + ArrowDown כדי לפתוח את התפריט" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/hr-HR.mjs
var Pd = {};
Pd = { longPressMessage: "Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/hu-HU.mjs
var Fd = {};
Fd = { longPressMessage: "Nyomja meg hosszan, vagy nyomja meg az Alt + lefele nyíl gombot a menü megnyitásához" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/it-IT.mjs
var Id = {};
Id = { longPressMessage: "Premi a lungo o premi Alt + Freccia giù per aprire il menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ja-JP.mjs
var Ld = {};
Ld = { longPressMessage: "長押しまたは Alt+下矢印キーでメニューを開く" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ko-KR.mjs
var Rd = {};
Rd = { longPressMessage: "길게 누르거나 Alt + 아래쪽 화살표를 눌러 메뉴 열기" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/lt-LT.mjs
var zd = {};
zd = { longPressMessage: "Norėdami atidaryti meniu, nuspaudę palaikykite arba paspauskite „Alt + ArrowDown“." };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/lv-LV.mjs
var Bd = {};
Bd = { longPressMessage: "Lai atvērtu izvēlni, turiet nospiestu vai nospiediet taustiņu kombināciju Alt + lejupvērstā bultiņa" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/nb-NO.mjs
var Vd = {};
Vd = { longPressMessage: "Langt trykk eller trykk Alt + PilNed for å åpne menyen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/nl-NL.mjs
var Hd = {};
Hd = { longPressMessage: "Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pl-PL.mjs
var Ud = {};
Ud = { longPressMessage: "Naciśnij i przytrzymaj lub naciśnij klawisze Alt + Strzałka w dół, aby otworzyć menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pt-BR.mjs
var Wd = {};
Wd = { longPressMessage: "Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pt-PT.mjs
var Gd = {};
Gd = { longPressMessage: "Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ro-RO.mjs
var Kd = {};
Kd = { longPressMessage: "Apăsați lung sau apăsați pe Alt + săgeată în jos pentru a deschide meniul" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ru-RU.mjs
var qd = {};
qd = { longPressMessage: "Нажмите и удерживайте или нажмите Alt + Стрелка вниз, чтобы открыть меню" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sk-SK.mjs
var Jd = {};
Jd = { longPressMessage: "Ponuku otvoríte dlhým stlačením alebo stlačením klávesu Alt + klávesu so šípkou nadol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sl-SI.mjs
var Yd = {};
Yd = { longPressMessage: "Za odprtje menija pritisnite in držite gumb ali pritisnite Alt+puščica navzdol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sr-SP.mjs
var Xd = {};
Xd = { longPressMessage: "Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sv-SE.mjs
var Zd = {};
Zd = { longPressMessage: "Håll nedtryckt eller tryck på Alt + pil nedåt för att öppna menyn" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/tr-TR.mjs
var Qd = {};
Qd = { longPressMessage: "Menüyü açmak için uzun basın veya Alt + Aşağı Ok tuşuna basın" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/uk-UA.mjs
var $d = {};
$d = { longPressMessage: "Довго або звичайно натисніть комбінацію клавіш Alt і стрілка вниз, щоб відкрити меню" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/zh-CN.mjs
var ef = {};
ef = { longPressMessage: "长按或按 Alt + 向下方向键以打开菜单" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/zh-TW.mjs
var tf = {};
tf = { longPressMessage: "長按或按 Alt+向下鍵以開啟功能表" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/intlStrings.mjs
var nf = {};
nf = {
	"ar-AE": Sd,
	"bg-BG": Cd,
	"cs-CZ": wd,
	"da-DK": Td,
	"de-DE": Ed,
	"el-GR": Dd,
	"en-US": Od,
	"es-ES": kd,
	"et-EE": Ad,
	"fi-FI": jd,
	"fr-FR": Md,
	"he-IL": Nd,
	"hr-HR": Pd,
	"hu-HU": Fd,
	"it-IT": Id,
	"ja-JP": Ld,
	"ko-KR": Rd,
	"lt-LT": zd,
	"lv-LV": Bd,
	"nb-NO": Vd,
	"nl-NL": Hd,
	"pl-PL": Ud,
	"pt-BR": Wd,
	"pt-PT": Gd,
	"ro-RO": Kd,
	"ru-RU": qd,
	"sk-SK": Jd,
	"sl-SI": Yd,
	"sr-SP": Xd,
	"sv-SE": Zd,
	"tr-TR": Qd,
	"uk-UA": $d,
	"zh-CN": ef,
	"zh-TW": tf
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useDescription.mjs
var rf = 0, af = /* @__PURE__ */ new Map();
function of(e) {
	let [t, n] = (0, P.useState)();
	return R(() => {
		if (!e) return;
		let t = af.get(e);
		if (t) n(t.element.id);
		else {
			let r = `react-aria-description-${rf++}`;
			n(r);
			let i = document.createElement("div");
			i.id = r, i.style.display = "none", i.textContent = e, document.body.appendChild(i), t = {
				refCount: 0,
				element: i
			}, af.set(e, t);
		}
		return t.refCount++, () => {
			t && --t.refCount === 0 && (t.element.remove(), af.delete(e));
		};
	}, [e]), { "aria-describedby": e ? t : void 0 };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useLongPress.mjs
var sf = 500;
function cf(e) {
	let { isDisabled: t, pointerType: n, onLongPressStart: r, onLongPressEnd: i, onLongPress: a, threshold: o = sf, accessibilityDescription: s } = e, c = (0, P.useRef)(void 0), { addGlobalListener: l, removeAllGlobalListeners: u } = oi(), d = (e) => n ? e.pointerType === n : e.pointerType === "mouse" || e.pointerType === "touch", { pressProps: f } = hi({
		isDisabled: t,
		onPressStart(e) {
			if (e.continuePropagation(), d(e)) {
				r && r({
					...e,
					type: "longpressstart"
				}), c.current = setTimeout(() => {
					e.target.dispatchEvent(new PointerEvent("pointercancel", { bubbles: !0 })), l(e.target, "click", (e) => e.preventDefault(), { once: !0 }), U(e.target).activeElement !== e.target && tn(e.target), a && a({
						...e,
						type: "longpress"
					}), c.current = void 0;
				}, o), e.pointerType === "touch" && l(e.target, "contextmenu", (e) => e.preventDefault(), { once: !0 });
				let t = nn(e.target);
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
	return { longPressProps: z(f, of(a && !t ? s : void 0)) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useContextMenu.mjs
function lf(e) {
	let { onContextMenu: t } = e, n = (0, P.useRef)(!1), { longPressProps: r } = cf({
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
	return t ? { contextMenuProps: z(In() ? r : {}, {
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
			if (Nn() && e.ctrlKey && e.key === "Enter") {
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
function uf(e) {
	return e && e.__esModule ? e.default : e;
}
function df(e, t, n) {
	let { type: r = "menu", isDisabled: i, trigger: a = "press" } = e, o = Re(), { triggerProps: s, overlayProps: c } = fd({ type: r }, t, n), l = (e, n, r = "first") => {
		if (!e || n.isDefaultPrevented()) return !1;
		t.toggle(r);
	}, { keyboardProps: u } = Ur({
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
	}), d = Zs(uf(nf), "@react-aria/menu"), { longPressProps: f } = cf({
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
			e.pointerType !== "touch" && e.pointerType !== "keyboard" && !i && (tn(e.target), t.open(e.pointerType === "virtual" ? "first" : null));
		},
		onPress(e) {
			e.pointerType === "touch" && !i && (tn(e.target), t.toggle());
		}
	};
	delete s.onPress;
	let { contextMenuProps: m } = lf({ onContextMenu(e) {
		let n = e.target.getBoundingClientRect();
		t.setPoint({
			x: n.x + e.x,
			y: n.y + e.y
		}), t.open();
	} });
	(0, P.useEffect)(() => {
		if (t.isOpen && a === "contextMenu") {
			let e = (e) => {
				(e.button === 2 || e.button === 0 && e.ctrlKey === !0) && K(e) === document.body && t.close();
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
var ff = /* @__PURE__ */ new WeakMap();
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/utils.mjs
function pf(e) {
	return Ln() ? e.altKey : e.ctrlKey;
}
function mf(e, t) {
	let n = `[data-key="${CSS.escape(String(t))}"]`, r = e.current?.dataset.collection;
	return r && (n = `[data-collection="${CSS.escape(r)}"]${n}`), e.current?.querySelector(n);
}
var hf = /* @__PURE__ */ new WeakMap();
function gf(e) {
	let t = Re();
	return hf.set(e, t), t;
}
function _f(e) {
	return hf.get(e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getScrollParents.mjs
function vf(e, t) {
	let n = [], r = document.scrollingElement || document.documentElement;
	for (; e && (Wl(e, t) && n.push(e), e !== r);) e = e.parentElement;
	return n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/scrollIntoView.mjs
function yf(e, t, n = {}) {
	e !== t && bf(e, t, t.getBoundingClientRect(), n);
}
function bf(e, t, n, r = {}) {
	let { block: i = "nearest", inline: a = "nearest" } = r, o = e.scrollTop, s = e.scrollLeft, c = e.getBoundingClientRect(), l = window.getComputedStyle(t), u = window.getComputedStyle(e), d = document.scrollingElement || document.documentElement, f = e === d, p = e === d ? 0 : c.top, m = e === d ? e.clientHeight : c.bottom, h = e === d ? 0 : c.left, g = e === d ? e.clientWidth : c.right, _ = parseFloat(l.scrollMarginTop) || 0, v = parseFloat(l.scrollMarginBottom) || 0, y = parseFloat(l.scrollMarginLeft) || 0, b = parseFloat(l.scrollMarginRight) || 0, x = parseFloat(u.scrollPaddingTop) || 0, S = parseFloat(u.scrollPaddingBottom) || 0, C = parseFloat(u.scrollPaddingLeft) || 0, w = parseFloat(u.scrollPaddingRight) || 0, T = parseFloat(u.borderTopWidth) || 0, E = parseFloat(u.borderBottomWidth) || 0, D = parseFloat(u.borderLeftWidth) || 0, O = parseFloat(u.borderRightWidth) || 0, k = n.top - _, ee = n.bottom + v, A = n.left - y, te = n.right + b, j = e === d ? 0 : D + O, M = e === d ? 0 : T + E, ne = e === d ? 0 : e.offsetWidth - e.clientWidth - j, re = e === d ? 0 : e.offsetHeight - e.clientHeight - M, N = p + (f ? 0 : T) + x, ie = m - (f ? 0 : E) - S - re, ae = h + (f ? 0 : D) + C, oe = g - (f ? 0 : O) - w;
	In() && Rn() || u.direction === "ltr" ? oe -= ne : u.direction === "rtl" && (ae += ne);
	let se = k < N || ee > ie, ce = A < ae || te > oe;
	if (se && i === "start") o += k - N;
	else if (se && i === "center") o += (k + ee) / 2 - (N + ie) / 2;
	else if (se && i === "end") o += ee - ie;
	else if (se && i === "nearest") {
		let e = k - N, t = ee - ie;
		o += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	if (ce && a === "start") s += A - ae;
	else if (ce && a === "center") s += (A + te) / 2 - (ae + oe) / 2;
	else if (ce && a === "end") s += te - oe;
	else if (ce && a === "nearest") {
		let e = A - ae, t = te - oe;
		s += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	e.scrollTo({
		left: s,
		top: o
	});
}
function xf(e, t = {}) {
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
			let { left: t, top: r } = e.getBoundingClientRect(), i = vf(e, !0);
			for (let t of i) yf(t, e);
			let { left: a, top: o } = e.getBoundingClientRect();
			if (Math.abs(t - a) > 1 || Math.abs(r - o) > 1) {
				i = n ? vf(n, !0) : [];
				for (let e of i) yf(e, n, {
					block: "center",
					inline: "center"
				});
				for (let t of vf(e, !0)) yf(t, e);
			}
		}
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useTypeSelect.mjs
var Sf = 1e3;
function Cf(e) {
	let { keyboardDelegate: t, selectionManager: n, onTypeSelect: r } = e, i = (0, P.useRef)({
		search: "",
		timeout: void 0
	});
	return (0, P.useEffect)(() => {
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
				}, Sf);
			}
		} : void 0,
		onKeyDown: t.getKeyForSearch ? (e) => {
			let a = wf(e.key);
			if (!(!a || e.ctrlKey || e.metaKey || e.altKey || !W(e.currentTarget, K(e)) || i.current.search.length === 0 && a === " ")) {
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
				}, Sf);
			}
		} : void 0
	} };
}
function wf(e) {
	return e.length === 1 || !/^[A-Z]/i.test(e) ? e : "";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useUpdateLayoutEffect.mjs
function Tf(e, t) {
	let n = (0, P.useRef)(!0), r = (0, P.useRef)(null);
	R(() => (n.current = !0, () => {
		n.current = !1;
	}), []), R(() => {
		n.current ? n.current = !1 : (!r.current || t.some((e, t) => !Object.is(e, r[t]))) && e(), r.current = t;
	}, t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableCollection.mjs
function Ef(e) {
	let { selectionManager: t, keyboardDelegate: n, ref: r, autoFocus: i = !1, shouldFocusWrap: a = !1, disallowEmptySelection: o = !1, disallowSelectAll: s = !1, escapeKeyBehavior: c = "clearSelection", selectOnFocus: l = t.selectionBehavior === "replace", disallowTypeAhead: u = !1, shouldUseVirtualFocus: d, allowsTabNavigation: f = !1, scrollRef: p = r, linkBehavior: m = "action", UNSTABLE_focusOnEntry: h } = e, { direction: g } = Tt(), _ = Wn(), v = (e, n, i) => {
		if (n != null) {
			if (t.isLink(n) && m === "selection" && l && !pf(e)) {
				(0, li.flushSync)(() => {
					t.setFocusedKey(n, i);
				});
				let a = mf(r, n), o = t.getItemProps(n);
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
			if (l && !pf(e)) {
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
			let r = n.getFirstKey(t.focusedKey, hc(e));
			if (t.setFocusedKey(r), r != null) {
				if (hc(e) && e.shiftKey && t.selectionMode === "multiple") {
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
			let r = n.getLastKey(t.focusedKey, hc(e));
			if (t.setFocusedKey(r), r != null) {
				if (hc(e) && e.shiftKey && t.selectionMode === "multiple") {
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
			let e = Pl(r.current, { tabbable: !0 }), t, n;
			do
				n = e.lastChild(), n && (t = n);
			while (n);
			let i = G();
			t && (!mn(t) || i && !Cn(i)) && tn(t);
		}
		return {
			shouldContinuePropagation: !0,
			shouldPreventDefault: !1
		};
	}, ee = () => (!f && r.current && r.current.focus(), {
		shouldContinuePropagation: !0,
		shouldPreventDefault: !1
	}), A = (e, t) => ({
		[Nn() ? e + "+Shift+Alt" : e + "+Shift+Control"]: t,
		[e + "+Shift"]: t,
		[Nn() ? e + "+Alt" : e + "+Control"]: t,
		[e]: t
	}), { keyboardProps: te } = Ur({
		shortcuts: {
			...A("ArrowDown", y),
			...A("ArrowUp", b),
			...A("ArrowLeft", S),
			...A("ArrowRight", C),
			...A("PageDown", T),
			...A("PageUp", E)
		},
		allowRepeats: !0
	}), { keyboardProps: j } = Ur({ shortcuts: {
		...A("Home", x),
		...A("End", w),
		"Mod+A": D,
		Escape: O,
		Tab: k,
		"Tab+Shift": ee
	} }), M = (0, P.useRef)({
		top: 0,
		left: 0
	});
	_c(p, "scroll", () => {
		M.current = {
			top: p.current?.scrollTop ?? 0,
			left: p.current?.scrollLeft ?? 0
		};
	});
	let ne = (e) => {
		if (t.isFocused) {
			W(e.currentTarget, K(e)) || t.setFocused(!1);
			return;
		}
		if (!W(e.currentTarget, K(e))) return;
		let i = hr();
		t.setFocused(!0);
		let a = (e) => {
			e != null && (t.setFocusedKey(e), l && !t.isSelected(e) && t.replaceSelection(e));
		};
		if (h && (i === "keyboard" || i === "virtual")) a(h === "first" ? n.getFirstKey?.() : n.getLastKey?.());
		else if (t.focusedKey == null) {
			let r = e.relatedTarget;
			r && e.currentTarget.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? a(t.lastSelectedKey ?? n.getLastKey?.()) : a(t.firstSelectedKey ?? n.getFirstKey?.());
		} else p.current && (p.current.scrollTop = M.current.top, p.current.scrollLeft = M.current.left);
		if (t.focusedKey != null && p.current) {
			let e = mf(r, t.focusedKey);
			e instanceof HTMLElement && (!mn(e) && !d && tn(e), (i === "keyboard" || h && i === "virtual") && xf(e, { containingElement: r.current }));
		}
	}, re = (e) => {
		W(e.currentTarget, e.relatedTarget) || t.setFocused(!1);
	}, N = (0, P.useRef)(!1);
	_c(r, $s, d ? (e) => {
		let { detail: n } = e;
		e.stopPropagation(), t.setFocused(!0), n?.focusStrategy === "first" && (N.current = !0);
	} : void 0);
	let ie = n.getFirstKey?.() ?? null;
	Tf(() => {
		if (N.current) {
			if (ie == null) {
				let e = G();
				ec(r.current), nc(e, null), t.collection.size > 0 && (N.current = !1);
			} else t.setFocusedKey(ie), N.current = !1;
		}
	}, [ie, t.collection.size]), Tf(() => {
		t.collection.size > 0 && (N.current = !1);
	}, [t.focusedKey]), _c(r, Qs, d ? (e) => {
		e.stopPropagation(), t.setFocused(!1), e.detail?.clearFocusKey && t.setFocusedKey(null);
	} : void 0);
	let ae = (0, P.useRef)(i), oe = (0, P.useRef)(!1);
	(0, P.useEffect)(() => {
		if (ae.current) {
			let e = null;
			i === "first" && (e = n.getFirstKey?.() ?? null), i === "last" && (e = n.getLastKey?.() ?? null);
			let a = t.selectedKeys;
			if (a.size) {
				for (let n of a) if (t.canSelectItem(n)) {
					e = n;
					break;
				}
			}
			t.setFocused(!0), t.setFocusedKey(e), e != null && l && !a.size && t.canSelectItem(e) && t.replaceSelection(e), e == null && !d && r.current && Or(r.current), t.collection.size > 0 && (ae.current = !1, oe.current = !0);
		}
	});
	let se = (0, P.useRef)(t.focusedKey), ce = (0, P.useRef)(null);
	(0, P.useEffect)(() => {
		if (t.isFocused && t.focusedKey != null && (t.focusedKey !== se.current || oe.current) && p.current && r.current) {
			let e = hr(), n = mf(r, t.focusedKey);
			if (!(n instanceof HTMLElement)) return;
			(e === "keyboard" || oe.current) && (ce.current && cancelAnimationFrame(ce.current), ce.current = requestAnimationFrame(() => {
				p.current && (yf(p.current, n), e !== "virtual" && xf(n, { containingElement: r.current }));
			}));
		}
		!d && t.isFocused && t.focusedKey == null && se.current != null && r.current && Or(r.current), se.current = t.focusedKey, oe.current = !1;
	}), (0, P.useEffect)(() => () => {
		ce.current && cancelAnimationFrame(ce.current);
	}, []), _c(r, "react-aria-focus-scope-restore", (e) => {
		e.preventDefault(), t.setFocused(!0);
	});
	let le = {
		...z(j, te),
		onFocus: ne,
		onBlur: re,
		onMouseDown(e) {
			p.current === K(e) && e.preventDefault();
		}
	}, { typeSelectProps: ue } = Cf({
		keyboardDelegate: n,
		selectionManager: t
	});
	u || (le = z(ue, le));
	let de;
	d || (de = t.focusedKey == null ? 0 : -1);
	let fe = gf(t.collection);
	return { collectionProps: z(le, {
		tabIndex: de,
		"data-collection": fe
	}) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/DOMLayoutDelegate.mjs
var Df = class {
	constructor(e) {
		this.ref = e;
	}
	getItemRect(e) {
		let t = this.ref.current;
		if (!t) return null;
		let n = e == null ? null : mf(this.ref, e);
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
}, Of = class {
	constructor(...e) {
		if (e.length === 1) {
			let t = e[0];
			this.collection = t.collection, this.ref = t.ref, this.collator = t.collator, this.disabledKeys = t.disabledKeys || /* @__PURE__ */ new Set(), this.disabledBehavior = t.disabledBehavior || "all", this.orientation = t.orientation || "vertical", this.direction = t.direction, this.layout = t.layout || "stack", this.layoutDelegate = t.layoutDelegate || new Df(t.ref);
		} else this.collection = e[0], this.disabledKeys = e[1], this.ref = e[2], this.collator = e[3], this.layout = "stack", this.orientation = "vertical", this.disabledBehavior = "all", this.layoutDelegate = new Df(this.ref);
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
		let t = this.getNextKey(e), n = mf(this.ref, e);
		if (t != null) {
			let e = mf(this.ref, t);
			return !n || !e ? !1 : n.getBoundingClientRect().top > e.getBoundingClientRect().top;
		}
		let r = this.getPreviousKey(e);
		if (r != null) {
			let e = mf(this.ref, r);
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
		if (t && !Wl(t)) return this.getFirstKey();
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
		if (t && !Wl(t)) return this.getLastKey();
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
}, kf = /* @__PURE__ */ new Map();
function Af(e) {
	let { locale: t } = Tt(), n = t + (e ? Object.entries(e).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (kf.has(n)) return kf.get(n);
	let r = new Intl.Collator(t, e);
	return kf.set(n, r), r;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableList.mjs
function jf(e) {
	let { selectionManager: t, collection: n, disabledKeys: r, ref: i, keyboardDelegate: a, layoutDelegate: o, orientation: s } = e, c = Af({
		usage: "search",
		sensitivity: "base"
	}), l = t.disabledBehavior, u = (0, P.useMemo)(() => a || new Of({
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
	]), { collectionProps: d } = Ef({
		...e,
		ref: i,
		selectionManager: t,
		keyboardDelegate: u
	});
	return { listProps: d };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenu.mjs
function Mf(e, t, n) {
	let { shouldFocusWrap: r = !0, onKeyDown: i, onKeyUp: a, ...o } = e;
	!e["aria-label"] && e["aria-labelledby"];
	let s = H(e, { labelable: !0 }), { listProps: c } = jf({
		...o,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		shouldFocusWrap: r,
		linkBehavior: "override"
	});
	return ff.set(t, {
		onClose: e.onClose,
		onAction: e.onAction,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus
	}), { menuProps: z(s, {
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
function Nf(e) {
	let { id: t, selectionManager: n, key: r, ref: i, shouldSelectOnPressUp: a, shouldUseVirtualFocus: o, focus: s, isDisabled: c, onAction: l, allowsDifferentPressOrigin: u, linkBehavior: d = "action" } = e, f = Wn();
	t = Re(t);
	let p = (e) => {
		if (e.pointerType === "keyboard" && pf(e)) n.toggleSelection(r);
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
			n.selectionMode === "single" ? n.isSelected(r) && !n.disallowEmptySelection ? n.toggleSelection(r) : n.replaceSelection(r) : e && e.shiftKey ? n.extendSelection(r) : n.selectionBehavior === "toggle" || e && (hc(e) || e.pointerType === "touch" || e.pointerType === "virtual") ? n.toggleSelection(r) : n.replaceSelection(r);
		}
	};
	(0, P.useEffect)(() => {
		r === n.focusedKey && n.isFocused && (o ? ec(i.current) : s ? s() : G() !== i.current && i.current && Or(i.current));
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
			K(e) === i.current && n.setFocusedKey(r);
		}
	} : c && (m.onMouseDown = (e) => {
		e.preventDefault();
	}), (0, P.useEffect)(() => {
		c && n.focusedKey === r && n.setFocusedKey(null);
	}, [
		n,
		c,
		r
	]);
	let h = n.isLink(r) && d === "override", g = l && e.UNSTABLE_itemBehavior === "action", _ = n.isLink(r) && d !== "selection" && d !== "none", v = !c && n.canSelectItem(r) && !h && !g, y = (l || _) && !c, b = y && (n.selectionBehavior === "replace" ? !v : !v || n.isEmpty), x = y && v && n.selectionBehavior === "replace", S = b || x, C = (0, P.useRef)(null), w = S && v, T = (0, P.useRef)(!1), E = (0, P.useRef)(!1), D = n.getItemProps(r), O = (e) => {
		l && (l(), i.current?.dispatchEvent(new CustomEvent("react-aria-item-action", { bubbles: !0 }))), _ && i.current && f.open(i.current, e, D.href, D.routerOptions);
	}, k = { ref: i };
	a ? (k.onPressStart = (e) => {
		C.current = e.pointerType, T.current = w, e.pointerType === "keyboard" && (!S || Ff(e.key)) && p(e);
	}, u ? (k.onPressUp = b ? void 0 : (e) => {
		e.pointerType === "mouse" && v && p(e);
	}, k.onPress = b ? O : (e) => {
		e.pointerType !== "keyboard" && e.pointerType !== "mouse" && v && p(e);
	}) : k.onPress = (e) => {
		if (b || x && e.pointerType !== "mouse") {
			if (e.pointerType === "keyboard" && !Pf(e.key)) return;
			O(e);
		} else e.pointerType !== "keyboard" && v && p(e);
	}) : (k.onPressStart = (e) => {
		C.current = e.pointerType, T.current = w, E.current = b, v && (e.pointerType === "mouse" && !b || e.pointerType === "keyboard" && (!y || Ff(e.key))) && p(e);
	}, k.onPress = (e) => {
		(e.pointerType === "touch" || e.pointerType === "pen" || e.pointerType === "virtual" || e.pointerType === "keyboard" && S && Pf(e.key) || e.pointerType === "mouse" && E.current) && (S ? O(e) : v && p(e));
	});
	let ee = _f(n.collection);
	if (m["data-collection"] = ee, m["data-key"] = r, k.preventFocusOnPress = o, o && (k = z(k, {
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
	]) D[e] && (k[e] = be(k[e], D[e]));
	let { pressProps: A, isPressed: te } = hi(k), j = x ? (e) => {
		C.current === "mouse" && (e.stopPropagation(), e.preventDefault(), O(e));
	} : void 0, { longPressProps: M } = cf({
		isDisabled: !w,
		onLongPress(e) {
			e.pointerType === "touch" && (p(e), n.setSelectionBehavior("toggle"));
		}
	}), ne = (e) => {
		C.current === "touch" && T.current && e.preventDefault();
	}, re = d !== "none" && n.isLink(r) ? (e) => {
		Kn.isOpening || e.preventDefault();
	} : void 0, N = z(m, v || b || o && !c ? A : {}, w ? M : {}, {
		onDoubleClick: j,
		onDragStartCapture: ne,
		onClick: re,
		id: t
	}, o ? { onMouseDown: (e) => e.preventDefault() } : void 0), ie = (e) => {
		let t = e;
		for (; t && t !== i.current;) {
			let e = t.getAttribute("data-collection");
			if (e != null) return e !== ee;
			t = t.parentElement;
		}
		return Cn(e);
	}, ae = N.onPointerDown;
	N.onPointerDown = (e) => {
		let t = K(e);
		t && t !== i.current && ie(t) ? e.stopPropagation() : ae?.(e);
	};
	let oe = N.onMouseDown;
	return N.onMouseDown = (e) => {
		let t = K(e);
		t && t !== i.current && ie(t) ? e.stopPropagation() : oe?.(e);
	}, {
		itemProps: N,
		isPressed: te,
		isSelected: n.isSelected(r),
		isFocused: n.isFocused && n.focusedKey === r,
		isDisabled: c,
		allowsSelection: v,
		hasAction: S
	};
}
function Pf(e) {
	return e === "Enter";
}
function Ff(e) {
	return e === " ";
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/getChildNodes.mjs
function If(e, t) {
	return typeof t.getChildren == "function" ? t.getChildren(e.key) : e.childNodes;
}
function Lf(e) {
	return Rf(e, 0);
}
function Rf(e, t) {
	if (t < 0) return;
	let n = 0;
	for (let r of e) {
		if (n === t) return r;
		n++;
	}
}
function zf(e, t, n) {
	if (t.parentKey === n.parentKey) return t.index - n.index;
	let r = [...$(e, t), t], i = [...$(e, n), n], a = r.slice(0, i.length).findIndex((e, t) => e !== i[t]);
	return a === -1 ? r.findIndex((e) => e === n) >= 0 ? 1 : (i.findIndex((e) => e === t), -1) : (t = r[a], n = i[a], t.index - n.index);
}
function $(e, t) {
	let n = [], r = t;
	for (; r?.parentKey != null;) r = e.getItem(r.parentKey), r && n.unshift(r);
	return n;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/getItemCount.mjs
var Bf = /* @__PURE__ */ new WeakMap();
function Vf(e) {
	let t = Bf.get(e);
	if (t != null) return t;
	let n = 0, r = (t) => {
		for (let i of t) i.type === "section" ? r(If(i, e)) : i.type === "item" && n++;
	};
	return r(e), Bf.set(e, n), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuItem.mjs
function Hf(e, t, n) {
	let { id: r, key: i, closeOnSelect: a, shouldCloseOnSelect: o, isVirtualized: s, "aria-haspopup": c, onPressStart: l, onPressUp: u, onPress: d, onPressChange: f, onPressEnd: p, onClick: m, onHoverStart: h, onHoverChange: g, onHoverEnd: _, onKeyDown: v, onKeyUp: y, onFocus: b, onFocusChange: x, onBlur: S, selectionManager: C = t.selectionManager } = e, w = !!c, T = w && e["aria-expanded"] === "true", E = e.isDisabled ?? C.isDisabled(i), D = e.isSelected ?? C.isSelected(i), O = ff.get(t), k = t.collection.getItem(i), ee = e.onClose || O.onClose, A = Wn(), te = () => {
		if (!w && (k?.props?.onAction ? k.props.onAction() : e.onAction && e.onAction(i), O.onAction)) {
			let e = O.onAction;
			e(i, k?.value);
		}
	}, j = "menuitem";
	w || (C.selectionMode === "single" ? j = "menuitemradio" : C.selectionMode === "multiple" && (j = "menuitemcheckbox"));
	let M = Be(), ne = Be(), re = Be(), N = {
		id: r,
		"aria-disabled": E || void 0,
		role: j,
		"aria-label": e["aria-label"],
		"aria-labelledby": M,
		"aria-describedby": [
			e["aria-describedby"],
			ne,
			re
		].filter(Boolean).join(" ") || void 0,
		"aria-controls": e["aria-controls"],
		"aria-haspopup": c,
		"aria-expanded": e["aria-expanded"]
	};
	if (C.selectionMode !== "none" && !w && (N["aria-checked"] = D), s) {
		let e = Number(k?.index);
		N["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1, N["aria-setsize"] = Vf(t.collection);
	}
	let ie = (0, P.useRef)(!1), ae = (e) => {
		f?.(e), ie.current = e;
	}, oe = (0, P.useRef)(null), se = (e) => {
		e.pointerType !== "keyboard" && (oe.current = { pointerType: e.pointerType }), e.pointerType === "mouse" && (ie.current || e.target.click()), u?.(e);
	}, ce = (e) => {
		m?.(e), te(), Xn(e, A, k.props.href, k?.props.routerOptions);
		let t = oe.current?.pointerType === "keyboard" ? oe.current?.key === "Enter" || C.selectionMode === "none" || C.isLink(i) : C.selectionMode !== "multiple" || C.isLink(i);
		t = o ?? a ?? t, ee && !w && t && ee(), oe.current = null;
	}, { itemProps: le, isFocused: ue } = Nf({
		id: r,
		selectionManager: C,
		key: i,
		ref: n,
		shouldSelectOnPressUp: !0,
		allowsDifferentPressOrigin: !0,
		linkBehavior: "none",
		shouldUseVirtualFocus: O.shouldUseVirtualFocus
	}), { pressProps: de, isPressed: fe } = hi({
		onPressStart: l,
		onPress: d,
		onPressUp: se,
		onPressChange: ae,
		onPressEnd: p,
		isDisabled: E
	}), { hoverProps: pe } = ji({
		isDisabled: E,
		onHoverStart(e) {
			!mr() && !(T && c) && (C.setFocused(!0), C.setFocusedKey(i)), h?.(e);
		},
		onHoverChange: g,
		onHoverEnd: _
	}), { keyboardProps: F } = Ur({
		shortcuts: {
			" ": (e) => {
				oe.current = {
					pointerType: "keyboard",
					key: " "
				}, K(e).click(), gr("keyboard");
			},
			Enter: (e) => {
				oe.current = {
					pointerType: "keyboard",
					key: "Enter"
				};
				let t = K(e);
				if (t.tagName !== "A") t.click(), gr("keyboard");
				else return gr("keyboard"), {
					shouldPreventDefault: !1,
					shouldContinuePropagation: !1
				};
			}
		},
		onKeyDown: v,
		onKeyUp: y
	}), { focusableProps: I } = Jr({
		onBlur: S,
		onFocus: b,
		onFocusChange: x
	}, n), me = H(k?.props);
	delete me.id;
	let he = Yn(k?.props);
	return {
		menuItemProps: {
			...N,
			...z(me, he, w ? {
				onFocus: le.onFocus,
				"data-collection": le["data-collection"],
				"data-key": le["data-key"]
			} : le, de, pe, F, I, O.shouldUseVirtualFocus || w ? { onMouseDown: (e) => e.preventDefault() } : void 0, E ? void 0 : { onClick: ce }),
			tabIndex: le.tabIndex != null && T && !O.shouldUseVirtualFocus ? -1 : le.tabIndex
		},
		labelProps: { id: M },
		descriptionProps: { id: ne },
		keyboardShortcutProps: { id: re },
		isFocused: ue,
		isFocusVisible: ue && C.isFocused && mr() && !T,
		isSelected: D,
		isPressed: fe,
		isDisabled: E
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuSection.mjs
function Uf(e) {
	let { heading: t, "aria-label": n } = e, r = Re();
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
function Wf(e) {
	let t = P.version.split(".");
	return parseInt(t[0], 10) >= 19 ? e : e ? "true" : void 0;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLoadMoreSentinel.mjs
function Gf(e, t) {
	let { collection: n, onLoadMore: r, scrollOffset: i = 1, direction: a = "end" } = e, o = (0, P.useRef)(null), s = ai((e) => {
		for (let t of e) t.isIntersecting && r && r();
	});
	R(() => {
		if (t.current) {
			let e = 100 * i, n = a === "start" ? `${e}% 0px 0px 0px` : `0px ${e}% ${e}% ${e}%`;
			o.current = new IntersectionObserver(s, {
				root: Gl(t?.current),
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
var Kf = class e extends Set {
	constructor(t, n, r) {
		super(t), t instanceof e ? (this.anchorKey = n ?? t.anchorKey, this.currentKey = r ?? t.currentKey) : (this.anchorKey = n ?? null, this.currentKey = r ?? null);
	}
}, qf = class e {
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
			(!e || n && zf(this.collection, n, e) < 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get lastSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && zf(this.collection, n, e) > 0) && (e = n);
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
		if (this.state.selectedKeys === "all") n = new Kf([t], t, t);
		else {
			let e = this.state.selectedKeys, r = e.anchorKey ?? t;
			n = new Kf(e, r, t);
			for (let i of this.getKeyRange(r, e.currentKey ?? t)) n.delete(i);
			for (let e of this.getKeyRange(t, r)) this.canSelectItem(e) && n.add(e);
		}
		this.state.setSelectedKeys(n);
	}
	getKeyRange(e, t) {
		let n = this.collection.getItem(e), r = this.collection.getItem(t);
		return n && r ? zf(this.collection, n, r) <= 0 ? this.getKeyRangeInternal(e, t) : this.getKeyRangeInternal(t, e) : [];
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
		let n = new Kf(this.state.selectedKeys === "all" ? this.getSelectAllKeys() : this.state.selectedKeys);
		n.has(t) ? n.delete(t) : this.canSelectItem(t) && (n.add(t), n.anchorKey = t, n.currentKey = t), !(this.disallowEmptySelection && n.size === 0) && this.state.setSelectedKeys(n);
	}
	replaceSelection(e) {
		if (this.selectionMode === "none") return;
		let t = this.getKey(e);
		if (t == null) return;
		let n = this.canSelectItem(t) ? new Kf([t], t, t) : new Kf();
		this.state.setSelectedKeys(n);
	}
	setSelectedKeys(e) {
		if (this.selectionMode === "none") return;
		let t = new Kf();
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
					i?.type === "item" && t.push(r), i?.hasChildNodes && (this.allowsCellSelection || i.type !== "item") && n(Lf(If(i, e))?.key ?? null);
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
		!this.disallowEmptySelection && (this.state.selectedKeys === "all" || this.state.selectedKeys.size > 0) && this.state.setSelectedKeys(new Kf());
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
}, Jf = class {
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
}, Yf = class {
	build(e, t) {
		return this.context = t, Xf(() => this.iterateCollection(e));
	}
	*iterateCollection(e) {
		let { children: t, items: n } = e;
		if (P.isValidElement(t) && t.type === P.Fragment) yield* this.iterateCollection({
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
			P.Children.forEach(t, (t) => {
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
		if (P.isValidElement(e.element) && e.element.type === P.Fragment) {
			let i = [];
			P.Children.forEach(e.element.props.children, (e) => {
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
		if (P.isValidElement(i)) {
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
					wrapper: Zf(e.wrapper, a.wrapper)
				}, this.getChildState(t, a), n ? `${n}${i.key}` : i.key, r)];
				for (let t of u) {
					if (t.value = a.value ?? e.value ?? null, t.value && this.cache.set(t.value, t), e.type && t.type !== e.type) throw Error(`Unsupported type <${Qf(t.type)}> in <${Qf(r?.type ?? "unknown parent type")}>. Only <${Qf(e.type)}> is supported.`);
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
			childNodes: Xf(function* () {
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
function Xf(e) {
	let t = [], n = null;
	return { *[Symbol.iterator]() {
		for (let e of t) yield e;
		n ||= e();
		for (let e of n) t.push(e), yield e;
	} };
}
function Zf(e, t) {
	if (e && t) return (n) => e(t(n));
	if (e) return e;
	if (t) return t;
}
function Qf(e) {
	return e[0].toUpperCase() + e.slice(1);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/useCollection.mjs
function $f(e, t, n) {
	let r = (0, P.useMemo)(() => new Yf(), []), { children: i, items: a, collection: o } = e;
	return (0, P.useMemo)(() => o || t(r.build({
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
function ep(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function tp(e) {
	let { selectionMode: t = "none", disallowEmptySelection: n = !1, allowDuplicateSelectionEvents: r, selectionBehavior: i = "toggle", disabledBehavior: a = "all" } = e, o = (0, P.useRef)(!1), [, s] = (0, P.useState)(!1), c = (0, P.useRef)(null), l = (0, P.useRef)(null), [, u] = (0, P.useState)(null), [d, f] = yc((0, P.useMemo)(() => np(e.selectedKeys), [e.selectedKeys]), (0, P.useMemo)(() => np(e.defaultSelectedKeys, new Kf()), [e.defaultSelectedKeys]), e.onSelectionChange), p = (0, P.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), [m, h] = (0, P.useState)(i);
	i === "replace" && m === "toggle" && typeof d == "object" && d.size === 0 && h("replace");
	let g = (0, P.useRef)(i);
	return (0, P.useEffect)(() => {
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
			(r || !ep(e, d)) && f(e);
		},
		disabledKeys: p,
		disabledBehavior: a
	};
}
function np(e, t) {
	return e ? e === "all" ? "all" : new Kf(e) : t;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/tree/useTreeState.mjs
function rp(e) {
	let { onExpandedChange: t } = e, [n, r] = yc(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : /* @__PURE__ */ new Set(), t), i = tp(e), a = (0, P.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), o = $f(e, (0, P.useCallback)((e) => new Jf(e, { expandedKeys: n }), [n]), null);
	return (0, P.useEffect)(() => {
		i.focusedKey != null && !o.getItem(i.focusedKey) && i.setFocusedKey(null);
	}, [o, i.focusedKey]), {
		collection: o,
		expandedKeys: n,
		disabledKeys: a,
		toggleKey: (e) => {
			r(ip(n, e));
		},
		setExpandedKeys: r,
		selectionManager: new qf(o, i)
	};
}
function ip(e, t) {
	let n = new Set(e);
	return n.has(t) ? n.delete(t) : n.add(t), n;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Menu.mjs
var ap = /*#__PURE__*/ (0, P.createContext)(null), op = /*#__PURE__*/ (0, P.createContext)(null), sp = /*#__PURE__*/ (0, P.createContext)(null), cp = /*#__PURE__*/ (0, P.createContext)(null);
function lp(e) {
	let t = dd(e), n = (0, P.useRef)(null), { menuTriggerProps: r, menuProps: i } = df({
		...e,
		type: "menu"
	}, t, n), a = (0, P.useRef)(null);
	return it() ? null : /*#__PURE__*/ P.createElement(qe, { values: [
		[ap, {
			...i,
			ref: a
		}],
		[pd, t],
		[sp, t],
		[sd, {
			trigger: "MenuTrigger",
			triggerRef: n,
			scrollRef: a,
			placement: "bottom start",
			"aria-labelledby": i["aria-labelledby"],
			offset: e.trigger === "contextMenu" ? 0 : void 0
		}]
	] }, /*#__PURE__*/ P.createElement(Xu, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var up = /*#__PURE__*/ (0, P.createContext)(null);
(class extends is {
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
var dp = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	return [e, t] = Xe(e, t, ap), /*#__PURE__*/ P.createElement(ys, { content: /*#__PURE__*/ P.createElement(As, e) }, (n) => /*#__PURE__*/ P.createElement(fp, {
		props: e,
		collection: n,
		menuRef: t
	}));
});
function fp({ props: e, collection: t, menuRef: n }) {
	[e, n] = Xe(e, n, bc);
	let { filter: r, ...i } = e, a = (0, P.useMemo)(() => r ? t.filter(r) : t, [t, r]), o = rp({
		...e,
		collection: a,
		children: void 0
	}), s = (0, P.useContext)(sp), { isVirtualized: c, CollectionRoot: l } = (0, P.useContext)(Is), { menuProps: u } = Mf({
		...e,
		isVirtualized: c,
		onClose: e.onClose || s?.close
	}, o, n), d = B({
		...e,
		children: void 0,
		defaultClassName: "react-aria-Menu",
		values: { isEmpty: o.collection.size === 0 }
	}), f = null;
	o.collection.size === 0 && e.renderEmptyState && (f = /*#__PURE__*/ P.createElement("div", {
		role: "menuitem",
		style: { display: "contents" }
	}, e.renderEmptyState()));
	let p = H(e, { global: !0 });
	return /*#__PURE__*/ P.createElement(ml, null, /*#__PURE__*/ P.createElement(V.div, {
		...z(p, d, u),
		ref: n,
		slot: e.slot || void 0,
		"data-empty": o.collection.size === 0 || void 0,
		onScroll: e.onScroll
	}, /*#__PURE__*/ P.createElement(qe, { values: [
		[op, o],
		[bd, { elementType: "div" }],
		[Ms, {
			name: "MenuSection",
			render: mp
		}],
		[up, {
			parentMenuRef: n,
			shouldUseVirtualFocus: i?.shouldUseVirtualFocus
		}],
		[hp, { shouldCloseOnSelect: e.shouldCloseOnSelect }],
		[bc, null],
		[xc, null],
		[cp, o.selectionManager],
		[sp, s ?? dd({})]
	] }, /*#__PURE__*/ P.createElement(hd, null, /*#__PURE__*/ P.createElement(l, {
		collection: o.collection,
		persistedKeys: Ls(o.selectionManager.focusedKey),
		scrollRef: n
	}))), f));
}
var pp = class extends qf {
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
function mp(e, t, n, r = "react-aria-MenuSection") {
	let i = (0, P.useContext)(op), { CollectionBranch: a } = (0, P.useContext)(Is), [o, s] = Ze(), { headingProps: c, groupProps: l } = Uf({
		heading: s,
		"aria-label": n.props["aria-label"] ?? void 0
	}), u = B({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		className: n.props?.className,
		style: n.props?.style,
		values: void 0
	}), d = (0, P.useContext)(cp), f = tp(e), p = e.selectionMode == null ? d : new pp(d, f), m = Ye(hp)?.shouldCloseOnSelect, h = H(e, { global: !0 });
	return delete h.id, /*#__PURE__*/ P.createElement(V.section, {
		...z(h, u, l),
		ref: t
	}, /*#__PURE__*/ P.createElement(qe, { values: [
		[Sc, {
			...c,
			ref: o
		}],
		[cp, p],
		[hp, { shouldCloseOnSelect: e.shouldCloseOnSelect ?? m }]
	] }, /*#__PURE__*/ P.createElement(a, {
		collection: i.collection,
		parent: n
	})));
}
var hp = /*#__PURE__*/ (0, P.createContext)(null), gp = /*#__PURE__*/ Ds(ss, function(e, t, n) {
	[e, t] = Xe(e, t, hp);
	let r = Ye(hp)?.id, i = (0, P.useContext)(op), a = Ge(t), o = (0, P.useContext)(cp), { isVirtualized: s } = (0, P.useContext)(Is), { menuItemProps: c, labelProps: l, descriptionProps: u, keyboardShortcutProps: d, ...f } = Hf({
		...e,
		id: r,
		key: n.key,
		selectionManager: o,
		isVirtualized: s
	}, i, a), { hoverProps: p, isHovered: m } = ji({ isDisabled: f.isDisabled }), h = B({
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
	}), g = e.href ? V.a : V.div, _ = H(e, { global: !0 });
	return delete _.id, delete _.onClick, /*#__PURE__*/ P.createElement(g, {
		...z(_, h, c, p),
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
	}, /*#__PURE__*/ P.createElement(qe, { values: [
		[Ii, { slots: {
			[Ke]: l,
			label: l,
			description: u
		} }],
		[Cc, d],
		[_d, { isSelected: f.isSelected }]
	] }, h.children));
});
Ds(os, function(e, t, n) {
	let r = (0, P.useContext)(op), { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e, c = (0, P.useRef)(null);
	Gf((0, P.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: c,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]), c);
	let l = B({
		...s,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-MenuLoadingIndicator",
		values: void 0
	});
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement("div", {
		style: {
			position: "relative",
			width: 0,
			height: 0
		},
		inert: Wf(!0)
	}, /*#__PURE__*/ P.createElement("div", {
		"data-testid": "loadMoreSentinel",
		ref: c,
		style: {
			position: "absolute",
			height: 1,
			width: 1
		}
	})), i && l.children && /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(V.div, {
		...z(H(e, { global: !0 }), { tabIndex: -1 }),
		...l,
		role: "menuitem",
		ref: t
	}, l.children)));
});
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/DragAndDrop.mjs
var _p = /*#__PURE__*/ (0, P.createContext)({}), vp = /*#__PURE__*/ (0, P.createContext)(null), yp = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	let { render: n } = (0, P.useContext)(vp);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, n(e, t));
});
function bp(e, t) {
	let n = e?.renderDropIndicator, r = e?.isVirtualDragging?.(), i = (0, P.useCallback)((e) => {
		if (r || t?.isDropTarget(e)) return n ? n(e) : /*#__PURE__*/ P.createElement(yp, { target: e });
	}, [
		t?.target,
		r,
		n
	]);
	return e?.useDropIndicator ? i : void 0;
}
function xp(e, t, n) {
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
	return (0, P.useMemo)(() => new Set([r, i].filter((e) => e != null)), [r, i]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/utils.mjs
var Sp = /* @__PURE__ */ new WeakMap();
function Cp(e) {
	return typeof e == "string" ? e.replace(/\s*/g, "") : "" + e;
}
function wp(e, t) {
	let n = Sp.get(e);
	if (!n) throw Error("Unknown list");
	return `${n.id}-option-${Cp(t)}`;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useListBox.mjs
function Tp(e, t, n) {
	let r = H(e, { labelable: !0 }), i = e.selectionBehavior || "toggle", a = e.orientation || "vertical", o = e.linkBehavior || (i === "replace" ? "action" : "override");
	i === "toggle" && o === "action" && (o = "override");
	let { listProps: s } = jf({
		...e,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		linkBehavior: o
	}), { focusWithinProps: c } = wi({
		onFocusWithin: e.onFocus,
		onBlurWithin: e.onBlur,
		onFocusWithinChange: e.onFocusChange
	}), l = Re(e.id);
	Sp.set(t, {
		id: l,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp,
		shouldFocusOnHover: e.shouldFocusOnHover,
		isVirtualized: e.isVirtualized,
		onAction: e.onAction,
		linkBehavior: o,
		UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior
	});
	let { labelProps: u, fieldProps: d } = mt({
		...e,
		id: l,
		labelElementType: "span"
	});
	return {
		labelProps: u,
		listBoxProps: z(r, c, t.selectionManager.selectionMode === "multiple" ? { "aria-multiselectable": "true" } : {}, {
			role: "listbox",
			"aria-orientation": a,
			...z(d, s)
		})
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useOption.mjs
function Ep(e, t, n) {
	let { key: r } = e, i = Sp.get(t), a = e.isDisabled ?? t.selectionManager.isDisabled(r), o = e.isSelected ?? t.selectionManager.isSelected(r), s = e.shouldSelectOnPressUp ?? i?.shouldSelectOnPressUp, c = e.shouldFocusOnHover ?? i?.shouldFocusOnHover, l = e.shouldUseVirtualFocus ?? i?.shouldUseVirtualFocus, u = e.isVirtualized ?? i?.isVirtualized, d = Be(), f = Be(), p = {
		role: "option",
		"aria-disabled": a || void 0,
		"aria-selected": t.selectionManager.selectionMode === "none" ? void 0 : o,
		"aria-label": e["aria-label"],
		"aria-labelledby": d,
		"aria-describedby": f
	}, m = t.collection.getItem(r);
	if (u) {
		let e = Number(m?.index);
		p["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1, p["aria-setsize"] = Vf(t.collection);
	}
	let h = i?.onAction ? () => i?.onAction?.(r) : void 0, g = wp(t, r), { itemProps: _, isPressed: v, isFocused: y, hasAction: b, allowsSelection: x } = Nf({
		selectionManager: t.selectionManager,
		key: r,
		ref: n,
		shouldSelectOnPressUp: s,
		allowsDifferentPressOrigin: s && c,
		isVirtualized: u,
		shouldUseVirtualFocus: l,
		isDisabled: a,
		onAction: h || m?.props?.onAction ? be(m?.props?.onAction, h) : void 0,
		linkBehavior: i?.linkBehavior,
		UNSTABLE_itemBehavior: i?.UNSTABLE_itemBehavior,
		id: g
	}), { hoverProps: S } = ji({
		isDisabled: a || !c,
		onHoverStart() {
			mr() || (t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(r));
		}
	}), C = H(m?.props);
	delete C.id;
	let w = Yn(m?.props);
	return {
		optionProps: {
			...p,
			...z(C, _, S, w),
			id: g
		},
		labelProps: { id: d },
		descriptionProps: { id: f },
		isFocused: y,
		isFocusVisible: y && t.selectionManager.isFocused && mr(),
		isSelected: o,
		isDisabled: a,
		isPressed: v,
		allowsSelection: x,
		hasAction: b
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useListBoxSection.mjs
function Dp(e) {
	let { heading: t, "aria-label": n } = e, r = Re();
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
var Op = class {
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
function kp(e) {
	let { filter: t, layoutDelegate: n } = e, r = tp(e), i = (0, P.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), a = $f(e, (0, P.useCallback)((e) => t ? new Op(t(e)) : new Op(e), [t]), (0, P.useMemo)(() => ({ suppressTextValueWarning: e.suppressTextValueWarning }), [e.suppressTextValueWarning])), o = (0, P.useMemo)(() => new qf(a, r, { layoutDelegate: n }), [
		a,
		r,
		n
	]);
	return jp(a, o), {
		collection: a,
		disabledKeys: i,
		selectionManager: o
	};
}
function Ap(e, t) {
	let n = (0, P.useMemo)(() => t ? e.collection.filter(t) : e.collection, [e.collection, t]), r = e.selectionManager.withCollection(n);
	return jp(n, r), {
		collection: n,
		selectionManager: r,
		disabledKeys: e.disabledKeys
	};
}
function jp(e, t) {
	let n = (0, P.useRef)(null);
	(0, P.useEffect)(() => {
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
var Mp = /*#__PURE__*/ (0, P.createContext)(null), Np = /*#__PURE__*/ (0, P.createContext)(null), Pp = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, Mp);
	let n = (0, P.useContext)(Np);
	return n ? /*#__PURE__*/ P.createElement(Ip, {
		state: n,
		props: e,
		listBoxRef: t
	}) : /*#__PURE__*/ P.createElement(ys, { content: /*#__PURE__*/ P.createElement(As, e) }, (n) => /*#__PURE__*/ P.createElement(Fp, {
		props: e,
		listBoxRef: t,
		collection: n
	}));
});
function Fp({ props: e, listBoxRef: t, collection: n }) {
	e = {
		...e,
		collection: n,
		children: null,
		items: null
	};
	let { layoutDelegate: r } = (0, P.useContext)(Is), i = kp({
		...e,
		layoutDelegate: r
	});
	return /*#__PURE__*/ P.createElement(Ip, {
		state: i,
		props: e,
		listBoxRef: t
	});
}
function Ip({ state: e, props: t, listBoxRef: n }) {
	[t, n] = Xe(t, n, bc);
	let { dragAndDropHooks: r, layout: i = "stack", orientation: a = "vertical", filter: o } = t, s = Ap(e, o), { collection: c, selectionManager: l } = s, u = !!r?.useDraggableCollectionState, d = !!r?.useDroppableCollectionState, { direction: f } = Tt(), { disabledBehavior: p, disabledKeys: m } = l, h = Af({
		usage: "search",
		sensitivity: "base"
	}), { isVirtualized: g, layoutDelegate: _, dropTargetDelegate: v, CollectionRoot: y } = (0, P.useContext)(Is), b = (0, P.useMemo)(() => t.keyboardDelegate || new Of({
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
	]), { listBoxProps: x } = Tp({
		...t,
		shouldSelectOnPressUp: u || t.shouldSelectOnPressUp,
		keyboardDelegate: b,
		isVirtualized: g
	}, s, n);
	(0, P.useRef)(u), (0, P.useRef)(d), (0, P.useEffect)(() => {}, [u, d]);
	let S, C, w, T = !1, E = null, D = (0, P.useRef)(null);
	if (u && r) {
		S = r.useDraggableCollectionState({
			collection: c,
			selectionManager: l,
			preview: r.renderDragPreview ? D : void 0
		}), r.useDraggableCollection({}, S, n);
		let e = r.DragPreview;
		E = r.renderDragPreview ? /*#__PURE__*/ P.createElement(e, { ref: D }, r.renderDragPreview) : null;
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
	let { focusProps: O, isFocused: k, isFocusVisible: ee } = Ti(), A = s.collection.size === 0, te = {
		isDropTarget: T,
		isEmpty: A,
		isFocused: k,
		isFocusVisible: ee,
		layout: t.layout || "stack",
		orientation: a,
		state: s
	}, j = B({
		...t,
		children: void 0,
		defaultClassName: "react-aria-ListBox",
		values: te
	}), M = null;
	A && t.renderEmptyState && (M = /*#__PURE__*/ P.createElement("div", {
		role: "option",
		style: { display: "contents" }
	}, t.renderEmptyState(te)));
	let ne = H(t, { global: !0 });
	return /*#__PURE__*/ P.createElement(ml, null, /*#__PURE__*/ P.createElement(V.div, {
		...z(ne, j, x, O, w?.collectionProps),
		ref: n,
		slot: t.slot || void 0,
		onScroll: t.onScroll,
		"data-drop-target": T || void 0,
		"data-empty": A || void 0,
		"data-focused": k || void 0,
		"data-focus-visible": ee || void 0,
		"data-layout": t.layout || "stack",
		"data-orientation": a
	}, /*#__PURE__*/ P.createElement(qe, { values: [
		[Mp, t],
		[Np, s],
		[_p, {
			dragAndDropHooks: r,
			dragState: S,
			dropState: C
		}],
		[bd, { elementType: "div" }],
		[vp, { render: zp }],
		[Ms, {
			name: "ListBoxSection",
			render: Lp
		}]
	] }, /*#__PURE__*/ P.createElement(hd, null, /*#__PURE__*/ P.createElement(y, {
		collection: c,
		scrollRef: n,
		persistedKeys: xp(l, r, C),
		renderDropIndicator: bp(r, C)
	}))), M, E));
}
function Lp(e, t, n, r = "react-aria-ListBoxSection") {
	let i = (0, P.useContext)(Np), { dragAndDropHooks: a, dropState: o } = (0, P.useContext)(_p), { CollectionBranch: s } = (0, P.useContext)(Is), [c, l] = Ze(), { headingProps: u, groupProps: d } = Dp({
		heading: l,
		"aria-label": e["aria-label"] ?? void 0
	}), f = B({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		values: void 0
	}), p = H(e, { global: !0 });
	return delete p.id, /*#__PURE__*/ P.createElement(V.section, {
		...z(p, f, d),
		ref: t
	}, /*#__PURE__*/ P.createElement(Sc.Provider, { value: {
		...u,
		ref: c
	} }, /*#__PURE__*/ P.createElement(s, {
		collection: i.collection,
		parent: n,
		renderDropIndicator: bp(a, o)
	})));
}
var Rp = /*#__PURE__*/ Ds(ss, function(e, t, n) {
	let r = Ge(t), i = (0, P.useContext)(Np), { dragAndDropHooks: a, dragState: o, dropState: s } = (0, P.useContext)(_p), c = o && !(o.isDisabled || o.selectionManager.isDisabled(n.key)), { optionProps: l, labelProps: u, descriptionProps: d, ...f } = Ep({
		key: n.key,
		"aria-label": e?.["aria-label"]
	}, i, r), { hoverProps: p, isHovered: m } = ji({
		isDisabled: !f.allowsSelection && !f.hasAction && !c,
		onHoverStart: n.props.onHoverStart,
		onHoverChange: n.props.onHoverChange,
		onHoverEnd: n.props.onHoverEnd
	}), { keyboardProps: h } = Ur(e), { focusProps: g } = kr(e), _ = null;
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
	let y = o && o.isDragging(n.key), b = B({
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
	(0, P.useEffect)(() => {
		n.textValue;
	}, [n.textValue]);
	let x = e.href ? V.a : V.div, S = H(e, { global: !0 });
	return delete S.id, delete S.onClick, e.href && l.tabIndex == null && (l.tabIndex = -1), /*#__PURE__*/ P.createElement(x, {
		...z(S, b, l, p, h, g, _?.dragProps, v?.dropProps),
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
	}, /*#__PURE__*/ P.createElement(qe, { values: [[Ii, { slots: {
		[Ke]: u,
		label: u,
		description: d
	} }], [_d, { isSelected: f.isSelected }]] }, b.children));
});
function zp(e, t) {
	t = Ge(t);
	let { dragAndDropHooks: n, dropState: r } = (0, P.useContext)(_p), { dropIndicatorProps: i, isHidden: a, isDropTarget: o } = n.useDropIndicator(e, r, t);
	return a ? null : /*#__PURE__*/ P.createElement(Vp, {
		...e,
		dropIndicatorProps: i,
		isDropTarget: o,
		ref: t
	});
}
function Bp(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, ...i } = e, a = B({
		...i,
		defaultClassName: "react-aria-DropIndicator",
		values: { isDropTarget: r }
	});
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(V.div, {
		...n,
		...a,
		role: "option",
		ref: t,
		"data-drop-target": r || void 0
	}));
}
var Vp = /*#__PURE__*/ (0, P.forwardRef)(Bp);
Ds(os, function(e, t, n) {
	let r = (0, P.useContext)(Np), { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e, c = (0, P.useRef)(null);
	Gf((0, P.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: c,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]), c);
	let l = B({
		...s,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-ListBoxLoadingIndicator",
		values: void 0
	});
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement("div", {
		style: {
			position: "relative",
			width: 0,
			height: 0
		},
		inert: Wf(!0)
	}, /*#__PURE__*/ P.createElement("div", {
		"data-testid": "loadMoreSentinel",
		ref: c,
		style: {
			position: "absolute",
			height: 1,
			width: 1
		}
	})), i && l.children && /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(V.div, {
		...z(H(e, { global: !0 }), { tabIndex: -1 }),
		...l,
		role: "option",
		ref: t
	}, l.children)));
});
// ../ui/lib/ListBox.js
function Hp(e) {
	return (0, Y.jsx)(Pp, {
		...e,
		className: J(e.className, "max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0")
	});
}
var Up = [
	"group flex cursor-default items-center gap-3 rounded-(--option-radius) px-(--option-padding-x) py-(--option-padding-y) font-(family-name:--typeface-body) text-control outline-0 select-none forced-color-adjust-none",
	"data-focused:not-data-pressed:bg-bleed/8 forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText] data-pressed:bg-bleed/12",
	"data-disabled:text-muted"
], Wp = No({ base: [...Up, "text-(color:--option-text,var(--color-ink))"] });
function Gp(e) {
	return P.Children.map(e, (e) => typeof e == "string" || typeof e == "number" ? (0, Y.jsx)("span", {
		className: "min-w-0 truncate",
		children: e
	}) : e);
}
function Kp(e) {
	let t = e.textValue ?? (typeof e.children == "string" ? e.children : void 0);
	return (0, Y.jsx)(Rp, {
		...e,
		textValue: t,
		className: Je(e.className, (e) => Wp({ className: e })),
		children: Je(e.children, (e, { isSelected: t }) => (0, Y.jsxs)(Y.Fragment, { children: [(0, Y.jsx)("span", {
			className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight)",
			children: Gp(e)
		}), t && (0, Y.jsx)($o, {})] }))
	});
}
No({ base: "not-first:mt-1.5 not-first:border-t not-first:border-bleed/8 not-first:pt-1.5" });
// ../ui/lib/Popover.js
var qp = No({ base: ["rounded-(--popover-radius) bg-(--popover-fill,var(--color-overlay)) [--bleed:var(--overlay-bleed)] text-(color:--popover-text,var(--color-ink)) shadow-overlay [--shadow-overlay-color:var(--popover-shadow)] outline-0", "data-entering:animate-enter motion-reduce:data-entering:animate-fade-in data-exiting:animate-exit motion-reduce:data-exiting:animate-fade-out"] });
function Jp({ showArrow: e = !1, children: t, ...n }) {
	return (0, Y.jsxs)(ld, {
		offset: e ? 12 : 8,
		...n,
		className: Je(n.className, (e) => qp({ className: e })),
		children: [e && (0, Y.jsx)(Ec, {
			className: "group",
			children: (0, Y.jsx)("svg", {
				"aria-hidden": "true",
				width: 14,
				height: 8,
				viewBox: "0 0 14 8",
				className: "block fill-(--popover-fill,var(--color-overlay)) drop-shadow-[0_1px_0_var(--edge)] group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90",
				children: (0, Y.jsx)("path", { d: "M0 0 7 7 14 0Z" })
			})
		}), t]
	});
}
// ../ui/lib/Menu.js
var Yp = (0, P.createContext)(!1);
function Xp({ placement: e, ...t }) {
	let n = (0, P.useContext)(Yp);
	return (0, Y.jsx)(Jp, {
		placement: e,
		offset: n ? -2 : void 0,
		crossOffset: n ? -4 : void 0,
		className: "min-w-52",
		children: (0, Y.jsx)(dp, {
			...t,
			className: J(t.className, "max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0")
		})
	});
}
var Zp = No({
	base: Up,
	variants: { variant: {
		default: "text-(color:--option-text,var(--color-ink))",
		danger: "text-danger"
	} },
	defaultVariants: { variant: "default" }
});
function Qp({ variant: e, ...t }) {
	let n = t.textValue ?? (typeof t.children == "string" ? t.children : void 0);
	return (0, Y.jsx)(gp, {
		...t,
		textValue: n,
		className: Je(t.className, (t) => Zp({
			variant: e,
			className: t
		})),
		children: Je(t.children, (e, { selectionMode: t, isSelected: n, hasSubmenu: r }) => (0, Y.jsxs)(Y.Fragment, { children: [
			(0, Y.jsx)("span", {
				className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight) [&>kbd]:ms-auto [&>kbd]:shrink-0",
				children: Gp(e)
			}),
			t !== "none" && n && (0, Y.jsx)($o, {}),
			r && (0, Y.jsx)(rs, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })
		] }))
	});
}
function $p(e) {
	return (0, Y.jsx)(xd, {
		...e,
		className: ["mx-3 my-1.5 border-b border-bleed/8", e.className].filter(Boolean).join(" ")
	});
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/form/useFormValidationState.mjs
var em = {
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
}, tm = {
	...em,
	customError: !0,
	valid: !1
}, nm = {
	isInvalid: !1,
	validationDetails: em,
	validationErrors: []
}, rm = (0, P.createContext)({}), im = "__reactAriaFormValidationState";
function am(e) {
	if (e.__reactAriaFormValidationState) {
		let { realtimeValidation: t, displayValidation: n, updateValidation: r, resetValidation: i, commitValidation: a } = e[im];
		return {
			realtimeValidation: t,
			displayValidation: n,
			updateValidation: r,
			resetValidation: i,
			commitValidation: a
		};
	}
	return om(e);
}
function om(e) {
	let { isInvalid: t, validationState: n, name: r, value: i, builtinValidation: a, validate: o, validationBehavior: s = "aria" } = e;
	n && (t ||= n === "invalid");
	let c = t === void 0 ? null : {
		isInvalid: t,
		validationErrors: [],
		validationDetails: tm
	}, l = (0, P.useMemo)(() => !o || i == null ? null : lm(cm(o, i)), [o, i]);
	a?.validationDetails.valid && (a = void 0);
	let u = (0, P.useContext)(rm), d = (0, P.useMemo)(() => r ? Array.isArray(r) ? r.flatMap((e) => sm(u[e])) : sm(u[r]) : [], [u, r]), [f, p] = (0, P.useState)(u), [m, h] = (0, P.useState)(!1);
	u !== f && (p(u), h(!1));
	let g = (0, P.useMemo)(() => lm(m ? [] : d), [m, d]), _ = (0, P.useRef)(nm), [v, y] = (0, P.useState)(nm), b = (0, P.useRef)(nm), x = () => {
		if (!S) return;
		C(!1);
		let e = l || a || _.current;
		um(e, b.current) || (b.current = e, y(e));
	}, [S, C] = (0, P.useState)(!1);
	return (0, P.useEffect)(x), {
		realtimeValidation: c || g || l || a || nm,
		displayValidation: s === "native" ? c || g || v : c || g || l || a || v,
		updateValidation(e) {
			s === "aria" && !um(v, e) ? y(e) : _.current = e;
		},
		resetValidation() {
			let e = nm;
			um(e, b.current) || (b.current = e, y(e)), s === "native" && C(!1), h(!0);
		},
		commitValidation() {
			s === "native" && C(!0), h(!0);
		}
	};
}
function sm(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function cm(e, t) {
	if (typeof e == "function") {
		let n = e(t);
		if (n && typeof n != "boolean") return sm(n);
	}
	return [];
}
function lm(e) {
	return e.length ? {
		isInvalid: !0,
		validationErrors: e,
		validationDetails: tm
	} : null;
}
function um(e, t) {
	return e === t || !!e && !!t && e.isInvalid === t.isInvalid && e.validationErrors.length === t.validationErrors.length && e.validationErrors.every((e, n) => e === t.validationErrors[n]) && Object.entries(e.validationDetails).every(([e, n]) => t.validationDetails[e] === n);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Form.mjs
var dm = /*#__PURE__*/ (0, P.createContext)(null);
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/label/useField.mjs
function fm(e) {
	let { description: t, errorMessage: n, isInvalid: r, validationState: i } = e, { labelProps: a, fieldProps: o } = mt(e), s = Be([
		!!t,
		!!n,
		r,
		i
	]), c = Be([
		!!t,
		!!n,
		r,
		i
	]);
	return o = z(o, { "aria-describedby": [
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
function pm(e, t, n) {
	let r = ai((e) => {
		n && !e.defaultPrevented && n(t);
	});
	(0, P.useEffect)(() => {
		let t = e?.current?.form;
		return t?.addEventListener("reset", r), () => {
			t?.removeEventListener("reset", r);
		};
	}, [e]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/form/useFormValidation.mjs
function mm(e, t, n) {
	let { validationBehavior: r, focus: i } = e;
	R(() => {
		if (r === "native" && n?.current && "setCustomValidity" in n.current && !n.current.disabled) {
			let e = t.realtimeValidation.isInvalid ? t.realtimeValidation.validationErrors.join(" ") || "Invalid value." : "";
			n.current.setCustomValidity(e), n.current.hasAttribute("title") || (n.current.title = ""), t.realtimeValidation.isInvalid || t.updateValidation(gm(n.current));
		}
	});
	let a = (0, P.useRef)(!1), o = ai(() => {
		a.current || t.resetValidation();
	}), s = ai((e) => {
		t.displayValidation.isInvalid || t.commitValidation();
		let r = n?.current?.form;
		!e.defaultPrevented && n && r && _m(r) === n.current && (i ? i() : n.current?.focus(), gr("keyboard")), e.preventDefault();
	}), c = ai(() => {
		t.commitValidation();
	});
	(0, P.useEffect)(() => {
		let e = n?.current;
		if (!e) return;
		let t = e.form, r = t?.reset;
		return t && (t.reset = () => {
			a.current = !window.event || window.event.type === "message" && K(window.event) instanceof MessagePort, r?.call(t), a.current = !1;
		}), e.addEventListener("invalid", s), e.addEventListener("change", c), t?.addEventListener("reset", o), () => {
			e.removeEventListener("invalid", s), e.removeEventListener("change", c), t?.removeEventListener("reset", o), t && (t.reset = r);
		};
	}, [n, r]);
}
function hm(e) {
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
function gm(e) {
	return {
		isInvalid: !e.validity.valid,
		validationDetails: hm(e),
		validationErrors: e.validationMessage ? [e.validationMessage] : []
	};
}
function _m(e) {
	for (let t = 0; t < e.elements.length; t++) {
		let n = e.elements[t];
		if (n.validity?.valid === !1) return n;
	}
	return null;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useSlot.mjs
function vm(e = !0) {
	let [t, n] = (0, P.useState)(e), r = (0, P.useRef)(!1), i = (0, P.useCallback)((e) => {
		r.current = !0, n(!!e);
	}, []);
	return R(() => {
		r.current || n(!1);
	}, []), [i, t];
}
function ym(e = !0) {
	let t = Re(), [n, r] = vm(e);
	return {
		id: r ? t : void 0,
		ref: n
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/toggle/useToggle.mjs
function bm(e, t, n) {
	let { isDisabled: r = !1, isReadOnly: i = !1, value: a, name: o, form: s, children: c, isRequired: l, validationBehavior: u = "aria", "aria-label": d, "aria-labelledby": f, "aria-describedby": p, onPressStart: m, onPressEnd: h, onPressChange: g, onPress: _, onPressUp: v, onClick: y } = e, b = am({
		...e,
		value: t.isSelected
	}), { isInvalid: x, validationErrors: S, validationDetails: C } = b.displayValidation;
	mm(e, b, n);
	let w = (e) => {
		e.stopPropagation(), t.setSelected(K(e).checked);
	}, { pressProps: T, isPressed: E } = hi({
		onPressStart: m,
		onPressEnd: h,
		onPressChange: g,
		onPress: _,
		onPressUp: v,
		onClick: y,
		isDisabled: r
	}), [D, O] = (0, P.useState)(!1), { pressProps: k } = hi({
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
			let { [im]: i } = e, { commitValidation: a } = i || b;
			a();
		},
		isDisabled: r || i
	}), { focusableProps: ee } = Jr(e, n), A = z(T, ee), te = H(e, { labelable: !0 });
	pm(n, t.defaultSelected, t.setSelected);
	let j = ym(), M = ym();
	return {
		labelProps: z(k, { onClick: (e) => e.preventDefault() }),
		inputProps: z(te, {
			checked: t.isSelected,
			"aria-required": l && u === "aria" || void 0,
			required: l && u === "native",
			"aria-invalid": x || e.validationState === "invalid" || void 0,
			"aria-errormessage": e["aria-errormessage"],
			"aria-controls": e["aria-controls"],
			"aria-readonly": i || void 0,
			"aria-describedby": [
				j.id,
				M.id,
				p
			].filter(Boolean).join(" ") || void 0,
			onChange: w,
			disabled: r,
			...a == null ? {} : { value: a },
			name: o,
			form: s,
			type: "checkbox",
			...A
		}),
		descriptionProps: j,
		errorMessageProps: M,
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
function xm(e = {}) {
	let { isReadOnly: t } = e, [n, r] = yc(e.isSelected, e.defaultSelected || !1, e.onChange), [i] = (0, P.useState)(n);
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
var Sm = No({
	base: "group group/choice flex cursor-default items-start font-(family-name:--typeface-body) text-control text-ink [-webkit-tap-highlight-color:transparent] data-disabled:text-muted forced-colors:data-disabled:text-[GrayText] [:where(&)]:relative",
	variants: {
		placement: {
			start: "gap-2",
			end: "flex-row-reverse justify-between gap-4"
		},
		isInRow: {
			false: "py-1",
			true: ""
		}
	},
	defaultVariants: { placement: "start" }
}), Cm = "group-data-focus-visible/choice:outline-2 group-has-focus-visible/choice:group-not-data-focused/choice:outline-2";
No({
	extend: Po,
	base: [
		"my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-(--checkbox-radius) bg-(--checkbox-fill,var(--color-raised)) text-(color:--checkbox-mark,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--checkbox-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2",
		Cm,
		"group-data-pressed/choice:scale-(--checkbox-press-scale)",
		"group-data-invalid/choice:group-not-data-disabled/choice:text-danger group-data-invalid/choice:group-not-data-disabled/choice:shadow-invalid forced-colors:group-data-invalid/choice:group-not-data-disabled/choice:border-[Mark]",
		"group-data-disabled/choice:bg-bleed/12 group-data-disabled/choice:text-muted group-data-disabled/choice:shadow-none forced-colors:group-data-disabled/choice:border-[GrayText] forced-colors:group-data-disabled/choice:text-[GrayText]"
	]
})();
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Group.mjs
var wm = /*#__PURE__*/ (0, P.createContext)({}), Tm = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, wm);
	let { isDisabled: n, isInvalid: r, isReadOnly: i, onHoverStart: a, onHoverChange: o, onHoverEnd: s, ...c } = e;
	n ??= !!e["aria-disabled"] && e["aria-disabled"] !== "false", r ??= !!e["aria-invalid"] && e["aria-invalid"] !== "false";
	let { hoverProps: l, isHovered: u } = ji({
		onHoverStart: a,
		onHoverChange: o,
		onHoverEnd: s,
		isDisabled: n
	}), { isFocused: d, isFocusVisible: f, focusProps: p } = Ti({ within: !0 }), m = B({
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
	return /*#__PURE__*/ P.createElement(V.div, {
		...z(c, p, l),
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
}), Em = /*#__PURE__*/ (0, P.createContext)({}), Dm = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, Om = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, Em);
	let { hoverProps: n, isHovered: r } = ji({
		...e,
		isDisabled: e.disabled
	}), { isFocused: i, isFocusVisible: a, focusProps: o } = Ti({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), s = !!e["aria-invalid"] && e["aria-invalid"] !== "false", c = B({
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
	return /*#__PURE__*/ P.createElement(V.input, {
		...z(Dm(e), o, n),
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
function km(e, t) {
	let { inputElementType: n = "input", isDisabled: r = !1, isRequired: i = !1, isReadOnly: a = !1, type: o = "text", validationBehavior: s = "aria" } = e, [c, l] = yc(e.value, e.defaultValue || "", e.onChange), { focusableProps: u } = Jr(e, t), d = am({
		...e,
		value: c
	}), { isInvalid: f, validationErrors: p, validationDetails: m } = d.displayValidation, { labelProps: h, fieldProps: g, descriptionProps: _, errorMessageProps: v } = fm({
		...e,
		isInvalid: f,
		errorMessage: e.errorMessage || p
	}), y = H(e, { labelable: !0 }), b = {
		type: o,
		pattern: e.pattern
	}, [x] = (0, P.useState)(c);
	return pm(t, e.defaultValue ?? x, l), mm(e, d, t), {
		labelProps: h,
		inputProps: z(y, n === "input" ? b : void 0, {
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
			onChange: (e) => l(K(e).value),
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
function Am() {
	return typeof window < "u" && window.InputEvent && typeof InputEvent.prototype.getTargetRanges == "function";
}
function jm(e, t, n) {
	let r = ai((e) => {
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
	(0, P.useEffect)(() => {
		if (!Am() || !n.current) return;
		let e = n.current;
		return e.addEventListener("beforeinput", r, !1), () => {
			e.removeEventListener("beforeinput", r, !1);
		};
	}, [n]);
	let i = Am() ? null : (e) => {
		let n = K(e).value.slice(0, K(e).selectionStart) + e.data + K(e).value.slice(K(e).selectionEnd);
		t.validate(n) || e.preventDefault();
	}, { labelProps: a, inputProps: o, descriptionProps: s, errorMessageProps: c, ...l } = km(e, n), u = (0, P.useRef)(null);
	return {
		inputProps: z(o, {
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
function Mm(e, t) {
	let { onScroll: n, isDisabled: r } = e, i = (0, P.useCallback)((e) => {
		e.ctrlKey || (e.preventDefault(), e.stopPropagation(), n && n({
			deltaX: e.deltaX,
			deltaY: e.deltaY
		}));
	}, [n]);
	_c(t, "wheel", r ? void 0 : i);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ar-AE.mjs
var Nm = {};
Nm = { Empty: "فارغ" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/bg-BG.mjs
var Pm = {};
Pm = { Empty: "Изпразни" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/cs-CZ.mjs
var Fm = {};
Fm = { Empty: "Prázdné" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/da-DK.mjs
var Im = {};
Im = { Empty: "Tom" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/de-DE.mjs
var Lm = {};
Lm = { Empty: "Leer" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/el-GR.mjs
var Rm = {};
Rm = { Empty: "Άδειο" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/en-US.mjs
var zm = {};
zm = { Empty: "Empty" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/es-ES.mjs
var Bm = {};
Bm = { Empty: "Vacío" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/et-EE.mjs
var Vm = {};
Vm = { Empty: "Tühjenda" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/fi-FI.mjs
var Hm = {};
Hm = { Empty: "Tyhjä" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/fr-FR.mjs
var Um = {};
Um = { Empty: "Vide" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/he-IL.mjs
var Wm = {};
Wm = { Empty: "ריק" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/hr-HR.mjs
var Gm = {};
Gm = { Empty: "Prazno" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/hu-HU.mjs
var Km = {};
Km = { Empty: "Üres" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/it-IT.mjs
var qm = {};
qm = { Empty: "Vuoto" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ja-JP.mjs
var Jm = {};
Jm = { Empty: "空" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ko-KR.mjs
var Ym = {};
Ym = { Empty: "비어 있음" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/lt-LT.mjs
var Xm = {};
Xm = { Empty: "Tuščias" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/lv-LV.mjs
var Zm = {};
Zm = { Empty: "Tukšs" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/nb-NO.mjs
var Qm = {};
Qm = { Empty: "Tom" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/nl-NL.mjs
var $m = {};
$m = { Empty: "Leeg" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pl-PL.mjs
var eh = {};
eh = { Empty: "Pusty" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pt-BR.mjs
var th = {};
th = { Empty: "Vazio" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pt-PT.mjs
var nh = {};
nh = { Empty: "Vazio" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ro-RO.mjs
var rh = {};
rh = { Empty: "Gol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ru-RU.mjs
var ih = {};
ih = { Empty: "Не заполнено" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sk-SK.mjs
var ah = {};
ah = { Empty: "Prázdne" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sl-SI.mjs
var oh = {};
oh = { Empty: "Prazen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sr-SP.mjs
var sh = {};
sh = { Empty: "Prazno" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sv-SE.mjs
var ch = {};
ch = { Empty: "Tomt" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/tr-TR.mjs
var lh = {};
lh = { Empty: "Boş" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/uk-UA.mjs
var uh = {};
uh = { Empty: "Пусто" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/zh-CN.mjs
var dh = {};
dh = { Empty: "空" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/zh-TW.mjs
var fh = {};
fh = { Empty: "空白" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/spinbutton/intlStrings.mjs
var ph = {};
ph = {
	"ar-AE": Nm,
	"bg-BG": Pm,
	"cs-CZ": Fm,
	"da-DK": Im,
	"de-DE": Lm,
	"el-GR": Rm,
	"en-US": zm,
	"es-ES": Bm,
	"et-EE": Vm,
	"fi-FI": Hm,
	"fr-FR": Um,
	"he-IL": Wm,
	"hr-HR": Gm,
	"hu-HU": Km,
	"it-IT": qm,
	"ja-JP": Jm,
	"ko-KR": Ym,
	"lt-LT": Xm,
	"lv-LV": Zm,
	"nb-NO": Qm,
	"nl-NL": $m,
	"pl-PL": eh,
	"pt-BR": th,
	"pt-PT": nh,
	"ro-RO": rh,
	"ru-RU": ih,
	"sk-SK": ah,
	"sl-SI": oh,
	"sr-SP": sh,
	"sv-SE": ch,
	"tr-TR": lh,
	"uk-UA": uh,
	"zh-CN": dh,
	"zh-TW": fh
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/spinbutton/useSpinButton.mjs
function mh(e) {
	return e && e.__esModule ? e.default : e;
}
var hh = () => {};
function gh(e) {
	let t = (0, P.useRef)(void 0), { value: n, textValue: r, minValue: i, maxValue: a, isDisabled: o, isReadOnly: s, isRequired: c, onIncrement: l, onIncrementPage: u, onDecrement: d, onDecrementPage: f, onDecrementToMin: p, onIncrementToMax: m } = e, h = Zs(mh(ph), "@react-aria/spinbutton"), g = (0, P.useRef)(!1), _ = (0, P.useCallback)(() => {
		clearTimeout(t.current), g.current = !1;
	}, []), v = ai(() => {
		_();
	});
	(0, P.useEffect)(() => () => v(), []);
	let { keyboardProps: y } = Ur({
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
	}), b = (0, P.useRef)(!1), x = () => {
		b.current = !0;
	}, S = () => {
		b.current = !1;
	}, C = r === "" ? h.format("Empty") : (r || `${n}`).replace("-", "−");
	(0, P.useEffect)(() => {
		b.current && ($t("assertive"), Qt(C, "assertive"));
	}, [C]);
	let w = (0, P.useCallback)(() => {
		_();
	}, [_]), T = ai(l ?? hh), E = ai(d ?? hh), D = ai(() => {
		(a === void 0 || isNaN(a) || n === void 0 || isNaN(n) || n < a) && (T(), O(60));
	}), O = ai((e) => {
		v(), g.current = !0, t.current = window.setTimeout(D, e);
	}), k = ai(() => {
		(i === void 0 || isNaN(i) || n === void 0 || isNaN(n) || n > i) && (E(), ee(60));
	}), ee = ai((e) => {
		v(), g.current = !0, t.current = window.setTimeout(k, e);
	}), A = (e) => {
		e.preventDefault();
	}, { addGlobalListener: te, removeAllGlobalListeners: j } = oi(), M = (0, P.useRef)(!1), [ne, re] = (0, P.useState)(null);
	(0, P.useEffect)(() => {
		ne === "touch" ? O(600) : ne ? O(400) : ne || v();
	}, [ne]);
	let [N, ie] = (0, P.useState)(null);
	return (0, P.useEffect)(() => {
		N === "touch" ? ee(600) : N ? ee(400) : N || v();
	}, [N]), {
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
				_(), e.pointerType === "touch" ? (te(window, "pointercancel", w, { capture: !0 }), M.current = !1, re("touch")) : (l?.(), re("mouse")), te(window, "contextmenu", A);
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (M.current = !0), j(), re(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && M.current && l?.(), M.current = !1, re(null);
			},
			onFocus: x,
			onBlur: S
		},
		decrementButtonProps: {
			onPressStart: (e) => {
				_(), e.pointerType === "touch" ? (te(window, "pointercancel", w, { capture: !0 }), M.current = !1, ie("touch")) : (d?.(), ie("mouse"));
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (M.current = !0), j(), ie(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && M.current && d?.(), M.current = !1, ie(null);
			},
			onFocus: x,
			onBlur: S
		}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ar-AE.mjs
var _h = {};
_h = {
	decrease: (e) => `\u{62E}\u{641}\u{636} ${e.fieldLabel}`,
	increase: (e) => `\u{632}\u{64A}\u{627}\u{62F}\u{629} ${e.fieldLabel}`,
	numberField: "حقل رقمي"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/bg-BG.mjs
var vh = {};
vh = {
	decrease: (e) => `\u{41D}\u{430}\u{43C}\u{430}\u{43B}\u{44F}\u{432}\u{430}\u{43D}\u{435} ${e.fieldLabel}`,
	increase: (e) => `\u{423}\u{441}\u{438}\u{43B}\u{432}\u{430}\u{43D}\u{435} ${e.fieldLabel}`,
	numberField: "Номер на полето"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/cs-CZ.mjs
var yh = {};
yh = {
	decrease: (e) => `Sn\xed\u{17E}it ${e.fieldLabel}`,
	increase: (e) => `Zv\xfd\u{161}it ${e.fieldLabel}`,
	numberField: "Číselné pole"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/da-DK.mjs
var bh = {};
bh = {
	decrease: (e) => `Reducer ${e.fieldLabel}`,
	increase: (e) => `\xd8g ${e.fieldLabel}`,
	numberField: "Talfelt"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/de-DE.mjs
var xh = {};
xh = {
	decrease: (e) => `${e.fieldLabel} verringern`,
	increase: (e) => `${e.fieldLabel} erh\xf6hen`,
	numberField: "Nummernfeld"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/el-GR.mjs
var Sh = {};
Sh = {
	decrease: (e) => `\u{39C}\u{3B5}\u{3AF}\u{3C9}\u{3C3}\u{3B7} ${e.fieldLabel}`,
	increase: (e) => `\u{391}\u{3CD}\u{3BE}\u{3B7}\u{3C3}\u{3B7} ${e.fieldLabel}`,
	numberField: "Πεδίο αριθμού"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/en-US.mjs
var Ch = {};
Ch = {
	decrease: (e) => `Decrease ${e.fieldLabel}`,
	increase: (e) => `Increase ${e.fieldLabel}`,
	numberField: "Number field"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/es-ES.mjs
var wh = {};
wh = {
	decrease: (e) => `Reducir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo de número"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/et-EE.mjs
var Th = {};
Th = {
	decrease: (e) => `V\xe4henda ${e.fieldLabel}`,
	increase: (e) => `Suurenda ${e.fieldLabel}`,
	numberField: "Numbri väli"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/fi-FI.mjs
var Eh = {};
Eh = {
	decrease: (e) => `V\xe4henn\xe4 ${e.fieldLabel}`,
	increase: (e) => `Lis\xe4\xe4 ${e.fieldLabel}`,
	numberField: "Numerokenttä"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/fr-FR.mjs
var Dh = {};
Dh = {
	decrease: (e) => `Diminuer ${e.fieldLabel}`,
	increase: (e) => `Augmenter ${e.fieldLabel}`,
	numberField: "Champ de nombre"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/he-IL.mjs
var Oh = {};
Oh = {
	decrease: (e) => `\u{5D4}\u{5E7}\u{5D8}\u{5DF} ${e.fieldLabel}`,
	increase: (e) => `\u{5D4}\u{5D2}\u{5D3}\u{5DC} ${e.fieldLabel}`,
	numberField: "שדה מספר"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/hr-HR.mjs
var kh = {};
kh = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Pove\u{107}aj ${e.fieldLabel}`,
	numberField: "Polje broja"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/hu-HU.mjs
var Ah = {};
Ah = {
	decrease: (e) => `${e.fieldLabel} cs\xf6kkent\xe9se`,
	increase: (e) => `${e.fieldLabel} n\xf6vel\xe9se`,
	numberField: "Számmező"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/it-IT.mjs
var jh = {};
jh = {
	decrease: (e) => `Riduci ${e.fieldLabel}`,
	increase: (e) => `Aumenta ${e.fieldLabel}`,
	numberField: "Campo numero"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ja-JP.mjs
var Mh = {};
Mh = {
	decrease: (e) => `${e.fieldLabel}\u{3092}\u{7E2E}\u{5C0F}`,
	increase: (e) => `${e.fieldLabel}\u{3092}\u{62E1}\u{5927}`,
	numberField: "数値フィールド"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ko-KR.mjs
var Nh = {};
Nh = {
	decrease: (e) => `${e.fieldLabel} \u{AC10}\u{C18C}`,
	increase: (e) => `${e.fieldLabel} \u{C99D}\u{AC00}`,
	numberField: "번호 필드"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/lt-LT.mjs
var Ph = {};
Ph = {
	decrease: (e) => `Suma\u{17E}inti ${e.fieldLabel}`,
	increase: (e) => `Padidinti ${e.fieldLabel}`,
	numberField: "Numerio laukas"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/lv-LV.mjs
var Fh = {};
Fh = {
	decrease: (e) => `Samazin\u{101}\u{161}ana ${e.fieldLabel}`,
	increase: (e) => `Palielin\u{101}\u{161}ana ${e.fieldLabel}`,
	numberField: "Skaitļu lauks"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/nb-NO.mjs
var Ih = {};
Ih = {
	decrease: (e) => `Reduser ${e.fieldLabel}`,
	increase: (e) => `\xd8k ${e.fieldLabel}`,
	numberField: "Tallfelt"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/nl-NL.mjs
var Lh = {};
Lh = {
	decrease: (e) => `${e.fieldLabel} verlagen`,
	increase: (e) => `${e.fieldLabel} verhogen`,
	numberField: "Getalveld"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pl-PL.mjs
var Rh = {};
Rh = {
	decrease: (e) => `Zmniejsz ${e.fieldLabel}`,
	increase: (e) => `Zwi\u{119}ksz ${e.fieldLabel}`,
	numberField: "Pole numeru"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pt-BR.mjs
var zh = {};
zh = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo de número"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pt-PT.mjs
var Bh = {};
Bh = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo numérico"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ro-RO.mjs
var Vh = {};
Vh = {
	decrease: (e) => `Sc\u{103}dere ${e.fieldLabel}`,
	increase: (e) => `Cre\u{219}tere ${e.fieldLabel}`,
	numberField: "Câmp numeric"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ru-RU.mjs
var Hh = {};
Hh = {
	decrease: (e) => `\u{423}\u{43C}\u{435}\u{43D}\u{44C}\u{448}\u{435}\u{43D}\u{438}\u{435} ${e.fieldLabel}`,
	increase: (e) => `\u{423}\u{432}\u{435}\u{43B}\u{438}\u{447}\u{435}\u{43D}\u{438}\u{435} ${e.fieldLabel}`,
	numberField: "Числовое поле"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sk-SK.mjs
var Uh = {};
Uh = {
	decrease: (e) => `Zn\xed\u{17E}i\u{165} ${e.fieldLabel}`,
	increase: (e) => `Zv\xfd\u{161}i\u{165} ${e.fieldLabel}`,
	numberField: "Číselné pole"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sl-SI.mjs
var Wh = {};
Wh = {
	decrease: (e) => `Upadati ${e.fieldLabel}`,
	increase: (e) => `Pove\u{10D}ajte ${e.fieldLabel}`,
	numberField: "Številčno polje"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sr-SP.mjs
var Gh = {};
Gh = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Pove\u{107}aj ${e.fieldLabel}`,
	numberField: "Polje broja"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sv-SE.mjs
var Kh = {};
Kh = {
	decrease: (e) => `Minska ${e.fieldLabel}`,
	increase: (e) => `\xd6ka ${e.fieldLabel}`,
	numberField: "Nummerfält"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/tr-TR.mjs
var qh = {};
qh = {
	decrease: (e) => `${e.fieldLabel} azalt`,
	increase: (e) => `${e.fieldLabel} artt\u{131}r`,
	numberField: "Sayı alanı"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/uk-UA.mjs
var Jh = {};
Jh = {
	decrease: (e) => `\u{417}\u{43C}\u{435}\u{43D}\u{448}\u{438}\u{442}\u{438} ${e.fieldLabel}`,
	increase: (e) => `\u{417}\u{431}\u{456}\u{43B}\u{44C}\u{448}\u{438}\u{442}\u{438} ${e.fieldLabel}`,
	numberField: "Поле номера"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/zh-CN.mjs
var Yh = {};
Yh = {
	decrease: (e) => `\u{964D}\u{4F4E} ${e.fieldLabel}`,
	increase: (e) => `\u{63D0}\u{9AD8} ${e.fieldLabel}`,
	numberField: "数字字段"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/zh-TW.mjs
var Xh = {};
Xh = {
	decrease: (e) => `\u{7E2E}\u{5C0F} ${e.fieldLabel}`,
	increase: (e) => `\u{653E}\u{5927} ${e.fieldLabel}`,
	numberField: "數字欄位"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/numberfield/intlStrings.mjs
var Zh = {};
Zh = {
	"ar-AE": _h,
	"bg-BG": vh,
	"cs-CZ": yh,
	"da-DK": bh,
	"de-DE": xh,
	"el-GR": Sh,
	"en-US": Ch,
	"es-ES": wh,
	"et-EE": Th,
	"fi-FI": Eh,
	"fr-FR": Dh,
	"he-IL": Oh,
	"hr-HR": kh,
	"hu-HU": Ah,
	"it-IT": jh,
	"ja-JP": Mh,
	"ko-KR": Nh,
	"lt-LT": Ph,
	"lv-LV": Fh,
	"nb-NO": Ih,
	"nl-NL": Lh,
	"pl-PL": Rh,
	"pt-BR": zh,
	"pt-PT": Bh,
	"ro-RO": Vh,
	"ru-RU": Hh,
	"sk-SK": Uh,
	"sl-SI": Wh,
	"sr-SP": Gh,
	"sv-SE": Kh,
	"tr-TR": qh,
	"uk-UA": Jh,
	"zh-CN": Yh,
	"zh-TW": Xh
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/numberfield/useNumberField.mjs
function Qh(e) {
	return e && e.__esModule ? e.default : e;
}
function $h(e, t, n) {
	let { id: r, decrementAriaLabel: i, incrementAriaLabel: a, isDisabled: o, isReadOnly: s, isRequired: c, minValue: l, maxValue: u, autoFocus: d, label: f, formatOptions: p, onBlur: m = () => {}, onFocus: h, onFocusChange: g, onKeyDown: _, onKeyUp: v, description: y, errorMessage: b, isWheelDisabled: x, ...S } = e, { increment: C, incrementToMax: w, decrement: T, decrementToMin: E, numberValue: D, inputValue: O, commit: k, commitValidation: ee } = t, A = Zs(Qh(Zh), "@react-aria/numberfield"), te = (0, P.useCallback)(() => {
		let e = n.current?.value ?? "";
		(0, li.flushSync)(() => {
			k();
		}), n.current?.value !== e && Qt(n.current?.value ?? "", "assertive");
	}, [k, n]), j = Re(r), { focusProps: M } = kr({ onBlur() {
		te();
	} }), ne = Ut(p), re = (0, P.useMemo)(() => ne.resolvedOptions(), [ne]), N = Ut({
		...p,
		currencySign: void 0
	}), { spinButtonProps: ie, incrementButtonProps: ae, decrementButtonProps: oe } = gh({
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
		textValue: (0, P.useMemo)(() => isNaN(D) ? "" : N.format(D), [N, D])
	}), [se, ce] = (0, P.useState)(!1), { focusWithinProps: le } = wi({
		isDisabled: o,
		onFocusWithinChange: ce
	});
	Mm({
		onScroll: (0, P.useCallback)((e) => {
			Math.abs(e.deltaY) <= Math.abs(e.deltaX) || (e.deltaY > 0 ? C() : e.deltaY < 0 && T());
		}, [T, C]),
		isDisabled: x || o || s || !se
	}, n);
	let ue = (re.maximumFractionDigits ?? 0) > 0, de = t.minValue === void 0 || isNaN(t.minValue) || t.minValue < 0, fe = "numeric";
	Pn() ? de ? fe = "text" : ue && (fe = "decimal") : Bn() && (de ? fe = "numeric" : ue && (fe = "decimal"));
	let pe = (e) => {
		t.validate(e) && t.setInputValue(e);
	}, F = (t) => {
		e.onPaste?.(t);
		let n = K(t);
		n && (n.selectionEnd ?? -1) - (n.selectionStart ?? 0) === n.value.length && (t.preventDefault(), k(t.clipboardData?.getData?.("text/plain")?.trim() ?? ""));
	}, I = H(e), { keyboardProps: me } = Ur({
		isDisabled: o || s,
		shortcuts: { Enter: () => ((0, li.flushSync)(() => {
			k();
		}), ee(), { shouldPreventDefault: !1 }) },
		onKeyDown: _,
		onKeyUp: v
	}), { isInvalid: he, validationErrors: ge, validationDetails: _e } = t.displayValidation, { labelProps: L, inputProps: ve, descriptionProps: ye, errorMessageProps: be } = jm({
		...S,
		...I,
		name: void 0,
		form: void 0,
		label: f,
		autoFocus: d,
		isDisabled: o,
		isReadOnly: s,
		isRequired: c,
		validate: void 0,
		[im]: t,
		value: O,
		defaultValue: "!",
		autoComplete: "off",
		"aria-label": e["aria-label"] || void 0,
		"aria-labelledby": e["aria-labelledby"] || void 0,
		id: j,
		type: "text",
		inputMode: fe,
		onChange: pe,
		onBlur: m,
		onFocus: h,
		onFocusChange: g,
		onPaste: F,
		description: y,
		errorMessage: b
	}, t, n), R = z(me, ve);
	pm(n, t.defaultNumberValue, t.setNumberValue), tg(t, e.validationBehavior, e.commitBehavior, n, t.minValue, t.maxValue, e.step, t.numberValue);
	let xe = z(ie, M, R, {
		role: null,
		"aria-roledescription": In() ? null : A.format("numberField"),
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuenow": null,
		"aria-valuetext": null,
		autoCorrect: "off",
		spellCheck: "false"
	});
	e.validationBehavior === "native" && (xe["aria-required"] = void 0);
	let Se = (e) => {
		G() !== n.current && (e.pointerType === "mouse" ? n.current?.focus() : e.target.focus());
	}, Ce = e["aria-label"] || (typeof e.label == "string" ? e.label : ""), we;
	Ce || (we = e.label == null ? e["aria-labelledby"] : L.id);
	let Te = Re(), Ee = Re(), De = z(ae, {
		"aria-label": a || A.format("increase", { fieldLabel: Ce }).trim(),
		id: we && !a ? Te : null,
		"aria-labelledby": we && !a ? `${Te} ${we}` : null,
		"aria-controls": j,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canIncrement,
		onPressStart: Se
	}), Oe = z(oe, {
		"aria-label": i || A.format("decrease", { fieldLabel: Ce }).trim(),
		id: we && !i ? Ee : null,
		"aria-labelledby": we && !i ? `${Ee} ${we}` : null,
		"aria-controls": j,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canDecrement,
		onPressStart: Se
	});
	return {
		groupProps: {
			...le,
			role: "group",
			"aria-disabled": o,
			"aria-invalid": he ? "true" : void 0
		},
		labelProps: L,
		inputProps: xe,
		incrementButtonProps: De,
		decrementButtonProps: Oe,
		errorMessageProps: be,
		descriptionProps: ye,
		isInvalid: he,
		validationErrors: ge,
		validationDetails: _e
	};
}
var eg = null;
function tg(e, t, n, r, i, a, o, s) {
	R(() => {
		let c = r.current;
		if (n !== "validate" || e.realtimeValidation.isInvalid || !c || c.disabled || (!eg && typeof document < "u" && (eg = document.createElement("input"), eg.type = "number"), !eg)) return;
		eg.min = i != null && !isNaN(i) ? String(i) : "", eg.max = a != null && !isNaN(a) ? String(a) : "", eg.step = o != null && !isNaN(o) ? String(o) : "", eg.value = s != null && !isNaN(s) ? String(s) : "";
		let l = c.validity.valid && eg.validity.valid, u = c.validationMessage || eg.validationMessage, d = {
			isInvalid: !l,
			validationErrors: u ? [u] : [],
			validationDetails: {
				badInput: c.validity.badInput,
				customError: c.validity.customError,
				patternMismatch: c.validity.patternMismatch,
				rangeOverflow: eg.validity.rangeOverflow,
				rangeUnderflow: eg.validity.rangeUnderflow,
				stepMismatch: eg.validity.stepMismatch,
				tooLong: c.validity.tooLong,
				tooShort: c.validity.tooShort,
				typeMismatch: c.validity.typeMismatch,
				valueMissing: c.validity.valueMissing,
				valid: l
			}
		};
		e.updateValidation(d), t === "native" && !eg.validity.valid && c.setCustomValidity(eg.validationMessage);
	});
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/numberfield/useNumberFieldState.mjs
function ng(e) {
	let { minValue: t, maxValue: n, step: r, formatOptions: i, value: a, defaultValue: o = NaN, onChange: s, locale: c, isDisabled: l, isReadOnly: u, commitBehavior: d = "snap" } = e;
	a === null && (a = NaN);
	let f = (0, P.useCallback)((e) => r === void 0 || isNaN(r) ? Wt(e, t, n) : Kt(e, t, n, r), [
		r,
		t,
		n
	]);
	a !== void 0 && !isNaN(a) && d === "snap" && (a = f(a)), !isNaN(o) && d === "snap" && (o = f(o));
	let [p, m] = yc(a, isNaN(o) ? NaN : o, s), [h] = (0, P.useState)(p), [g, _] = (0, P.useState)(() => isNaN(p) ? "" : new Ot(c, i).format(p)), v = (0, P.useMemo)(() => new Nt(c, i), [c, i]), y = (0, P.useMemo)(() => v.getNumberingSystem(g), [v, g]), b = (0, P.useMemo)(() => new Ot(c, {
		...i,
		numberingSystem: y
	}), [
		c,
		i,
		y
	]), x = (0, P.useMemo)(() => b.resolvedOptions(), [b]), S = (0, P.useCallback)((e) => isNaN(e) || e === null ? "" : b.format(e), [b]), C = am({
		...e,
		value: p
	}), w = r !== void 0 && !isNaN(r) ? r : 1;
	x.style === "percent" && (r === void 0 || isNaN(r)) && (w = .01);
	let [T, E] = (0, P.useState)(p), [D, O] = (0, P.useState)(c), [k, ee] = (0, P.useState)(i);
	Object.is(p, T) && c === D && rg(i, k) || (_(S(p)), E(p), O(c), ee(i));
	let A = (0, P.useMemo)(() => v.parse(g), [v, g]), te = (e) => {
		let t = e === void 0 ? g : e, n = A;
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
	}, j = (e, r = 0) => {
		let i = A;
		if (isNaN(i)) return Kt(isNaN(r) ? 0 : r, t, n, w);
		{
			let r = Kt(i, t, n, w);
			return e === "+" && r > i || e === "-" && r < i ? r : Kt(ig(e, i, w), t, n, w);
		}
	}, M = () => {
		let e = j("+", t);
		e === p && _(S(e)), m(e), C.commitValidation();
	}, ne = () => {
		let e = j("-", n);
		e === p && _(S(e)), m(e), C.commitValidation();
	}, re = () => {
		n != null && (m(Kt(n, t, n, w)), C.commitValidation());
	}, N = () => {
		t != null && (m(t), C.commitValidation());
	}, ie = (0, P.useMemo)(() => !l && !u && (isNaN(A) || n === void 0 || isNaN(n) || Kt(A, t, n, w) > A || ig("+", A, w) <= n), [
		l,
		u,
		t,
		n,
		w,
		A
	]), ae = (0, P.useMemo)(() => !l && !u && (isNaN(A) || t === void 0 || isNaN(t) || Kt(A, t, n, w) < A || ig("-", A, w) >= t), [
		l,
		u,
		t,
		n,
		w,
		A
	]), oe = (e) => v.isValidPartialNumber(e, t, n);
	return {
		...C,
		validate: oe,
		increment: M,
		incrementToMax: re,
		decrement: ne,
		decrementToMin: N,
		canIncrement: ie,
		canDecrement: ae,
		minValue: t,
		maxValue: n,
		numberValue: A,
		defaultNumberValue: isNaN(o) ? h : o,
		setNumberValue: m,
		setInputValue: _,
		inputValue: g,
		commit: te
	};
}
function rg(e, t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r of n) if (t[r] !== e[r]) return !1;
	return !0;
}
function ig(e, t, n) {
	let r = e === "+" ? t + n : t - n;
	if (t % 1 != 0 || n % 1 != 0) {
		let i = t.toString().split("."), a = n.toString().split("."), o = i[1] && i[1].length || 0, s = a[1] && a[1].length || 0, c = 10 ** Math.max(o, s);
		t = Math.round(t * c), n = Math.round(n * c), r = e === "+" ? t + n : t - n, r /= c;
	}
	return r;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/NumberField.mjs
var ag = /*#__PURE__*/ (0, P.createContext)(null), og = /*#__PURE__*/ (0, P.createContext)(null), sg = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, ag);
	let { validationBehavior: n } = Ye(dm) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = Tt(), a = ng({
		...e,
		locale: i,
		validationBehavior: r
	}), o = (0, P.useRef)(null), [s, c] = Ze(!e["aria-label"] && !e["aria-labelledby"]), { labelProps: l, groupProps: u, inputProps: d, incrementButtonProps: f, decrementButtonProps: p, descriptionProps: m, errorMessageProps: h, ...g } = $h({
		...Qe(e),
		label: c,
		validationBehavior: r
	}, a, o), _ = B({
		...e,
		values: {
			state: a,
			isDisabled: e.isDisabled || !1,
			isInvalid: g.isInvalid || !1,
			isRequired: e.isRequired || !1,
			isReadOnly: e.isReadOnly || !1
		},
		defaultClassName: "react-aria-NumberField"
	}), v = H(e, { global: !0 });
	return delete v.id, /*#__PURE__*/ P.createElement(qe, { values: [
		[og, a],
		[wm, u],
		[Em, {
			...d,
			ref: o
		}],
		[at, {
			...l,
			ref: s
		}],
		[Mi, { slots: {
			increment: f,
			decrement: p
		} }],
		[Ii, { slots: {
			description: m,
			errorMessage: h
		} }],
		[Ri, g]
	] }, /*#__PURE__*/ P.createElement(V.div, {
		...v,
		..._,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-invalid": g.isInvalid || void 0
	}), e.name && /*#__PURE__*/ P.createElement("input", {
		type: "hidden",
		name: e.name,
		form: e.form,
		value: isNaN(a.numberValue) ? "" : a.numberValue,
		disabled: e.isDisabled || void 0
	}));
}), cg = /*#__PURE__*/ (0, P.createContext)({}), lg = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, ug = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, cg);
	let { hoverProps: n, isHovered: r } = ji(e), { isFocused: i, isFocusVisible: a, focusProps: o } = Ti({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), s = !!e["aria-invalid"] && e["aria-invalid"] !== "false", c = B({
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
	return /*#__PURE__*/ P.createElement(V.textarea, {
		...z(lg(e), o, n),
		...c,
		ref: t,
		"data-focused": i || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": r || void 0,
		"data-focus-visible": a || void 0,
		"data-invalid": s || void 0
	});
}), dg = /*#__PURE__*/ (0, P.createContext)(null), fg = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, dg);
	let { validationBehavior: n } = Ye(dm) || {}, r = e.validationBehavior ?? n ?? "native", i = (0, P.useRef)(null);
	[e, i] = Xe(e, i, xc);
	let [a, o] = Ze(!e["aria-label"] && !e["aria-labelledby"]), [s, c] = (0, P.useState)("input"), { labelProps: l, inputProps: u, descriptionProps: d, errorMessageProps: f, ...p } = km({
		...Qe(e),
		inputElementType: s,
		label: o,
		validationBehavior: r
	}, i), m = (0, P.useCallback)((e) => {
		i.current = e, e && c(e instanceof HTMLTextAreaElement ? "textarea" : "input");
	}, [i]), h = B({
		...e,
		values: {
			isDisabled: e.isDisabled || !1,
			isInvalid: p.isInvalid,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TextField"
	}), g = H(e, { global: !0 });
	return delete g.id, /*#__PURE__*/ P.createElement(V.div, {
		...g,
		...h,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": p.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, /*#__PURE__*/ P.createElement(qe, { values: [
		[at, {
			...l,
			ref: a
		}],
		[Em, {
			...u,
			ref: m
		}],
		[cg, {
			...u,
			ref: m
		}],
		[wm, {
			role: "presentation",
			isInvalid: p.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[Ii, { slots: {
			description: d,
			errorMessage: f
		} }],
		[Ri, p]
	] }, h.children));
}), pg = No({
	slots: {
		group: [
			"flex items-center rounded-(--field-radius) outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2",
			Ro,
			"outline-0 data-focus-within:outline-2 focus-within:outline-2",
			"group-data-invalid/field:outline-danger group-data-invalid/field:group-not-data-disabled/field:not-in-data-readonly:shadow-invalid forced-colors:group-data-invalid/field:outline-1 forced-colors:group-data-invalid/field:outline-[Mark]",
			"group-data-disabled/field:not-in-data-readonly:shadow-none"
		],
		input: "min-w-0 flex-1 bg-transparent font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) tabular-nums outline-none placeholder:text-(color:--field-placeholder,var(--color-muted)) group-data-disabled/field:text-muted forced-colors:group-data-disabled/field:text-[GrayText]",
		start: "flex shrink-0 items-center text-muted",
		stepper: "flex shrink-0 cursor-default items-center justify-center rounded-sm text-muted outline-0 data-disabled:text-bleed/24 data-hovered:not-data-pressed:bg-bleed/4 hover:enabled:not-data-pressed:bg-bleed/4 data-pressed:bg-bleed/12"
	},
	variants: {
		variant: {
			raised: { group: "bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] shadow-field [--shadow-raised-color:var(--field-shadow)] group-data-disabled/field:not-in-data-readonly:bg-bleed/12" },
			filled: { group: "bg-bleed/8 shadow-none group-data-disabled/field:not-in-data-readonly:bg-bleed/4" }
		},
		size: {
			medium: {
				input: "py-(--field-padding-y)",
				start: "ps-[calc(var(--field-padding-x)-2px)]",
				stepper: "p-1"
			},
			small: {
				input: "py-(--field-small-padding-y)",
				start: "ps-[calc(var(--field-small-padding-x)-2px)]",
				stepper: "p-0.5"
			}
		},
		hasSteppers: {
			true: { group: "pe-1" },
			false: ""
		},
		lead: {
			padding: "",
			icon: { input: "ps-1.5" },
			none: ""
		}
	},
	compoundVariants: [{
		lead: "padding",
		size: "medium",
		class: { input: "ps-(--field-padding-x)" }
	}, {
		lead: "padding",
		size: "small",
		class: { input: "ps-(--field-small-padding-x)" }
	}],
	defaultVariants: {
		variant: "raised",
		size: "medium",
		hasSteppers: !0,
		lead: "padding"
	}
});
function mg({ label: e, description: t, errorMessage: n, placeholder: r, variant: i, size: a, start: o, ...s }) {
	let c = pg({
		variant: i,
		size: a,
		lead: o ? "icon" : "padding"
	});
	return (0, Y.jsxs)(sg, {
		...s,
		className: J(s.className, Lo),
		children: [
			e && (0, Y.jsx)(zo, {
				className: "pb-0.5",
				children: e
			}),
			(0, Y.jsxs)(Tm, {
				className: c.group(),
				children: [
					o && (0, Y.jsx)("span", {
						className: c.start(),
						children: o
					}),
					(0, Y.jsx)(Om, {
						placeholder: r,
						className: c.input()
					}),
					(0, Y.jsx)(Ni, {
						slot: "decrement",
						className: c.stepper(),
						children: (0, Y.jsx)(es, {})
					}),
					(0, Y.jsx)(Ni, {
						slot: "increment",
						className: c.stepper(),
						children: (0, Y.jsx)(ts, {})
					})
				]
			}),
			t && (0, Y.jsx)(Bo, { children: t }),
			(0, Y.jsx)(Vo, { children: n })
		]
	});
}
// ../ui/lib/TextField.js
var hg = No({
	base: [
		"w-full rounded-(--field-radius) font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) placeholder:text-(color:--field-placeholder,var(--color-muted)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2",
		Ro,
		"outline-0 data-focused:outline-2 focus:outline-2",
		"data-invalid:outline-danger data-invalid:not-data-disabled:not-in-data-readonly:shadow-invalid forced-colors:data-invalid:outline-1 forced-colors:data-invalid:outline-[Mark]",
		"data-disabled:text-muted data-disabled:not-in-data-readonly:shadow-none forced-colors:data-disabled:text-[GrayText]"
	],
	variants: {
		variant: {
			raised: "bg-(--field-fill,var(--color-raised)) shadow-field [--shadow-raised-color:var(--field-shadow)] data-disabled:not-in-data-readonly:bg-bleed/12",
			filled: "bg-bleed/8 shadow-none data-disabled:not-in-data-readonly:bg-bleed/4"
		},
		size: {
			medium: "px-(--field-padding-x) py-(--field-padding-y)",
			small: "px-(--field-small-padding-x) py-(--field-small-padding-y)"
		}
	},
	defaultVariants: {
		variant: "raised",
		size: "medium"
	}
}), gg = No({
	base: "pointer-events-none absolute inset-y-0 flex items-center text-muted",
	variants: { size: {
		medium: "start-[calc(var(--field-padding-x)-2px)]",
		small: "start-[calc(var(--field-small-padding-x)-2px)]"
	} },
	defaultVariants: { size: "medium" }
}), _g = {
	medium: "ps-[calc(var(--field-padding-x)+1.25rem)]",
	small: "ps-[calc(var(--field-small-padding-x)+1.125rem)]"
};
function vg({ label: e, description: t, errorMessage: n, placeholder: r, isMultiline: i = !1, rows: a = 4, variant: o, size: s, start: c, ...l }) {
	return (0, Y.jsxs)(fg, {
		...l,
		className: J(l.className, Lo),
		children: [
			e && (0, Y.jsx)(zo, {
				className: "pb-0.5",
				children: e
			}),
			i ? (0, Y.jsx)(ug, {
				placeholder: r,
				rows: a,
				className: hg({
					variant: o,
					size: s,
					className: "resize-y leading-[1.5]"
				})
			}) : c ? (0, Y.jsxs)("span", {
				className: "relative flex",
				children: [(0, Y.jsx)("span", {
					className: gg({ size: s }),
					children: c
				}), (0, Y.jsx)(Om, {
					placeholder: r,
					className: hg({
						variant: o,
						size: s,
						className: _g[s ?? "medium"]
					})
				})]
			}) : (0, Y.jsx)(Om, {
				placeholder: r,
				className: hg({
					variant: o,
					size: s
				})
			}),
			t && (0, Y.jsx)(Bo, { children: t }),
			(0, Y.jsx)(Vo, { children: n })
		]
	});
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ar-AE.mjs
var yg = {};
yg = {
	colorSwatchPicker: "تغييرات الألوان",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "حدد عنصرًا",
	tableResizer: "أداة تغيير الحجم"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/bg-BG.mjs
var bg = {};
bg = {
	colorSwatchPicker: "Цветови мостри",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Изберете предмет",
	tableResizer: "Преоразмерител"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/cs-CZ.mjs
var xg = {};
xg = {
	colorSwatchPicker: "Vzorky barev",
	dropzoneLabel: "Místo pro přetažení",
	selectPlaceholder: "Vyberte položku",
	tableResizer: "Změna velikosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/da-DK.mjs
var Sg = {};
Sg = {
	colorSwatchPicker: "Farveprøver",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Vælg et element",
	tableResizer: "Størrelsesændring"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/de-DE.mjs
var Cg = {};
Cg = {
	colorSwatchPicker: "Farbfelder",
	dropzoneLabel: "Ablegebereich",
	selectPlaceholder: "Element wählen",
	tableResizer: "Größenanpassung"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/el-GR.mjs
var wg = {};
wg = {
	colorSwatchPicker: "Χρωματικά δείγματα",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Επιλέξτε ένα αντικείμενο",
	tableResizer: "Αλλαγή μεγέθους"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/en-US.mjs
var Tg = {};
Tg = {
	selectPlaceholder: "Select an item",
	tableResizer: "Resizer",
	dropzoneLabel: "DropZone",
	colorSwatchPicker: "Color swatches"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/es-ES.mjs
var Eg = {};
Eg = {
	colorSwatchPicker: "Muestras de colores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Seleccionar un artículo",
	tableResizer: "Cambiador de tamaño"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/et-EE.mjs
var Dg = {};
Dg = {
	colorSwatchPicker: "Värvinäidised",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Valige üksus",
	tableResizer: "Suuruse muutja"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/fi-FI.mjs
var Og = {};
Og = {
	colorSwatchPicker: "Värimallit",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Valitse kohde",
	tableResizer: "Koon muuttaja"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/fr-FR.mjs
var kg = {};
kg = {
	colorSwatchPicker: "Échantillons de couleurs",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Sélectionner un élément",
	tableResizer: "Redimensionneur"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/he-IL.mjs
var Ag = {};
Ag = {
	colorSwatchPicker: "דוגמיות צבע",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "בחר פריט",
	tableResizer: "שינוי גודל"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/hr-HR.mjs
var jg = {};
jg = {
	colorSwatchPicker: "Uzorci boja",
	dropzoneLabel: "Zona spuštanja",
	selectPlaceholder: "Odaberite stavku",
	tableResizer: "Promjena veličine"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/hu-HU.mjs
var Mg = {};
Mg = {
	colorSwatchPicker: "Színtárak",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Válasszon ki egy elemet",
	tableResizer: "Átméretező"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/it-IT.mjs
var Ng = {};
Ng = {
	colorSwatchPicker: "Campioni di colore",
	dropzoneLabel: "Zona di rilascio",
	selectPlaceholder: "Seleziona un elemento",
	tableResizer: "Ridimensionamento"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ja-JP.mjs
var Pg = {};
Pg = {
	colorSwatchPicker: "カラースウォッチ",
	dropzoneLabel: "ドロップゾーン",
	selectPlaceholder: "項目を選択",
	tableResizer: "サイズ変更ツール"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ko-KR.mjs
var Fg = {};
Fg = {
	colorSwatchPicker: "색상 견본",
	dropzoneLabel: "드롭 영역",
	selectPlaceholder: "항목 선택",
	tableResizer: "크기 조정기"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/lt-LT.mjs
var Ig = {};
Ig = {
	colorSwatchPicker: "Spalvų pavyzdžiai",
	dropzoneLabel: "„DropZone“",
	selectPlaceholder: "Pasirinkite elementą",
	tableResizer: "Dydžio keitiklis"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/lv-LV.mjs
var Lg = {};
Lg = {
	colorSwatchPicker: "Krāsu paraugi",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izvēlēties vienumu",
	tableResizer: "Izmēra mainītājs"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/nb-NO.mjs
var Rg = {};
Rg = {
	colorSwatchPicker: "Fargekart",
	dropzoneLabel: "Droppsone",
	selectPlaceholder: "Velg et element",
	tableResizer: "Størrelsesendrer"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/nl-NL.mjs
var zg = {};
zg = {
	colorSwatchPicker: "kleurstalen",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecteer een item",
	tableResizer: "Resizer"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pl-PL.mjs
var Bg = {};
Bg = {
	colorSwatchPicker: "Próbki kolorów",
	dropzoneLabel: "Strefa upuszczania",
	selectPlaceholder: "Wybierz element",
	tableResizer: "Zmiana rozmiaru"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pt-BR.mjs
var Vg = {};
Vg = {
	colorSwatchPicker: "Amostras de cores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecione um item",
	tableResizer: "Redimensionador"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pt-PT.mjs
var Hg = {};
Hg = {
	colorSwatchPicker: "Amostras de cores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecione um item",
	tableResizer: "Redimensionador"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ro-RO.mjs
var Ug = {};
Ug = {
	colorSwatchPicker: "Specimene de culoare",
	dropzoneLabel: "Zonă de plasare",
	selectPlaceholder: "Selectați un element",
	tableResizer: "Instrument de redimensionare"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ru-RU.mjs
var Wg = {};
Wg = {
	colorSwatchPicker: "Цветовые образцы",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Выберите элемент",
	tableResizer: "Средство изменения размера"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sk-SK.mjs
var Gg = {};
Gg = {
	colorSwatchPicker: "Vzorkovníky farieb",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Vyberte položku",
	tableResizer: "Nástroj na zmenu veľkosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sl-SI.mjs
var Kg = {};
Kg = {
	colorSwatchPicker: "Barvne palete",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izberite element",
	tableResizer: "Spreminjanje velikosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sr-SP.mjs
var qg = {};
qg = {
	colorSwatchPicker: "Uzorci boje",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izaberite stavku",
	tableResizer: "Promena veličine"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sv-SE.mjs
var Jg = {};
Jg = {
	colorSwatchPicker: "Färgrutor",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Välj en artikel",
	tableResizer: "Storleksändrare"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/tr-TR.mjs
var Yg = {};
Yg = {
	colorSwatchPicker: "Renk örnekleri",
	dropzoneLabel: "Bırakma Bölgesi",
	selectPlaceholder: "Bir öğe seçin",
	tableResizer: "Yeniden boyutlandırıcı"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/uk-UA.mjs
var Xg = {};
Xg = {
	colorSwatchPicker: "Зразки кольорів",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Виберіть елемент",
	tableResizer: "Засіб змінення розміру"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/zh-CN.mjs
var Zg = {};
Zg = {
	colorSwatchPicker: "颜色色板",
	dropzoneLabel: "放置区域",
	selectPlaceholder: "选择一个项目",
	tableResizer: "尺寸调整器"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/zh-TW.mjs
var Qg = {};
Qg = {
	colorSwatchPicker: "色票",
	dropzoneLabel: "放置區",
	selectPlaceholder: "選取項目",
	tableResizer: "大小調整器"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intlStrings.mjs
var $g = {};
$g = {
	"ar-AE": yg,
	"bg-BG": bg,
	"cs-CZ": xg,
	"da-DK": Sg,
	"de-DE": Cg,
	"el-GR": wg,
	"en-US": Tg,
	"es-ES": Eg,
	"et-EE": Dg,
	"fi-FI": Og,
	"fr-FR": kg,
	"he-IL": Ag,
	"hr-HR": jg,
	"hu-HU": Mg,
	"it-IT": Ng,
	"ja-JP": Pg,
	"ko-KR": Fg,
	"lt-LT": Ig,
	"lv-LV": Lg,
	"nb-NO": Rg,
	"nl-NL": zg,
	"pl-PL": Bg,
	"pt-BR": Vg,
	"pt-PT": Hg,
	"ro-RO": Ug,
	"ru-RU": Wg,
	"sk-SK": Gg,
	"sl-SI": Kg,
	"sr-SP": qg,
	"sv-SE": Jg,
	"tr-TR": Yg,
	"uk-UA": Xg,
	"zh-CN": Zg,
	"zh-TW": Qg
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/select/useSelect.mjs
var e_ = /* @__PURE__ */ new WeakMap();
function t_(e, t, n) {
	let { keyboardDelegate: r, isDisabled: i, isRequired: a, name: o, form: s, validationBehavior: c = "aria" } = e, l = Af({
		usage: "search",
		sensitivity: "base"
	}), u = (0, P.useMemo)(() => r || new Of(t.collection, t.disabledKeys, n, l), [
		r,
		t.collection,
		t.disabledKeys,
		l,
		n
	]), { menuTriggerProps: d, menuProps: f } = df({
		isDisabled: i,
		type: "listbox"
	}, t, n), { keyboardProps: p } = Ur({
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
	}), { typeSelectProps: m } = Cf({
		keyboardDelegate: u,
		selectionManager: t.selectionManager,
		onTypeSelect(e) {
			t.setSelectedKey(e);
		}
	}), { isInvalid: h, validationErrors: g, validationDetails: _ } = t.displayValidation, { labelProps: v, fieldProps: y, descriptionProps: b, errorMessageProps: x } = fm({
		...e,
		labelElementType: "span",
		isInvalid: h,
		errorMessage: e.errorMessage || g
	});
	t.selectionManager.selectionMode === "multiple" && (m = {});
	let S = H(e, { labelable: !0 }), C = z(m, d, y), w = Re();
	return e_.set(t, {
		isDisabled: i,
		isRequired: a,
		name: o,
		form: s,
		validationBehavior: c
	}), {
		labelProps: {
			...v,
			onClick: () => {
				e.isDisabled || (n.current?.focus(), gr("keyboard"));
			}
		},
		triggerProps: z(S, {
			...C,
			isDisabled: i,
			onKeyDown: be(C.onKeyDown, p.onKeyDown),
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
				W(n.currentTarget, n.relatedTarget) || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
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
function n_(e, t, n) {
	let r = e_.get(t) || {}, { autoComplete: i, name: a = r.name, form: o = r.form, isDisabled: s = r.isDisabled } = e, { validationBehavior: c, isRequired: l } = r, { visuallyHiddenProps: u } = Ju({ style: {
		position: "fixed",
		top: 0,
		left: 0
	} });
	pm(e.selectRef, t.defaultValue, t.setValue), mm({
		validationBehavior: c,
		focus: () => n.current?.focus()
	}, t, e.selectRef);
	let d = t.setValue, f = (0, P.useCallback)((e) => {
		let t = K(e);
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
function r_(e) {
	let { state: t, triggerRef: n, label: r, name: i, form: a, isDisabled: o } = e, s = (0, P.useRef)(null), c = (0, P.useRef)(null), { containerProps: l, selectProps: u } = n_({
		...e,
		selectRef: t.collection.size <= 300 ? s : c
	}, t, n), d = Array.isArray(t.value) ? t.value : [t.value];
	if (t.collection.size <= 300) return /*#__PURE__*/ P.createElement("div", {
		...l,
		"data-testid": "hidden-select-container"
	}, /*#__PURE__*/ P.createElement("label", null, r, /*#__PURE__*/ P.createElement("select", {
		...u,
		ref: s
	}, /*#__PURE__*/ P.createElement("option", {
		value: "",
		label: "\xA0"
	}, "\xA0"), [...t.collection.getKeys()].map((e) => {
		let n = t.collection.getItem(e);
		if (n && n.type === "item") return /*#__PURE__*/ P.createElement("option", {
			key: n.key,
			value: n.key
		}, n.textValue);
	}), t.collection.size === 0 && i && d.map((e, t) => /*#__PURE__*/ P.createElement("option", {
		key: t,
		value: e ?? ""
	})))));
	if (i) {
		let { validationBehavior: e } = e_.get(t) || {};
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
			return e === "native" ? /*#__PURE__*/ P.createElement("input", {
				key: n,
				...r,
				ref: n === 0 ? c : null,
				style: { display: "none" },
				type: "text",
				required: n === 0 && u.required,
				onChange: () => {}
			}) : /*#__PURE__*/ P.createElement("input", {
				key: n,
				...r,
				ref: n === 0 ? c : null
			});
		});
		return /*#__PURE__*/ P.createElement(P.Fragment, null, n);
	}
	return null;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/select/useSelectState.mjs
function i_(e) {
	let { selectionMode: t = "single", shouldCloseOnSelect: n = t === "single" } = e, r = rd(e), [i, a] = (0, P.useState)(null), o = (0, P.useMemo)(() => e.defaultValue === void 0 ? t === "single" ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
		e.defaultValue,
		e.defaultSelectedKey,
		t
	]), [s, c] = yc((0, P.useMemo)(() => e.value === void 0 ? t === "single" ? e.selectedKey : void 0 : e.value, [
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
	}, d = kp({
		...e,
		selectionMode: t,
		disallowEmptySelection: t === "single",
		allowDuplicateSelectionEvents: !0,
		selectedKeys: (0, P.useMemo)(() => a_(l), [l]),
		onSelectionChange: (e) => {
			if (e !== "all") {
				if (t === "single") {
					let t = e.values().next().value ?? null;
					u(t);
				} else u([...e]);
				n && r.close(), m.commitValidation();
			}
		}
	}), f = d.selectionManager.firstSelectedKey, p = (0, P.useMemo)(() => [...d.selectionManager.selectedKeys].map((e) => d.collection.getItem(e)).filter((e) => e != null), [d.selectionManager.selectedKeys, d.collection]), m = am({
		...e,
		value: Array.isArray(l) && l.length === 0 ? null : l
	}), [h, g] = (0, P.useState)(!1), [_] = (0, P.useState)(l);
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
function a_(e) {
	if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useListFormatter.mjs
function o_(e = {}) {
	let { locale: t } = Tt();
	return (0, P.useMemo)(() => new Intl.ListFormat(t, e), [t, e]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Select.mjs
function s_(e) {
	return e && e.__esModule ? e.default : e;
}
var c_ = /*#__PURE__*/ (0, P.createContext)(null), l_ = /*#__PURE__*/ (0, P.createContext)(null), u_ = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, c_);
	let { children: n, isDisabled: r = !1, isInvalid: i = !1, isRequired: a = !1 } = e, o = (0, P.useMemo)(() => typeof n == "function" ? n({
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
	return /*#__PURE__*/ P.createElement(ys, { content: o }, (n) => /*#__PURE__*/ P.createElement(f_, {
		props: e,
		collection: n,
		selectRef: t
	}));
}), d_ = [
	at,
	Mi,
	Ii
];
function f_({ props: e, selectRef: t, collection: n }) {
	let { validationBehavior: r } = Ye(dm) || {}, i = e.validationBehavior ?? r ?? "native", a = i_({
		...e,
		collection: n,
		children: void 0,
		validationBehavior: i
	}), { isFocusVisible: o, focusProps: s } = Ti({ within: !0 }), c = (0, P.useRef)(null), [l, u] = Ze(!e["aria-label"] && !e["aria-labelledby"]), { labelProps: d, triggerProps: f, valueProps: p, menuProps: m, descriptionProps: h, errorMessageProps: g, hiddenSelectProps: _, ...v } = t_({
		...Qe(e),
		label: u,
		validationBehavior: i
	}, a, c), y = (0, P.useMemo)(() => ({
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
	]), b = B({
		...e,
		values: y,
		defaultClassName: "react-aria-Select"
	}), x = H(e, { global: !0 });
	delete x.id;
	let S = (0, P.useRef)(null);
	return /*#__PURE__*/ P.createElement(qe, { values: [
		[c_, e],
		[l_, a],
		[p_, p],
		[at, {
			...d,
			ref: l,
			elementType: "span"
		}],
		[Mi, {
			...f,
			ref: c,
			isPressed: a.isOpen,
			autoFocus: e.autoFocus
		}],
		[pd, a],
		[sd, {
			trigger: "Select",
			triggerRef: c,
			scrollRef: S,
			placement: "bottom start",
			"aria-labelledby": m["aria-labelledby"],
			clearContexts: d_
		}],
		[Mp, {
			...m,
			ref: S
		}],
		[Np, a],
		[Ii, { slots: {
			description: h,
			errorMessage: g
		} }],
		[Ri, v]
	] }, /*#__PURE__*/ P.createElement(V.div, {
		...z(x, b, s),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": a.isFocused || void 0,
		"data-focus-visible": o || void 0,
		"data-open": a.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": v.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, b.children, /*#__PURE__*/ P.createElement(r_, {
		..._,
		autoComplete: e.autoComplete
	})));
}
var p_ = /*#__PURE__*/ (0, P.createContext)(null), m_ = /*#__PURE__*/ rt(function(e, t) {
	[e, t] = Xe(e, t, p_);
	let n = (0, P.useContext)(l_), { placeholder: r } = Ye(c_), i = n.selectedItems.map((e) => {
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
	}), a = o_(), o = (0, P.useMemo)(() => n.selectedItems.map((e) => e?.textValue), [n.selectedItems]), s = n.selectionManager.selectionMode, c = (0, P.useMemo)(() => s === "single" ? o[0] ?? "" : a.format(o), [
		s,
		a,
		o
	]), l = (0, P.useMemo)(() => {
		if (s === "single") return i[0];
		let e = a.formatToParts(o);
		if (e.length === 0) return null;
		let t = 0;
		return e.map((e) => e.type === "element" ? /*#__PURE__*/ P.createElement(P.Fragment, { key: t }, i[t++]) : e.value);
	}, [
		s,
		a,
		o,
		i
	]), u = Zs(s_($g), "react-aria-components"), d = B({
		...e,
		defaultChildren: l ?? r ?? u.format("selectPlaceholder"),
		defaultClassName: "react-aria-SelectValue",
		values: {
			selectedItem: n.selectedItems[0]?.value ?? null,
			selectedItems: (0, P.useMemo)(() => n.selectedItems.map((e) => e.value ?? null), [n.selectedItems]),
			selectedText: c,
			isPlaceholder: n.selectedItems.length === 0,
			state: n
		}
	}), f = H(e, { global: !0 });
	return /*#__PURE__*/ P.createElement(V.span, {
		ref: t,
		...f,
		...d,
		"data-placeholder": n.selectedItems.length === 0 || void 0
	}, /*#__PURE__*/ P.createElement(Ii.Provider, { value: void 0 }, d.children));
}), h_ = No({
	extend: Po,
	base: [
		"flex w-full cursor-default items-center gap-2 rounded-(--field-radius) text-left font-(family-name:--typeface-body) text-control font-(--weight-medium) text-(color:--field-text,var(--color-ink)) [-webkit-tap-highlight-color:transparent] in-data-[show-focus]:outline-2",
		"group-data-invalid/field:not-data-disabled:shadow-invalid forced-colors:group-data-invalid/field:outline-1 forced-colors:group-data-invalid/field:outline-[Mark]",
		"data-disabled:text-muted data-disabled:shadow-none forced-colors:data-disabled:text-[GrayText]"
	],
	variants: {
		variant: {
			raised: "bg-(--field-fill,var(--color-raised)) shadow-field [--shadow-raised-color:var(--field-shadow)] data-disabled:bg-bleed/12",
			filled: "bg-bleed/8 shadow-none data-disabled:bg-bleed/4"
		},
		size: {
			medium: "py-(--field-padding-y) pr-2",
			small: "py-(--field-small-padding-y) pr-1.5"
		},
		hasSwatch: {
			false: "",
			true: "pl-2"
		}
	},
	compoundVariants: [{
		hasSwatch: !1,
		size: "medium",
		class: "pl-(--field-padding-x)"
	}, {
		hasSwatch: !1,
		size: "small",
		class: "pl-(--field-small-padding-x)"
	}],
	defaultVariants: {
		variant: "raised",
		size: "medium"
	}
});
function g_({ label: e, description: t, errorMessage: n, items: r, children: i, variant: a, size: o, start: s, ...c }) {
	return (0, Y.jsxs)(u_, {
		...c,
		className: J(c.className, Lo),
		children: [
			e && (0, Y.jsx)(zo, {
				className: "pb-0.5",
				children: e
			}),
			(0, Y.jsxs)(Ni, {
				className: h_({
					variant: a,
					size: o
				}),
				children: [
					s && (0, Y.jsx)("span", {
						className: "-ms-0.5 -me-0.5 flex shrink-0 items-center text-muted",
						children: s
					}),
					(0, Y.jsx)(m_, {
						className: "min-w-0 flex-1 truncate data-[placeholder]:text-(color:--field-placeholder,var(--color-muted))",
						children: ({ isPlaceholder: e, selectedText: t, defaultChildren: n }) => e ? n : t
					}),
					(0, Y.jsx)(ns, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })
				]
			}),
			t && (0, Y.jsx)(Bo, { children: t }),
			(0, Y.jsx)(Vo, { children: n }),
			(0, Y.jsx)(Jp, {
				className: "max-w-[max(var(--trigger-width),20rem)] min-w-(--trigger-width)",
				children: (0, Y.jsx)(Hp, {
					items: r,
					children: i
				})
			})
		]
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useModal.mjs
var __ = /*#__PURE__*/ P.createContext(null);
function v_(e) {
	let { children: t } = e, n = (0, P.useContext)(__), [r, i] = (0, P.useState)(0), a = (0, P.useMemo)(() => ({
		parent: n,
		modalCount: r,
		addModal() {
			i((e) => e + 1), n && n.addModal();
		},
		removeModal() {
			i((e) => e - 1), n && n.removeModal();
		}
	}), [n, r]);
	return /*#__PURE__*/ P.createElement(__.Provider, { value: a }, t);
}
function y_() {
	let e = (0, P.useContext)(__);
	return { modalProviderProps: { "aria-hidden": e && e.modalCount > 0 ? !0 : void 0 } };
}
function b_(e) {
	let { modalProviderProps: t } = y_();
	return /*#__PURE__*/ P.createElement("div", {
		"data-overlay-container": !0,
		...e,
		...t
	});
}
function x_(e) {
	return /*#__PURE__*/ P.createElement(v_, null, /*#__PURE__*/ P.createElement(b_, e));
}
function S_(e) {
	let t = Me(), { portalContainer: n = t ? null : document.body, ...r } = e, { getContainer: i } = ed();
	if (!e.portalContainer && i && (n = i()), P.useEffect(() => {
		if (n?.closest("[data-overlay-container]")) throw Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
	}, [n]), !n) return null;
	let a = /*#__PURE__*/ P.createElement(x_, r);
	return /*#__PURE__*/ li.createPortal(a, n);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/tooltip/useTooltipTriggerState.mjs
var C_ = 1500, w_ = 500, T_ = {}, E_ = 0, D_ = !1, O_ = null, k_ = null;
function A_(e = {}) {
	let { delay: t = C_, closeDelay: n = w_ } = e, { isOpen: r, open: i, close: a } = rd(e), [o, s] = (0, P.useState)(!1), c = (0, P.useMemo)(() => `${++E_}`, []), l = (0, P.useRef)(null), u = (0, P.useRef)(a), d = () => {
		T_[c] = m;
	}, f = () => {
		for (let e in T_) e !== c && (T_[e](!0, !0), delete T_[e]);
	}, p = (e) => {
		l.current && clearTimeout(l.current), l.current = null, f(), d(), s(!!e), D_ = !0, i(), O_ &&= (clearTimeout(O_), null), k_ &&= (clearTimeout(k_), null);
	}, m = (e, t) => {
		s(!!t), e || n <= 0 ? (l.current && clearTimeout(l.current), l.current = null, u.current()) : l.current ||= setTimeout(() => {
			l.current = null, u.current();
		}, n), O_ &&= (clearTimeout(O_), null), D_ && (k_ && clearTimeout(k_), k_ = setTimeout(() => {
			delete T_[c], k_ = null, D_ = !1;
		}, Math.max(w_, n)));
	}, h = () => {
		f(), d(), !r && !D_ ? (O_ && clearTimeout(O_), O_ = setTimeout(() => {
			O_ = null, D_ = !0, p(!1);
		}, t)) : r || p(!0);
	};
	return (0, P.useEffect)(() => {
		u.current = a;
	}, [a]), (0, P.useEffect)(() => () => {
		l.current && clearTimeout(l.current), T_[c] && delete T_[c];
	}, [c]), {
		isOpen: r,
		shouldSkipAnimation: o,
		open: (e) => {
			!e && t > 0 && !l.current ? h() : p(D_);
		},
		close: m
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/tooltip/useTooltip.mjs
function j_(e, t) {
	let n = H(e, { labelable: !0 }), { hoverProps: r } = ji({
		onHoverStart: () => t?.open(!0),
		onHoverEnd: () => t?.close()
	});
	return { tooltipProps: z(n, r, { role: "tooltip" }) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/tooltip/useTooltipTrigger.mjs
function M_(e, t, n) {
	let { isDisabled: r, trigger: i, shouldCloseOnPress: a = !0 } = e, o = Re(), s = (0, P.useRef)(!1), c = (0, P.useRef)(!1), l = () => {
		(s.current || c.current) && t.open(c.current);
	}, u = (e) => {
		!s.current && !c.current && t.close(e);
	};
	(0, P.useEffect)(() => {
		let e = (e) => {
			n && n.current && e.key === "Escape" && (e.stopPropagation(), t.close(!0));
		};
		if (t.isOpen) return document.addEventListener("keydown", e, !0), () => {
			document.removeEventListener("keydown", e, !0);
		};
	}, [n, t]);
	let d = () => {
		i !== "focus" && (hr() === "pointer" ? s.current = !0 : s.current = !1, l());
	}, f = () => {
		i !== "focus" && (c.current = !1, s.current = !1, u());
	}, p = () => {
		a && (c.current = !1, s.current = !1, u(!0));
	}, m = () => {
		mr() && (c.current = !0, l());
	}, h = () => {
		c.current = !1, s.current = !1, u(!0);
	}, { hoverProps: g } = ji({
		isDisabled: r,
		onHoverStart: d,
		onHoverEnd: f
	}), { focusableProps: _ } = Jr({
		isDisabled: r,
		onFocus: m,
		onBlur: h
	}, n);
	return {
		triggerProps: {
			"aria-describedby": t.isOpen ? o : void 0,
			...z(_, g, {
				onPointerDown: p,
				onKeyDown: p
			}),
			tabIndex: void 0
		},
		tooltipProps: { id: o }
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Tooltip.mjs
var N_ = /*#__PURE__*/ (0, P.createContext)(null), P_ = /*#__PURE__*/ (0, P.createContext)(null);
function F_(e) {
	let t = A_(e), n = (0, P.useRef)(null), { triggerProps: r, tooltipProps: i } = M_(e, t, n);
	return /*#__PURE__*/ P.createElement(qe, { values: [[N_, t], [P_, {
		...i,
		triggerRef: n
	}]] }, /*#__PURE__*/ P.createElement(qr, {
		...r,
		ref: n
	}, e.children));
}
var I_ = /*#__PURE__*/ (0, P.forwardRef)(function({ UNSTABLE_portalContainer: e, ...t }, n) {
	[t, n] = Xe(t, n, P_);
	let r = (0, P.useContext)(N_), i = A_(t), a = t.isOpen != null || t.defaultOpen != null || !r ? i : r, o = ad(n, a.isOpen), s = t.isExiting || !a.shouldSkipAnimation && o || !1;
	return !a.isOpen && !s ? null : /*#__PURE__*/ P.createElement(S_, { portalContainer: e }, /*#__PURE__*/ P.createElement(L_, {
		...t,
		tooltipRef: n,
		isExiting: s
	}));
});
function L_(e) {
	let t = (0, P.useContext)(N_), n = (0, P.useRef)(null), { overlayProps: r, arrowProps: i, placement: a, triggerAnchorPoint: o } = cl({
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
	}), s = id(e.tooltipRef, !!a), c = e.isEntering || !t.shouldSkipAnimation && s || !1, l = B({
		...e,
		defaultClassName: "react-aria-Tooltip",
		values: {
			placement: a,
			isEntering: c,
			isExiting: e.isExiting,
			state: t
		}
	});
	e = z(e, r);
	let { tooltipProps: u } = j_(e, t), d = H(e, { global: !0 });
	return /*#__PURE__*/ P.createElement(V.div, {
		...z(d, l, u),
		ref: e.tooltipRef,
		style: {
			...r.style,
			"--trigger-anchor-point": o ? `${o.x}px ${o.y}px` : void 0,
			...l.style
		},
		"data-placement": a ?? void 0,
		"data-entering": c || void 0,
		"data-exiting": e.isExiting || void 0
	}, /*#__PURE__*/ P.createElement(Tc.Provider, { value: {
		...i,
		placement: a,
		ref: n
	} }, l.children));
}
// ../ui/lib/Keyboard.js
var R_ = (0, P.createContext)("raised"), z_ = No({
	base: "font-(family-name:--typeface-body) whitespace-nowrap",
	variants: { variant: {
		raised: "mx-[0.25ch] inline-block min-w-[calc(1lh+var(--keyboard-padding-y)*2)] text-center rounded-(--keyboard-radius) bg-(--keyboard-fill,var(--color-raised)) px-(--keyboard-padding-x) py-(--keyboard-padding-y) text-(color:--keyboard-text,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--keyboard-shadow)]",
		plain: "text-current/64"
	} }
}), B_ = {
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
}, V_ = RegExp(`[${Object.keys(B_).join("")}]|[^${Object.keys(B_).join("")}]+`, "gu"), H_ = (e) => (e.match(V_) ?? []).map((e) => e.trim()).filter(Boolean), U_ = "not-first:ms-[0.2em]";
function W_(e) {
	return typeof e == "string" ? H_(e).map((e, t) => {
		let n = B_[e];
		return n ? (0, Y.jsxs)("span", {
			className: U_,
			children: [(0, Y.jsx)("svg", {
				"aria-hidden": "true",
				viewBox: `0 0 ${n.width} 12`,
				className: "inline-block h-[1cap] overflow-visible align-baseline",
				style: { width: `calc(1cap * ${n.width / 12})` },
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: (0, Y.jsx)("path", { d: n.path })
			}), (0, Y.jsx)("span", {
				className: "sr-only",
				children: e
			})]
		}, t) : (0, Y.jsx)("span", {
			className: U_,
			children: e
		}, t);
	}) : e;
}
function G_({ variant: e, children: t, ...n }) {
	let r = Ye(Cc)?.id != null, i = (0, P.useContext)(R_);
	return (0, Y.jsx)(wc, {
		"aria-hidden": r || void 0,
		...n,
		className: z_({
			variant: e ?? i,
			className: n.className
		}),
		children: W_(t)
	});
}
// ../ui/lib/Tooltip.js
var K_ = No({ base: ["max-w-64 rounded-(--tooltip-radius) bg-(--tooltip-fill,var(--color-inverse)) px-(--tooltip-padding-x) py-(--tooltip-padding-y) font-(family-name:--typeface-body) text-label text-(color:--tooltip-text,var(--color-paper)) [&_kbd]:ms-2", "data-entering:animate-enter motion-reduce:data-entering:animate-fade-in data-exiting:animate-fade-out"] });
function q_({ showArrow: e = !1, children: t, ...n }) {
	return (0, Y.jsxs)(I_, {
		offset: 8,
		...n,
		className: Je(n.className, (e) => K_({ className: e })),
		children: [e && (0, Y.jsx)(Ec, {
			className: "group",
			children: (0, Y.jsx)("svg", {
				"aria-hidden": "true",
				width: 10,
				height: 5,
				viewBox: "0 0 10 5",
				className: "block fill-inverse group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90",
				children: (0, Y.jsx)("path", { d: "M0 0 5 5 10 0Z" })
			})
		}), (0, Y.jsx)(R_.Provider, {
			value: "plain",
			children: t
		})]
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useToggleButton.mjs
function J_(e, t, n) {
	let { isSelected: r } = t, { isPressed: i, buttonProps: a } = Ci({
		...e,
		onPress: be(t.toggle, e.onPress)
	}, n);
	return {
		isPressed: i,
		isSelected: r,
		isDisabled: e.isDisabled || !1,
		buttonProps: z(a, { "aria-pressed": r })
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/toolbar/useToolbar.mjs
function Y_(e, t) {
	let { "aria-label": n, "aria-labelledby": r, orientation: i = "horizontal" } = e, [a, o] = (0, P.useState)(!1);
	R(() => {
		o(!!(t.current && t.current.parentElement?.closest("[role=\"toolbar\"]")));
	});
	let { direction: s } = Tt(), c = s === "rtl" && i === "horizontal", l = Fl(t), u = (e) => {
		if (W(e.currentTarget, K(e))) {
			if (i === "horizontal" && e.key === "ArrowRight" || i === "vertical" && e.key === "ArrowDown") c ? l.focusPrevious() : l.focusNext();
			else if (i === "horizontal" && e.key === "ArrowLeft" || i === "vertical" && e.key === "ArrowUp") c ? l.focusNext() : l.focusPrevious();
			else if (e.key === "Tab") {
				d.current = G(), e.shiftKey ? l.focusFirst() : l.focusLast();
				return;
			} else return;
			e.stopPropagation(), e.preventDefault();
		}
	}, d = (0, P.useRef)(null), f = (e) => {
		!W(e.currentTarget, e.relatedTarget) && !d.current && (d.current = K(e));
	}, p = (e) => {
		d.current && !W(e.currentTarget, e.relatedTarget) && W(t.current, K(e)) && (d.current?.focus(), d.current = null);
	};
	return { toolbarProps: {
		...H(e, { labelable: !0 }),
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
function X_(e, t, n) {
	let { isDisabled: r } = e, { toolbarProps: i } = Y_(e, n);
	return { groupProps: {
		...i,
		role: t.selectionMode === "single" ? "radiogroup" : i.role,
		"aria-disabled": r
	} };
}
function Z_(e, t, n) {
	let r = {
		isSelected: t.selectedKeys.has(e.id),
		defaultSelected: !1,
		setSelected(n) {
			t.setSelected(e.id, n);
		},
		toggle() {
			t.toggleKey(e.id);
		}
	}, { isPressed: i, isSelected: a, isDisabled: o, buttonProps: s } = J_({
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
function Q_(e, t, n) {
	let { labelProps: r, inputProps: i, isSelected: a, ...o } = bm(e, t, n);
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
var $_ = /*#__PURE__*/ (0, P.createContext)(null), ev = /*#__PURE__*/ (0, P.createContext)(null), tv = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	let { inputRef: n = null, ...r } = e;
	[e, t] = Xe(r, t, $_);
	let i = Ge((0, P.useMemo)(() => Ve(n, e.inputRef === void 0 ? null : e.inputRef), [n, e.inputRef])), a = xm(e), o = Q_({
		...Qe(e),
		children: typeof e.children == "function" || e.children
	}, a, i);
	return /*#__PURE__*/ P.createElement(qe, { values: [[ev, a], [nv, {
		...o,
		inputRef: i,
		defaultClassName: "react-aria-Switch"
	}]] }, /*#__PURE__*/ P.createElement(rv, {
		...e,
		ref: t
	}));
}), nv = /*#__PURE__*/ (0, P.createContext)(null), rv = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	let { labelProps: n, inputProps: r, isSelected: i, isDisabled: a, isReadOnly: o, isPressed: s, isInvalid: c, inputRef: l, defaultClassName: u, isRequired: d } = (0, P.useContext)(nv), { isFocused: f, isFocusVisible: p, focusProps: m } = Ti(), h = a || o, g = (0, P.useContext)(ev), { hoverProps: _, isHovered: v } = ji({
		...e,
		isDisabled: h
	}), y = B({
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
	}), b = H(e, { global: !0 });
	return delete b.id, delete b.onClick, /*#__PURE__*/ P.createElement(V.label, {
		...z(b, n, _, y),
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
	}, /*#__PURE__*/ P.createElement(Yu, { elementType: "span" }, /*#__PURE__*/ P.createElement("input", {
		...z(r, m),
		ref: l
	})), y.children);
}), iv = No({
	slots: {
		track: [
			Po(),
			"relative my-[calc((1lh-1rem)/2)] flex w-7 shrink-0 items-center p-0.5 transition-colors duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2",
			Cm,
			"group-not-data-selected/choice:[--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),var(--dark-edge))] group-not-data-selected/choice:group-not-data-disabled/choice:bg-[light-dark(color-mix(in_oklab,var(--bleed)_16%,transparent),var(--color-raised))]",
			"group-data-selected/choice:group-not-data-disabled/choice:bg-(--switch-on-fill,var(--color-tone-success)) forced-colors:group-data-selected/choice:bg-[Highlight]",
			"group-not-data-disabled/choice:inset-shadow-well group-data-disabled/choice:bg-bleed/12 forced-colors:group-data-disabled/choice:border-[GrayText]"
		],
		on: "absolute inset-y-0 start-0.5 hidden w-2 items-center justify-center text-white on-off-labels:flex group-data-disabled/choice:text-muted",
		off: "absolute inset-y-0 end-0.5 hidden w-2 items-center justify-center on-off-labels:flex",
		handle: [
			"relative h-3 w-4 shrink-0 bg-(--switch-handle,var(--color-knob)) shadow-handle [transition:translate_var(--duration-slow)_var(--ease-spring),width_var(--duration-slow)_var(--ease-spring),background-color_200ms_var(--ease-standard)] forced-colors:bg-[ButtonText] motion-reduce:transition-none",
			"group-data-selected/choice:translate-x-[calc(1.5rem-100%)] rtl:group-data-selected/choice:translate-x-[calc(100%-1.5rem)] group-data-selected/choice:group-not-data-disabled/choice:bg-(--switch-on-handle,var(--color-white)) forced-colors:group-data-selected/choice:group-not-data-disabled/choice:bg-[HighlightText]",
			"group-data-hovered/choice:group-not-data-pressed/choice:w-4.5 group-hover/choice:group-not-data-disabled/choice:group-not-data-pressed/choice:w-4.5 group-data-pressed/choice:w-5",
			"group-data-disabled/choice:bg-[light-dark(var(--color-white),color-mix(in_oklab,var(--color-knob)_50%,transparent))] group-data-disabled/choice:shadow-none forced-colors:group-data-disabled/choice:bg-[GrayText]"
		]
	},
	variants: { shape: {
		rounded: {
			track: "rounded-(--switch-radius)",
			handle: "rounded-[calc(var(--switch-radius)-2px)]"
		},
		full: {
			track: "rounded-full",
			handle: "rounded-full"
		}
	} },
	defaultVariants: { shape: "rounded" }
}), av = No({
	slots: {
		base: "",
		text: "flex min-w-0 flex-col",
		description: "font-(family-name:--typeface-body) text-control text-muted"
	},
	variants: { isInGroup: { true: { base: "border-t border-bleed/8 py-(--switch-group-padding-y) first:border-t-0 first:pt-0 last:pb-0" } } }
}), ov = (0, P.createContext)(!1);
function sv({ shape: e, placement: t, description: n, ...r }) {
	let i = (0, P.useContext)(ov), a = (0, P.useId)(), o = (0, P.useId)(), s = av({ isInGroup: i });
	return (0, Y.jsx)(tv, {
		...r,
		"aria-labelledby": r["aria-labelledby"] ?? (n ? a : void 0),
		"aria-describedby": [r["aria-describedby"], n ? o : void 0].filter(Boolean).join(" ") || void 0,
		className: Je(r.className, (e) => Sm({
			placement: t ?? (i ? "end" : "start"),
			isInRow: i,
			className: s.base({ className: e })
		})),
		children: Je(r.children, (t) => {
			let r = iv({ shape: e });
			return (0, Y.jsxs)(Y.Fragment, { children: [(0, Y.jsxs)("span", {
				className: r.track(),
				children: [
					(0, Y.jsx)("span", {
						"aria-hidden": !0,
						className: r.on(),
						children: (0, Y.jsx)("span", { className: "h-1.5 w-px rounded-full bg-current" })
					}),
					(0, Y.jsx)("span", {
						"aria-hidden": !0,
						className: r.off(),
						children: (0, Y.jsx)("span", { className: "size-1 rounded-full border border-muted" })
					}),
					(0, Y.jsx)("span", { className: r.handle() })
				]
			}), n ? (0, Y.jsxs)("span", {
				className: s.text(),
				children: [(0, Y.jsx)("span", {
					id: a,
					children: t
				}), (0, Y.jsx)("span", {
					id: o,
					className: s.description(),
					children: n
				})]
			}) : t] });
		})
	});
}
Fo();
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/toggle/useToggleGroupState.mjs
function cv(e) {
	let { selectionMode: t = "single", disallowEmptySelection: n, isDisabled: r = !1 } = e, [i, a] = yc((0, P.useMemo)(() => e.selectedKeys ? new Set(e.selectedKeys) : void 0, [e.selectedKeys]), (0, P.useMemo)(() => e.defaultSelectedKeys ? new Set(e.defaultSelectedKeys) : /* @__PURE__ */ new Set(), [e.defaultSelectedKeys]), e.onSelectionChange);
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
var lv = /*#__PURE__*/ (0, P.createContext)({}), uv = /*#__PURE__*/ (0, P.createContext)(null), dv = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, lv);
	let n = cv(e), { groupProps: r } = X_(e, n, t), i = B({
		...e,
		values: {
			orientation: e.orientation || "horizontal",
			isDisabled: n.isDisabled,
			state: n
		},
		defaultClassName: "react-aria-ToggleButtonGroup"
	}), a = H(e, { global: !0 });
	return /*#__PURE__*/ P.createElement(V.div, {
		...z(a, i, r),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || "horizontal",
		"data-disabled": e.isDisabled || void 0
	}, /*#__PURE__*/ P.createElement(uv.Provider, { value: n }, /*#__PURE__*/ P.createElement(hd, null, i.children)));
}), fv = /*#__PURE__*/ (0, P.createContext)({}), pv = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	[e, t] = Xe(e, t, fv);
	let n = (0, P.useContext)(uv), r = xm(n && e.id != null ? {
		isSelected: n.selectedKeys.has(e.id),
		onChange(t) {
			n.setSelected(e.id, t);
		}
	} : e), { buttonProps: i, isPressed: a, isSelected: o, isDisabled: s } = n && e.id != null ? Z_({
		...e,
		id: e.id
	}, n, t) : J_({
		...e,
		id: e.id == null ? void 0 : String(e.id)
	}, r, t), { focusProps: c, isFocused: l, isFocusVisible: u } = Ti(e), { hoverProps: d, isHovered: f } = ji({
		...e,
		isDisabled: s
	}), p = B({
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
	}), m = H(e, { global: !0 });
	return delete m.id, delete m.onClick, /*#__PURE__*/ P.createElement(V.button, {
		...z(m, p, i, c, d),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": l || void 0,
		"data-disabled": s || void 0,
		"data-pressed": a || void 0,
		"data-selected": o || void 0,
		"data-hovered": f || void 0,
		"data-focus-visible": u || void 0
	}, /*#__PURE__*/ P.createElement(_d.Provider, { value: { isSelected: o } }, p.children));
}), mv = No({
	base: "group/toggle isolate inline-flex gap-(--gap) rounded-(--toggle-button-group-radius) p-(--inset) [--divider:light-dark(color-mix(in_oklab,var(--bleed)_14%,transparent),color-mix(in_oklab,white_10%,transparent))] [--chosen-tint:var(--toggle-button-group-raised-chosen-fill,var(--color-chosen-tint))] [--chosen-edge:light-dark(color-mix(in_oklab,var(--bleed)_16%,transparent),var(--dark-edge))] [--chosen:var(--toggle-button-group-chosen-fill,var(--color-chosen))] [--inset:var(--toggle-button-group-inset)] forced-colors:border forced-colors:border-[ButtonBorder]",
	variants: {
		orientation: {
			horizontal: "",
			vertical: "flex-col"
		},
		width: {
			hug: "[:where(&)]:w-fit",
			fill: "[:where(&)]:w-full"
		},
		variant: {
			well: "bg-[light-dark(color-mix(in_oklab,var(--bleed)_8%,transparent),color-mix(in_oklab,black_24%,transparent))] [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),var(--dark-edge))] not-data-disabled:inset-shadow-well",
			raised: "bg-raised [--edge:var(--chosen-edge)] not-data-disabled:shadow-raised data-disabled:bg-bleed/8",
			ghost: ""
		}
	},
	defaultVariants: { width: "hug" }
}), hv = No({
	base: [
		"inline-flex cursor-default items-center justify-center gap-1.5 group-data-[width=fill]/toggle:flex-1 rounded-[calc(var(--toggle-button-group-radius)-var(--inset,0px))] font-(family-name:--typeface-body) text-control font-(--toggle-button-group-font-weight) text-muted [&>svg]:my-[calc((1lh-1rem)/2)] transition-[color,background-color] duration-fast ease-standard group-data-[size=small]/toggle:px-2 group-data-[size=small]/toggle:py-0.5 motion-reduce:transition-none [:where(&)]:relative",
		"forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:not-data-disabled:text-[HighlightText]",
		"data-hovered:not-data-selected:text-ink hover:enabled:not-data-selected:text-ink",
		"forced-colors:data-disabled:text-[GrayText]"
	],
	variants: {
		isInGroup: {
			false: ["px-3 py-1.5", Po()],
			true: [
				"px-2.5 py-1",
				[
					"before:pointer-events-none before:absolute before:inset-y-1 before:left-[calc(var(--gap)/-2-0.5px)] before:w-px before:rounded-full before:bg-(--divider) before:opacity-0 before:transition-opacity before:duration-fast motion-reduce:before:transition-none",
					"group-data-[orientation=vertical]/toggle:before:inset-x-3 group-data-[orientation=vertical]/toggle:before:inset-y-auto group-data-[orientation=vertical]/toggle:before:top-[calc(var(--gap)/-2-0.5px)] group-data-[orientation=vertical]/toggle:before:h-px group-data-[orientation=vertical]/toggle:before:w-auto",
					"group-data-[divided]/toggle:not-first:before:opacity-100",
					"data-[selected]:before:opacity-0! data-[pressed]:before:opacity-0! [[data-selected]+&]:before:opacity-0! [[data-pressed]+&]:before:opacity-0!",
					"data-[focus-visible]:before:opacity-0! [[data-focus-visible]+&]:before:opacity-0! data-[show-focus]:before:opacity-0! [[data-show-focus]+&]:before:opacity-0!",
					"focus-visible:not-data-focused:before:opacity-0! [:focus-visible:not([data-focused])+&]:before:opacity-0!"
				],
				["outline-0 after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-[inherit] after:outline-offset-2 after:outline-ink forced-colors:after:outline-[Highlight]", "data-[show-focus]:after:outline-2 data-focus-visible:after:outline-2 focus-visible:not-data-focused:after:outline-2"]
			]
		},
		variant: {
			well: "data-selected:not-data-disabled:text-ink",
			raised: ["data-selected:bg-(--chosen-tint) data-selected:not-data-disabled:text-(color:--toggle-button-group-raised-chosen-text,var(--color-on-chosen-tint)) data-selected:data-disabled:bg-bleed/12", "data-hovered:not-data-selected:bg-[light-dark(color-mix(in_oklab,var(--bleed)_4%,transparent),var(--color-panel))] hover:enabled:not-data-selected:bg-[light-dark(color-mix(in_oklab,var(--bleed)_4%,transparent),var(--color-panel))]"],
			ghost: ["data-selected:bg-(--chosen-tint) data-selected:not-data-disabled:text-(color:--toggle-button-group-raised-chosen-text,var(--color-on-chosen-tint)) data-selected:data-disabled:bg-bleed/12", "data-hovered:not-data-selected:bg-bleed/4 hover:enabled:not-data-selected:bg-bleed/4"]
		},
		hasIndicator: { false: "" }
	},
	compoundVariants: [{
		variant: "well",
		hasIndicator: !1,
		class: ["data-selected:bg-(--chosen) data-selected:shadow-raised data-selected:[--edge:var(--chosen-edge)] data-selected:data-disabled:bg-bleed/12 data-selected:data-disabled:shadow-none", "data-hovered:not-data-selected:bg-bleed/4 hover:enabled:not-data-selected:bg-bleed/4"]
	}, {
		hasIndicator: !1,
		isInGroup: !0,
		class: "data-[hovered]:before:opacity-0! [[data-hovered]+&]:before:opacity-0! hover:enabled:before:opacity-0! [:hover:enabled+&]:before:opacity-0!"
	}]
}), gv = "absolute top-0 left-0 -z-10 size-full rounded-[inherit] bg-(--chosen) shadow-raised [--edge:var(--chosen-edge)] transition-[translate,width,height] duration-base ease-move group-data-[disabled]/toggle:bg-bleed/12 group-data-[disabled]/toggle:shadow-none motion-reduce:transition-none", _v = (0, P.createContext)("well");
function vv() {
	let e = (0, P.useRef)(null);
	return (0, P.useLayoutEffect)(() => {
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				let t = e.current?.style;
				t && (t.translate = "", t.width = "", t.height = "");
			});
		});
		return () => cancelAnimationFrame(t);
	}, []), (0, Y.jsx)(vd, {
		ref: e,
		className: gv
	});
}
var yv = {
	0: "[--gap:0px]",
	1: "[--gap:1px]",
	2: "[--gap:2px]",
	4: "[--gap:4px]"
};
function bv({ size: e = "medium", selectionMode: t = "single", disallowEmptySelection: n = t === "single", gap: r = 2, variant: i = t === "multiple" ? "raised" : "well", hasDividers: a = i !== "ghost", width: o = "hug", ...s }) {
	return (0, Y.jsx)(_v, {
		value: i,
		children: (0, Y.jsx)(dv, {
			"data-size": e,
			"data-divided": a || void 0,
			"data-width": o,
			selectionMode: t,
			disallowEmptySelection: n,
			...s,
			className: Je(s.className, (e) => mv({
				orientation: s.orientation ?? "horizontal",
				variant: i,
				width: o,
				className: [yv[r], e]
			}))
		})
	});
}
function xv(e) {
	let t = (0, P.useContext)(uv), n = (0, P.useContext)(_v), r = t?.selectionMode === "single" && n === "well";
	return (0, Y.jsx)(pv, {
		...e,
		className: Je(e.className, (e) => hv({
			isInGroup: t != null,
			variant: n,
			hasIndicator: r,
			className: e
		})),
		children: Je(e.children, (e) => (0, Y.jsxs)(Y.Fragment, { children: [r && (0, Y.jsx)(vv, {}), e] }))
	});
}
// ../../node_modules/.pnpm/scheduler@0.28.0/node_modules/scheduler/cjs/scheduler.production.js
var Sv = /* @__PURE__ */ d(((e) => {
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
				t !== null && A(x, t.startTime - e);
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
								u !== null && A(x, u.startTime - t), i = !1;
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
		var k = new MessageChannel(), ee = k.port2;
		k.port1.onmessage = D, O = function() {
			ee.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function A(t, n) {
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, A(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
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
})), Cv = /* @__PURE__ */ d(((e, t) => {
	t.exports = Sv();
})), wv = /* @__PURE__ */ d(((e) => {
	var t = Cv(), n = ce(), r = ci();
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
	var w = Object.assign, T = Symbol.for("react.element"), E = Symbol.for("react.transitional.element"), D = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), A = Symbol.for("react.consumer"), te = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), N = Symbol.for("react.lazy"), ie = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), oe = Symbol.for("react.memo_cache_sentinel"), se = Symbol.for("react.view_transition"), le = Symbol.for("react.recoverable"), ue = Symbol.iterator;
	function de(e) {
		return typeof e != "object" || !e ? null : (e = ue && e[ue] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var P = Symbol.for("react.client.reference");
	function fe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === P ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case O: return "Fragment";
			case ee: return "Profiler";
			case k: return "StrictMode";
			case M: return "Suspense";
			case ne: return "SuspenseList";
			case ie: return "Activity";
			case se: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case D: return "Portal";
			case te: return e.displayName || "Context";
			case A: return (e._context.displayName || "Context") + ".Consumer";
			case j:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case re: return t = e.displayName || null, t === null ? fe(e.type) || "Memo" : t;
			case N:
				t = e._payload, e = e._init;
				try {
					return fe(e(t));
				} catch {}
		}
		return null;
	}
	var pe = Array.isArray, F = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, me = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, he = [], ge = -1;
	function _e(e) {
		return { current: e };
	}
	function L(e) {
		0 > ge || (e.current = he[ge], he[ge] = null, ge--);
	}
	function ve(e, t) {
		ge++, he[ge] = e.current, e.current = t;
	}
	var ye = _e(null), be = _e(null), R = _e(null), xe = _e(null);
	function Se(e, t) {
		switch (ve(R, t), ve(be, e), ve(ye, null), t.nodeType) {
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
		L(ye), ve(ye, e);
	}
	function Ce() {
		L(ye), L(be), L(R);
	}
	function we(e) {
		var t = e.memoizedState;
		t !== null && (oh._currentValue = t.memoizedState, ve(xe, e)), t = ye.current;
		var n = up(t, e.type);
		t !== n && (ve(be, e), ve(ye, n));
	}
	function Te(e) {
		be.current === e && (L(ye), L(be)), xe.current === e && (L(xe), oh._currentValue = me);
	}
	var Ee, De;
	function Oe(e) {
		if (Ee === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Ee = t && t[1] || "", De = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Ee + e + De;
	}
	var ke = !1;
	function Ae(e, t) {
		if (!e || ke) return "";
		ke = !0;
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
			ke = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Oe(n) : "";
	}
	function je(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Oe(e.type);
			case 16: return Oe("Lazy");
			case 13: return e.child !== t && t !== null ? Oe("Suspense Fallback") : Oe("Suspense");
			case 19: return Oe("SuspenseList");
			case 0:
			case 15: return Ae(e.type, !1);
			case 11: return Ae(e.type.render, !1);
			case 1: return Ae(e.type, !0);
			case 31: return Oe("Activity");
			case 30: return Oe("ViewTransition");
			default: return "";
		}
	}
	function Me(e) {
		try {
			var t = "", n = null;
			do
				t += je(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ne = Object.prototype.hasOwnProperty, Pe = t.unstable_scheduleCallback, Fe = t.unstable_cancelCallback, Ie = t.unstable_shouldYield, Le = t.unstable_requestPaint, Re = t.unstable_now, ze = t.unstable_getCurrentPriorityLevel, Be = t.unstable_ImmediatePriority, Ve = t.unstable_UserBlockingPriority, He = t.unstable_NormalPriority, Ue = t.unstable_LowPriority, We = t.unstable_IdlePriority, z = t.log, Ge = t.unstable_setDisableYieldValue, Ke = null, qe = null;
	function B(e) {
		if (typeof z == "function" && Ge(e), qe && typeof qe.setStrictMode == "function") try {
			qe.setStrictMode(Ke, e);
		} catch {}
	}
	var Je = Math.clz32 ? Math.clz32 : Ze, Ye = Math.log, Xe = Math.LN2;
	function Ze(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ye(e) / Xe | 0) | 0;
	}
	var Qe = 256, $e = 262144, et = 4194304;
	function V(e) {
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
	function tt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = V(n))) : i = V(o) : i = V(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = V(n))) : i = V(o)) : i = V(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function nt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function rt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Je(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function it(e, t) {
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
	function at() {
		var e = et;
		return et <<= 1, !(et & 62914560) && (et = 4194304), e;
	}
	function ot(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function st(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ct(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Je(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && lt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function lt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Je(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ut(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Je(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function dt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ft(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ft(e) {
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
	function H(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function pt() {
		var e = I.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Sh(e.type)) : e;
	}
	function mt(e, t) {
		var n = I.p;
		try {
			return I.p = e, t();
		} finally {
			I.p = n;
		}
	}
	var ht = Math.random().toString(36).slice(2), gt = "__reactFiber$" + ht, _t = "__reactProps$" + ht, vt = "__reactContainer$" + ht, yt = "__reactEvents$" + ht, bt = "__reactListeners$" + ht, xt = "__reactHandles$" + ht, St = "__reactResources$" + ht, Ct = "__reactMarker$" + ht, wt = "__reactLoad$" + ht;
	function Tt(e) {
		delete e[gt], delete e[_t], delete e[bt], delete e[xt];
	}
	function Et(e) {
		var t;
		if (t = e[gt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[vt] || n[gt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = dm(e); e !== null;) {
					if (n = e[gt]) return n;
					e = dm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Dt(e) {
		if (e = e[gt] || e[vt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Ot(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function kt(e) {
		var t = e[St];
		return t ||= e[St] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function At(e) {
		e[Ct] = !0;
	}
	function jt(e) {
		e[wt] = void 0;
	}
	var Mt = /* @__PURE__ */ new Set(), Nt = {};
	function Pt(e, t) {
		Ft(e, t), Ft(e + "Capture", t);
	}
	function Ft(e, t) {
		for (Nt[e] = t, e = 0; e < t.length; e++) Mt.add(t[e]);
	}
	var It = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Lt = {}, Rt = {};
	function zt(e) {
		return Ne.call(Rt, e) ? !0 : Ne.call(Lt, e) ? !1 : It.test(e) ? Rt[e] = !0 : (Lt[e] = !0, !1);
	}
	var Bt = !1;
	function Vt() {
		var e = Bt;
		return Bt = !1, e;
	}
	function Ht(e, t, n) {
		if (zt(t)) {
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
	function Ut(e, t, n) {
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
	function Wt(e, t, n, r) {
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
	function Gt(e) {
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
	function Kt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function qt(e, t, n) {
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
	function Jt(e) {
		if (!e._valueTracker) {
			var t = Kt(e) ? "checked" : "value";
			e._valueTracker = qt(e, t, "" + e[t]);
		}
	}
	function Yt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Kt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var Xt = /[\n"\\]/g;
	function Zt(e) {
		return e.replace(Xt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Qt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : en(e, Gt(n)) : o === "number" && e.value == t ? en(e, Gt(e.value)) : en(e, Gt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Gt(s) : e.removeAttribute("name");
	}
	function $t(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Jt(e);
				return;
			}
			n = n == null ? "" : "" + Gt(n), t = t == null ? n : "" + Gt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Jt(e);
	}
	function en(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function tn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Gt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function U(e, t, n) {
		t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Gt(n);
	}
	function nn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (pe(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Gt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Jt(e);
	}
	function rn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var an = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function on(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || an.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function sn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", Bt = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (on(e, a, r), Bt = !0);
		} else for (var o in t) t.hasOwnProperty(o) && on(e, o, t[o]);
	}
	function cn(e) {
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
	var ln = /* @__PURE__ */ new Map([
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
	]), un = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function dn(e) {
		return un.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function fn() {}
	var W = null;
	function G(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var K = null, pn = null;
	function mn(e) {
		var t = Dt(e);
		if (t && (e = t.stateNode)) {
			var n = e[_t] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Qt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Zt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[_t] || null;
								if (!a) throw Error(i(90));
								Qt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Yt(r);
					}
					break a;
				case "textarea":
					U(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && tn(e, !!n.multiple, t, !1);
			}
		}
	}
	var hn = !1;
	function gn(e, t, n) {
		if (hn) return e(t, n);
		hn = !0;
		try {
			return e(t);
		} finally {
			if (hn = !1, (K !== null || pn !== null) && (Id(), K && (t = K, e = pn, pn = K = null, mn(t), e))) for (t = 0; t < e.length; t++) mn(e[t]);
		}
	}
	function _n(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[_t] || null;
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
	var vn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, yn = !1;
	if (vn) try {
		var bn = {};
		Object.defineProperty(bn, "passive", { get: function() {
			yn = !0;
		} }), window.addEventListener("test", bn, bn), window.removeEventListener("test", bn, bn);
	} catch {
		yn = !1;
	}
	var xn = null, Sn = null, Cn = null;
	function wn() {
		if (Cn) return Cn;
		var e, t = Sn, n = t.length, r, i = "value" in xn ? xn.value : xn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Cn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Tn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function En() {
		return !0;
	}
	function Dn() {
		return !1;
	}
	function On(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? En : Dn, this.isPropagationStopped = Dn, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = En);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = En);
			},
			persist: function() {},
			isPersistent: En
		}), t;
	}
	var kn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, An = On(kn), jn = w({}, kn, {
		view: 0,
		detail: 0
	}), Mn = On(jn), Nn, Pn, Fn, In = w({}, jn, {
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
		getModifierState: qn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Fn && (Fn && e.type === "mousemove" ? (Nn = e.screenX - Fn.screenX, Pn = e.screenY - Fn.screenY) : Pn = Nn = 0, Fn = e), Nn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Pn;
		}
	}), Ln = On(In), Rn = On(w({}, In, { dataTransfer: 0 })), zn = On(w({}, jn, { relatedTarget: 0 })), Bn = On(w({}, kn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Vn = On(w({}, kn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Hn = On(w({}, kn, { data: 0 })), Un = {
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
	}, Wn = {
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
	}, Gn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Kn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Gn[e]) ? !!t[e] : !1;
	}
	function qn() {
		return Kn;
	}
	var Jn = On(w({}, jn, {
		key: function(e) {
			if (e.key) {
				var t = Un[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Tn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Wn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: qn,
		charCode: function(e) {
			return e.type === "keypress" ? Tn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Tn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Yn = On(w({}, In, {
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
	})), Xn = On(w({}, kn, { submitter: 0 })), Zn = On(w({}, jn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: qn
	})), Qn = On(w({}, kn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), $n = On(w({}, In, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), er = On(w({}, kn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), tr = [
		9,
		13,
		27,
		32
	], nr = vn && "CompositionEvent" in window, rr = null;
	vn && "documentMode" in document && (rr = document.documentMode);
	var ir = vn && "TextEvent" in window && !rr, ar = vn && (!nr || rr && 8 < rr && 11 >= rr), or = " ", sr = !1;
	function cr(e, t) {
		switch (e) {
			case "keyup": return tr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function lr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var ur = !1;
	function dr(e, t) {
		switch (e) {
			case "compositionend": return lr(t);
			case "keypress": return t.which === 32 ? (sr = !0, or) : null;
			case "textInput": return e = t.data, e === or && sr ? null : e;
			default: return null;
		}
	}
	function fr(e, t) {
		if (ur) return e === "compositionend" || !nr && cr(e, t) ? (e = wn(), Cn = Sn = xn = null, ur = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return ar && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var pr = {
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
	function mr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!pr[e.type] : t === "textarea";
	}
	function hr(e, t, n, r) {
		K ? pn ? pn.push(r) : pn = [r] : K = r, t = Kf(t, "onChange"), 0 < t.length && (n = new An("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var gr = null, _r = null;
	function vr(e) {
		zf(e, 0);
	}
	function yr(e) {
		if (Yt(Ot(e))) return e;
	}
	function br(e, t) {
		if (e === "change") return t;
	}
	var xr = !1;
	if (vn) {
		var Sr;
		if (vn) {
			var Cr = "oninput" in document;
			if (!Cr) {
				var wr = document.createElement("div");
				wr.setAttribute("oninput", "return;"), Cr = typeof wr.oninput == "function";
			}
			Sr = Cr;
		} else Sr = !1;
		xr = Sr && (!document.documentMode || 9 < document.documentMode);
	}
	function Tr() {
		gr && (gr.detachEvent("onpropertychange", Er), _r = gr = null);
	}
	function Er(e) {
		if (e.propertyName === "value" && yr(_r)) {
			var t = [];
			hr(t, _r, e, G(e)), gn(vr, t);
		}
	}
	function Dr(e, t, n) {
		e === "focusin" ? (Tr(), gr = t, _r = n, gr.attachEvent("onpropertychange", Er)) : e === "focusout" && Tr();
	}
	function Or(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return yr(_r);
	}
	function kr(e, t) {
		if (e === "click") return yr(t);
	}
	function Ar(e, t) {
		if (e === "input" || e === "change") return yr(t);
	}
	function jr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Mr = typeof Object.is == "function" ? Object.is : jr;
	function Nr(e, t) {
		if (Mr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ne.call(t, i) || !Mr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Pr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Fr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Ir(e, t) {
		var n = Fr(e);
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
			n = Fr(n);
		}
	}
	function Lr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Rr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Pr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Pr(e.document);
		}
		return t;
	}
	function zr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Br = vn && "documentMode" in document && 11 >= document.documentMode, Vr = null, Hr = null, Ur = null, Wr = !1;
	function Gr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Wr || Vr == null || Vr !== Pr(r) || (r = Vr, "selectionStart" in r && zr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Ur && Nr(Ur, r) || (Ur = r, r = Kf(Hr, "onSelect"), 0 < r.length && (t = new An("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Vr)));
	}
	function Kr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var qr = {
		animationend: Kr("Animation", "AnimationEnd"),
		animationiteration: Kr("Animation", "AnimationIteration"),
		animationstart: Kr("Animation", "AnimationStart"),
		transitionrun: Kr("Transition", "TransitionRun"),
		transitionstart: Kr("Transition", "TransitionStart"),
		transitioncancel: Kr("Transition", "TransitionCancel"),
		transitionend: Kr("Transition", "TransitionEnd")
	}, Jr = {}, Yr = {};
	vn && (Yr = document.createElement("div").style, "AnimationEvent" in window || (delete qr.animationend.animation, delete qr.animationiteration.animation, delete qr.animationstart.animation), "TransitionEvent" in window || delete qr.transitionend.transition);
	function Xr(e) {
		if (Jr[e]) return Jr[e];
		if (!qr[e]) return e;
		var t = qr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Yr) return Jr[e] = t[n];
		return e;
	}
	var Zr = Xr("animationend"), Qr = Xr("animationiteration"), $r = Xr("animationstart"), ei = Xr("transitionrun"), ti = Xr("transitionstart"), ni = Xr("transitioncancel"), ri = Xr("transitionend"), ii = /* @__PURE__ */ new Map(), ai = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ai.push("scrollEnd");
	function oi(e, t) {
		ii.set(e, t), Pt(t, [e]);
	}
	var si = 0;
	function li(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = _d.identifierPrefix;
		var n = si++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ui(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Td;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function di(e, t) {
		return e = ui(e), t = ui(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var fi = typeof reportError == "function" ? reportError : function(e) {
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
	}, pi = [], mi = 0, hi = 0;
	function gi() {
		for (var e = mi, t = hi = mi = 0; t < e;) {
			var n = pi[t];
			pi[t++] = null;
			var r = pi[t];
			pi[t++] = null;
			var i = pi[t];
			pi[t++] = null;
			var a = pi[t];
			if (pi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && bi(n, i, a);
		}
	}
	function _i(e, t, n, r) {
		pi[mi++] = e, pi[mi++] = t, pi[mi++] = n, pi[mi++] = r, hi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function vi(e, t, n, r) {
		return _i(e, t, n, r), xi(e);
	}
	function yi(e, t) {
		return _i(e, null, null, t), xi(e);
	}
	function bi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Je(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function xi(e) {
		if (50 < Ed) throw Ed = 0, Dd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Si = {};
	function Ci(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function wi(e, t, n, r) {
		return new Ci(e, t, n, r);
	}
	function Ti(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ei(e, t) {
		var n = e.alternate;
		return n === null ? (n = wi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Di(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Oi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ti(r) && (s = 1);
		else if (typeof r == "string") s = Km(e, n, ye.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case ie: return e = wi(31, n, t, a), e.elementType = ie, e.lanes = o, e;
			case O: return ki(n.children, a, o, t);
			case k:
				s = 8, a |= 24;
				break;
			case ee: return e = wi(12, n, t, a | 2), e.elementType = ee, e.lanes = o, e;
			case M: return e = wi(13, n, t, a), e.elementType = M, e.lanes = o, e;
			case ne: return e = wi(19, n, t, a), e.elementType = ne, e.lanes = o, e;
			case ae:
			case se: return e = a | 32, e = wi(30, n, t, e), e.elementType = se, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case te:
						s = 10;
						break a;
					case A:
						s = 9;
						break a;
					case j:
						s = 11;
						break a;
					case re:
						s = 14;
						break a;
					case N:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = wi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ki(e, t, n, r) {
		return e = wi(7, e, r, t), e.lanes = n, e;
	}
	function Ai(e, t, n) {
		return e = wi(6, e, null, t), e.lanes = n, e;
	}
	function ji(e) {
		var t = wi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Mi(e, t, n) {
		return t = wi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Ni = /* @__PURE__ */ new WeakMap();
	function Pi(e, t) {
		if (typeof e == "object" && e) {
			var n = Ni.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Me(t)
			}, Ni.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Me(t)
		};
	}
	var Fi = [], Ii = 0, Li = null, Ri = 0, zi = [], Bi = 0, Vi = null, Hi = 1, Ui = "";
	function Wi(e, t) {
		Fi[Ii++] = Ri, Fi[Ii++] = Li, Li = e, Ri = t;
	}
	function Gi(e, t, n) {
		zi[Bi++] = Hi, zi[Bi++] = Ui, zi[Bi++] = Vi, Vi = e;
		var r = Hi;
		e = Ui;
		var i = 32 - Je(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Je(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Hi = 1 << 32 - Je(t) + i | n << i | r, Ui = a + e;
		} else Hi = 1 << a | n << i | r, Ui = e;
	}
	function Ki(e) {
		e.return !== null && (Wi(e, 1), Gi(e, 1, 0));
	}
	function qi(e) {
		for (; e === Li;) Li = Fi[--Ii], Fi[Ii] = null, Ri = Fi[--Ii], Fi[Ii] = null;
		for (; e === Vi;) Vi = zi[--Bi], zi[Bi] = null, Ui = zi[--Bi], zi[Bi] = null, Hi = zi[--Bi], zi[Bi] = null;
	}
	function Ji(e, t) {
		zi[Bi++] = Hi, zi[Bi++] = Ui, zi[Bi++] = Vi, Hi = t.id, Ui = t.overflow, Vi = e;
	}
	var Yi = null, Xi = null, q = !1, Zi = null, Qi = !1, $i = Error(i(519));
	function ea(e) {
		throw oa(Pi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), $i;
	}
	function ta(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[gt] = e, t[_t] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Lf.length; n++) $(Lf[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), $t(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), nn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Qf(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = fn), t = !0) : t = !1, t || ea(e, !0);
	}
	function na(e) {
		for (Yi = e.return; Yi;) switch (Yi.tag) {
			case 5:
			case 31:
			case 13:
				Qi = !1;
				return;
			case 27:
			case 3:
				Qi = !0;
				return;
			default: Yi = Yi.return;
		}
	}
	function ra(e) {
		if (e !== Yi) return !1;
		if (!q) return na(e), q = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || fp(e.type, e.memoizedProps)), n = !n), n && Xi && ea(e), na(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Xi = um(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Xi = um(e);
		} else t === 27 ? (t = Xi, xp(e.type) ? (e = lm, lm = null, Xi = e) : Xi = t) : Xi = Yi ? cm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ia() {
		Xi = Yi = null, q = !1;
	}
	function aa() {
		var e = Zi;
		return e !== null && (ld === null ? ld = e : ld.push.apply(ld, e), Zi = null), e;
	}
	function oa(e) {
		Zi === null ? Zi = [e] : Zi.push(e);
	}
	var sa = _e(null), ca = null, la = null;
	function ua(e, t, n) {
		ve(sa, t._currentValue), t._currentValue = n;
	}
	function da(e) {
		e._currentValue = sa.current, L(sa);
	}
	function fa(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function pa(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), fa(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), fa(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), fa(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function ma(e, t, n, r) {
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
					Mr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === xe.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [oh] : e.push(oh));
			}
			a = a.return;
		}
		return e !== null && pa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function ha(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Mr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ga(e) {
		ca = e, la = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function _a(e) {
		return ya(ca, e);
	}
	function va(e, t) {
		return ca === null && ga(e), ya(e, t);
	}
	function ya(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, la === null) {
			if (e === null) throw Error(i(308));
			la = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else la = la.next = t;
		return n;
	}
	var ba = typeof AbortController < "u" ? AbortController : function() {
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
	}, xa = t.unstable_scheduleCallback, Sa = t.unstable_NormalPriority, Ca = {
		$$typeof: te,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function wa() {
		return {
			controller: new ba(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ta(e) {
		e.refCount--, e.refCount === 0 && xa(Sa, function() {
			e.controller.abort();
		});
	}
	function Ea(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Da = null;
	function Oa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var ka = null, Aa = 0, ja = 0, Ma = null;
	function Na(e, t) {
		if (ka === null) {
			var n = ka = [];
			Aa = 0, ja = Mf(), Ma = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Aa++, t.then(Pa, Pa), t;
	}
	function Pa() {
		if (--Aa === 0 && (Da = null, ka !== null)) {
			Ma !== null && (Ma.status = "fulfilled");
			var e = ka;
			ka = null, ja = 0, Ma = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Fa(e, t) {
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
	var Ia = F.S;
	F.S = function(e, t) {
		if (fd = Re(), typeof t == "object" && t && typeof t.then == "function" && Na(e, t), Da !== null) for (var n = vf; n !== null;) Ea(n, Da), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = vf; r !== null;) Ea(r, n), r = r.next;
			if (ja !== 0) {
				r = Da, r === null && (r = Da = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ia !== null && Ia(e, t);
	};
	var La = _e(null);
	function Ra() {
		var e = La.current;
		return e === null ? Yu.pooledCache : e;
	}
	function za(e, t) {
		t === null ? ve(La, La.current) : ve(La, t.pool);
	}
	function Ba() {
		var e = Ra();
		return e === null ? null : {
			parent: Ca._currentValue,
			pool: e
		};
	}
	var Va = Error(i(460)), Ha = Error(i(474)), Ua = Error(i(542)), Wa = { then: function() {} };
	function Ga(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ka(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(fn, fn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Xa(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(fn, fn);
				else {
					if (e = Yu, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Xa(e), e;
				}
				throw Ja = t, Va;
		}
	}
	function qa(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Ja = e, Va) : e;
		}
	}
	var Ja = null;
	function Ya() {
		if (Ja === null) throw Error(i(459));
		var e = Ja;
		return Ja = null, e;
	}
	function Xa(e) {
		if (e === Va || e === Ua) throw Error(i(483));
	}
	var Za = null, Qa = 0;
	function $a(e) {
		var t = Qa;
		return Qa += 1, Za === null && (Za = []), Ka(Za, e, t);
	}
	function eo(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function to(e, t) {
		throw t.$$typeof === T ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function no(e) {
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
			return e = Ei(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ai(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === O ? (e = d(e, t, n.props.children, r, n.key), eo(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === N && qa(i) === t.type) ? (t = a(t, n.props), eo(t, n), t.return = e, t) : (t = Oi(n.type, n.key, n.props, null, e.mode, r), eo(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Mi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ki(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ai("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case E: return n = Oi(t.type, t.key, t.props, null, e.mode, n), eo(n, t), n.return = e, n;
					case D: return t = Mi(t, e.mode, n), t.return = e, t;
					case N: return t = qa(t), f(e, t, n);
				}
				if (pe(t) || de(t)) return t = ki(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, $a(t), n);
				if (t.$$typeof === te) return f(e, va(e, t), n);
				to(e, t);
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
					case N: return n = qa(n), p(e, t, n, r);
				}
				if (pe(n) || de(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, $a(n), r);
				if (n.$$typeof === te) return p(e, t, va(e, n), r);
				to(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case E: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case D: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case N: return r = qa(r), m(e, t, n, r, i);
				}
				if (pe(r) || de(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, $a(r), i);
				if (r.$$typeof === te) return m(e, t, n, va(t, r), i);
				to(t, r);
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
			if (h === s.length) return n(i, d), q && Wi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return q && Wi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), q && Wi(i, h), l;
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
			if (v.done) return n(a, h), q && Wi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return q && Wi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), q && Wi(a, g), u;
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
											n(e, r.sibling), c = a(r, o.props.children), eo(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === N && qa(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), eo(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === O ? (c = ki(o.props.children, e.mode, c, o.key), eo(c, o), c.return = e, e = c) : (c = Oi(o.type, o.key, o.props, null, e.mode, c), eo(c, o), c.return = e, e = c);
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
							c = Mi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case N: return o = qa(o), _(e, r, o, c);
				}
				if (pe(o)) return h(e, r, o, c);
				if (de(o)) {
					if (l = de(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, $a(o), c);
				if (o.$$typeof === te) return _(e, r, va(e, o), c);
				to(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ai(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Qa = 0;
				var i = _(e, t, n, r);
				return Za = null, i;
			} catch (t) {
				if (t === Va || t === Ua) throw t;
				var a = wi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var ro = no(!0), io = no(!1), ao = !1;
	function oo(e) {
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
	function so(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function co(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function lo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Ju & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = xi(e), bi(e, null, n), t;
		}
		return _i(e, r, t, n), xi(e);
	}
	function uo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ut(e, n);
		}
	}
	function fo(e, t) {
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
	var po = !1;
	function mo() {
		if (po) {
			var e = Ma;
			if (e !== null) throw e;
		}
	}
	function ho(e, t, n, r) {
		po = !1;
		var i = e.updateQueue;
		ao = !1;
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
				if (p ? (Q & f) === f : (r & f) === f) {
					f !== 0 && f === ja && (po = !0), u !== null && (u = u.next = {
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
							case 2: ao = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), rd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function go(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function _o(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) go(n[e], t);
	}
	var vo = _e(null), yo = _e(0);
	function bo(e, t) {
		e = td, ve(yo, e), ve(vo, t), td = e | t.baseLanes;
	}
	function xo() {
		ve(yo, td), ve(vo, vo.current);
	}
	function So() {
		td = yo.current, L(vo), L(yo);
	}
	var Co = _e(null), wo = null;
	function To(e) {
		var t = e.alternate;
		ve(Ao, Ao.current & 1), ve(Co, e), wo === null && (t === null || vo.current !== null || t.memoizedState !== null) && (wo = e);
	}
	function Eo(e) {
		ve(Ao, Ao.current), ve(Co, e), wo === null && (wo = e);
	}
	function Do(e) {
		e.tag === 22 ? (ve(Ao, Ao.current), ve(Co, e), wo === null && (wo = e)) : Oo();
	}
	function Oo() {
		ve(Ao, Ao.current), ve(Co, Co.current);
	}
	function ko(e) {
		L(Co), wo === e && (wo = null), L(Ao);
	}
	var Ao = _e(0);
	function jo(e, t) {
		ve(Co, Co.current), ve(Ao, t);
	}
	function Mo(e) {
		L(Ao), L(Co), wo === e && (wo = null);
	}
	function No(e) {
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
	var Po = 0, J = null, Y = null, Fo = null, Io = !1, Lo = !1, Ro = !1, zo = 0, Bo = 0, Vo = null, Ho = 0;
	function Uo() {
		throw Error(i(321));
	}
	function Wo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Mr(e[n], t[n])) return !1;
		return !0;
	}
	function Go(e, t, n, r, i, a) {
		return Po = a, J = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, F.H = e === null || e.memoizedState === null ? sc : cc, Ro = !1, a = n(r, i), Ro = !1, Lo && (a = qo(t, n, r, i)), Ko(e), a;
	}
	function Ko(e) {
		F.H = oc;
		var t = Y !== null && Y.next !== null;
		if (Po = 0, Fo = Y = J = null, Io = !1, Bo = 0, Vo = null, t) throw Error(i(300));
		e === null || Tc || (e = e.dependencies, e !== null && ha(e) && (Tc = !0));
	}
	function qo(e, t, n, r) {
		J = e;
		var a = 0;
		do {
			if (Lo && (Vo = null), Bo = 0, Lo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Fo = Y = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			F.H = lc, o = t(n, r);
		} while (Lo);
		return o;
	}
	function Jo() {
		var e = F.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ts(t) : t, e = e.useState()[0], (Y === null ? null : Y.memoizedState) !== e && (J.flags |= 1024), t;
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
		Po = 0, Fo = Y = J = null, Lo = !1, Bo = zo = 0, Vo = null;
	}
	function Qo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Fo === null ? J.memoizedState = Fo = e : Fo = Fo.next = e, Fo;
	}
	function $o() {
		if (Y === null) {
			var e = J.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Y.next;
		var t = Fo === null ? J.memoizedState : Fo.next;
		if (t !== null) Fo = t, Y = e;
		else {
			if (e === null) throw J.alternate === null ? Error(i(467)) : Error(i(310));
			Y = e, e = {
				memoizedState: Y.memoizedState,
				baseState: Y.baseState,
				baseQueue: Y.baseQueue,
				queue: Y.queue,
				next: null
			}, Fo === null ? J.memoizedState = Fo = e : Fo = Fo.next = e;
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
		return Bo += 1, Vo === null && (Vo = []), e = Ka(Vo, e, t), t = J, (Fo === null ? t.memoizedState : Fo.next) === null && (t = t.alternate, F.H = t === null || t.memoizedState === null ? sc : cc), e;
	}
	function ns(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ts(e);
			if (e.$$typeof === le) return;
			if (e.$$typeof === te) return _a(e);
		}
		throw Error(i(438, String(e)));
	}
	function rs(e) {
		var t = null, n = J.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = J.alternate;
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
		}, n === null && (n = es(), J.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = oe;
		return t.index++, n;
	}
	function is(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function as(e) {
		return os($o(), Y, e);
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
				if (f === u.lane ? (Po & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ja && (d = !0);
					else if ((Po & p) === p) {
						u = u.next, p === ja && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, J.lanes |= p, rd |= p;
					f = u.action, Ro && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, J.lanes |= f, rd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Mr(o, e.memoizedState) && (Tc = !0, d && (n = Ma, n !== null))) throw n;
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
			Mr(o, t.memoizedState) || (Tc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function cs(e, t, n) {
		var r = J, a = $o(), o = q;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Mr((Y || a).memoizedState, n);
		if (s && (a.memoizedState = n, Tc = !0), a = a.queue, Ns(ds.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Fo !== null && !!(Fo.memoizedState.tag & 1), Os(e ? 9 : 8, { destroy: void 0 }, us.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, Yu === null) throw Error(i(349));
			o || Po & 127 || ls(r, t, n);
		}
		return n;
	}
	function ls(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = J.updateQueue, t === null ? (t = es(), J.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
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
			return !Mr(e, n);
		} catch {
			return !0;
		}
	}
	function ps(e) {
		var t = yi(e, 2);
		t !== null && jd(t, e, 2);
	}
	function ms(e) {
		var t = Qo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Ro) {
				B(!0);
				try {
					n();
				} finally {
					B(!1);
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
		return e.baseState = n, os(e, Y, typeof r == "function" ? r : is);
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
			F.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, _s(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function _s(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = F.T, o = {};
			o.types = a === null ? null : a.types, F.T = o;
			try {
				var s = n(i, r), c = F.S;
				c !== null && c(o, s), vs(e, t, s);
			} catch (n) {
				bs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), F.T = a;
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
		if (q) {
			var n = Yu.formState;
			if (n !== null) {
				a: {
					var r = J;
					if (q) {
						if (Xi) {
							b: {
								for (var i = Xi, a = Qi; i.nodeType !== 8;) if (!a || (i = cm(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Xi = cm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						ea(r);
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
		}, n.queue = r, n = tc.bind(null, J, r), r.dispatch = n, r = ms(!1), a = rc.bind(null, J, !1, r.queue), r = Qo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = gs.bind(null, J, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ws(e) {
		return Ts($o(), Y, e);
	}
	function Ts(e, t, n) {
		if (t = os(e, t, Ss)[0], e = as(is)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ts(t);
		} catch (e) {
			throw e === Va ? Ua : e;
		}
		else r = t;
		t = $o();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (J.flags |= 2048, Os(9, { destroy: void 0 }, Es.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Es(e, t) {
		e.action = t;
	}
	function Ds(e) {
		var t = $o(), n = Y;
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
		}, t = J.updateQueue, t === null && (t = es(), J.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ks() {
		return $o().memoizedState;
	}
	function As(e, t, n, r) {
		var i = Qo();
		J.flags |= e, i.memoizedState = Os(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function js(e, t, n, r) {
		var i = $o();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Y !== null && r !== null && Wo(r, Y.memoizedState.deps) ? i.memoizedState = Os(t, a, n, r) : (J.flags |= e, i.memoizedState = Os(1 | t, a, n, r));
	}
	function Ms(e, t) {
		As(8390656, 8, e, t);
	}
	function Ns(e, t) {
		js(2048, 8, e, t);
	}
	function Ps(e) {
		J.flags |= 4;
		var t = J.updateQueue;
		if (t === null) t = es(), J.updateQueue = t, t.events = [e];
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
			if (Ju & 2) throw Error(i(440));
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
			B(!0);
			try {
				e();
			} finally {
				B(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Us(e, t, n) {
		return n === void 0 || Po & 1073741824 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = kd(), J.lanes |= e, rd |= e, n);
	}
	function Ws(e, t, n, r) {
		return Mr(n, t) ? n : vo.current === null ? !(Po & 106) || Po & 1073741824 && !(Q & 261930) ? (Tc = !0, e.memoizedState = n) : (e = kd(), J.lanes |= e, rd |= e, t) : (e = Us(e, n, r), Mr(e, t) || (Tc = !0), e);
	}
	function Gs(e, t, n, r, i) {
		var a = I.p;
		I.p = a !== 0 && 8 > a ? a : 8;
		var o = F.T, s = {};
		s.types = o === null ? null : o.types, F.T = s, rc(e, !1, t, n);
		try {
			var c = i(), l = F.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? nc(e, t, Fa(c, r), Od(e)) : nc(e, t, r, Od(e));
		} catch (n) {
			nc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Od());
		} finally {
			I.p = a, o !== null && s.types !== null && (o.types = s.types), F.T = o;
		}
	}
	function Ks() {}
	function qs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Js(e).queue;
		Gs(e, a, t, me, n === null ? Ks : function() {
			return Ys(e), n(r);
		});
	}
	function Js(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: me,
			baseState: me,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: is,
				lastRenderedState: me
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
		t.next === null && (t = e.alternate.memoizedState), nc(e, t.next.queue, {}, Od());
	}
	function Xs() {
		return _a(oh);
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
					var n = Od();
					e = co(n);
					var r = lo(t, e, n);
					r !== null && (jd(r, t, n), uo(r, t, n)), t = { cache: wa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ec(e, t, n) {
		var r = Od();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e) ? ac(t, n) : (n = vi(e, t, n, r), n !== null && (jd(n, e, r), X(n, t, r)));
	}
	function tc(e, t, n) {
		nc(e, t, n, Od());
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
				if (i.hasEagerState = !0, i.eagerState = s, Mr(s, o)) return _i(e, t, i, 0), Yu === null && gi(), !1;
			} catch {}
			if (n = vi(e, t, i, r), n !== null) return jd(n, e, r), X(n, t, r), !0;
		}
		return !1;
	}
	function rc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Mf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e)) {
			if (t) throw Error(i(479));
		} else t = vi(e, n, r, 2), t !== null && jd(t, e, 2);
	}
	function ic(e) {
		var t = e.alternate;
		return e === J || t !== null && t === J;
	}
	function ac(e, t) {
		Lo = Io = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function X(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ut(e, n);
		}
	}
	var oc = {
		readContext: _a,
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
	}, sc = {
		readContext: _a,
		use: ns,
		useCallback: function(e, t) {
			return Qo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: _a,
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
				B(!0);
				try {
					e();
				} finally {
					B(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Qo();
			if (n !== void 0) {
				var i = n(t);
				if (Ro) {
					B(!0);
					try {
						n(t);
					} finally {
						B(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ec.bind(null, J, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Qo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = ms(e);
			var t = e.queue, n = tc.bind(null, J, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			return Us(Qo(), e, t);
		},
		useTransition: function() {
			var e = ms(!1);
			return e = Gs.bind(null, J, e.queue, !0, !1), Qo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = J, a = Qo();
			if (q) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Yu === null) throw Error(i(349));
				Q & 127 || ls(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ms(ds.bind(null, r, o, e), [e]), r.flags |= 2048, Os(9, { destroy: void 0 }, us.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Qo(), t = Yu.identifierPrefix;
			if (q) {
				var n = Ui, r = Hi;
				n = (r & ~(1 << 32 - Je(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = zo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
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
			return t.queue = n, t = rc.bind(null, J, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: rs,
		useCacheRefresh: function() {
			return Qo().memoizedState = $s.bind(null, J);
		},
		useEffectEvent: function(e) {
			var t = Qo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Ju & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, cc = {
		readContext: _a,
		use: ns,
		useCallback: Vs,
		useContext: _a,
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
			return Ws($o(), Y.memoizedState, e, t);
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
			return hs($o(), Y, e, t);
		},
		useMemoCache: rs,
		useCacheRefresh: Qs,
		useEffectEvent: Fs
	}, lc = {
		readContext: _a,
		use: ns,
		useCallback: Vs,
		useContext: _a,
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
			return Y === null ? Us(n, e, t) : Ws(n, Y.memoizedState, e, t);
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
			return Y === null ? (n.baseState = e, [e, n.queue.dispatch]) : hs(n, Y, e, t);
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
			var r = Od(), i = co(r);
			i.payload = t, n != null && (i.callback = n), t = lo(e, i, r), t !== null && (jd(t, e, r), uo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Od(), i = co(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = lo(e, i, r), t !== null && (jd(t, e, r), uo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Od(), r = co(n);
			r.tag = 2, t != null && (r.callback = t), t = lo(e, r, n), t !== null && (jd(t, e, n), uo(t, e, n));
		}
	};
	function fc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Nr(n, r) || !Nr(i, a) : !0;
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
	function hc(e) {
		fi(e);
	}
	function gc(e) {
		console.error(e);
	}
	function _c(e) {
		fi(e);
	}
	function vc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function yc(e, t, n) {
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
	function bc(e, t, n) {
		return n = co(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			vc(e, t);
		}, n;
	}
	function xc(e) {
		return e = co(e), e.tag = 3, e;
	}
	function Sc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				yc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			yc(t, n, r), typeof i != "function" && (hd === null ? hd = /* @__PURE__ */ new Set([this]) : hd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Cc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ma(t, n, a, !0), n = Co.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return wo === null ? Ud() : n.alternate === null && nd === 0 && (nd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Wa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), ff(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Wa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), ff(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return ff(e, r, a), Ud(), !1;
		}
		if (q) return t = Co.current, t === null ? (r !== $i && (t = Error(i(423), { cause: r }), oa(Pi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Pi(r, n), a = bc(e.stateNode, r, a), fo(e, a), nd !== 4 && (nd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== $i && (e = Error(i(422), { cause: r }), oa(Pi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Pi(o, n), cd === null ? cd = [o] : cd.push(o), nd !== 4 && (nd = 2), t === null) return !0;
		r = Pi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = bc(n.stateNode, r, e), fo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (hd === null || !hd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = xc(a), Sc(a, e, n, r), fo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var wc = Error(i(461)), Tc = !1;
	function Ec(e, t, n, r) {
		t.child = e === null ? io(t, null, n, r) : ro(t, e.child, n, r);
	}
	function Dc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return ga(t), r = Go(e, t, n, o, a, i), s = Yo(), e !== null && !Tc ? (Xo(e, t, i), tl(e, t, i)) : (q && s && Ki(t), t.flags |= 1, Ec(e, t, r, i), t.child);
	}
	function Oc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ti(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, kc(e, t, a, r, i)) : (e = Oi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !nl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Nr : n, n(o, r) && e.ref === t.ref) return tl(e, t, i);
		}
		return t.flags |= 1, e = Ei(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function kc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Nr(a, r) && e.ref === t.ref) {
				if (Tc = !1, t.pendingProps = r = a, nl(e, i)) e.flags & 131072 && (Tc = !0);
				else return t.lanes = e.lanes, tl(e, t, i);
			}
		}
		return Lc(e, t, n, r, i);
	}
	function Ac(e, t, n, r) {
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
				return Mc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && za(t, a === null ? null : a.cachePool), a === null ? xo() : bo(t, a), Do(t);
			else return r = t.lanes = 536870912, Mc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && za(t, null), xo(), Oo()) : (za(t, a.cachePool), bo(t, a), Oo(), t.memoizedState = null);
		return Ec(e, t, i, n), t.child;
	}
	function jc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Mc(e, t, n, r, i) {
		var a = Ra();
		return a = a === null ? null : {
			parent: Ca._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && za(t, null), xo(), Do(t), e !== null && ma(e, t, r, !0), t.childLanes = i, null;
	}
	function Nc(e, t) {
		return t = Kc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Pc(e, t, n) {
		return ro(t, e.child, null, n), e = Nc(t, t.pendingProps), e.flags |= 2, ko(t), t.memoizedState = null, e;
	}
	function Fc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (q) {
				if (r.mode === "hidden") return e = Nc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, jc(null, e);
				if (Eo(t), (e = Xi) ? (e = im(e, Qi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Vi === null ? null : {
						id: Hi,
						overflow: Ui
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ji(e), n.return = t, t.child = n, Yi = t, Xi = null)) : e = null, e === null) throw ea(t);
				return t.lanes = 536870912, null;
			}
			return Nc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Eo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Pc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Tc || ma(e, t, n, !1), a = (n & e.childLanes) !== 0, Tc || a) {
				if (vo.current === null) {
					if (r = Yu, r !== null && (s = dt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, yi(e, s), jd(r, e, s), wc;
					Ud();
				}
				t = Pc(e, t, n);
			} else e = o.treeContext, Xi = cm(s.nextSibling), Yi = t, q = !0, Zi = null, Qi = !1, e !== null && Ji(t, e), t = Nc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = Ei(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Ic(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Lc(e, t, n, r, i) {
		return ga(t), n = Go(e, t, n, r, void 0, i), r = Yo(), e !== null && !Tc ? (Xo(e, t, i), tl(e, t, i)) : (q && r && Ki(t), t.flags |= 1, Ec(e, t, n, i), t.child);
	}
	function Rc(e, t, n, r, i, a) {
		return ga(t), t.updateQueue = null, n = qo(t, r, n, i), Ko(e), r = Yo(), e !== null && !Tc ? (Xo(e, t, a), tl(e, t, a)) : (q && r && Ki(t), t.flags |= 1, Ec(e, t, n, a), t.child);
	}
	function zc(e, t, n, r, i) {
		if (ga(t), t.stateNode === null) {
			var a = Si, o = n.contextType;
			typeof o == "object" && o && (a = _a(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = dc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, oo(t), o = n.contextType, a.context = typeof o == "object" && o ? _a(o) : Si, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (uc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && dc.enqueueReplaceState(a, a.state, null), ho(t, r, a, i), mo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = mc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Si, typeof u == "object" && u && (o = _a(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && pc(t, a, r, o), ao = !1;
			var f = t.memoizedState;
			a.state = f, ho(t, r, a, i), mo(), l = t.memoizedState, s || f !== l || ao ? (typeof d == "function" && (uc(t, n, d, r), l = t.memoizedState), (c = ao || fc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, so(e, t), o = t.memoizedProps, u = mc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Si, typeof l == "object" && l && (c = _a(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && pc(t, a, r, c), ao = !1, f = t.memoizedState, a.state = f, ho(t, r, a, i), mo();
			var p = t.memoizedState;
			o !== d || f !== p || ao || e !== null && e.dependencies !== null && ha(e.dependencies) ? (typeof s == "function" && (uc(t, n, s, r), p = t.memoizedState), (u = ao || fc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ha(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Ic(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = ro(t, e.child, null, i), t.child = ro(t, null, n, i)) : Ec(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = tl(e, t, i), e;
	}
	function Bc(e, t, n, r) {
		return ia(), t.flags |= 256, Ec(e, t, n, r), t.child;
	}
	var Vc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Hc(e) {
		return {
			baseLanes: e,
			cachePool: Ba()
		};
	}
	function Uc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= od), e;
	}
	function Wc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Ao.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (q) {
				if (i ? To(t) : Oo(), (e = Xi) ? (e = im(e, Qi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Vi === null ? null : {
						id: Hi,
						overflow: Ui
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ji(e), n.return = t, t.child = n, Yi = t, Xi = null)) : e = null, e === null) throw ea(t);
				return t.lanes = om(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Oo(), i = t.mode, a = Kc({
				mode: "hidden",
				children: a
			}, i), r = ki(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Hc(n), r.childLanes = Uc(e, o, n), t.memoizedState = Vc, jc(null, r)) : (To(t), Gc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return Jc(e, t, a, o, r, c, s, n);
		}
		return i ? (Oo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Ei(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = ki(i, a, n, null), i.flags |= 2) : i = Ei(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, jc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Hc(n) : (a = i.cachePool, a === null ? a = Ba() : (s = Ca._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Uc(e, o, n), t.memoizedState = Vc, jc(e.child, r)) : (To(t), n = e.child, e = n.sibling, n = Ei(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Gc(e, t) {
		return t = Kc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Kc(e, t) {
		return e = wi(22, e, null, t), e.lanes = 0, e;
	}
	function qc(e, t, n) {
		return ro(t, e.child, null, n), e = Gc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Jc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (To(t), t.flags &= -257, qc(e, t, c)) : t.memoizedState === null ? (Oo(), o = a.fallback, s = t.mode, a = Kc({
			mode: "visible",
			children: a.children
		}, s), o = ki(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, ro(t, e.child, null, c), a = t.child, a.memoizedState = Hc(c), a.childLanes = Uc(e, r, c), t.memoizedState = Vc, jc(null, a)) : (Oo(), t.child = e.child, t.flags |= 128, null);
		if (To(t), om(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, oa({
				value: a,
				source: null,
				stack: null
			})), qc(e, t, c);
		}
		if (Tc || ma(e, t, c, !1), r = (c & e.childLanes) !== 0, Tc || r) {
			if (vo.current !== null) return qc(e, t, c);
			if (r = Yu, r !== null && (a = dt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, yi(e, a), jd(r, e, a), wc;
			return am(o) || Ud(), qc(e, t, c);
		}
		return am(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Xi = cm(o.nextSibling), Yi = t, q = !0, Zi = null, Qi = !1, e !== null && Ji(t, e), t = Gc(t, a.children), t.flags |= 134221824, t);
	}
	function Yc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), fa(e.return, t, n);
	}
	function Xc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && No(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function Zc(e, t, n, r, i, a) {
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
	function Qc(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function $c(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Ao.current;
		if (t.flags & 128) return jo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, jo(t, o), i === "backwards" && e !== null ? (Qc(e), Ec(e, t, r, n), Qc(e)) : Ec(e, t, r, n), r = q ? Ri : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Yc(e, n, t);
			else if (e.tag === 19) Yc(e, n, t);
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
				n = Xc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Qc(t)), Zc(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && No(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Zc(t, !0, n, null, a, r);
				break;
			case "together":
				Zc(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Xc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Zc(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function el(e, t, n) {
		var r = t.pendingProps;
		return ua(t, t.type, r.value), Ec(e, t, r.children, n), t.child;
	}
	function tl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), rd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ma(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Ei(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ei(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function nl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && ha(e)));
	}
	function rl(e, t, n) {
		switch (t.tag) {
			case 3:
				Se(t, t.stateNode.containerInfo), ua(t, Ca, e.memoizedState.cache), ia();
				break;
			case 27:
			case 5:
				we(t);
				break;
			case 4:
				Se(t, t.stateNode.containerInfo);
				break;
			case 10:
				ua(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Eo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return To(t), t.flags |= 128, null;
					r = ma(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Wc(e, t, n) : (To(t), e = tl(e, t, n), e === null ? null : e.sibling);
				}
				To(t);
				break;
			case 19:
				if (t.flags & 128) return $c(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ma(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return $c(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), jo(t, Ao.current), r) break;
				return null;
			case 22: return t.lanes = 0, Ac(e, t, n, t.pendingProps);
			case 24: ua(t, Ca, e.memoizedState.cache);
		}
		return tl(e, t, n);
	}
	function il(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Tc = !0;
			else {
				if (!nl(e, n) && !(t.flags & 128)) return Tc = !1, rl(e, t, n);
				Tc = !!(e.flags & 131072);
			}
		} else Tc = !1, q && t.flags & 1048576 && Gi(t, Ri, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = qa(t.elementType), t.type = e, typeof e == "function") Ti(e) ? (r = mc(e, r), t.tag = 1, t = zc(null, t, e, r, n)) : (t.tag = 0, t = Lc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === j) {
								t.tag = 11, t = Dc(null, t, e, r, n);
								break a;
							}
							if (a === re) {
								t.tag = 14, t = Oc(null, t, e, r, n);
								break a;
							}
							if (a === te) {
								t.tag = 10, t.type = e, t = el(null, t, n);
								break a;
							}
						}
						throw t = fe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Lc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = mc(r, t.pendingProps), zc(e, t, r, a, n);
			case 3:
				a: {
					if (Se(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, so(e, t), ho(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ua(t, Ca, r), r !== o.cache && pa(t, [Ca], n, !0), mo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Bc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Pi(Error(i(424)), t), oa(a), t = Bc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Xi = cm(e.firstChild), Yi = t, q = !0, Zi = null, Qi = !0, n = io(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (ia(), r === a) {
							t = tl(e, t, n);
							break a;
						}
						Ec(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Ic(e, t), e === null ? (n = Mm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : q || (t.stateNode = dp(t.type, t.pendingProps, R.current, t)) : t.memoizedState = Mm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return we(t), e === null && q && (r = t.stateNode = mm(t.type, t.pendingProps, R.current), Yi = t, Qi = !0, a = Xi, xp(t.type) ? (lm = a, Xi = cm(r.firstChild)) : Xi = a), Ec(e, t, t.pendingProps.children, n), Ic(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && q && ((a = r = Xi) && (r = nm(r, t.type, t.pendingProps, Qi), r === null ? a = !1 : (t.stateNode = r, Yi = t, Xi = cm(r.firstChild), Qi = !1, a = !0)), a || ea(t)), we(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, fp(a, o) ? r = null : s !== null && fp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Go(e, t, Jo, null, null, n), oh._currentValue = a), Ic(e, t), Ec(e, t, r, n), t.child;
			case 6: return e === null && q && ((e = n = Xi) && (n = rm(n, t.pendingProps, Qi), n === null ? e = !1 : (t.stateNode = n, Yi = t, Xi = null, e = !0)), e || ea(t)), null;
			case 13: return Wc(e, t, n);
			case 4: return Se(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ro(t, null, r, n) : Ec(e, t, r, n), t.child;
			case 11: return Dc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Ic(e, t), Ec(e, t, r, n), t.child;
			case 8: return Ec(e, t, t.pendingProps.children, n), t.child;
			case 12: return Ec(e, t, t.pendingProps.children, n), t.child;
			case 10: return el(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, ga(t), a = _a(a), r = r(a), t.flags |= 1, Ec(e, t, r, n), t.child;
			case 14: return Oc(e, t, t.type, t.pendingProps, n);
			case 15: return kc(e, t, t.type, t.pendingProps, n);
			case 19: return $c(e, t, n);
			case 31: return Fc(e, t, n);
			case 22: return Ac(e, t, n, t.pendingProps);
			case 24: return ga(t), r = _a(Ca), e === null ? (a = Ra(), a === null && (a = Yu, o = wa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, oo(t), ua(t, Ca, a)) : ((e.lanes & n) !== 0 && (so(e, t), ho(t, null, null, n), mo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ua(t, Ca, r), r !== a.cache && pa(t, [Ca], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ua(t, Ca, r))), Ec(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : q && Ki(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Ic(e, t), Ec(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function al(e) {
		e.flags |= 4;
	}
	function ol(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? qm(t, r) : qm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Bd()) e.flags |= 8192;
				else throw Ja = Wa, Ha;
			}
		} else e.flags &= -16777217;
	}
	function sl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Jm(t)) {
			if (Bd()) e.flags |= 8192;
			else throw Ja = Wa, Ha;
		}
	}
	function cl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : at(), e.lanes |= t, sd |= t);
	}
	function ll(e, t) {
		if (!q) switch (e.tailMode) {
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
	function ul(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function dl(e, t, n) {
		var r = t.pendingProps;
		switch (qi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return ul(t), null;
			case 1: return ul(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), da(Ca), Ce(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ra(t) ? al(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, aa())), ul(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (al(t), o === null ? (ul(t), ol(t, a, null, r, n)) : (ul(t), sl(t, o))) : o ? o === e.memoizedState ? (ul(t), t.flags &= -16777217) : (al(t), ul(t), sl(t, o)) : (e = e.memoizedProps, e !== r && al(t), ul(t), ol(t, a, e, r, n)), null;
			case 27:
				if (Te(t), n = R.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && al(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ul(t), t.subtreeFlags &= -33554433, null;
					}
					e = ye.current, ra(t) ? ta(t, e) : (e = mm(a, r, n), t.stateNode = e, al(t));
				}
				return ul(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Te(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && al(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ul(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = ye.current, ra(t)) ta(t, o);
					else {
						var s = cp(R.current);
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
						o[gt] = t, o[_t] = r;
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
						r && al(t);
					}
				}
				return ul(t), t.subtreeFlags &= -33554433, ol(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && al(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = R.current, ra(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Yi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[gt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Qf(e.nodeValue, n)), e || ea(t, !0);
					} else e = cp(e).createTextNode(r), e[gt] = t, t.stateNode = e;
				}
				return ul(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ra(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[gt] = t;
						} else ia(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ul(t), e = !1;
					} else n = aa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (ko(t), t) : (ko(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return ul(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ra(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[gt] = t;
						} else ia(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ul(t), a = !1;
					} else a = aa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (ko(t), t) : (ko(t), null);
				}
				return ko(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), cl(t, t.updateQueue), ul(t), null);
			case 4: return Ce(), e === null && Hf(t.stateNode.containerInfo), t.flags |= 67108864, ul(t), null;
			case 10: return da(t.type), ul(t), null;
			case 19:
				if (Mo(t), r = t.memoizedState, r === null) return ul(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) ll(r, !1);
					else {
						if (nd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = No(e), o !== null) {
								for (t.flags |= 128, ll(r, !1), e = o.updateQueue, t.updateQueue = e, cl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Di(n, e), n = n.sibling;
								return jo(t, Ao.current & 1 | 2), q && Wi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Re() > pd && (t.flags |= 128, a = !0, ll(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = No(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, cl(t, e), ll(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !q) return ul(t), null;
						} else 2 * Re() - r.renderingStartTime > pd && n !== 536870912 && (t.flags |= 128, a = !0, ll(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Re(), e.sibling = null, o = Ao.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || q ? jo(t, o) : (n = o, ve(Co, t), ve(Ao, n), wo === null && (wo = t)), q && Wi(t, r.treeForkCount), e;
				}
				return ul(t), null;
			case 22:
			case 23: return ko(t), So(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (ul(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ul(t), n = t.updateQueue, n !== null && cl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && L(La), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), da(Ca), ul(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, ul(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function fl(e, t) {
		switch (qi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return da(Ca), Ce(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Te(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (ko(t), t.alternate === null) throw Error(i(340));
					ia();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (ko(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ia();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Mo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Ce(), null;
			case 10: return da(t.type), null;
			case 22:
			case 23: return ko(t), So(), e !== null && L(La), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return da(Ca), null;
			case 25: return null;
			default: return null;
		}
	}
	function pl(e, t) {
		switch (qi(t), t.tag) {
			case 3:
				da(Ca), Ce();
				break;
			case 26:
			case 27:
			case 5:
				Te(t);
				break;
			case 4:
				Ce();
				break;
			case 31:
				t.memoizedState !== null && ko(t);
				break;
			case 13:
				ko(t);
				break;
			case 19:
				Mo(t);
				break;
			case 10:
				da(t.type);
				break;
			case 22:
			case 23:
				ko(t), So(), e !== null && L(La);
				break;
			case 24: da(Ca);
		}
	}
	function ml(e, t) {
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
			df(t, t.return, e);
		}
	}
	function hl(e, t, n) {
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
								df(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			df(t, t.return, e);
		}
	}
	function gl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				_o(t, n);
			} catch (t) {
				df(e, e.return, t);
			}
		}
	}
	function _l(e, t, n) {
		n.props = mc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			df(e, t, n);
		}
	}
	function vl(e, t) {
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
						var i = e.stateNode, a = li(e.memoizedProps, i);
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
			df(e, t, n);
		}
	}
	function yl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				df(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				df(e, t, n);
			}
			else n.current = null;
		}
	}
	function bl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) $p(e.stateNode, t[n]);
	}
	function xl(e) {
		for (var t = e.return; t !== null && (wl(t) && $p(e.stateNode, t.stateNode), !Cl(t));) t = t.return;
	}
	function Sl(e) {
		for (var t = e.return; t !== null && (wl(t) && em(e.stateNode, t.stateNode), !Cl(t));) t = t.return;
	}
	function Cl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function wl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Tl(e) {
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
			df(e, e.return, t);
		}
	}
	function El(e, t, n) {
		try {
			var r = e.stateNode;
			rp(r, e.type, n, t), r[_t] = t;
		} catch (t) {
			df(e, e.return, t);
		}
	}
	function Dl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && xp(e.type) || e.tag === 4;
	}
	function Ol(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Dl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && xp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function kl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = fn)), bl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (bl(e, r), r = null, xp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (kl(e, t, n, r), e = e.sibling; e !== null;) kl(e, t, n, r), e = e.sibling;
	}
	function Al(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), bl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (bl(e, r), r = null, xp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Al(e, t, n, r), e = e.sibling; e !== null;) Al(e, t, n, r), e = e.sibling;
	}
	function jl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			tp(t, r, n), t[gt] = e, t[_t] = n;
		} catch (t) {
			df(e, e.return, t);
		}
	}
	var Ml = !1, Nl = null;
	function Pl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Ml = !0);
	}
	var Fl = null;
	function Il() {
		var e = Fl;
		return Fl = null, e;
	}
	var Ll = 0;
	function Rl(e, t, n, r, i) {
		return Ll = 0, zl(e.child, t, n, r, i);
	}
	function zl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Dp(o);
					r.push(s), s.view && (a = !0);
				} else a || Dp(o).view && (a = !0);
				Ml = !0, wp(o, Ll === 0 ? t : t + "_" + Ll, n), Ll++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || zl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Bl(e, t) {
		for (; e !== null;) e.tag === 5 ? Tp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Bl(e.child, t), e = e.sibling;
	}
	function Vl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Vl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = di(t.default, t.share), t !== "none" && (Rl(e, n, t, null, !1) || Bl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Hl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = li(r, n), a = di(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Vl(e) : Rl(e, i, a, null, !1) ? (Vl(e), n.paired || t || Ad(e, r.onEnter)) : Bl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Hl(e, t), e = e.sibling;
		else Vl(e);
	}
	function Ul(e) {
		if (Nl !== null && Nl.size !== 0) {
			var t = Nl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = di(n.default, n.share);
								if (a !== "none" && (Rl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Ad(e, n.onShare)) : Bl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Ul(e);
				}
				e = e.sibling;
			}
		}
	}
	function Wl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = li(t, e.stateNode), r = Nl === null ? void 0 : Nl.get(n), i = di(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Rl(e, n, i, null, !1) ? r === void 0 ? Ad(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Nl.delete(n), Ad(e, t.onShare)) : Bl(e.child, !1)), Nl !== null && Ul(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Wl(e), e = e.sibling;
		else Nl !== null && Ul(e);
	}
	function Gl(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = li(t, e.stateNode);
				t = di(t.default, t.update), e.flags &= -5, t !== "none" && Rl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Gl(e);
			e = e.sibling;
		}
	}
	function Kl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Bl(e.child, !1));
				}
				Kl(e);
			}
			e = e.sibling;
		}
	}
	function ql(e) {
		if (e.tag === 30) e.stateNode.paired = null, Bl(e.child, !1), Kl(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) ql(e), e = e.sibling;
		else Kl(e);
	}
	function Jl(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Bl(e.child, !1) : e.subtreeFlags & 33554432 && Jl(e), e = e.sibling;
	}
	function Yl(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Ll < a.length) {
					var l = a[Ll], u = Dp(c);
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
				e.flags & 4 && wp(c, Ll === 0 ? n : n + "_" + Ll, i), s && e.flags & 4 || (Fl === null && (Fl = []), Fl.push(c, Ll === 0 ? r : r + "_" + Ll, t.memoizedProps)), Ll++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Yl(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Xl(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = li(n, r), a = di(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Op);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Ll = 0, i = Yl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Ad(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Xl(e, t);
			e = e.sibling;
		}
	}
	var Zl = !1, Ql = !1, $l = !1, eu = !1, tu = typeof WeakSet == "function" ? WeakSet : Set, nu = null, ru = !1, iu = !1, au = !1, ou = !1;
	function su(e, t, n) {
		if (e = e.containerInfo, op = hh, e = Rr(e), zr(e)) {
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
		}, hh = !1, n = (n & 335544064) === n, nu = t, t = n ? 9270 : 1024; nu !== null;) {
			if (e = nu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Wl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Pl(e), cu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Wl(r), cu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Pl(e), cu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, nu = r) : (n && Gl(e), cu(n));
			}
		}
		Nl = null;
	}
	function cu(e) {
		for (; nu !== null;) {
			var t = nu, n = e, r = t.alternate, a = t.flags;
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
							df(t, t.return, e);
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
					n && r !== null && (n = li(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = di(a.default, a.update), a !== "none" && Rl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, nu = r;
				break;
			}
			nu = t.return;
		}
	}
	function lu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				ku(e, n), r & 4 && ml(5, n);
				break;
			case 1:
				if (ku(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						df(n, n.return, e);
					}
					else {
						var i = mc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							df(n, n.return, e);
						}
					}
				}
				r & 64 && gl(n), r & 512 && vl(n, n.return);
				break;
			case 3:
				if (ku(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						_o(e, t);
					} catch (e) {
						df(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && jl(n);
			case 26:
			case 5:
				ku(e, n), t === null && r & 4 && Tl(n), r & 512 && vl(n, n.return);
				break;
			case 12:
				ku(e, n);
				break;
			case 31:
				ku(e, n), r & 4 && vu(e, n);
				break;
			case 13:
				ku(e, n), r & 4 && yu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = hf.bind(null, n), sm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Zl, !r) {
					var a = t !== null && t.memoizedState !== null || Ql;
					t = Zl, i = Ql, Zl = r, (Ql = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), ju(e, n, r)) : ku(e, n), Zl = t, Ql = i;
				}
				break;
			case 30:
				ku(e, n), r & 512 && vl(n, n.return);
				break;
			case 7: r & 512 && vl(n, n.return);
			default: ku(e, n);
		}
	}
	function uu(e, t) {
		for (e = e.child; e !== null;) du(e, t), e = e.sibling;
	}
	function du(e, t) {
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
					df(e, e.return, t);
				}
				fu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, Bt = !0;
				} catch (t) {
					df(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Cp(s, !0) : Cp(e.stateNode, !1);
				} catch (t) {
					df(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && uu(e, t);
				break;
			default: uu(e, t);
		}
	}
	function fu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						du(n, r);
						break a;
					case 22:
						n.memoizedState === null && fu(n, r);
						break a;
					default: fu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function pu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, pu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Tt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var mu = null, hu = !1;
	function gu(e, t, n) {
		for (n = n.child; n !== null;) _u(e, t, n), n = n.sibling;
	}
	function _u(e, t, n) {
		if (qe && typeof qe.onCommitFiberUnmount == "function") try {
			qe.onCommitFiberUnmount(Ke, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Ql || yl(n, t), gu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ql && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Ql || yl(n, t), Sl(n);
				var r = mu, i = hu;
				xp(n.type) && (mu = n.stateNode, hu = !1), gu(e, t, n), hm(n.stateNode, n.type, n.memoizedProps), mu = r, hu = i;
				break;
			case 5: Ql || yl(n, t), Sl(n);
			case 6:
				if (n.tag === 6 && Sl(n), r = mu, i = hu, mu = null, gu(e, t, n), mu = r, hu = i, mu !== null) {
					if (hu) try {
						(mu.nodeType === 9 ? mu.body : mu.nodeName === "HTML" ? mu.ownerDocument.body : mu).removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						df(n, t, e);
					}
					else try {
						mu.removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						df(n, t, e);
					}
				}
				break;
			case 18:
				mu !== null && (hu ? (e = mu, Sp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Vh(e)) : Sp(mu, n.stateNode));
				break;
			case 4:
				r = mu, i = hu, mu = n.stateNode.containerInfo, hu = !0, gu(e, t, n), mu = r, hu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				hl(2, n, t), Ql || hl(4, n, t), gu(e, t, n);
				break;
			case 1:
				Ql || (yl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && _l(n, t, r)), gu(e, t, n);
				break;
			case 21:
				gu(e, t, n);
				break;
			case 22:
				Ql = (r = Ql) || n.memoizedState !== null, gu(e, t, n), Ql = r;
				break;
			case 30:
				yl(n, t), gu(e, t, n);
				break;
			case 7:
				Ql || yl(n, t), gu(e, t, n);
				break;
			default: gu(e, t, n);
		}
	}
	function vu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Vh(e);
			} catch (e) {
				df(t, t.return, e);
			}
		}
	}
	function yu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Vh(e);
		} catch (e) {
			df(t, t.return, e);
		}
	}
	function bu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new tu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function xu(e, t) {
		var n = bu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = gf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Su(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (xp(l.type)) {
							mu = l.stateNode, hu = !1;
							break a;
						}
						break;
					case 5:
						mu = l.stateNode, hu = !1;
						break a;
					case 3:
					case 4:
						mu = l.stateNode.containerInfo, hu = !0;
						break a;
				}
				l = l.return;
			}
			if (mu === null) throw Error(i(160));
			_u(s, c, o), mu = null, hu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) wu(t, e, n), t = t.sibling;
	}
	var Cu = null;
	function wu(e, t, n) {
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
				Su(t, e, n), Tu(e), a & 4 && (hl(3, e, e.return), ml(3, e), hl(5, e, e.return));
				break;
			case 1:
				Su(t, e, n), Tu(e), a & 512 && (Ql || r === null || yl(r, r.return)), a & 64 && Zl && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Cu, Su(t, e, n), Tu(e), a & 512 && (Ql || r === null || yl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (Zl) e.stateNode = dp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Ct] || r[gt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), tp(r, t, n), r[gt] = e, At(r), t = r;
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
										r[gt] = e, At(r), t = r;
									}
									e.stateNode = t;
								}
							} else Zl || Gm(o, e.type, e.stateNode);
						} else e.stateNode = zm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && El(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || Ql || t.parentNode.removeChild(t)) : a.count--, n === null ? Zl || Gm(o, e.type, e.stateNode) : zm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Su(t, e, n), Tu(e), a & 512 && (Ql || r === null || yl(r, r.return)), r !== null && a & 4 && El(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = $l, $l = !1, Su(t, e, n), $l = o, Tu(e), a & 512 && (Ql || r === null || yl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						rn(t, ""), Bt = !0;
					} catch (t) {
						df(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, El(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (eu = !0);
				break;
			case 6:
				if (Su(t, e, n), Tu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, Bt = !0;
					} catch (t) {
						df(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bt = !1, Um = null, o = Cu, Cu = ym(t.containerInfo), Su(t, e, n), Cu = o, Tu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Vh(t.containerInfo);
				} catch (t) {
					df(e, e.return, t);
				}
				eu && (eu = !1, Eu(e)), Bt = !1;
				break;
			case 4:
				a = $l, $l = Zl, r = Vt(), o = Cu, Cu = ym(e.stateNode.containerInfo), Su(t, e, n), Tu(e), Cu = o, Bt && iu && (au = !0), Bt = r, $l = a;
				break;
			case 12:
				Su(t, e, n), Tu(e);
				break;
			case 31:
				Su(t, e, n), Tu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xu(e, t)));
				break;
			case 13:
				Su(t, e, n), Tu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (dd = Re()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = Zl, l = Ql, u = $l;
				Zl = c || o, $l = u || o, Ql = l || s, Su(t, e, n), Ql = l, $l = u, Zl = c, Tu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || Zl || Ql || (t = s || Ql, n = Zl, r = Ql, Zl = o || Zl, Ql = t, Au(e, 2), Zl = n, Ql = r), !o && $l || uu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, xu(e, n))));
				break;
			case 19:
				Su(t, e, n), Tu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xu(e, t)));
				break;
			case 30:
				a & 512 && (Ql || r === null || yl(r, r.return)), a = Vt(), o = iu, s = (n & 335544064) === n, c = e.memoizedProps, iu = s && di(c.default, c.update) !== "none", Su(t, e, n), Tu(e), s && r !== null && Bt && (e.flags |= 4), iu = o, Bt = a;
				break;
			case 21: break;
			case 7: a & 512 && (Ql || r === null || yl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Su(t, e, n), Tu(e);
		}
	}
	function Tu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Dl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (wl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Cl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Al(e, Ol(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (rn(l, ""), n.flags &= -33), Al(e, Ol(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						kl(e, Ol(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				df(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Eu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Eu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, hh = !0, t.reset(), hh = !1), e = e.sibling;
		}
	}
	function Du(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Ou(t, e), t = t.sibling;
		else Xl(t, !1);
	}
	function Ou(e, t) {
		var n = e.alternate;
		if (n === null) Hl(e, !1);
		else switch (e.tag) {
			case 3:
				if (ou = ru = !1, Il(), Du(t, e), !ru && !au) {
					if (e = Fl, e !== null) for (var r = 0; r < e.length; r += 3) {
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
					})), ou = !0;
				}
				Fl = null;
				break;
			case 5:
				Du(t, e);
				break;
			case 4:
				r = ru, ru = !1, Du(t, e), ru && (au = !0), ru = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Du(t, e) : Hl(e, !1));
				break;
			case 30:
				r = ru, i = Il(), ru = !1, Du(t, e), ru && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = li(a, o), o = li(n.memoizedProps, o);
				var s = di(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Ll = 0, t = Yl(e, n, t, o, s, a, !0), Ll !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Ad(e, e.memoizedProps.onUpdate), Fl = i) : i !== null && (i.push.apply(i, Fl), Fl = i), ru = e.flags & 32 ? !0 : r;
				break;
			default: Du(t, e);
		}
	}
	function ku(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) lu(e, t.alternate, t), t = t.sibling;
	}
	function Au(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					hl(4, n, n.return), Au(n, r);
					break;
				case 1:
					yl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && _l(n, n.return, i), Au(n, r);
					break;
				case 27: r & 2 && hm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					yl(n, n.return), n.tag !== 5 && n.tag !== 27 || Sl(n), Au(n, r);
					break;
				case 6:
					Sl(n);
					break;
				case 26:
					yl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Ql || i.parentNode.removeChild(i), Au(n, r);
					break;
				case 22:
					n.memoizedState === null && Au(n, r);
					break;
				case 30:
					yl(n, n.return), Au(n, r);
					break;
				case 7: yl(n, n.return);
				default: Au(n, r);
			}
			e = e.sibling;
		}
	}
	function ju(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					ju(i, a, n), ml(4, a);
					break;
				case 1:
					if (ju(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						df(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) go(l[i], c);
						} catch (e) {
							df(r, r.return, e);
						}
					}
					s && o & 64 && gl(a), vl(a, a.return);
					break;
				case 27: n & 2 && jl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || xl(a), ju(i, a, n), s && r === null && o & 4 && Tl(a), vl(a, a.return);
					break;
				case 6:
					xl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || Zl || Gm(ym(c.ownerDocument), a.type, c), ju(i, a, n), s && r === null && o & 4 && Tl(a), vl(a, a.return);
					break;
				case 12:
					ju(i, a, n);
					break;
				case 31:
					ju(i, a, n), s && o & 4 && vu(i, a);
					break;
				case 13:
					ju(i, a, n), s && o & 4 && yu(i, a);
					break;
				case 22:
					a.memoizedState === null && ju(i, a, n), vl(a, a.return);
					break;
				case 30:
					ju(i, a, n), vl(a, a.return);
					break;
				case 7: vl(a, a.return);
				default: ju(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Mu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ta(n));
	}
	function Nu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ta(e));
	}
	function Pu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Fu(e, t, n, r), t = t.sibling;
		else i && Jl(t);
	}
	function Fu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && ql(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Pu(e, t, n, r), a & 2048 && ml(9, t);
				break;
			case 1:
				Pu(e, t, n, r);
				break;
			case 3:
				Pu(e, t, n, r), i && ou && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ta(a)));
				break;
			case 12:
				if (a & 2048) {
					Pu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						df(t, t.return, e);
					}
				} else Pu(e, t, n, r);
				break;
			case 31:
				Pu(e, t, n, r);
				break;
			case 13:
				Pu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && ql(t), o._visibility & 2 ? Pu(e, t, n, r) : (o._visibility |= 2, Iu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && ql(s), o._visibility & 2 ? Pu(e, t, n, r) : Lu(e, t)), a & 2048 && Mu(s, t);
				break;
			case 24:
				Pu(e, t, n, r), a & 2048 && Nu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Bl(a.child, !0), Bl(t.child, !0))), Pu(e, t, n, r);
				break;
			default: Pu(e, t, n, r);
		}
	}
	function Iu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Iu(a, o, s, c, i), ml(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Iu(a, o, s, c, i)) : u._visibility & 2 ? Iu(a, o, s, c, i) : Lu(a, o), i && l & 2048 && Mu(o.alternate, o);
					break;
				case 24:
					Iu(a, o, s, c, i), i && l & 2048 && Nu(o.alternate, o);
					break;
				default: Iu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Lu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Lu(n, r), i & 2048 && Mu(r.alternate, r);
					break;
				case 24:
					Lu(n, r), i & 2048 && Nu(r.alternate, r);
					break;
				default: Lu(n, r);
			}
			t = t.sibling;
		}
	}
	var Ru = 8192;
	function zu(e, t, n) {
		if (e.subtreeFlags & Ru) for (e = e.child; e !== null;) Bu(e, t, n), e = e.sibling;
	}
	function Bu(e, t, n) {
		switch (e.tag) {
			case 26:
				zu(e, t, n), e.flags & Ru && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Xm(n, e)) : Zm(n, Cu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				zu(e, t, n), e.flags & Ru && (e = e.stateNode, (t & 335544128) === t && Xm(n, e));
				break;
			case 3:
			case 4:
				var r = Cu;
				Cu = ym(e.stateNode.containerInfo), zu(e, t, n), Cu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ru, Ru = 16777216, zu(e, t, n), Ru = r) : zu(e, t, n));
				break;
			case 30:
				if ((e.flags & Ru) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Nl === null && (Nl = /* @__PURE__ */ new Map()), Nl.set(r, i);
				}
				zu(e, t, n);
				break;
			default: zu(e, t, n);
		}
	}
	function Vu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Hu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nu = r, Gu(r, e);
			}
			Vu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Uu(e), e = e.sibling;
	}
	function Uu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Hu(e), e.flags & 2048 && hl(9, e, e.return);
				break;
			case 3:
				Hu(e);
				break;
			case 12:
				Hu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Wu(e)) : Hu(e);
				break;
			default: Hu(e);
		}
	}
	function Wu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nu = r, Gu(r, e);
			}
			Vu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					hl(8, t, t.return), Wu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Wu(t));
					break;
				default: Wu(t);
			}
			e = e.sibling;
		}
	}
	function Gu(e, t) {
		for (; nu !== null;) {
			var n = nu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					hl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ta(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, nu = r;
			else a: for (n = e; nu !== null;) {
				r = nu;
				var i = r.sibling, a = r.return;
				if (pu(r), r === n) {
					nu = null;
					break a;
				}
				if (i !== null) {
					i.return = a, nu = i;
					break a;
				}
				nu = a;
			}
		}
	}
	var Ku = {
		getCacheForType: function(e) {
			var t = _a(Ca), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return _a(Ca).controller.signal;
		}
	}, qu = typeof WeakMap == "function" ? WeakMap : Map, Ju = 0, Yu = null, Z = null, Q = 0, Xu = 0, Zu = null, Qu = !1, $u = !1, ed = !1, td = 0, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = null, ld = null, ud = !1, dd = 0, fd = 0, pd = Infinity, md = null, hd = null, gd = 0, _d = null, vd = null, yd = 0, bd = 0, xd = null, Sd = null, Cd = null, wd = null, Td = null, Ed = 0, Dd = null;
	function Od() {
		return Ju & 2 && Q !== 0 ? Q & -Q : F.T === null ? pt() : Mf();
	}
	function kd() {
		if (od === 0) {
			if (!(Q & 536870912) || q) {
				var e = $e;
				$e <<= 1, !($e & 3932160) && ($e = 262144), od = e;
			} else od = 536870912;
		}
		return e = Co.current, e !== null && (e.flags |= 32), od;
	}
	function Ad(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Np(li(e.memoizedProps, n))), wd === null && (wd = []), wd.push(t.bind(null, r));
		}
	}
	function jd(e, t, n) {
		(e === Yu && (Xu === 2 || Xu === 9) || e.cancelPendingCommit !== null) && (Rd(e, 0), Fd(e, Q, od, !1)), st(e, n), Ju & 2 && e === Yu || (e === Yu && (!(Ju & 2) && (id |= n), nd === 4 && Fd(e, Q, od, !1)), wf(e));
	}
	function Md(e, t, n) {
		if (Ju & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || nt(e, t), a = r ? Kd(e, t) : Wd(e, t, !0), o = r;
		do {
			if (a === 0) {
				$u && !r && Fd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Pd(n)) a = Wd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = cd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Rd(c, s).flags |= 256), s = Wd(c, s, !1), s !== 2 && s !== 6) {
								if (ed && !l) {
									c.errorRecoveryDisabledLanes |= o, id |= o, a = 4;
									break a;
								}
								o = ld, ld = a, o !== null && (ld === null ? ld = o : ld.push.apply(ld, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Rd(e, 0), Fd(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Fd(r, t, od, !Qu);
							break a;
						case 2:
							ld = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = dd + 300 - Re(), 10 < a)) {
						if (Fd(r, t, od, !Qu), tt(r, 0, !0) !== 0) break a;
						yd = t, r.timeoutHandle = hp(Nd.bind(null, r, n, ld, md, ud, t, od, id, sd, Qu, o, "Throttled", -0, 0), a);
						break a;
					}
					Nd(r, n, ld, md, ud, t, od, id, sd, Qu, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		wf(e);
	}
	function Nd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: fn
		}, Nl = null, Bu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = th.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? dd - Re() : (a & 4194048) === a ? fd - Re() : 0, m = $m(d, m), m !== null) ? (yd = a, e.cancelPendingCommit = m($d.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Fd(e, a, o, !l)) : $d(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Pd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Mr(a(), i)) return !1;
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
	function Fd(e, t, n, r) {
		t = rt(e, t), t &= ~ad, t &= ~id, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Je(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && lt(e, n, t);
	}
	function Id() {
		return Ju & 6 ? !0 : (Tf(0, !1), !1);
	}
	function Ld() {
		if (Z !== null) {
			if (Xu === 0) var e = Z.return;
			else e = Z, la = ca = null, Zo(e), Za = null, Qa = 0, e = Z;
			for (; e !== null;) pl(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function Rd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, gp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), yd = 0, Ld(), Yu = e, Z = n = Ei(e.current, null), Q = t, Xu = 0, Zu = null, Qu = !1, $u = nt(e, t), ed = !1, sd = od = ad = id = rd = nd = 0, ld = cd = null, ud = !1, td = rt(e, t), gi(), n;
	}
	function zd(e, t) {
		J = null, F.H = oc, t === Va || t === Ua ? (t = Ya(), Xu = 3) : t === Ha ? (t = Ya(), Xu = 4) : Xu = t === wc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Zu = t, Z === null && (nd = 1, vc(e, Pi(t, e.current)));
	}
	function Bd() {
		var e = Co.current;
		return e === null ? !0 : (Q & 4194048) === Q ? wo === null : (Q & 62914560) === Q || Q & 536870912 ? e === wo : !1;
	}
	function Vd() {
		var e = F.H;
		return F.H = oc, e === null ? oc : e;
	}
	function Hd() {
		var e = F.A;
		return F.A = Ku, e;
	}
	function Ud() {
		nd = 4, Qu || (Q & 4194048) !== Q && Co.current !== null || ($u = !0), !(rd & 134217727) && !(id & 134217727) || Yu === null || Fd(Yu, Q, od, !1);
	}
	function Wd(e, t, n) {
		var r = Ju;
		Ju |= 2;
		var i = Vd(), a = Hd();
		(Yu !== e || Q !== t) && (md = null, Rd(e, t)), t = !1;
		var o = nd;
		a: do
			try {
				if (Xu !== 0 && Z !== null) {
					var s = Z, c = Zu;
					switch (Xu) {
						case 8:
							Ld(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Co.current === null && (t = !0);
							var l = Xu;
							if (Xu = 0, Zu = null, Xd(e, s, c, l), n && $u) {
								o = 0;
								break a;
							}
							break;
						default: l = Xu, Xu = 0, Zu = null, Xd(e, s, c, l);
					}
				}
				Gd(), o = nd;
				break;
			} catch (t) {
				zd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, la = ca = null, Ju = r, F.H = i, F.A = a, Z === null && (Yu = null, Q = 0, gi()), o;
	}
	function Gd() {
		for (; Z !== null;) Jd(Z);
	}
	function Kd(e, t) {
		var n = Ju;
		Ju |= 2;
		var r = Vd(), a = Hd();
		Yu !== e || Q !== t ? (md = null, pd = Re() + 500, Rd(e, t)) : $u = nt(e, t);
		a: do
			try {
				if (Xu !== 0 && Z !== null) {
					t = Z;
					var o = Zu;
					b: switch (Xu) {
						case 1:
							Xu = 0, Zu = null, Xd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Ga(o)) {
								Xu = 0, Zu = null, Yd(t);
								break;
							}
							t = function() {
								Xu !== 2 && Xu !== 9 || Yu !== e || (Xu = 7), wf(e);
							}, o.then(t, t);
							break a;
						case 3:
							Xu = 7;
							break a;
						case 4:
							Xu = 5;
							break a;
						case 7:
							Ga(o) ? (Xu = 0, Zu = null, Yd(t)) : (Xu = 0, Zu = null, Xd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Z.tag) {
								case 26: s = Z.memoizedState;
								case 5:
								case 27:
									var c = Z;
									if (s ? Jm(s) : c.stateNode.complete) {
										Xu = 0, Zu = null;
										var l = c.sibling;
										if (l !== null) Z = l;
										else {
											var u = c.return;
											u === null ? Z = null : (Z = u, Zd(u));
										}
										break b;
									}
							}
							Xu = 0, Zu = null, Xd(e, t, o, 5);
							break;
						case 6:
							Xu = 0, Zu = null, Xd(e, t, o, 6);
							break;
						case 8:
							Ld(), nd = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				qd();
				break;
			} catch (t) {
				zd(e, t);
			}
		while (1);
		return la = ca = null, F.H = r, F.A = a, Ju = n, Z === null ? (Yu = null, Q = 0, gi(), nd) : 0;
	}
	function qd() {
		for (; Z !== null && !Ie();) Jd(Z);
	}
	function Jd(e) {
		var t = il(e.alternate, e, td);
		e.memoizedProps = e.pendingProps, t === null ? Zd(e) : Z = t;
	}
	function Yd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Rc(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = Rc(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5:
				Zo(t);
				var r = t;
				r === Yi && (q ? (na(r), r.tag === 5 && r.stateNode != null && (Xi = r.stateNode)) : (na(r), q = !0));
			default: pl(n, t), t = Z = Di(t, td), t = il(n, t, td);
		}
		e.memoizedProps = e.pendingProps, t === null ? Zd(e) : Z = t;
	}
	function Xd(e, t, n, r) {
		la = ca = null, Zo(t), Za = null, Qa = 0;
		var i = t.return;
		try {
			if (Cc(e, i, t, n, Q)) {
				nd = 1, vc(e, Pi(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			nd = 1, vc(e, Pi(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (q || r === 1 ? e = !0 : $u || Q & 536870912 ? e = !1 : (Qu = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Co.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Qd(t, e)) : Zd(t);
	}
	function Zd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Qd(t, Qu);
				return;
			}
			e = t.return;
			var n = dl(t.alternate, t, td);
			if (n !== null) {
				Z = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		nd === 0 && (nd = 5);
	}
	function Qd(e, t) {
		do {
			var n = fl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		nd = 6, Z = null;
	}
	function $d(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			cf();
		while (gd !== 0);
		if (Ju & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === Yu && (Z = Yu = null, Q = 0), vd = t, _d = e, yd = n, xd = a, Sd = r, ef(e, t, n, s, c, l, f);
		}
	}
	function ef(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (bd = s, s |= hi, ct(e, n, s, r, i, a), wd = null, (n & 335544064) === n ? (Td = Oa(e), r = 10262) : (Td = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, _f(He, function() {
			return lf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Ml = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = F.T, F.T = null, i = I.p, I.p = 2, a = Ju, Ju |= 4;
			try {
				su(e, t, n);
			} finally {
				Ju = a, I.p = i, F.T = r;
			}
		}
		gd = 1, Ml ? Cd = jp(o, e.containerInfo, Td, rf, af, nf, of, lf, tf, null, null) : (rf(), af(), of());
	}
	function tf(e) {
		if (gd !== 0) {
			var t = _d.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function nf() {
		gd === 3 && (gd = 0, Ou(vd, _d), gd = 4);
	}
	function rf() {
		if (gd === 1) {
			gd = 0;
			var e = _d, t = vd, n = yd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = F.T, F.T = null;
				var i = I.p;
				I.p = 2;
				var a = Ju;
				Ju |= 4;
				try {
					iu = au = !1, wu(t, e, n), n = sp;
					var o = Rr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Lr(s.ownerDocument.documentElement, s)) {
						if (c !== null && zr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Ir(s, h), v = Ir(s, g);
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
					Ju = a, I.p = i, F.T = r;
				}
			}
			e.current = t, gd = 2;
		}
	}
	function af() {
		if (gd === 2) {
			gd = 0;
			var e = _d, t = vd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = F.T, F.T = null;
				var r = I.p;
				I.p = 2;
				var i = Ju;
				Ju |= 4;
				try {
					lu(e, t.alternate, t);
				} finally {
					Ju = i, I.p = r, F.T = n;
				}
			}
			gd = 3;
		}
	}
	function of() {
		if (gd === 4 || gd === 3) {
			gd = 0;
			var e = Cd;
			Cd = null, Le();
			var t = _d, n = vd, r = yd, i = Sd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? gd = 5 : (gd = 0, vd = _d = null, sf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (hd = null), H(r), n = n.stateNode, qe && typeof qe.onCommitFiberRoot == "function") try {
				qe.onCommitFiberRoot(Ke, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = F.T, a = I.p, I.p = 2, F.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					F.T = n, I.p = a;
				}
			}
			if (i = wd, o = Td, Td = null, i !== null && (wd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			yd & 3 && cf(), wf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Dd ? Ed++ : (Ed = 0, Dd = t) : (Ed = 0, Dd = null), Tf(0, !1);
		}
	}
	function sf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ta(t)));
	}
	function cf() {
		return Cd !== null && (Cd.skipTransition(), Cd = null), rf(), af(), of(), lf();
	}
	function lf() {
		if (gd !== 5) return !1;
		var e = _d, t = bd;
		bd = 0;
		var n = H(yd), r = F.T, a = I.p;
		try {
			I.p = 32 > n ? 32 : n, F.T = null, n = xd, xd = null;
			var o = _d, s = yd;
			if (gd = 0, vd = _d = null, yd = 0, Ju & 6) throw Error(i(331));
			var c = Ju;
			if (Ju |= 4, Uu(o.current), Fu(o, o.current, s, n), Ju = c, Tf(0, !1), qe && typeof qe.onPostCommitFiberRoot == "function") try {
				qe.onPostCommitFiberRoot(Ke, o);
			} catch {}
			return !0;
		} finally {
			I.p = a, F.T = r, sf(e, t);
		}
	}
	function uf(e, t, n) {
		t = Pi(n, t), t = bc(e.stateNode, t, 2), e = lo(e, t, 2), e !== null && (st(e, 2), wf(e));
	}
	function df(e, t, n) {
		if (e.tag === 3) uf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				uf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (hd === null || !hd.has(r))) {
					e = Pi(n, e), n = xc(2), r = lo(t, n, 2), r !== null && (Sc(n, r, t, e), st(r, 2), wf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function ff(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new qu();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (ed = !0, i.add(n), e = pf.bind(null, e, t, n), t.then(e, e));
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Yu === e && (Q & n) === n && (nd === 4 || nd === 3 && (Q & 62914560) === Q && 300 > Re() - dd ? Ju & 2 ? ad |= n : Rd(e, 0) : ad |= n, sd === Q && (sd = 0)), wf(e);
	}
	function mf(e, t) {
		t === 0 && (t = at()), e = yi(e, t), e !== null && (st(e, t), wf(e));
	}
	function hf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), mf(e, n);
	}
	function gf(e, t) {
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
		r !== null && r.delete(t), mf(e, n);
	}
	function _f(e, t) {
		return Pe(e, t);
	}
	var vf = null, yf = null, bf = !1, xf = !1, Sf = !1, Cf = 0;
	function wf(e) {
		e !== yf && e.next === null && (yf === null ? vf = yf = e : yf = yf.next = e), xf = !0, bf || (bf = !0, jf());
	}
	function Tf(e, t) {
		if (!Sf && xf) {
			Sf = !0;
			do
				for (var n = !1, r = vf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Je(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Af(r, a));
						} else a = Q, a = tt(r, r === Yu ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || nt(r, a) || (n = !0, Af(r, a));
					}
					r = r.next;
				}
			while (n);
			Sf = !1;
		}
	}
	function Ef() {
		Df();
	}
	function Df() {
		xf = bf = !1;
		var e = 0;
		Cf !== 0 && mp() && (e = Cf);
		for (var t = Re(), n = null, r = vf; r !== null;) {
			var i = r.next, a = Of(r, t);
			a === 0 ? (r.next = null, n === null ? vf = i : n.next = i, i === null && (yf = n)) : (n = r, (e !== 0 || a & 3) && (xf = !0)), r = i;
		}
		gd !== 0 && gd !== 5 || Tf(e, !1), Cf !== 0 && (Cf = 0);
	}
	function Of(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Je(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = it(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Yu, n = Q, n = tt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Xu === 2 || Xu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Fe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || nt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Fe(r), H(n)) {
				case 2:
				case 8:
					n = Ve;
					break;
				case 32:
					n = He;
					break;
				case 268435456:
					n = We;
					break;
				default: n = He;
			}
			return r = kf.bind(null, e), n = Pe(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Fe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function kf(e, t) {
		if (gd !== 0 && gd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (cf() && e.callbackNode !== n) return null;
		var r = Q;
		return r = tt(e, e === Yu ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Md(e, r, t), Of(e, Re()), e.callbackNode != null && e.callbackNode === n ? kf.bind(null, e) : null);
	}
	function Af(e, t) {
		if (cf()) return null;
		Md(e, t, !0);
	}
	function jf() {
		yp(function() {
			Ju & 6 ? Pe(Be, Ef) : Df();
		});
	}
	function Mf() {
		if (Cf === 0) {
			var e = ja;
			e === 0 && (e = Qe, Qe <<= 1, !(Qe & 261888) && (Qe = 256)), Cf = e;
		}
		return Cf;
	}
	function Nf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : dn(e);
	}
	function Pf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Nf((i[_t] || null).action), o = r.submitter;
			o && (t = (t = o[_t] || null) ? Nf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new An("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Cf !== 0) {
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
	for (var Ff = 0; Ff < ai.length; Ff++) {
		var If = ai[Ff];
		oi(If.toLowerCase(), "on" + (If[0].toUpperCase() + If.slice(1)));
	}
	oi(Zr, "onAnimationEnd"), oi(Qr, "onAnimationIteration"), oi($r, "onAnimationStart"), oi("dblclick", "onDoubleClick"), oi("focusin", "onFocus"), oi("focusout", "onBlur"), oi(ei, "onTransitionRun"), oi(ti, "onTransitionStart"), oi(ni, "onTransitionCancel"), oi(ri, "onTransitionEnd"), Ft("onMouseEnter", ["mouseout", "mouseover"]), Ft("onMouseLeave", ["mouseout", "mouseover"]), Ft("onPointerEnter", ["pointerout", "pointerover"]), Ft("onPointerLeave", ["pointerout", "pointerover"]), Pt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Pt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Pt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Pt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Pt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Pt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Rf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lf));
	function zf(e, t) {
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
						fi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						fi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[yt];
		n === void 0 && (n = t[yt] = /* @__PURE__ */ new Set());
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
			e[Vf] = !0, Mt.forEach(function(t) {
				t !== "selectionchange" && (Rf.has(t) || Bf(t, !1, e), Bf(t, !0, e));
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
		n = i.bind(null, t, n, e), i = void 0, !yn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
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
					if (s = Et(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		gn(function() {
			var r = a, i = G(n), s = [];
			a: {
				var c = ii.get(e);
				if (c !== void 0) {
					var l = An, u = e;
					switch (e) {
						case "keypress": if (Tn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Jn;
							break;
						case "focusin":
							u = "focus", l = zn;
							break;
						case "focusout":
							u = "blur", l = zn;
							break;
						case "beforeblur":
						case "afterblur":
							l = zn;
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
							l = Ln;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Rn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Zn;
							break;
						case Zr:
						case Qr:
						case $r:
							l = Bn;
							break;
						case ri:
							l = Qn;
							break;
						case "scroll":
						case "scrollend":
							l = Mn;
							break;
						case "wheel":
							l = $n;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Vn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Yn;
							break;
						case "submit":
							l = Xn;
							break;
						case "toggle":
						case "beforetoggle": l = er;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = _n(m, p), g != null && d.push(Gf(m, g, h))), f) break;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== W && (u = n.relatedTarget || n.fromElement) && (Et(u) || u[vt])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Et(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Ln, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Yn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Ot(c), h = l == null ? u : Ot(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Et(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? C(c, l, qf) : null, c !== null && Jf(s, u, c, d, !1), l !== null && f !== null && Jf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? Ot(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = br;
					else if (mr(c)) {
						if (xr) _ = Ar;
						else {
							_ = Or;
							var v = Dr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && cn(r.elementType) && (_ = br) : _ = kr;
					if (_ &&= _(e, r)) {
						hr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Ot(r) : window, e) {
					case "focusin":
						(mr(v) || v.contentEditable === "true") && (Vr = v, Hr = r, Ur = null);
						break;
					case "focusout":
						Ur = Hr = Vr = null;
						break;
					case "mousedown":
						Wr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Wr = !1, Gr(s, n, i);
						break;
					case "selectionchange": if (Br) break;
					case "keydown":
					case "keyup": Gr(s, n, i);
				}
				var y;
				if (nr) b: {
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
				else ur ? cr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (ar && n.locale !== "ko" && (ur || b !== "onCompositionStart" ? b === "onCompositionEnd" && ur && (y = wn()) : (xn = i, Sn = "value" in xn ? xn.value : xn.textContent, ur = !0)), v = Kf(r, b), 0 < v.length && (b = new Hn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = lr(n), y !== null && (b.data = y)))), (y = ir ? dr(e, n) : fr(e, n)) && (b = Kf(r, "onBeforeInput"), 0 < b.length && (v = new Hn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Pf(s, e, r, n, i);
			}
			zf(s, t);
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
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = _n(e, n), i != null && r.unshift(Gf(e, i, a)), i = _n(e, t), i != null && r.push(Gf(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = _n(n, a), l != null && o.unshift(Gf(n, l, c))) : i || (l = _n(n, a), l != null && o.push(Gf(n, l, c)))), n = n.return;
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
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || rn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && rn(e, "" + r);
				else return;
				break;
			case "className":
				Ut(e, "class", r);
				break;
			case "tabIndex":
				Ut(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Ut(e, n, r);
				break;
			case "style":
				sn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Ut(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = dn(r), e.setAttribute(n, r);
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
				r = dn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = fn);
				return;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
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
				n = dn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				$("beforetoggle", e), $("toggle", e), Ht(e, "popover", r);
				break;
			case "xlinkActuate":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ht(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ln.get(n) || n, Ht(e, n, r);
			else return;
		}
		Bt = !0;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				sn(e, r, o);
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
				if (typeof r == "string") rn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") rn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = fn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!Nt.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[_t] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					Bt = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ht(e, n, r);
				}
				return;
		}
		Bt = !0;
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
				$("error", e), $("load", e);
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
				$("invalid", e);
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
				$t(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $f(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && tn(e, !!r, n, !0) : tn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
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
				nn(e, r, a, o);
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
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Lf.length; r++) $(Lf[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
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
			default: if (cn(t)) {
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
							m !== f && (Bt = !0), o = m;
							break;
						case "name":
							m !== f && (Bt = !0), a = m;
							break;
						case "checked":
							m !== f && (Bt = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (Bt = !0), d = m;
							break;
						case "value":
							m !== f && (Bt = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (Bt = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $f(e, t, p, m, r, f);
					}
				}
				Qt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $f(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (Bt = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (Bt = !0), c = o;
						break;
					case "multiple": o !== l && (Bt = !0), s = o;
					default: o !== l && $f(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? tn(e, !!n, n ? [] : "", !1) : tn(e, !!n, t, !0)) : tn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: $f(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (Bt = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (Bt = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $f(e, t, s, a, r, o);
				}
				U(e, p, m);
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
						p !== m && (Bt = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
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
			default: if (cn(t)) {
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
		return n = cp(n).createElement(e), n[gt] = r, n[_t] = t, tp(n, e, t), At(n), n;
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
						a[Ct] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
		var a = Et(i);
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
					tm(n), Tt(n);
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
			} else if (!e[Ct]) switch (t) {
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
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === fn && (e.onclick = null), Tt(e);
	}
	function gm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Tt(e);
	}
	var _m = /* @__PURE__ */ new Map(), vm = /* @__PURE__ */ new Set();
	function ym(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var bm = I.d;
	I.d = {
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
		var e = bm.f(), t = Id();
		return e || t;
	}
	function Sm(e) {
		var t = Dt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ys(t) : bm.r(e);
	}
	var Cm = typeof document > "u" ? null : document;
	function wm(e, t, n) {
		var r = Cm;
		if (r && typeof t == "string" && t) {
			var i = Zt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), vm.has(i) || (vm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), tp(t, "link", e), At(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + Zt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Zt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Zt(n.imageSizes) + "\"]")) : i += "[href=\"" + Zt(e) + "\"]";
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
				tp(o, "link", e), t === "style" && (o[wt] = !0, o.onload = o.onerror = function() {
					jt(o);
				}), At(o), r.head.appendChild(o);
			}
		}
	}
	function Om(e, t) {
		bm.m(e, t);
		var n = Cm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Zt(r) + "\"][href=\"" + Zt(e) + "\"]", a = i;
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
				r = n.createElement("link"), tp(r, "link", e), At(r), n.head.appendChild(r);
			}
		}
	}
	function km(e, t, n) {
		bm.S(e, t, n);
		var r = Cm;
		if (r && e) {
			var i = kt(r).hoistableStyles, a = Nm(e);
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
					At(c), tp(c, "link", e), c._p = new Promise(function(e, t) {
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
			var r = kt(n).hoistableScripts, i = Lm(e), a = r.get(i);
			a || (a = n.querySelector(Rm(i)), a || (e = w({
				src: e,
				async: !0
			}, t), (t = _m.get(i)) && Hm(e, t), a = n.createElement("script"), At(a), tp(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = kt(n).hoistableScripts, i = Lm(e), a = r.get(i);
			a || (a = n.querySelector(Rm(i)), a || (e = w({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = _m.get(i)) && Hm(e, t), a = n.createElement("script"), At(a), tp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t, n, r) {
		var a = (a = R.current) ? ym(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Nm(n.href), t = kt(a).hoistableStyles, r = t.get(n), r || (r = {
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
					var o = kt(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Lm(n), t = kt(a).hoistableScripts, r = t.get(n), r || (r = {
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
		return "href=\"" + Zt(e) + "\"";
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
			if (!0 !== t[wt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[wt] = !0, t.onload = t.onerror = jt.bind(null, t), tp(t, "link", n), At(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Lm(e) {
		return "[src=\"" + Zt(e) + "\"]";
	}
	function Rm(e) {
		return "script[async]" + e;
	}
	function zm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Zt(n.href) + "\"]");
				if (r) return t.instance = r, At(r), r;
				var a = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), At(r), tp(r, "style", a), Bm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Nm(n.href);
				var o = e.querySelector(Pm(a));
				if (o) return t.state.loading |= 4, t.instance = o, At(o), o;
				r = Fm(n), (a = _m.get(a)) && Vm(r, a), o = (e.ownerDocument || e).createElement("link"), At(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), tp(o, "link", r), t.state.loading |= 4, Bm(o, n.precedence, e), t.instance = o;
			case "script": return o = Lm(n.src), (a = e.querySelector(Rm(o))) ? (t.instance = a, At(a), a) : (r = n, (a = _m.get(o)) && (r = w({}, n), Hm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), At(a), tp(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[Ct] || a[gt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = th.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, At(a);
					return;
				}
				a = t.ownerDocument || t, r = Fm(r), (i = _m.get(i)) && Vm(r, i), a = a.createElement("link"), At(a);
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
		$$typeof: te,
		Provider: null,
		Consumer: null,
		_currentValue: me,
		_currentValue2: me,
		_threadCount: 0
	};
	function sh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ot(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ot(0), this.hiddenUpdates = ot(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ch(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new sh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = wi(3, null, null, t), e.current = a, a.stateNode = e, t = wa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, oo(a), e;
	}
	function lh(e) {
		return e ? (e = Si, e) : Si;
	}
	function uh(e, t, n, r, i, a) {
		i = lh(i), r.context === null ? r.context = i : r.pendingContext = i, r = co(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = lo(e, r, t), n !== null && (jd(n, e, t), uo(n, e, t));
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
			var t = yi(e, 67108864);
			t !== null && jd(t, e, 67108864), fh(e, 67108864);
		}
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Od();
			t = ft(t);
			var n = yi(e, t);
			n !== null && jd(n, e, t), fh(e, t);
		}
	}
	var hh = !0;
	function gh(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 2, vh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function _h(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 8, vh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function vh(e, t, n, r) {
		if (hh) {
			var i = yh(r);
			if (i === null) Wf(e, t, r, bh, n), jh(e, r);
			else if (Nh(i, e, t, n, r)) r.stopPropagation();
			else if (jh(e, r), t & 4 && -1 < Ah.indexOf(e)) {
				for (; i !== null;) {
					var a = Dt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = V(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Je(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									wf(a), !(Ju & 6) && (pd = Re() + 500, Tf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = yi(a, 2), s !== null && jd(s, a, 2), Id(), fh(a, 2);
					}
					if (a = yh(r), a === null && Wf(e, t, r, bh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Wf(e, t, r, null, n);
		}
	}
	function yh(e) {
		return e = G(e), xh(e);
	}
	var bh = null;
	function xh(e) {
		if (bh = null, e = Et(e), e !== null) {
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
			case "message": switch (ze()) {
				case Be: return 2;
				case Ve: return 8;
				case He:
				case Ue: return 32;
				case We: return 268435456;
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
		}, t !== null && (t = Dt(t), t !== null && ph(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
		var t = Et(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, mt(e.priority, function() {
							mh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, mt(e.priority, function() {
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
				W = r, n.target.dispatchEvent(r), W = null;
			} else return t = Dt(n), t !== null && ph(t), e.blockedOn = n, !1;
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
				var a = Dt(n);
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
			var i = n[r], a = n[r + 1], o = i[_t] || null;
			if (typeof a == "function") o || Bh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[_t] || null) s = o.formAction;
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
		uh(n, Od(), e, t, null, null);
	}, Wh.prototype.unmount = Uh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			uh(e.current, 2, null, e, null, null), Id(), t[vt] = null;
		}
	};
	function Wh(e) {
		this._internalRoot = e;
	}
	Wh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = pt();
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
	I.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Kh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: F,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var qh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!qh.isDisabled && qh.supportsFiber) try {
			Ke = qh.inject(Kh), qe = qh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = hc, s = gc, c = _c;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ch(e, 1, !1, null, null, n, r, null, o, s, c, Hh), e[vt] = t.current, Hf(e), new Uh(t);
	};
})), Tv = (/* @__PURE__ */ d(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = wv();
})))();
dn();
var Ev = "grid-template-columns", Dv = "grid-template-rows", Ov = [
	"stretch",
	"flex-start",
	"center",
	"flex-end",
	"baseline"
], kv = [
	"flex-start",
	"center",
	"flex-end",
	"space-between",
	"space-around",
	"space-evenly"
], Av = [
	"stretch",
	"start",
	"center",
	"end"
], jv = (e) => /* @__PURE__ */ (0, Y.jsx)(Pv, { ...e }, e.value), Mv = {
	"arrow-left-and-right": pe,
	"arrow-left-arrow-right": F,
	"arrow-up-and-down": I,
	"line-3-horizontal": he,
	"rectangle-split-3x1": ge,
	ruler: _e
}, Nv = (e) => {
	let t = Mv[e];
	return /* @__PURE__ */ (0, Y.jsx)(t, {});
};
function Pv({ label: e, icon: t, value: n, placeholder: r, onCommit: i }) {
	let [a, o] = (0, P.useState)(n), [s, c] = (0, P.useState)(!1), l = () => a !== n && c(i(a) === !1);
	return /* @__PURE__ */ (0, Y.jsx)(vg, {
		variant: "filled",
		size: "small",
		className: "min-w-0 flex-1",
		"aria-label": e,
		start: Nv(t),
		placeholder: r,
		value: a,
		isInvalid: s,
		onChange: o,
		onBlur: l,
		onKeyDown: (e) => e.key === "Enter" && l()
	});
}
function Fv({ label: e, options: t, value: n, onChange: r }) {
	return /* @__PURE__ */ (0, Y.jsx)(bv, {
		"aria-label": e,
		size: "small",
		width: "fill",
		selectionMode: "single",
		disallowEmptySelection: !0,
		selectedKeys: [n],
		onSelectionChange: (e) => r([...e][0]),
		children: t.map(([e, t]) => /* @__PURE__ */ (0, Y.jsx)(xv, {
			id: e,
			children: t
		}, e))
	});
}
function Iv({ label: e, icon: t, options: n, value: r, onChange: i }) {
	let a = n.map((e) => ({
		id: e,
		name: e.replace("flex-", "").replace("-", " ")
	}));
	return /* @__PURE__ */ (0, Y.jsx)(g_, {
		variant: "filled",
		size: "small",
		className: "min-w-0 flex-1",
		"aria-label": e,
		start: Nv(t),
		items: a,
		value: r,
		onChange: (e) => e !== null && i(String(e)),
		children: (e) => /* @__PURE__ */ (0, Y.jsx)(Kp, { children: e.name })
	});
}
var Lv = ({ children: e }) => /* @__PURE__ */ (0, Y.jsx)("div", {
	className: "flex gap-1.5",
	children: e
}), Rv = ({ children: e }) => /* @__PURE__ */ (0, Y.jsx)("div", {
	className: "flex flex-col gap-2 px-1 pt-1",
	children: e
});
function zv({ api: e, element: t }) {
	let n = getComputedStyle(t), r = n.display.endsWith("grid") ? "grid" : n.display.endsWith("flex") ? "flex" : "block", i = t !== document.body && getComputedStyle(t.parentElement).display.endsWith("grid"), a = r === "grid" && e.geometry(t), o = t !== document.body && e.holdsText(t), s = n.flexDirection.startsWith("row"), c = /* @__PURE__ */ (0, Y.jsx)(jv, {
		label: "Gap",
		icon: "arrow-left-arrow-right",
		placeholder: "Gap",
		value: e.gapOf(t),
		onCommit: (n) => e.setGap(t, n)
	}), l = (n) => e.written(t, n).startsWith("subgrid"), u = (n) => e.written(t, n) === "none" ? "" : e.written(t, n);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		/* @__PURE__ */ (0, Y.jsx)(Fv, {
			label: "Layout",
			options: [
				["block", "Block"],
				["grid", "Grid"],
				["flex", "Flex"]
			],
			value: r,
			onChange: (n) => e.setLayout(t, n)
		}),
		r === "grid" && /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [!l(Ev) && /* @__PURE__ */ (0, Y.jsxs)(Lv, { children: [/* @__PURE__ */ (0, Y.jsx)(mg, {
			variant: "filled",
			size: "small",
			className: "w-24 shrink-0",
			start: Nv("rectangle-split-3x1"),
			"aria-label": "How many columns",
			minValue: 1,
			formatOptions: { maximumFractionDigits: 0 },
			value: a.columns.tracks.length,
			onChange: (n) => !Number.isNaN(n) && e.setCount(t, Ev, n)
		}), /* @__PURE__ */ (0, Y.jsx)(jv, {
			label: "Column sizes",
			icon: "ruler",
			placeholder: "Columns",
			value: u(Ev),
			onCommit: (n) => e.setValue(t, Ev, n)
		})] }), /* @__PURE__ */ (0, Y.jsxs)(Lv, { children: [!l(Dv) && /* @__PURE__ */ (0, Y.jsx)(jv, {
			label: "Row sizes",
			icon: "line-3-horizontal",
			placeholder: "Rows, auto",
			value: u(Dv),
			onCommit: (n) => e.setValue(t, Dv, n)
		}), c] })] }),
		r === "flex" && /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
			/* @__PURE__ */ (0, Y.jsx)(Fv, {
				label: "Direction",
				options: [["row", "Row"], ["column", "Column"]],
				value: n.flexDirection.split("-")[0],
				onChange: (n) => e.assign(t, "flex-direction", n)
			}),
			/* @__PURE__ */ (0, Y.jsxs)(Lv, { children: [/* @__PURE__ */ (0, Y.jsx)(Iv, {
				label: "Align",
				icon: s ? "arrow-up-and-down" : "arrow-left-and-right",
				options: Ov,
				value: n.alignItems === "normal" ? "stretch" : n.alignItems,
				onChange: (n) => e.assign(t, "align-items", n)
			}), /* @__PURE__ */ (0, Y.jsx)(Iv, {
				label: "Justify",
				icon: s ? "arrow-left-and-right" : "arrow-up-and-down",
				options: kv,
				value: n.justifyContent === "normal" ? "flex-start" : n.justifyContent,
				onChange: (n) => e.assign(t, "justify-content", n)
			})] }),
			/* @__PURE__ */ (0, Y.jsx)(Lv, { children: c })
		] }),
		i && /* @__PURE__ */ (0, Y.jsxs)(Lv, { children: [/* @__PURE__ */ (0, Y.jsx)(Iv, {
			label: "Across its columns",
			icon: "arrow-left-and-right",
			options: Av,
			value: Av.includes(n.justifySelf) ? n.justifySelf : "stretch",
			onChange: (n) => e.assign(t, "justify-self", n)
		}), /* @__PURE__ */ (0, Y.jsx)(Iv, {
			label: "Down its rows",
			icon: "arrow-up-and-down",
			options: Av,
			value: Av.includes(n.alignSelf) ? n.alignSelf : "stretch",
			onChange: (n) => e.assign(t, "align-self", n)
		})] }),
		(o || r === "flex" || r === "grid" && i) && /* @__PURE__ */ (0, Y.jsxs)(Rv, { children: [
			r === "flex" && /* @__PURE__ */ (0, Y.jsx)(sv, {
				isSelected: n.flexWrap === "wrap",
				onChange: (n) => e.assign(t, "flex-wrap", n ? "wrap" : "nowrap"),
				children: "Wrap"
			}),
			r === "grid" && i && /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(sv, {
				isSelected: l(Ev),
				onChange: (n) => e.setSubgrid(t, Ev, n),
				children: "Columns from its grid"
			}), /* @__PURE__ */ (0, Y.jsx)(sv, {
				isSelected: l(Dv),
				onChange: (n) => e.setSubgrid(t, Dv, n),
				children: "Rows from its grid"
			})] }),
			o && /* @__PURE__ */ (0, Y.jsx)(sv, {
				isSelected: e.fitted(t),
				onChange: (n) => e.setFit(t, n),
				children: "Fill width"
			})
		] })
	] });
}
function Bv({ api: e }) {
	let { selected: t, touch: n, several: r, from: i, copied: a } = e.state, o = t.at(-1), s = e.isMac ? "⌘" : "Ctrl ", c = e.count(), l = e.message(), u = [];
	for (let e = o?.parentElement; e && e !== document.documentElement; e = e.parentElement) u.unshift(e);
	let d = Object.entries(e.breakpoints()).filter(([, e]) => e <= innerWidth).map(([e, t]) => ({
		id: e,
		name: e === "base" ? "Every width" : `From ${e}, ${t}px`
	})), f = o && o !== document.body && e.geometry(o.parentElement), p = (e) => n ? null : /* @__PURE__ */ (0, Y.jsx)(G_, { children: e });
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "relative flex max-h-full w-72 flex-col rounded-xl bg-overlay text-control text-ink shadow-overlay [--bleed:var(--overlay-bleed)]",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex cursor-grab touch-none items-center gap-1 p-2 active:cursor-grabbing",
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center overflow-hidden pl-1",
						children: [
							!o && /* @__PURE__ */ (0, Y.jsx)("span", {
								className: "px-1 font-medium",
								children: "Compose"
							}),
							u.slice(-2).map((t, n) => /* @__PURE__ */ (0, Y.jsxs)("span", {
								className: "flex min-w-0 shrink items-center text-muted",
								children: [/* @__PURE__ */ (0, Y.jsx)(Zo, {
									variant: "ghost",
									size: "small",
									className: "min-w-0 [--button-ghost-text:var(--color-muted)]",
									onPress: () => e.select([t]),
									children: e.label(t)
								}), "›"]
							}, n)),
							o && /* @__PURE__ */ (0, Y.jsx)("span", {
								className: "shrink-0 truncate px-2 font-medium",
								children: e.label(o)
							})
						]
					}),
					/* @__PURE__ */ (0, Y.jsxs)(lp, { children: [/* @__PURE__ */ (0, Y.jsx)(Zo, {
						variant: "ghost",
						size: "small",
						"aria-label": "More",
						children: /* @__PURE__ */ (0, Y.jsx)(me, {})
					}), /* @__PURE__ */ (0, Y.jsxs)(Xp, { children: [
						/* @__PURE__ */ (0, Y.jsxs)(Qp, {
							onAction: e.group,
							children: ["Group ", p(`${s}G`)]
						}),
						/* @__PURE__ */ (0, Y.jsxs)(Qp, {
							onAction: e.ungroup,
							children: ["Ungroup ", p(`⇧${s}G`)]
						}),
						/* @__PURE__ */ (0, Y.jsxs)(Qp, {
							onAction: e.duplicate,
							children: ["Duplicate ", p(`${s}D`)]
						}),
						f && /* @__PURE__ */ (0, Y.jsx)(Qp, {
							onAction: () => e.clearPlace(o),
							children: "Let the grid place it"
						}),
						n && /* @__PURE__ */ (0, Y.jsx)(Qp, {
							onAction: () => e.setSeveral(!r),
							children: r ? "Select one at a time" : "Select several"
						}),
						/* @__PURE__ */ (0, Y.jsx)($p, {}),
						/* @__PURE__ */ (0, Y.jsxs)(Qp, {
							onAction: e.undo,
							children: ["Undo ", p(`${s}Z`)]
						}),
						/* @__PURE__ */ (0, Y.jsxs)(Qp, {
							onAction: e.redo,
							children: ["Redo ", p(`⇧${s}Z`)]
						}),
						/* @__PURE__ */ (0, Y.jsx)(Qp, {
							onAction: e.reset,
							children: "Reset every change"
						}),
						/* @__PURE__ */ (0, Y.jsx)($p, {}),
						/* @__PURE__ */ (0, Y.jsxs)(Qp, {
							variant: "danger",
							onAction: e.remove,
							children: ["Delete ", p("⌫")]
						})
					] })] }),
					/* @__PURE__ */ (0, Y.jsxs)(F_, { children: [/* @__PURE__ */ (0, Y.jsx)(Zo, {
						variant: "ghost",
						size: "small",
						"aria-label": "Close",
						onPress: () => e.toggle(!1),
						children: /* @__PURE__ */ (0, Y.jsx)(L, {})
					}), /* @__PURE__ */ (0, Y.jsx)(q_, { children: "Close" })] })
				]
			}),
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex min-h-0 flex-col gap-3 overflow-y-auto px-3 pb-3",
				children: [
					!o && /* @__PURE__ */ (0, Y.jsx)("p", {
						className: "text-body text-muted",
						children: n ? "Double-tap an element to select it." : `Click an element to select it, and ${s.trim()}-click to add more.`
					}),
					t.length > 1 && /* @__PURE__ */ (0, Y.jsx)("p", {
						className: "text-body text-muted",
						children: `${t.length} selected. ${n ? "Group them from the menu." : `${s}G groups them.`}`
					}),
					t.length === 1 && /* @__PURE__ */ (0, Y.jsx)(zv, {
						api: e,
						element: o
					})
				]
			}),
			/* @__PURE__ */ (0, Y.jsxs)("footer", {
				className: "flex shrink-0 items-center gap-2 border-t border-bleed/8 p-2",
				children: [/* @__PURE__ */ (0, Y.jsx)(g_, {
					variant: "filled",
					size: "small",
					className: "min-w-0 flex-1",
					"aria-label": "The width changes apply from",
					items: d,
					value: d.some(({ id: e }) => e === i) ? i : "base",
					onChange: (t) => t !== null && e.setFrom(String(t)),
					children: (e) => /* @__PURE__ */ (0, Y.jsx)(Kp, { children: e.name })
				}), /* @__PURE__ */ (0, Y.jsx)(Zo, {
					variant: c ? "primary" : "secondary",
					size: "small",
					className: "w-32 shrink-0 tabular-nums",
					onPress: e.copy,
					children: a ? "Copied" : c ? `Copy ${c} ${c === 1 ? "change" : "changes"}` : "Copy changes"
				})]
			}),
			l && /* @__PURE__ */ (0, Y.jsx)("output", {
				className: `absolute right-0 rounded-lg bg-inverse px-3 py-1.5 text-label text-paper shadow-floating ${e.messageAbove() ? "bottom-full mb-2" : "top-full mt-2"}`,
				children: l
			})
		]
	});
}
function Vv({ panel: e, opener: t, floats: n }) {
	let r = [(0, Tv.createRoot)(e), (0, Tv.createRoot)(t)];
	return (e) => {
		r[0].render(/* @__PURE__ */ (0, Y.jsx)($u, {
			getContainer: () => n,
			children: /* @__PURE__ */ (0, Y.jsx)(Bv, { api: e })
		})), r[1].render(/* @__PURE__ */ (0, Y.jsx)(Zo, {
			variant: "secondary",
			shape: "full",
			onPress: () => e.toggle(!0),
			children: "Compose"
		}));
	};
}
// src/styles.js
var Hv = "\n@layer reset {\n  :host { all: initial; }\n}\n:host {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483646;\n  pointer-events: none;\n  color-scheme: light dark;\n  --select: oklch(0.55 0.2 255);\n  --grid: oklch(0.62 0.22 350);\n  --space: oklch(0.6 0.14 165);\n  font-family: var(--font-sans);\n  color: var(--color-ink);\n}\n[hidden] { display: none !important; }\n\n.layer > * { position: fixed; pointer-events: none; }\n.hover { border: 1px solid var(--select); opacity: 0.6; }\n.selected { border: 1.5px solid var(--select); }\n.strip { background: color-mix(in oklab, var(--grid) 5%, transparent); box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 55%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 55%, transparent); }\n.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 55%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 55%, transparent); }\n.quiet.strip { background: none; box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 30%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 30%, transparent); }\n.quiet.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 30%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 30%, transparent); }\n.badge {\n  pointer-events: auto;\n  translate: -50% -50%;\n  min-width: 16px;\n  padding: 0 4px;\n  border-radius: 4px;\n  background: var(--grid);\n  color: white;\n  font: 500 10px/16px ui-monospace, Menlo, monospace;\n  text-align: center;\n  white-space: nowrap;\n  cursor: text;\n  user-select: none;\n}\n.handle {\n  pointer-events: auto;\n  translate: -50% -50%;\n  width: 9px;\n  height: 9px;\n  border: 1.5px solid var(--select);\n  border-radius: 2px;\n  background: white;\n}\n.drop { background: var(--select); border-radius: 1px; }\n.landing { border: 1.5px dashed var(--select); border-radius: 3px; background: color-mix(in oklab, var(--select) 8%, transparent); }\n.badge.add { cursor: pointer; background: var(--color-raised); color: var(--color-ink); box-shadow: var(--shadow-raised); }\n.badge[data-axis='columns'] { cursor: ew-resize; }\n.grip {\n  pointer-events: auto;\n  translate: -50% -50%;\n  width: 12px;\n  height: 24px;\n  padding: 4px;\n  border-radius: 6px;\n  background: var(--space) content-box;\n  cursor: ew-resize;\n  touch-action: none;\n  opacity: 0.75;\n}\n.grip.wide { width: 24px; height: 12px; cursor: ns-resize; }\n.grip:hover { opacity: 1; }\n.band { background: color-mix(in oklab, var(--space) 22%, transparent); }\n.note { padding: 0 6px; border-radius: 4px; background: var(--space); color: white; font: 500 11px/18px ui-monospace, Menlo, monospace; }\n.tag {\n  translate: 0 -100%;\n  padding: 0 5px;\n  border-radius: 4px 4px 0 0;\n  background: var(--select);\n  color: white;\n  font: 500 10px/16px ui-monospace, Menlo, monospace;\n  white-space: nowrap;\n}\n\n.naming {\n  position: fixed;\n  translate: -50% -50%;\n  width: 120px;\n  padding: 4px 8px;\n  border-radius: var(--radius-lg);\n  background: var(--color-raised);\n  box-shadow: var(--shadow-raised);\n  font: 12px/20px var(--font-mono);\n  color: var(--color-ink);\n  pointer-events: auto;\n}\n\n.panel, .launcher, .floats > * { pointer-events: auto; }\n.panel, .launcher { position: fixed; }\n/* From the top, so the panel grows downwards as rows come and go and what's in it stays where it was */\n.panel { top: 16px; right: 16px; display: flex; max-height: calc(100dvh - 32px); user-select: none; }\n.launcher { left: 16px; bottom: 16px; }\n.handle, .badge, .grip { touch-action: none; }\n/* On a touch screen each takes a finger: 44px to press, whatever its size to look at */\n@media (pointer: coarse) {\n  .handle { width: 18px; height: 18px; border-radius: 5px; }\n  .handle::after, .grip::after, .badge::after { content: ''; position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; translate: -50% -50%; }\n}\n", Uv = "grid-template-columns", Wv = "grid-template-rows", Gv = "minmax(0, 1fr)", Kv = /^(img|svg|video|canvas|picture|iframe|input|button|select|textarea|object|embed)$/, qv = (e) => parseFloat(e) || 0, Jv = (e, t, n) => Math.min(Math.max(e, t), n), Yv = (e) => JSON.stringify(e.map(([, , e]) => [...e])), Xv = (e) => /^-?\d+$/.test(e), Zv = (e) => [...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()), Qv = (e) => [...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()), $v = (e) => e.clientWidth - qv(getComputedStyle(e).paddingLeft) - qv(getComputedStyle(e).paddingRight), ey = (e) => ({
	x: e.left + e.width / 2,
	y: e.top + e.height / 2
}), ty = (e) => /^(?:minmax\(0(?:px)?,\s*)?(\d*\.?\d+)fr\)?$/.exec(e ?? "")?.[1], ny = (e) => e.getBoundingClientRect(), ry = (e) => Math.max(e / 2, 7), iy = (e, t) => (e[t - 1].end + e[t].start) / 2, ay = (e) => typeof e == "number" ? `${e}px` : e, oy = () => window.parchmentCompose && dispatchEvent(new CustomEvent("compose:change")), sy = (e, t) => {
	for (; t.parentElement !== e;) t = t.parentElement;
	return t;
}, cy = () => {
	let e = getComputedStyle(document.documentElement), t = { base: 0 };
	for (let [n, r] of [
		["sm", 40],
		["md", 48],
		["lg", 64],
		["xl", 80],
		["2xl", 96]
	]) {
		let i = e.getPropertyValue(`--breakpoint-${n}`).trim();
		t[n] = Math.round(i.endsWith("px") ? qv(i) : (qv(i) || r) * qv(e.fontSize));
	}
	return t;
};
function ly(e, t) {
	let n = getComputedStyle(e), r = e.getBoundingClientRect();
	return {
		columns: ie(t.columns.tracks, {
			start: n.gridColumnStart,
			end: n.gridColumnEnd,
			from: r.left - qv(n.marginLeft),
			to: r.right + qv(n.marginRight)
		}),
		rows: ie(t.rows.tracks, {
			start: n.gridRowStart,
			end: n.gridRowEnd,
			from: r.top - qv(n.marginTop),
			to: r.bottom + qv(n.marginBottom)
		})
	};
}
function uy(e) {
	let t = getComputedStyle(e);
	if (!t.display.endsWith("grid")) return null;
	let n = e.getBoundingClientRect(), r = n.left + qv(t.borderLeftWidth) + qv(t.paddingLeft), i = n.top + qv(t.borderTopWidth) + qv(t.paddingTop), a = e.clientWidth - qv(t.paddingLeft) - qv(t.paddingRight), o = e.clientHeight - qv(t.paddingTop) - qv(t.paddingBottom), s = (t, n, r, i, a, o) => {
		if (n.startsWith("subgrid")) {
			let n = e.parentElement && uy(e.parentElement);
			if (n?.[t].tracks.length) {
				let r = ly(e, n)[t];
				return {
					tracks: n[t].tracks.slice(r.start - 1, r.end - 1),
					names: n[t].names.slice(r.start - 1, r.end),
					subgrid: !0
				};
			}
		}
		let s = ee(n) ?? {
			sizes: [],
			names: [[]]
		}, c = r.endsWith("%") ? a * qv(r) / 100 : qv(r);
		return {
			tracks: j(s.sizes.map(qv), {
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
function dy(e, t) {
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
function fy(e) {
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
function py(e) {
	let t = 5381;
	for (let n = 0; n < e.length; n++) t = (t * 33 ^ e.charCodeAt(n)) >>> 0;
	return `${e.length.toString(36)}-${t.toString(36)}`;
}
function my(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n === !0 ? r.setAttribute(e, "") : n !== !1 && n != null && r.setAttribute(e, n);
	return r.append(...n.flat().filter((e) => e != null && e !== !1)), r;
}
function hy({ launcher: a = !0, shortcut: o = "alt+g", onToggle: s } = {}) {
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
	}, f = my("div", { "data-compose": !0 }), p = f.attachShadow({ mode: "open" }), m = my("div", { class: "layer" }), h = my("div", {
		class: "panel",
		hidden: !0
	}), v = my("input", {
		class: "naming",
		hidden: !0,
		"aria-label": "Line name",
		placeholder: "Line name"
	}), y = my("div", {
		class: "launcher",
		hidden: !a
	}), b = my("div", { class: "floats" });
	p.append(my("style", {}, oe), my("style", {}, Hv), m, v, h, y, b);
	let x = Vv({
		panel: h,
		opener: y,
		floats: b
	}), S = (e) => e.composedPath().some((e) => e === f || /^(astro-dev-toolbar|vite-error-overlay)$/.test(e.localName ?? "")), C = () => cy()[l.from] <= innerWidth ? l.from : "base";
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
		if (n) for (let [e, i] of Object.entries(cy())) i <= innerWidth && n.get(e)?.get(t) && (r = n.get(e).get(t));
		return r;
	}
	function k(e, t) {
		let { original: n } = w(e);
		n.has(t) || n.set(t, e.style.getPropertyValue(t));
		let r = D(e, t) || n.get(t);
		e.style.removeProperty(t), r ? e.style.setProperty(t, r) : e.getAttribute("style") || e.removeAttribute("style");
	}
	function j(e, t, n, r = C()) {
		let { original: i } = w(e);
		i.has(t) || i.set(t, e.style.getPropertyValue(t));
		let a = E(e, r);
		n ? a.set(t, n) : a.delete(t), k(e, t);
	}
	function N(e, t, n) {
		if (j(e, t, n), !n) return;
		let r = getComputedStyle(e).getPropertyValue(t);
		j(e, t, ""), getComputedStyle(e).getPropertyValue(t) !== r && j(e, t, n);
	}
	let ie = (e) => e.map((e) => [
		e,
		C(),
		new Map(E(e, C()))
	]), se = (e) => {
		for (let [t, n, r] of e) for (let e of /* @__PURE__ */ new Set([...E(t, n).keys(), ...r.keys()])) j(t, e, r.get(e) ?? "", n);
	};
	addEventListener("resize", () => {
		for (let [e, { layers: t }] of u.styles) for (let n of new Set([...t.values()].flatMap((e) => [...e.keys()]))) k(e, n);
		tt();
	});
	let ce = () => O(u, {
		path: r(),
		width: innerWidth,
		breakpoints: cy()
	});
	function le(e) {
		if (d.batch) return d.batch.push(e);
		d.done.push(e), d.undone = [], Se();
	}
	function ue(e) {
		let t = d.batch = [];
		try {
			e();
		} finally {
			d.batch = null;
		}
		t.length && le({
			undo: () => t.toReversed().forEach((e) => e.undo()),
			redo: () => t.forEach((e) => e.redo())
		});
	}
	function de(e) {
		let t = ie(e.map(([e]) => e));
		Yv(e) !== Yv(t) && le({
			undo: () => se(e),
			redo: () => se(t)
		});
	}
	function P(e, t) {
		let n = ie(e);
		t(), Ie(e), de(n), tt();
	}
	function fe(e, t, n) {
		let r = e.pop();
		r && (r[n](), t.push(r), Se(), L(l.selected.filter((e) => e.isConnected)));
	}
	let pe = () => fe(d.done, d.undone, "undo"), F = () => fe(d.undone, d.done, "redo");
	function I(e, t, n) {
		n.columns && j(e, "grid-column", ae(t.columns.names, n.columns.start, n.columns.end)), n.rows && j(e, "grid-row", ae(t.rows.names, n.rows.start, n.rows.end));
	}
	function me(e) {
		let t = [...e.element.children].filter((e) => {
			let t = getComputedStyle(e);
			return t.display !== "none" && !/^(absolute|fixed)$/.test(t.position) && !(Xv(t.gridColumnStart) && Xv(t.gridRowStart));
		}), n = t.map((t) => ly(t, e));
		t.forEach((t, r) => I(t, e, n[r]));
	}
	function he(e, t) {
		let n = ee(D(e, t) || dy(e, t));
		if (n?.sizes.length) return n;
		let r = ee(getComputedStyle(e).getPropertyValue(t)) ?? {
			sizes: [],
			names: [[]]
		}, i = r.sizes.length > 1 && r.sizes.every((e) => Math.abs(qv(e) - qv(r.sizes[0])) < .5);
		return {
			sizes: r.sizes.map((e) => t === Wv ? "auto" : i ? Gv : e),
			names: r.names
		};
	}
	function ge(e) {
		if (!(e instanceof Element) || e === f || e.closest("astro-dev-toolbar, vite-error-overlay")) return null;
		let t = e;
		for (; t.ownerSVGElement;) t = t.ownerSVGElement;
		for (; t.parentElement && getComputedStyle(t).display === "inline" && !Kv.test(t.localName);) t = t.parentElement;
		return t === document.documentElement ? document.body : t;
	}
	function _e(e) {
		let t = l.selected.find((t) => t.contains(e));
		if (t) return t === e ? t : sy(t, e);
		let n = l.selected.at(-1)?.parentElement;
		return n && n !== e && n.contains(e) ? sy(n, e) : e;
	}
	function L(e) {
		l.selected = e, tt();
	}
	let ve = (e) => u.groups.has(e) ? "group" : u.copies.has(e) ? `${e.localName} copy` : e.localName + (e.classList[0] ? `.${e.classList[0]}` : ""), ye = /* @__PURE__ */ new Map();
	function be() {
		if (ye.size) return;
		let e = (t, n) => {
			let r = [...t.children].filter((e) => e !== f);
			r.forEach((i, a) => {
				ye.set(i, {
					id: `${n}/${a}`,
					parent: t,
					next: r[a + 1] ?? null,
					previous: r[a - 1] ?? null
				}), R += i.localName + i.className, e(i, `${n}/${a}`);
			});
		};
		ye.set(document.body, { id: "" }), e(document.body, "");
	}
	let R = "", xe = (e, t) => ye.get(e)?.id ?? (t.has(e) ? `n${[...t.keys()].indexOf(e)}` : null);
	function Se() {
		let { count: t, text: n } = ce();
		try {
			if (!d.done.length || !t) sessionStorage.removeItem(e());
			else {
				be();
				let t = new Map([...[...u.groups].map((e) => [e, { kind: "div" }]), ...[...u.copies].map(([e, t]) => [e, {
					kind: "copy",
					source: t,
					html: e.outerHTML
				}])].filter(([e]) => e.isConnected)), n = (e) => [...e.children].filter((e) => e !== f), r = new Map([...ye].filter(([, e]) => e.parent).map(([, e]) => [e.parent, null]));
				for (let e of t.keys()) r.set(e, null);
				let i = [];
				for (let e of r.keys()) {
					let r = n(e).map((e) => xe(e, t)), a = [...ye].filter(([, t]) => t.parent === e).map(([, e]) => e.id);
					r.join() !== a.join() && !r.includes(null) && i.push([xe(e, t), r]);
				}
				let a = (e) => e.filter(({ element: e }) => !e.isConnected && ye.has(e)).map(({ element: e, described: t }) => ({
					id: ye.get(e).id,
					described: t
				}));
				sessionStorage.setItem(e(), JSON.stringify({
					signature: py(R),
					made: [...t.values()],
					layouts: i,
					removed: a(u.removed),
					deleted: a(u.deleted),
					moved: [...u.moved.keys()].map((e) => ye.get(e)?.id).filter(Boolean),
					styles: [...u.styles].map(([e, { layers: n }]) => [xe(e, t), [...n].map(([e, t]) => [e, [...t]])]).filter(([e]) => e !== null)
				}));
			}
		} catch {}
		oy(), l.file && fetch("/__compose", {
			method: "POST",
			body: t ? n : ""
		}).catch(() => {});
	}
	function Ce() {
		let t;
		try {
			t = JSON.parse(sessionStorage.getItem(e()));
		} catch {}
		if (!t) return;
		if (be(), t.signature !== py(R)) return sessionStorage.removeItem(e()), $e("The page has changed, so the earlier changes were let go");
		let n = new Map([...ye].map(([e, t]) => [t.id, e])), r = t.made.map(({ kind: e, html: t, source: r }, i) => {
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
			parent: ye.get(n.get(e)).parent,
			described: t
		})), [o, s] = [a(t.removed), a(t.deleted)], c = () => {
			for (let [e, t, n] of r) t === "copy" ? u.copies.set(e, n) : u.groups.add(e);
			for (let [e, r] of t.layouts) n.get(e).append(...r.map((e) => n.get(e)));
			for (let { element: e } of [...o, ...s]) e.remove();
			u.removed.push(...o), u.deleted.push(...s);
			for (let e of t.moved) u.moved.set(n.get(e), ye.get(n.get(e)));
			for (let [e, r] of t.styles) for (let [t, i] of r) for (let [r, a] of i) j(n.get(e), r, a, t);
		};
		c(), d.done.push({
			undo: () => {
				for (let [e, r] of t.styles) for (let [t, i] of r) for (let [r] of i) j(n.get(e), r, "", t);
				for (let [e, t] of i) ye.has(e) && e.append(...t);
				for (let [e, t] of r) e.remove(), t === "copy" ? u.copies.delete(e) : u.groups.delete(e);
				for (let e of [u.removed, u.deleted]) e.length = 0;
				for (let e of t.moved) u.moved.delete(n.get(e));
			},
			redo: c
		});
	}
	function we() {
		let e = l.selected.toSorted((e, t) => e.compareDocumentPosition(t) & 4 ? -1 : 1), t = e[0]?.parentElement;
		if (!t || e.includes(document.body) || e.some((e) => e.parentElement !== t)) return $e("Elements need the same parent to be grouped");
		be();
		let n = document.createElement("div"), r = e.map((e) => e.nextSibling), i = uy(t), a = i && e.map((e) => ly(e, i)), o = () => {
			t.insertBefore(n, e[0]), n.append(...e), u.groups.add(n);
		};
		ue(() => {
			let s = ie([n, ...e]);
			if (o(), i) {
				let t = (e) => ({
					start: Math.min(...a.map((t) => t[e].start)),
					end: Math.max(...a.map((t) => t[e].end))
				});
				I(n, i, {
					columns: t("columns"),
					rows: e.some((e) => D(e, "grid-row")) ? t("rows") : null
				});
				for (let t of e) j(t, "grid-column", ""), j(t, "grid-row", "");
			}
			le({
				undo: () => {
					for (let n = e.length - 1; n >= 0; n--) t.insertBefore(e[n], r[n]);
					n.remove(), u.groups.delete(n);
				},
				redo: o
			}), de(s);
		}), L([n]);
	}
	function Te() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement && e.children.length);
		if (!e.length) return $e("Nothing here to ungroup");
		if (e.some(Zv)) return $e("Text of its own would be left loose");
		let t = [];
		be(), ue(() => {
			for (let n of e) {
				let e = n.parentElement, r = n.nextSibling, i = [...n.childNodes], a = [...n.children], o = u.groups.has(n), s = {
					element: n,
					parent: e,
					described: T(n, De)
				}, c = uy(e), l = uy(n), d = c && ly(n, c), f = a.map((e) => {
					if (!c) return null;
					let t = l && ly(e, l), n = (e) => ({
						start: t[e].start + d[e].start - 1,
						end: t[e].end + d[e].start - 1
					});
					return {
						columns: l?.columns.subgrid ? n("columns") : d.columns,
						rows: l?.rows.subgrid ? n("rows") : null
					};
				}), p = ie(a), m = () => {
					for (let t of i) e.insertBefore(t, n);
					n.remove(), o ? u.groups.delete(n) : u.removed.push(s);
				};
				m(), a.forEach((e, t) => {
					for (let t of ["grid-column", "grid-row"]) j(e, t, "");
					f[t] && I(e, c, f[t]);
				}), le({
					undo: () => {
						e.insertBefore(n, r), n.append(...i), o ? u.groups.add(n) : u.removed.splice(u.removed.indexOf(s), 1);
					},
					redo: m
				}), de(p), t.push(...a);
			}
		}), L(t);
	}
	function Ee(e, t, n = e.parentElement) {
		let r = e.parentElement, i = e.nextSibling;
		if (n === r && (t === e || t === e.nextElementSibling)) return;
		be(), u.moved.has(e) || u.moved.set(e, ye.get(e) ?? {
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let a = () => n.insertBefore(e, t);
		ue(() => {
			let t = ie([e]);
			if (a(), n !== r) {
				for (let t of ["grid-column", "grid-row"]) j(e, t, "");
				uy(n) && j(e, "grid-column", "1 / -1");
			}
			le({
				undo: () => r.insertBefore(e, i),
				redo: a
			}), de(t);
		});
	}
	let De = (e) => u.groups.has(e) || u.copies.has(e);
	function Oe() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement);
		if (!e.length) return $e("Select something to duplicate");
		let t = [];
		be(), ue(() => {
			for (let n of e) {
				let e = n.cloneNode(!0), r = () => {
					n.after(e), u.copies.set(e, T(n, De));
				};
				r(), le({
					undo: () => {
						e.remove(), u.copies.delete(e);
					},
					redo: r
				}), t.push(e);
			}
		}), L(t);
	}
	function ke() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement);
		if (!e.length) return $e("Select something to delete");
		if (e.some((e) => u.groups.has(e))) return $e("Ungroup it first, or what it holds goes too");
		be(), ue(() => {
			for (let t of e) {
				let e = t.parentElement, n = t.nextSibling, r = u.copies.get(t), i = {
					element: t,
					parent: e,
					described: T(t, De)
				}, a = () => {
					t.remove(), r ? u.copies.delete(t) : u.deleted.push(i);
				};
				a(), le({
					undo: () => {
						e.insertBefore(t, n), r ? u.copies.set(t, r) : u.deleted.splice(u.deleted.indexOf(i), 1);
					},
					redo: a
				});
			}
		}), L([]);
	}
	function Ae(e, t) {
		let n = [...e.children];
		P([e, ...n], () => {
			if (N(e, "display", t), t === "grid") {
				if (dy(e, Uv) && dy(e, Uv) !== "none") return;
				j(e, Uv, `repeat(12, ${Gv})`);
				for (let e of n) {
					let t = getComputedStyle(e);
					t.gridColumnStart === "auto" && t.gridColumnEnd === "auto" && j(e, "grid-column", "1 / -1");
				}
			} else {
				for (let t of [Uv, Wv]) j(e, t, "");
				for (let e of n) for (let t of ["grid-column", "grid-row"]) j(e, t, "");
				if (t !== "flex") for (let t of [
					"flex-direction",
					"flex-wrap",
					"align-items",
					"justify-content",
					"gap"
				]) j(e, t, "");
			}
		});
	}
	function je(e, t, n) {
		P([e], () => N(e, t, A(te(he(e, t), n, t === Wv ? "auto" : Gv))));
	}
	function Me(e, t, n) {
		let r = n.trim();
		if (r && !CSS.supports(t, r)) return !1;
		P([e], () => N(e, t, r));
	}
	let Ne = (e) => /c(qi|qw)$|vw$/.test(D(e, "font-size"));
	function Pe(e) {
		let t = e.parentElement, n = t;
		for (; n && getComputedStyle(n).containerType === "normal";) n = n.parentElement;
		if (!n) {
			let e = t.getBoundingClientRect().width;
			j(t, "container-type", "inline-size"), Math.abs(t.getBoundingClientRect().width - e) > 1 ? j(t, "container-type", "") : n = t;
		}
		let r = n ? $v(n) : innerWidth, i = document.createRange();
		i.selectNodeContents(e);
		for (let t = 0; t < 2; t++) {
			let t = qv(getComputedStyle(e).fontSize) * $v(e) / i.getBoundingClientRect().width;
			j(e, "font-size", `${Math.floor(t / r * 1e4) / 100}${n ? "cqi" : "vw"}`);
		}
	}
	function Fe(e, t) {
		let n = e.parentElement;
		P([e, n], () => {
			if (t) return j(e, "white-space", "nowrap"), Pe(e);
			for (let t of ["font-size", "white-space"]) j(e, t, "");
			[...n.children].some(Ne) || j(n, "container-type", "");
		});
	}
	function Ie(e) {
		for (let t of e) t.isConnected && Ne(t) && Pe(t);
	}
	function Le(e, { space: t, side: n, axis: r }, i) {
		let a = getComputedStyle(document.documentElement), o = a.getPropertyValue("--spacing").trim(), s = o.endsWith("px") ? qv(o) : (qv(o) || .25) * qv(a.fontSize), c = {
			left: "right",
			right: "left",
			top: "bottom",
			bottom: "top"
		}, u = t === "padding" ? `padding-${n}` : r === "columns" ? "column-gap" : "row-gap", d = t === "padding" ? `padding-${c[n]}` : r === "columns" ? "row-gap" : "column-gap", f = t === "padding" ? n === "left" || n === "right" : r === "columns", p = qv(getComputedStyle(e).getPropertyValue(u)), m = ie([e]), h = {
			spacing: !0,
			sides: [],
			move(r) {
				let a = (f ? r.clientX - i.x : r.clientY - i.y) * (n === "right" || n === "bottom" ? -1 : 1), _ = Math.max(0, Math.round((p + a) / s)), v = g(`${_}`, !!o);
				se(m), j(e, u, v), r.altKey && j(e, d, v), t === "gap" && Re(e), h.sides = t === "padding" ? r.altKey ? [n, c[n]] : [n] : [], l.note = {
					left: r.clientX + 14,
					top: r.clientY - 14,
					text: `${_}`
				};
			},
			end() {
				l.note = null, de(m);
			}
		};
		return h;
	}
	function Re(e) {
		let t = getComputedStyle(e), [n, r] = ["row-gap", "column-gap"].map((n) => D(e, n) || (t.getPropertyValue(n) === "normal" ? "0px" : t.getPropertyValue(n)));
		for (let t of ["row-gap", "column-gap"]) j(e, t, "");
		j(e, "gap", n === r ? n : `${n} ${r}`);
	}
	function ze(e, t, n, r) {
		let i = t === "columns" ? Uv : Wv, a = he(e, i);
		a.names[n - 1] = r.trim().split(/\s+/).filter(Boolean);
		let o = A(a);
		if (!CSS.supports(i, o)) return $e("A line can’t take that name");
		P([e], () => N(e, i, o));
	}
	function Be(e) {
		let t = l.selected.at(-1);
		if (!t?.parentElement || t === document.body) return;
		let [n, r] = {
			arrowleft: [-1, 0],
			arrowright: [1, 0],
			arrowup: [0, -1],
			arrowdown: [0, 1]
		}[e], i = ey(t.getBoundingClientRect()), a = null, o = Infinity;
		for (let e of t.parentElement.children) {
			if (e === t || e === f || !e.getClientRects().length) continue;
			let s = ey(e.getBoundingClientRect()), c = (s.x - i.x) * n + (s.y - i.y) * r, l = Math.abs((s.x - i.x) * r) + Math.abs((s.y - i.y) * n);
			c > 1 && c + l * 2 < o && ([a, o] = [e, c + l * 2]);
		}
		a && (a.scrollIntoView({ block: "nearest" }), L([a]));
	}
	function Ve(e, t) {
		let n = l.selected.at(-1), r = n?.parentElement;
		if (!r || n === document.body) return;
		let i = uy(r), a = e === "arrowright" || e === "arrowdown";
		if (!i) {
			if (t) return;
			let e = a ? n.nextElementSibling?.nextElementSibling ?? null : n.previousElementSibling;
			return (e || a) && Ee(n, e), tt();
		}
		let o = e === "arrowleft" || e === "arrowright" ? "columns" : "rows", s = ly(n, i), { start: c, end: u } = s[o], d = i[o].tracks.length + (o === "rows" ? 2 : 1), f = a ? 1 : -1;
		t ? s[o] = {
			start: c,
			end: Jv(u + f, c + 1, d)
		} : c + f >= 1 && u + f <= d && (s[o] = {
			start: c + f,
			end: u + f
		}), (s[o].start !== c || s[o].end !== u) && P([...r.children], () => {
			me(i), I(n, i, s);
		});
	}
	function He(e, t, n) {
		let r = uy(e.parentElement), i = ly(e, r), a = [...e.parentElement.children], o = ie(a), s = !1, c = r.columns.tracks, u = r.rows.tracks, d = {
			columns: i.columns.end - i.columns.start,
			rows: i.rows.end - i.rows.start
		}, f = {
			column: re(c, t.x) - i.columns.start,
			row: re(u, t.y) - i.rows.start
		}, p = e.getBoundingClientRect(), m = n ? null : fy(e), h = null, g = a.filter((t) => t !== e && t.getClientRects().length && !/^(absolute|fixed)$/.test(getComputedStyle(t).position)).map((e) => ({
			element: e,
			rect: e.getBoundingClientRect(),
			lines: ly(e, r)
		}));
		return {
			move(a) {
				let { clientX: _, clientY: v, altKey: y } = a, b = Math.max(r.left - _, _ - r.left - r.width, r.top - v, v - r.top - r.height) > 24;
				if (m && b) {
					se(o), s = !1, m.hold(p.left + _ - t.x, p.top + v - t.y), h = z(e, a);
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
				} else if (n) n.x < 0 && (x.columns.start = Math.min(ne(c, _), i.columns.end - 1)), n.x > 0 && (x.columns.end = Math.max(ne(c, _), i.columns.start + 1)), n.y < 0 && (x.rows.start = Math.min(ne(u, v), i.rows.end - 1)), n.y > 0 && (x.rows.end = Math.max(ne(u, v, 24), i.rows.start + 1));
				else {
					let e = Jv(re(c, _) - f.column, 1, Math.max(1, c.length + 1 - d.columns)), t = Math.max(1, re(u, v, 24) - f.row);
					x.columns = {
						start: e,
						end: e + d.columns
					}, x.rows = {
						start: t,
						end: t + d.rows
					};
				}
				if (s || JSON.stringify(x) !== JSON.stringify(i)) {
					s = !0, se(o), me(r);
					for (let [e, t] of S) I(e, r, t);
					I(e, r, x);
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
				if (l.landing = null, h) return Ge(e, h, m);
				m?.settle(), Ie([e]), de(o);
			}
		};
	}
	function Ue(e, t, n) {
		let r = e.element, i = he(r, Uv), [a, o] = [ty(i.sizes[t - 2]), ty(i.sizes[t - 1])].map(Number);
		if (!a || !o) return null;
		let s = i.sizes[t - 2].startsWith("minmax"), c = [e.columns.tracks[t - 2], e.columns.tracks[t - 1]].map((e) => e.end - e.start), u = ie([r]), d = !1;
		return {
			line: !0,
			move({ clientX: e }) {
				if (!d && Math.abs(e - n.x) < 4) return;
				d = !0;
				let f = a + o, p = Jv((c[0] + e - n.x) / (c[0] + c[1]), 0, 1), m = Jv(Math.round(p * f * 4) / 4, .25, f - .25), h = [...i.sizes];
				for (let [e, n] of [[t - 2, m], [t - 1, f - m]]) h[e] = s ? `minmax(0, ${n}fr)` : `${n}fr`;
				se(u), j(r, Uv, A({
					sizes: h,
					names: i.names
				})), l.note = {
					left: e + 14,
					top: n.y + 18,
					text: `${m}fr ${f - m}fr`
				};
			},
			end() {
				l.note = null, de(u);
			}
		};
	}
	let We = (e) => e === document.body || u.groups.has(e) || e.children.length > 0 && !Qv(e);
	function z(e, { clientX: t, clientY: n, altKey: r }) {
		l.indicator = l.landing = null;
		let i = document.elementsFromPoint(t, n).find((t) => t !== f && t !== document.documentElement && !e.contains(t)), a = i && ge(i);
		if (!a || e.contains(a)) return null;
		let o = (r) => {
			let i = ny(r);
			return !r.contains(e) && Math.min(t - i.left, i.right - t, n - i.top, i.bottom - n) < 10;
		}, s = We(a) && !(a !== document.body && o(a)) ? null : a, c = s ? s.parentElement : a;
		for (; c !== document.body && c.parentElement && o(c);) [s, c] = [c, c.parentElement];
		if (s === e) return null;
		if (uy(c)) {
			let e = ny(c);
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
		let u = getComputedStyle(c), d = u.display.endsWith("flex") && u.flexDirection.startsWith("row"), p = [...c.children].filter((t) => t !== e && t !== f && t.getClientRects().length), m = s && !d && !r ? (t - ny(s).left) / ny(s).width : .5;
		if (m < 1 / 3 || m > 2 / 3) {
			let e = ny(s);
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
		let h = (e) => d ? e.left + e.width / 2 : e.top + e.height / 2, g = p.find((e) => (d ? t : n) < h(ny(e))) ?? null, _ = g ?? p.at(-1);
		if (!_) {
			let e = ny(c);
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
		let v = ny(_);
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
	function Ge(e, t, n) {
		l.indicator = l.landing = null;
		let r = e.getBoundingClientRect();
		t?.pair ? qe(t.pair, e, t.after) : t && Ee(e, t.before, t.parent), n.hold(r.left, r.top), n.settle();
	}
	function Ke(e, t) {
		let n = e.getBoundingClientRect(), r = fy(e), i;
		return {
			move(a) {
				r.hold(n.left + a.clientX - t.x, n.top + a.clientY - t.y), i = z(e, a);
			},
			end: () => Ge(e, i, r)
		};
	}
	function qe(e, t, n) {
		be();
		let r = e.parentElement, i = document.createElement("div"), a = n ? [e, t] : [t, e], o = [e, t].toSorted((e, t) => e.compareDocumentPosition(t) & 4 ? 1 : -1).map((e) => [
			e,
			e.parentElement,
			e.nextSibling
		]), s = () => {
			r.insertBefore(i, e), i.append(...a), u.groups.add(i);
		};
		ue(() => {
			let e = ie([i, ...a]);
			s(), j(i, "display", "grid"), j(i, Uv, `repeat(12, ${Gv})`), j(a[0], "grid-column", "1 / span 6"), j(a[1], "grid-column", "7 / span 6");
			for (let e of a) j(e, "grid-row", "");
			le({
				undo: () => {
					for (let [e, t, n] of o) t.insertBefore(e, n);
					i.remove(), u.groups.delete(i);
				},
				redo: s
			}), de(e);
		}), L([t]);
	}
	function B(e, t) {
		let n = e.element;
		return n === document.body || !n.parentElement ? null : uy(n.parentElement) ? He(n, e, t) : t ? null : Ke(n, e);
	}
	let Je = "", Ye = !1;
	function Xe() {
		if (Ye = l.on, !l.on) return;
		requestAnimationFrame(Xe), l.selected.some((e) => !e.isConnected) && L(l.selected.filter((e) => e.isConnected));
		let e = [], t = (t, n, r) => e.push({
			kind: t,
			left: n.left,
			top: n.top,
			width: n.width,
			height: n.height,
			...r
		}), n = l.selected.at(-1), r = n?.parentElement && n !== document.body ? uy(n.parentElement) : null, i = n ? uy(n) : null, a = l.drag?.grid ? r : i ?? r;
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
			}, { text: ve(n) }), r && !l.drag?.flow) for (let t of [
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
			for (let e = 1; e <= a.columns.tracks.length + 1 && a.columns.tracks.length; e++) t("columns", e, M(a.columns.tracks, e), n);
			for (let e = 1; e <= a.rows.tracks.length + 1 && a.rows.tracks.length; e++) t("rows", e, r, M(a.rows.tracks, e));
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
				left: r.left + qv(a.borderLeftWidth),
				right: r.right - qv(a.borderRightWidth),
				top: r.top + qv(a.borderTopWidth),
				bottom: r.bottom - qv(a.borderBottomWidth)
			}, s = {
				left: qv(a.paddingLeft),
				right: qv(a.paddingRight),
				top: qv(a.paddingTop),
				bottom: qv(a.paddingBottom)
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
			if (r.width > 64 && r.height > 64 && (u(o.left + ry(s.left), c.y, !0, {
				space: "padding",
				side: "left"
			}), u(o.right - ry(s.right), c.y, !0, {
				space: "padding",
				side: "right"
			}), u(c.x, o.top + ry(s.top), !1, {
				space: "padding",
				side: "top"
			}), u(c.x, o.bottom - ry(s.bottom), !1, {
				space: "padding",
				side: "bottom"
			})), i) {
				for (let e = 1; e < i.columns.tracks.length; e++) u(iy(i.columns.tracks, e), c.y, !0, {
					space: "gap",
					axis: "columns"
				});
				for (let e = 1; e < i.rows.tracks.length; e++) u(c.x, iy(i.rows.tracks, e), !1, {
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
		o !== Je && (Je = o, m.replaceChildren(...e.map(({ kind: e, left: t, top: n, width: r, height: i, text: a, ...o }) => {
			let s = my("div", {
				class: e,
				style: `left:${t}px;top:${n}px;${r === void 0 ? "" : `width:${ay(r)};height:${ay(i)}`}`
			}, a ?? "");
			return e === "handle" && (s.style.cursor = `${o.y < 0 ? "n" : o.y > 0 ? "s" : ""}${o.x < 0 ? "w" : o.x > 0 ? "e" : ""}-resize`), Object.assign(s.dataset, o), s;
		})), m.grid = a);
	}
	m.addEventListener("pointerdown", (e) => {
		let { x: t, y: n } = e.target.dataset, r = l.selected.at(-1);
		if (e.target.matches(".grip") && r) e.preventDefault(), l.drag = Le(r, e.target.dataset, {
			x: e.clientX,
			y: e.clientY
		});
		else if (e.target.matches(".badge") && m.grid) {
			let { axis: t, line: n, add: r } = e.target.dataset;
			if (e.preventDefault(), r) return je(m.grid.element, Uv, m.grid.columns.tracks.length + 1);
			t === "columns" && !m.grid.columns.subgrid && (l.drag = Ue(m.grid, Number(n), {
				x: e.clientX,
				y: e.clientY
			}));
		} else e.target.matches(".handle") && r && (e.preventDefault(), l.drag = B({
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
			if (r[t].subgrid) return $e("Name this line on the grid it comes from");
			Object.assign(v.style, {
				left: e.target.style.left,
				top: e.target.style.top
			}), v.value = r[t].names[n - 1]?.join(" ") ?? "", v.hidden = !1, v.focus(), v.select(), v.commit = () => ze(r.element, t, Number(n), v.value);
		}
	}), v.addEventListener("change", () => v.commit()), v.addEventListener("blur", () => v.hidden = !0), v.addEventListener("keydown", (e) => e.key === "Enter" && v.blur());
	let Ze = "", Qe;
	function $e(e) {
		Ze = e, clearTimeout(Qe), Qe = setTimeout(() => {
			Ze = "", tt();
		}, 2400), tt();
	}
	let et = {
		state: l,
		isMac: n,
		message: () => Ze,
		messageAbove: () => h.getBoundingClientRect().bottom + 56 > innerHeight,
		count: () => ce().count,
		breakpoints: cy,
		setFrom(e) {
			l.from = e, tt();
		},
		label: ve,
		geometry: uy,
		select: L,
		toggle: ut,
		group: we,
		ungroup: Te,
		duplicate: Oe,
		remove: ke,
		reset: nt,
		copy: rt,
		undo: () => d.done.length ? pe() : $e("Nothing to undo"),
		redo: () => d.undone.length ? F() : $e("Nothing to redo"),
		setLayout: Ae,
		setCount: je,
		setValue: Me,
		setFit: Fe,
		fitted: Ne,
		holdsText: Qv,
		written: (e, t) => D(e, t) || dy(e, t),
		assign: (e, t, n) => P([e], () => N(e, t, n)),
		gapOf(e) {
			let t = getComputedStyle(e).gap;
			return _(D(e, "gap")) ?? (D(e, "gap") || (t === "normal" ? "" : t));
		},
		setGap: (e, t) => Me(e, "gap", g(t, !!getComputedStyle(document.documentElement).getPropertyValue("--spacing"))),
		setSubgrid(e, t, n) {
			P([e], () => j(e, t, n ? "subgrid" : D(e, t) === "subgrid" ? "" : "none"));
		},
		placeOf(e, t) {
			let { columns: n, rows: r } = ly(e, t);
			return `Column ${n.start} / ${n.end}, row ${r.start} / ${r.end}`;
		},
		clearPlace(e) {
			if (!D(e, "grid-column") && !D(e, "grid-row")) return $e("The grid already places it");
			P([e], () => ["grid-column", "grid-row"].forEach((t) => j(e, t, "")));
		},
		setSeveral(e) {
			l.several = e, tt();
		}
	}, V = !1;
	function tt() {
		V || (V = !0, setTimeout(() => {
			V = !1, x(et);
		}));
	}
	function nt() {
		if (!d.done.length) return $e("Nothing to put back");
		for (; d.done.length;) {
			let e = d.done.pop();
			e.undo(), d.undone.push(e);
		}
		Se(), L(l.selected.filter((e) => e.isConnected));
	}
	async function rt() {
		let { count: e, text: t } = ce();
		if (!e) return $e("No changes to copy yet");
		try {
			await navigator.clipboard.writeText(t);
		} catch {
			let e = my("textarea", { style: "position:fixed;opacity:0" });
			e.value = t, p.append(e), e.select(), document.execCommand("copy"), e.remove();
		}
		l.copied = !0, setTimeout(() => {
			l.copied = !1, tt();
		}, 1600), tt();
	}
	h.addEventListener("pointerdown", (e) => {
		if (!e.target.closest("header") || e.target.closest("button")) return;
		let t = h.getBoundingClientRect(), n = {
			x: e.clientX - t.left,
			y: e.clientY - t.top
		}, r = (e) => Object.assign(h.style, {
			left: `${Jv(e.clientX - n.x, 0, innerWidth - t.width)}px`,
			top: `${Jv(e.clientY - n.y, 0, innerHeight - 40)}px`,
			right: "auto",
			bottom: "auto"
		});
		addEventListener("pointermove", r), addEventListener("pointerup", () => removeEventListener("pointermove", r), { once: !0 });
	});
	let it = (e) => {
		l.on && !S(e) && (e.preventDefault(), e.stopPropagation());
	};
	function at(e) {
		if (!l.on || S(e) || e.button !== 0) return;
		if (e.pointerType === "touch") return ot(e);
		it(e), p.activeElement?.blur();
		let t = ge(e.target);
		if (!t) return;
		let n = l.selected.find((e) => e.contains(t));
		if (e.metaKey || e.ctrlKey || e.shiftKey) return L(n ? l.selected.filter((e) => e !== n) : [...l.selected, _e(t)]);
		n || L([_e(t)]), l.press = {
			element: n ?? l.selected[0],
			inside: n && n !== t ? sy(n, t) : null,
			x: e.clientX,
			y: e.clientY
		};
	}
	function ot(e) {
		l.touch || (l.touch = !0, tt());
		let t = ge(e.target);
		if (!t) return;
		let { tap: n } = l, r = n && e.timeStamp - n.time < 350 && Math.hypot(e.clientX - n.x, e.clientY - n.y) < 30;
		l.tap = r ? null : {
			time: e.timeStamp,
			x: e.clientX,
			y: e.clientY
		};
		let i = l.selected.find((e) => e.contains(t));
		r ? (l.zoom = !0, p.activeElement?.blur(), l.press = null, l.several ? L(i ? l.selected.filter((e) => e !== i) : [...l.selected, _e(t)]) : L([_e(t)])) : i && (l.press = {
			element: i,
			inside: null,
			touch: !0,
			x: e.clientX,
			y: e.clientY
		});
	}
	function st(e) {
		if (!l.on) return;
		if (l.drag) return l.drag.move(e);
		if (l.press) return Math.hypot(e.clientX - l.press.x, e.clientY - l.press.y) < 4 ? void 0 : (L([l.press.element]), l.drag = B(l.press), l.drag && (l.drag[uy(l.press.element.parentElement) ? "grid" : "flow"] = !0), l.press = l.drag ? l.press : null, l.drag?.move(e));
		let t = S(e) || e.pointerType === "touch" ? null : ge(document.elementFromPoint(e.clientX, e.clientY));
		l.hover = t && _e(t);
	}
	function ct() {
		l.drag ? (l.drag.end(), l.drag = null, tt()) : l.press?.inside ? L([l.press.inside]) : l.press && !l.press.touch && l.selected.length > 1 && L([l.press.element]), l.press = null;
	}
	function lt(e) {
		let t = e.metaKey || e.ctrlKey;
		if (c?.matches(e)) return e.preventDefault(), ut();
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
		if (t && r === "g") (e.shiftKey ? Te : we)();
		else if (t && r === "z") (e.shiftKey ? F : pe)();
		else if (t && r === "d") Oe();
		else if (t || e.altKey && !r.startsWith("arrow")) return;
		else if ((r === "delete" || r === "backspace") && i) ke();
		else if (r === "escape" && l.selected.length) L([]);
		else if (r === "escape") ut(!1);
		else if (r === "enter" && i) {
			let t = e.shiftKey ? i === document.body ? null : i.parentElement : i.firstElementChild;
			t && L([t]);
		} else if (r === "tab" && i) {
			let t = e.shiftKey ? i.previousElementSibling : i.nextElementSibling;
			t && t !== f && L([t]);
		} else if (r.startsWith("arrow") && i) e.altKey ? Ve(r, !0) : e.shiftKey ? Ve(r, !1) : Be(r);
		else return;
		e.preventDefault(), e.stopPropagation();
	}
	function ut(e = !l.on) {
		if (e !== l.on) {
			l.on = e, h.hidden = !e, y.hidden = e || !a, l.hover = l.press = l.drag = null, Je = "", m.replaceChildren(), e && (f.isConnected || document.documentElement.append(f), tt(), Ye || requestAnimationFrame(Xe));
			try {
				sessionStorage.setItem(i, e ? "1" : "");
			} catch {}
			s?.(e), oy();
		}
	}
	addEventListener("pointerdown", at, !0), addEventListener("pointermove", st, !0), addEventListener("pointerup", ct, !0), addEventListener("pointercancel", ct, !0), addEventListener("touchmove", (e) => l.on && (l.press || l.drag) && e.cancelable && e.preventDefault(), {
		capture: !0,
		passive: !1
	}), addEventListener("touchend", (e) => {
		l.zoom && e.cancelable && e.preventDefault(), l.zoom = !1;
	}, {
		capture: !0,
		passive: !1
	}), addEventListener("keydown", lt, !0);
	for (let e of [
		"click",
		"dblclick",
		"auxclick",
		"mousedown",
		"mouseup",
		"dragstart",
		"submit"
	]) addEventListener(e, it, !0);
	document.documentElement.append(f), tt(), fetch("/__compose").then((e) => e.ok && e.headers.get("content-type") === null ? e.text() : "").then((e) => {
		l.file = /^[\w./-]+\.md$/.test(e) ? e : "", tt();
	}).catch(() => {}), Ce();
	try {
		sessionStorage.getItem("compose:on") && ut(!0);
	} catch {}
	let dt = {
		toggle: ut,
		get active() {
			return l.on;
		},
		changes: () => ce(),
		commands() {
			let { count: e } = ce();
			return [{
				id: "compose",
				name: l.on ? "Close Compose" : "Compose this page",
				keys: c?.shown,
				run: () => ut()
			}, ...e ? [{
				id: "compose-copy",
				name: `Copy ${e} layout ${e === 1 ? "change" : "changes"}`,
				run: rt
			}, {
				id: "compose-reset",
				name: "Reset layout changes",
				run: nt
			}] : []];
		}
	};
	return oy(), dt;
}
export { hy as start };
