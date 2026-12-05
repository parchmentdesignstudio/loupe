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
	let n = b(e, t), r = e === "font-size" && /cqi$|vw$/.test(t), i = e === "display" && t.endsWith("grid-lanes");
	return `${e}: ${t}${n ? ` (${n})` : ""}${r ? " (sized so the text fills its width, which text-fit: grow does by itself in browsers that have it)" : ""}${i ? " (after display: grid, which browsers without masonry keep)" : ""}`;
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
// src/box.js
var k = /^(script|style|template|link|meta|noscript)$/, A = (e) => e.width > 0 || e.height > 0;
function j(e, t, { rectOf: n = (e) => e.getBoundingClientRect(), skip: r = () => !1 } = {}) {
	let i = (e) => k.test(e.localName) || r(e), a = (e) => A(e) && e.left >= t.left - 2 && e.right <= t.right + 2 && e.top >= t.top - 2 && e.bottom <= t.bottom + 2, o = [], s = (e) => {
		for (let t of e.children) i(t) || (a(n(t)) ? o.push(t) : s(t));
	};
	if (s(e), !o.length) return [];
	let c = o[0].parentElement;
	for (; c !== e && !o.every((e) => c.contains(e));) c = c.parentElement;
	let l = [...c.children].filter((e) => !i(e) && A(n(e))), u = l.filter((e) => o.some((t) => e.contains(t)));
	return u.length > 1 && u.length === l.length && c !== e ? [c] : u;
}
// src/grid.js
function M(e) {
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
				let t = M(e[2]);
				for (let n = 0; n < Number(e[1]); n++) i(t);
			} else t.startsWith("[") ? r.at(-1).push(...t.slice(1, -1).trim().split(/\s+/).filter(Boolean)) : (n.push(t), r.push([]));
		}
	};
	return i(M(t)), {
		sizes: n,
		names: r
	};
}
function N({ sizes: e, names: t }) {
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
function ne(e, { start: t, extent: n, gap: r = 0, distribute: i = "normal" }) {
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
function re(e, t, n = 0) {
	if (!e.length) return 1;
	if (n && t > e.at(-1).end + n) return e.length + 2;
	let r = 1;
	for (let n = 2; n <= e.length + 1; n++) Math.abs(P(e, n) - t) < Math.abs(P(e, r) - t) && (r = n);
	return r;
}
function ie(e, t, n = 0) {
	if (!e.length) return 0;
	if (n && t > e.at(-1).end + n) return e.length;
	let r = 0, i = ({ start: e, end: n }) => t < e ? e - t : t > n ? t - n : 0;
	return e.forEach((t, n) => {
		i(t) < i(e[r]) && (r = n);
	}), r;
}
var ae = (e) => /^span \d+$/.test(e) ? Number(e.slice(5)) : null;
function oe(e, { start: t, end: n, from: r, to: i }) {
	let a = e.length, o = (e) => /^-?\d+$/.test(e) ? Number(e) > 0 ? Number(e) : a + 2 + Number(e) : null, s = o(t), c = o(n);
	if (s === null && c !== null && ae(t) && (s = c - ae(t)), s === null) {
		s = 1;
		for (let t = 2; t <= a; t++) e[t - 1].start <= r + 1 && (s = t);
	}
	if (c === null && ae(n) && (c = s + ae(n)), c === null) for (c = s + 1; c <= a && e[c - 2].end < i - 1;) c++;
	return s = Math.max(1, s), {
		start: s,
		end: Math.max(s + 1, c)
	};
}
function se(e, t, n) {
	let r = (t) => e[t - 1]?.find((t) => e.filter((e) => e.includes(t)).length === 1), i = r(t) ?? t;
	return r(n) ? `${i} / ${r(n)}` : n - t === 1 && typeof i == "number" ? `${i}` : `${i} / span ${n - t}`;
}
function ce(e, t) {
	return {
		start: e.start - t + 1,
		end: e.end - t + 1
	};
}
// \0virtual:compose-panel-styles
var le = "@layer reset;/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{*,:before,:after,::backdrop{--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}@layer theme{:host,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:.25rem;--font-weight-medium:500;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--ease-out:cubic-bezier(0, 0, .2, 1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--text-body:.875rem;--text-body--line-height:1.25rem;--text-control:.8125rem;--text-control--line-height:1.25rem;--text-label:.75rem;--text-label--line-height:1rem;--text-title:1.25rem;--text-title--line-height:1.375rem;--text-title--font-weight:var(--weight-bold);--text-title--letter-spacing:-.0125em;--text-reading-subheading:1rem;--text-reading-subheading--line-height:1.5rem;--text-reading-subheading--font-weight:var(--weight-bold);--text-reading-heading:1.25rem;--text-reading-heading--line-height:1.75rem;--text-reading-heading--font-weight:var(--weight-bold);--text-reading-heading--letter-spacing:-.0125em;--text-reading-display:1.5rem;--text-reading-display--line-height:2rem;--text-reading-display--font-weight:var(--weight-bold);--text-reading-display--letter-spacing:-.02em;--color-bleed:var(--bleed);--shadow-raised:inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color);--shadow-button:var(--button-secondary-shadow,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-lifted:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-primary:var(--button-primary-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-primary-lifted:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-primary-bevel:var(--button-primary-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--shadow-button-quiet:var(--button-quiet-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-quiet-lifted:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-quiet-bevel:var(--button-quiet-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--shadow-button-danger:var(--button-danger-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));--shadow-button-danger-lifted:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));--shadow-button-danger-bevel:var(--button-danger-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));--animate-enter:enter .16s cubic-bezier(.2, .9, .3, 1);--animate-exit:exit .11s ease-in forwards;--animate-fade-in:fade-in .16s ease-out;--animate-fade-out:fade-out .11s ease-in forwards;--animate-indeterminate:indeterminate 1.6s cubic-bezier(.65, 0, .35, 1) infinite}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}:host{color-scheme:light dark}@media (pointer:coarse){:host{--text-control:1rem}}[data-placement=bottom]{--enter-y:-4px}[data-placement=top]{--enter-y:4px}[data-placement=left]{--enter-x:4px}[data-placement=right]{--enter-x:-4px}:host{--focus-ring-offset:2px;--button-radius:var(--radius-lg);--button-font-weight:var(--weight-medium);--button-small-text:var(--text-label);--button-padding-x:calc(var(--spacing) * 2);--button-padding-y:calc(var(--spacing) * 1.5);--button-small-padding-x:calc(var(--spacing) * 1.5);--button-small-padding-y:var(--spacing);--button-shadow:var(--shadow-raised-color);--button-filled-rim:.84;--button-filled-contact:67%;--button-filled-light:4%;--button-filled-depth:.02;--button-filled-depth-chroma:1.14;--button-filled-hover-light:12%;--button-filled-bevel:20%;--button-filled-highlight:.05;--button-filled-highlight-chroma:.85;--button-filled-highlight-bottom:80%;--button-filled-shade-dark:20%;--button-filled-top-line-dark:64%;--button-filled-bottom-line-dark:32%;--button-filled-bottom-line-dark-strength:80%;--button-danger-top-line-dark-strength:48%;--button-danger-bottom-line-dark-strength:36%;--button-press-scale:.975;--chip-radius:var(--radius-lg);--chip-medium-radius:var(--radius-md);--chip-small-radius:var(--radius-md);--chip-padding-x:calc(var(--spacing) * 3);--chip-padding-y:calc(var(--spacing) * 1.5);--chip-medium-padding-x:calc(var(--spacing) * 2);--chip-medium-padding-y:var(--spacing);--chip-small-padding-x:calc(var(--spacing) * 1.5);--chip-small-padding-y:calc(var(--spacing) * .5);--chip-shadow:var(--shadow-raised-color);--chip-press-scale:.97;--file-badge-font-weight:var(--weight-bold);--file-badge-radius:var(--radius-sm);--file-badge-padding-x:var(--spacing);--keyboard-radius:var(--radius-sm);--keyboard-padding-x:calc(var(--spacing) * 1.5);--keyboard-padding-y:calc(var(--spacing) * .25);--keyboard-shadow:var(--shadow-raised-color);--toggle-button-group-radius:var(--radius-lg);--toggle-button-group-inset:calc(var(--spacing) * .75);--toggle-button-group-font-weight:var(--weight-medium);--toolbar-gap:var(--spacing);--field-radius:var(--radius-lg);--field-label-font-weight:var(--weight-medium);--field-padding-x:calc(var(--spacing) * 3);--field-padding-y:calc(var(--spacing) * 1.5);--field-small-padding-x:calc(var(--spacing) * 2.5);--field-small-padding-y:var(--spacing);--field-shadow:var(--shadow-raised-color);--checkbox-radius:var(--radius-sm);--checkbox-shadow:var(--shadow-raised-color);--checkbox-press-scale:.9;--radio-shadow:var(--shadow-raised-color);--radio-press-scale:.9;--switch-radius:var(--radius-md);--switch-group-padding-y:var(--list-divided-padding-y);--calendar-day-radius:var(--radius-md);--calendar-heading-font-weight:var(--weight-medium);--color-area-radius:var(--radius-lg);--color-slider-radius:var(--radius-lg);--color-swatch-picker-gap:calc(var(--spacing) * 2);--color-swatch-picker-item-radius:var(--radius-lg);--color-swatch-picker-item-size:calc(var(--spacing) * 8);--drop-zone-radius:var(--radius-lg);--drop-zone-padding:calc(var(--spacing) * 6);--avatar-font-weight:var(--weight-bold);--code-radius:var(--radius-xl);--grid-list-gap:calc(var(--spacing) * .5);--grid-list-columns:repeat(auto-fill, minmax(8rem, 1fr));--grid-list-item-radius:var(--radius-lg);--grid-list-item-padding-x:calc(var(--spacing) * 3);--grid-list-item-padding-y:calc(var(--spacing) * 1.5);--grid-list-tile-padding:calc(var(--spacing) * 2);--grid-list-tile-edge-width:1px;--swatch-radius:var(--radius-lg);--swatch-medium-radius:var(--radius-md);--swatch-field-radius:var(--radius-sm);--swatch-small-radius:3px;--table-radius:var(--radius-lg);--table-column-font-weight:var(--weight-medium);--table-cell-padding-x:calc(var(--spacing) * 3);--table-cell-padding-y:calc(var(--spacing) * 2.5);--table-compact-cell-padding-y:calc(var(--spacing) * 1.5);--tag-radius:var(--radius-lg);--tag-padding-x:calc(var(--spacing) * 2);--tag-padding-y:var(--spacing);--alert-radius:var(--radius-lg);--alert-title-font-weight:var(--weight-medium);--alert-padding:calc(var(--spacing) * 3);--card-radius:var(--radius-xl);--card-title-font-weight:var(--weight-medium);--card-figure-size:1.75rem;--card-figure-line-height:2rem;--card-figure-letter-spacing:-.02em;--card-padding:calc(var(--spacing) * 4);--card-gap:calc(var(--spacing) * 3);--card-figure-title-gap:var(--spacing);--card-figure-gap:calc(var(--spacing) * 6);--scribble-width:1.4375rem;--scribble-height:1rem;--list-item-gap:calc(var(--spacing) * 2);--list-divided-padding-y:calc(var(--spacing) * 3);--list-plain-gap:calc(var(--spacing) * 2);--empty-state-icon-radius:var(--radius-xl);--empty-state-title-font-weight:var(--weight-medium);--empty-state-padding-x:calc(var(--spacing) * 6);--empty-state-padding-y:calc(var(--spacing) * 12);--progress-bar-height:var(--spacing);--status-badge-font-weight:var(--weight-medium);--status-badge-padding-x:calc(var(--spacing) * 2);--status-badge-padding-y:calc(var(--spacing) * .5);--toast-radius:var(--radius-lg);--toast-title-font-weight:var(--weight-medium);--toast-shadow:var(--shadow-overlay-color);--aside-signpost-rule-width:2px;--aside-afterthought-rule-width:1px;--quote-font-family:var(--typeface-quote);--quote-font-size:1.5rem;--message-radius:var(--radius-lg);--message-padding-x:calc(var(--spacing) * 3);--message-padding-top:calc(var(--spacing) * 1.5);--message-padding-bottom:calc(var(--spacing) * 1.5);--message-list-gap:calc(var(--spacing) * 6);--suggestions-gap:calc(var(--spacing) * 2);--source-radius:calc(infinity * 1px);--sources-gap:calc(var(--spacing) * 1.5);--sources-row-gap:calc(var(--spacing) * 1.5);--source-gap:var(--spacing);--source-padding-x:calc(var(--spacing) * 1.5);--source-padding-y:calc(var(--spacing) * .5);--source-max-width:calc(var(--spacing) * 64);--activity-gap:calc(var(--spacing) * 2);--activity-group-gap:calc(var(--spacing) * 1.5);--activity-group-triangle-gap:var(--spacing);--activity-group-indent:calc(var(--spacing) * 3);--activity-group-padding-top:calc(var(--spacing) * 1.5);--reasoning-gap:calc(var(--spacing) * 2);--reasoning-mark-gap:calc(var(--spacing) * 2);--reasoning-triangle-gap:var(--spacing);--reasoning-indent:calc(var(--reasoning-mark-gap) + 7.5px);--reasoning-padding-top:calc(var(--activity-group-padding-top) + 3.75px);--approval-radius:var(--radius-xl);--approval-padding:calc(var(--spacing) * 3);--approval-gap:calc(var(--spacing) * 3);--option-radius:var(--radius-sm);--option-selected-font-weight:var(--weight-medium);--option-list-padding:var(--spacing);--option-padding-x:calc(var(--spacing) * 3);--option-padding-y:calc(var(--spacing) * 1.5);--dialog-padding:calc(var(--spacing) * 6);--dialog-popover-padding:calc(var(--spacing) * 4);--dialog-heading-padding-right:calc(var(--spacing) * 10);--modal-radius:var(--radius-xl);--modal-max-height:100%;--modal-shadow:var(--shadow-overlay-color);--popover-radius:var(--radius-lg);--popover-shadow:var(--shadow-overlay-color);--drawer-radius:var(--radius-xl);--drawer-push-width:calc(var(--spacing) * 80);--drawer-shadow:var(--shadow-overlay-color);--tooltip-radius:var(--radius-lg);--tooltip-padding-x:calc(var(--spacing) * 2.5);--tooltip-padding-y:calc(var(--spacing) * 1.5);--breadcrumbs-font-weight:var(--weight-medium);--disclosure-header-font-weight:var(--weight-medium);--disclosure-header-padding-y:calc(var(--spacing) * 4);--disclosure-header-small-padding-y:calc(var(--spacing) * 1.5);--disclosure-panel-padding-bottom:calc(var(--spacing) * 4);--navigation-width:calc(var(--spacing) * 60);--navigation-height:100dvh;--navigation-padding-x:calc(var(--spacing) * 3);--navigation-padding-y:calc(var(--spacing) * 6);--navigation-tree-item-radius:var(--radius-lg);--navigation-tree-item-font-weight:var(--weight-medium);--navigation-tree-item-padding-x:calc(var(--spacing) * 3);--navigation-tree-item-padding-y:calc(var(--spacing) * 1.5);--link-radius:var(--radius-sm);--link-underline-offset:2px;--pagination-current-radius:var(--radius-lg);--pagination-gap:var(--spacing);--tabs-gap:calc(var(--spacing) * 5);--tab-list-gap:calc(var(--spacing) * 6);--tab-font-weight:var(--weight-medium)}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{inset:0}.inset-y-0{inset-block:0}.start-0\\.5{inset-inline-start:calc(var(--spacing) * .5)}.start-\\[calc\\(var\\(--field-padding-x\\)-2px\\)\\]{inset-inline-start:calc(var(--field-padding-x) - 2px)}.start-\\[calc\\(var\\(--field-small-padding-x\\)-2px\\)\\]{inset-inline-start:calc(var(--field-small-padding-x) - 2px)}.end-0\\.5{inset-inline-end:calc(var(--spacing) * .5)}.top-0{top:0}.top-full{top:100%}.right-0{right:0}.bottom-full{bottom:100%}.left-0{left:0}.isolate{isolation:isolate}.-z-10{z-index:calc(10 * -1)}.z-0{z-index:0}.col-span-full{grid-column:1/-1}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-0{margin:0}.m-auto{margin:auto}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-\\[0\\.25ch\\]{margin-inline:.25ch}.my-1\\.5{margin-block:calc(var(--spacing) * 1.5)}.my-\\[calc\\(\\(1lh-1rem\\)\\/2\\)\\]{margin-block:calc(.5lh - .5rem)}.-ms-0\\.5{margin-inline-start:calc(var(--spacing) * -.5)}.-me-0\\.5{margin-inline-end:calc(var(--spacing) * -.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.\\!grid{display:grid!important}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.table{display:table}.size-1{width:var(--spacing);height:var(--spacing)}.size-3{width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-full{width:100%;height:100%}.h-\\(--progress-bar-height\\){height:var(--progress-bar-height)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-3{height:calc(var(--spacing) * 3)}.h-\\[1cap\\]{height:1cap}.h-full{height:100%}.max-h-\\[inherit\\]{max-height:inherit}.max-h-full{max-height:100%}.min-h-0{min-height:0}.w-2{width:calc(var(--spacing) * 2)}.w-2\\/5{width:40%}.w-4{width:calc(var(--spacing) * 4)}.w-7{width:calc(var(--spacing) * 7)}.w-24{width:calc(var(--spacing) * 24)}.w-32{width:calc(var(--spacing) * 32)}.w-72{width:calc(var(--spacing) * 72)}.w-fit{width:fit-content}.w-full{width:100%}.w-px{width:1px}.max-w-64{max-width:calc(var(--spacing) * 64)}.max-w-\\[max\\(var\\(--trigger-width\\)\\,20rem\\)\\]{max-width:max(var(--trigger-width), 20rem)}.min-w-\\(--trigger-width\\){min-width:var(--trigger-width)}.min-w-0{min-width:0}.min-w-52{min-width:calc(var(--spacing) * 52)}.min-w-\\[calc\\(1lh\\+var\\(--keyboard-padding-y\\)\\*2\\)\\]{min-width:calc(1lh + var(--keyboard-padding-y) * 2)}.flex-1{flex:1}.shrink\\!{flex-shrink:1!important}.shrink-0{flex-shrink:0}.shrink-\\[4\\]{flex-shrink:4}.grow{flex-grow:1}.-rotate-90{rotate:-90deg}.animate-indeterminate{animation:var(--animate-indeterminate)}.animate-spin{animation:var(--animate-spin)}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.touch-none{touch-action:none}.resize{resize:both}.resize-y{resize:vertical}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.grid-cols-\\[repeat\\(auto-fill\\,18rem\\)\\]{grid-template-columns:repeat(auto-fill,18rem)}.flex-col{flex-direction:column}.flex-row-reverse{flex-direction:row-reverse}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-start{justify-content:flex-start}.gap-\\(--gap\\){gap:var(--gap)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-\\[round\\(1em\\*4\\/13\\,1px\\)\\]{gap:round(.307692em,1px)}.gap-x-3{column-gap:calc(var(--spacing) * 3)}.gap-x-8{column-gap:calc(var(--spacing) * 8)}.gap-y-1\\.5{row-gap:calc(var(--spacing) * 1.5)}.gap-y-4{row-gap:calc(var(--spacing) * 4)}.gap-y-14{row-gap:calc(var(--spacing) * 14)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-\\(--button-radius\\){border-radius:var(--button-radius)}.rounded-\\(--checkbox-radius\\){border-radius:var(--checkbox-radius)}.rounded-\\(--field-radius\\){border-radius:var(--field-radius)}.rounded-\\(--keyboard-radius\\){border-radius:var(--keyboard-radius)}.rounded-\\(--option-radius\\){border-radius:var(--option-radius)}.rounded-\\(--popover-radius\\){border-radius:var(--popover-radius)}.rounded-\\(--switch-radius\\){border-radius:var(--switch-radius)}.rounded-\\(--toggle-button-group-radius\\){border-radius:var(--toggle-button-group-radius)}.rounded-\\(--tooltip-radius\\){border-radius:var(--tooltip-radius)}.rounded-\\[calc\\(var\\(--button-radius\\)\\+var\\(--tray\\)\\)\\]{border-radius:calc(var(--button-radius) + var(--tray))}.rounded-\\[calc\\(var\\(--switch-radius\\)-2px\\)\\]{border-radius:calc(var(--switch-radius) - 2px)}.rounded-\\[calc\\(var\\(--toggle-button-group-radius\\)-var\\(--inset\\,0px\\)\\)\\]{border-radius:calc(var(--toggle-button-group-radius) - var(--inset,0px))}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-bleed\\/8{border-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.border-bleed\\/8{border-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.border-muted{border-color:var(--color-muted)}.bg-\\(--checkbox-fill\\,var\\(--color-raised\\)\\){background-color:var(--checkbox-fill,var(--color-raised))}.bg-\\(--chosen\\){background-color:var(--chosen)}.bg-\\(--field-fill\\,var\\(--color-raised\\)\\){background-color:var(--field-fill,var(--color-raised))}.bg-\\(--keyboard-fill\\,var\\(--color-raised\\)\\){background-color:var(--keyboard-fill,var(--color-raised))}.bg-\\(--popover-fill\\,var\\(--color-overlay\\)\\){background-color:var(--popover-fill,var(--color-overlay))}.bg-\\(--progress-bar-fill\\,var\\(--color-ink\\)\\){background-color:var(--progress-bar-fill,var(--color-ink))}.bg-\\(--switch-handle\\,var\\(--color-knob\\)\\){background-color:var(--switch-handle,var(--color-knob))}.bg-\\(--tooltip-fill\\,var\\(--color-inverse\\)\\){background-color:var(--tooltip-fill,var(--color-inverse))}.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,black_24\\%\\,transparent\\)\\)\\]{background-color:light-dark(var(--bleed),#0000003d)}@supports (color:color-mix(in lab, red, red)){.bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,black_24\\%\\,transparent\\)\\)\\]{background-color:light-dark(color-mix(in oklab,var(--bleed) 8%,transparent),oklab(0% none none/.24))}}.bg-\\[light-dark\\(var\\(--color-raised\\)\\,var\\(--color-surface\\)\\)\\]{background-color:light-dark(var(--color-raised),var(--color-surface))}.bg-bleed\\/8{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/8{background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.bg-bleed\\/12{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.bg-bleed\\/12{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.bg-current{background-color:currentColor}.bg-inverse{background-color:var(--color-inverse)}.bg-overlay{background-color:var(--color-overlay)}.bg-raised{background-color:var(--color-raised)}.bg-transparent{background-color:#0000}.fill-\\(--popover-fill\\,var\\(--color-overlay\\)\\){fill:var(--popover-fill,var(--color-overlay))}.fill-current{fill:currentColor}.fill-inverse{fill:var(--color-inverse)}.fill-none{fill:none}.stroke-current{stroke:currentColor}.stroke-0{stroke-width:0}.stroke-2{stroke-width:2px}.stroke-\\[1\\.5\\]{stroke-width:1.5px}.p-\\(--inset\\){padding:var(--inset)}.p-\\(--option-list-padding\\){padding:var(--option-list-padding)}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.px-\\(--field-padding-x\\){padding-inline:var(--field-padding-x)}.px-\\(--field-small-padding-x\\){padding-inline:var(--field-small-padding-x)}.px-\\(--keyboard-padding-x\\){padding-inline:var(--keyboard-padding-x)}.px-\\(--option-padding-x\\){padding-inline:var(--option-padding-x)}.px-\\(--tooltip-padding-x\\){padding-inline:var(--tooltip-padding-x)}.px-1{padding-inline:var(--spacing)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-\\[calc\\(var\\(--button-padding-x\\)\\+var\\(--tray\\)\\)\\]{padding-inline:calc(var(--button-padding-x) + var(--tray))}.px-\\[calc\\(var\\(--button-small-padding-x\\)\\+var\\(--tray\\)\\)\\]{padding-inline:calc(var(--button-small-padding-x) + var(--tray))}.px-\\[round\\(1em\\*4\\/13\\,1px\\)\\]{padding-inline:round(.307692em,1px)}.py-\\(--field-padding-y\\){padding-block:var(--field-padding-y)}.py-\\(--field-small-padding-y\\){padding-block:var(--field-small-padding-y)}.py-\\(--keyboard-padding-y\\){padding-block:var(--keyboard-padding-y)}.py-\\(--option-padding-y\\){padding-block:var(--option-padding-y)}.py-\\(--switch-group-padding-y\\){padding-block:var(--switch-group-padding-y)}.py-\\(--tooltip-padding-y\\){padding-block:var(--tooltip-padding-y)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-\\[calc\\(var\\(--button-padding-y\\)\\+var\\(--tray\\)\\)\\]{padding-block:calc(var(--button-padding-y) + var(--tray))}.py-\\[calc\\(var\\(--button-small-padding-y\\)\\+var\\(--tray\\)\\)\\]{padding-block:calc(var(--button-small-padding-y) + var(--tray))}.ps-\\(--field-padding-x\\){padding-inline-start:var(--field-padding-x)}.ps-\\(--field-small-padding-x\\){padding-inline-start:var(--field-small-padding-x)}.ps-1\\.5{padding-inline-start:calc(var(--spacing) * 1.5)}.ps-\\[calc\\(var\\(--field-padding-x\\)\\+1\\.25rem\\)\\]{padding-inline-start:calc(var(--field-padding-x) + 1.25rem)}.ps-\\[calc\\(var\\(--field-padding-x\\)-2px\\)\\]{padding-inline-start:calc(var(--field-padding-x) - 2px)}.ps-\\[calc\\(var\\(--field-small-padding-x\\)\\+1\\.125rem\\)\\]{padding-inline-start:calc(var(--field-small-padding-x) + 1.125rem)}.ps-\\[calc\\(var\\(--field-small-padding-x\\)-2px\\)\\]{padding-inline-start:calc(var(--field-small-padding-x) - 2px)}.pe-1{padding-inline-end:var(--spacing)}.pt-1{padding-top:var(--spacing)}.pr-1\\.5{padding-right:calc(var(--spacing) * 1.5)}.pr-2{padding-right:calc(var(--spacing) * 2)}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pl-\\(--field-padding-x\\){padding-left:var(--field-padding-x)}.pl-\\(--field-small-padding-x\\){padding-left:var(--field-small-padding-x)}.pl-1{padding-left:var(--spacing)}.pl-2{padding-left:calc(var(--spacing) * 2)}.text-center{text-align:center}.text-left{text-align:left}.align-baseline{vertical-align:baseline}.font-\\(family-name\\:--typeface-body\\){font-family:var(--typeface-body)}.text-body{font-size:var(--text-body);line-height:var(--tw-leading,var(--text-body--line-height))}.text-control{font-size:var(--text-control);line-height:var(--tw-leading,var(--text-control--line-height))}.text-label{font-size:var(--text-label);line-height:var(--tw-leading,var(--text-label--line-height))}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.font-\\(--button-font-weight\\){--tw-font-weight:var(--button-font-weight);font-weight:var(--button-font-weight)}.font-\\(--field-label-font-weight\\){--tw-font-weight:var(--field-label-font-weight);font-weight:var(--field-label-font-weight)}.font-\\(--toggle-button-group-font-weight\\){--tw-font-weight:var(--toggle-button-group-font-weight);font-weight:var(--toggle-button-group-font-weight)}.font-\\(--weight-medium\\){--tw-font-weight:var(--weight-medium);font-weight:var(--weight-medium)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.whitespace-nowrap{white-space:nowrap}.text-\\(color\\:--button-danger-text\\,var\\(--color-on-danger-fill\\)\\){color:var(--button-danger-text,var(--color-on-danger-fill))}.text-\\(color\\:--button-ghost-text\\,var\\(--color-ink\\)\\){color:var(--button-ghost-text,var(--color-ink))}.text-\\(color\\:--button-outline-text\\,var\\(--color-ink\\)\\){color:var(--button-outline-text,var(--color-ink))}.text-\\(color\\:--button-primary-text\\,var\\(--color-on-primary\\)\\){color:var(--button-primary-text,var(--color-on-primary))}.text-\\(color\\:--button-quiet-text\\,var\\(--color-on-quiet\\)\\){color:var(--button-quiet-text,var(--color-on-quiet))}.text-\\(color\\:--button-secondary-text\\,var\\(--color-ink\\)\\){color:var(--button-secondary-text,var(--color-ink))}.text-\\(color\\:--checkbox-mark\\,var\\(--color-ink\\)\\){color:var(--checkbox-mark,var(--color-ink))}.text-\\(color\\:--field-text\\,var\\(--color-ink\\)\\){color:var(--field-text,var(--color-ink))}.text-\\(color\\:--keyboard-text\\,var\\(--color-ink\\)\\){color:var(--keyboard-text,var(--color-ink))}.text-\\(color\\:--option-text\\,var\\(--color-ink\\)\\){color:var(--option-text,var(--color-ink))}.text-\\(color\\:--popover-text\\,var\\(--color-ink\\)\\){color:var(--popover-text,var(--color-ink))}.text-\\(color\\:--tooltip-text\\,var\\(--color-paper\\)\\){color:var(--tooltip-text,var(--color-paper))}.text-current\\/64{color:currentColor}@supports (color:color-mix(in lab, red, red)){.text-current\\/64{color:color-mix(in oklab, currentcolor 64%, transparent)}}.text-danger{color:var(--color-danger)}.text-ink{color:var(--color-ink)}.text-muted{color:var(--color-muted)}.text-paper{color:var(--color-paper)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.opacity-0{opacity:0}.opacity-16{opacity:.16}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_var\\(--edge\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button{--tw-shadow:var(--button-secondary-shadow,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-danger{--tw-shadow:var(--button-danger-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-primary{--tw-shadow:var(--button-primary-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-button-quiet{--tw-shadow:var(--button-quiet-shadow,0 0 0 1px var(--edge), 0 1px 1.5px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-field{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--field-fine-edge,transparent)), 0 0 0 1px var(--tw-shadow-color,var(--field-edge,var(--edge))), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-floating{--tw-shadow:inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-floating-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-floating-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-floating-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-floating-color)), 0 6px 12px -6px var(--tw-shadow-color,var(--shadow-floating-color)), 0 12px 24px -12px var(--tw-shadow-color,var(--shadow-floating-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-handle{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-handle-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-handle-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-handle-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-handle-color)), 0 6px 12px -6px var(--tw-shadow-color,var(--shadow-handle-color)), 0 12px 24px -12px var(--tw-shadow-color,var(--shadow-handle-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-overlay{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -.5px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 3px 6px -3px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 8px 16px -12px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 12px 32px -24px var(--tw-shadow-color,var(--shadow-overlay-color)), 0 12px 24px -6px var(--tw-shadow-color,var(--shadow-deep-color)), 0 24px 48px -12px var(--tw-shadow-color,var(--shadow-deep-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-raised{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-shadow-none{--tw-inset-shadow:inset 0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-shadow-well{--tw-inset-shadow:inset 0 1px 1px -.5px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 1px 3px -1px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 0 0 .5px var(--tw-inset-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-0{outline-style:var(--tw-outline-style);outline-width:0}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-\\(--focus-ring-offset\\){outline-offset:var(--focus-ring-offset)}.outline-offset-2{outline-offset:2px}.outline-\\(color\\:--field-focus-ring\\,var\\(--color-ink\\)\\){outline-color:var(--field-focus-ring,var(--color-ink))}.outline-ink{outline-color:var(--color-ink)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_1px_0_var\\(--edge\\)\\]{--tw-drop-shadow-size:drop-shadow(0 1px 0 var(--tw-drop-shadow-color,var(--edge)));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,box-shadow\\,opacity\\]{transition-property:background-color,box-shadow,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[color\\,background-color\\]{transition-property:color,background-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[scale\\,opacity\\,filter\\]{transition-property:scale,opacity,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[scale\\]{transition-property:scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[stroke-dashoffset\\]{transition-property:stroke-dashoffset;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\,width\\,height\\]{transition-property:translate,width,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-base{--tw-duration:var(--duration-base);transition-duration:var(--duration-base)}.duration-fast{--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}.ease-move{--tw-ease:var(--ease-move);transition-timing-function:var(--ease-move)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.ease-standard{--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.forced-color-adjust-none{forced-color-adjust:none}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[--bevel-line\\:light-dark\\(var\\(--bevel\\)\\,transparent\\)\\]{--bevel-line:light-dark(var(--bevel),transparent)}.\\[--bevel\\:color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bevel\\)\\)\\]{--bevel:var(--fill)}@supports (color:color-mix(in lab, red, red)){.\\[--bevel\\:color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bevel\\)\\)\\]{--bevel:color-mix(in oklab,var(--fill),white var(--button-filled-bevel))}}.\\[--bleed\\:var\\(--overlay-bleed\\)\\]{--bleed:var(--overlay-bleed)}.\\[--bleed\\:var\\(--raised-bleed\\)\\]{--bleed:var(--raised-bleed)}.\\[--bottom-line-strength\\:var\\(--button-danger-bottom-line-dark-strength\\)\\]{--bottom-line-strength:var(--button-danger-bottom-line-dark-strength)}.\\[--bottom-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bottom-line-dark\\)\\)_var\\(--bottom-line-strength\\,var\\(--button-filled-bottom-line-dark-strength\\)\\)\\,transparent\\)\\)\\]{--bottom-line:light-dark(transparent,var(--fill))}@supports (color:color-mix(in lab, red, red)){.\\[--bottom-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-bottom-line-dark\\)\\)_var\\(--bottom-line-strength\\,var\\(--button-filled-bottom-line-dark-strength\\)\\)\\,transparent\\)\\)\\]{--bottom-line:light-dark(transparent,color-mix(in oklab,color-mix(in oklab,var(--fill),white var(--button-filled-bottom-line-dark)) var(--bottom-line-strength,var(--button-filled-bottom-line-dark-strength)),transparent))}}.\\[--button-ghost-text\\:var\\(--color-muted\\)\\]{--button-ghost-text:var(--color-muted)}.\\[--button-small-text\\:0\\.6875rem\\]{--button-small-text:.6875rem}.\\[--chosen-edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--chosen-edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.\\[--chosen-edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--chosen-edge:light-dark(color-mix(in oklab,var(--bleed) 16%,transparent),var(--dark-edge))}}.\\[--chosen-tint\\:var\\(--toggle-button-group-raised-chosen-fill\\,var\\(--color-chosen-tint\\)\\)\\]{--chosen-tint:var(--toggle-button-group-raised-chosen-fill,var(--color-chosen-tint))}.\\[--chosen\\:var\\(--toggle-button-group-chosen-fill\\,var\\(--color-chosen\\)\\)\\]{--chosen:var(--toggle-button-group-chosen-fill,var(--color-chosen))}.\\[--close\\:light-dark\\(transparent\\,var\\(--shadow-raised-color\\)\\)\\]{--close:light-dark(transparent,var(--shadow-raised-color))}.\\[--contact\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--shadow-raised-color\\)_var\\(--button-filled-contact\\)\\,transparent\\)\\,transparent\\)\\]{--contact:light-dark(var(--shadow-raised-color),transparent)}@supports (color:color-mix(in lab, red, red)){.\\[--contact\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--shadow-raised-color\\)_var\\(--button-filled-contact\\)\\,transparent\\)\\,transparent\\)\\]{--contact:light-dark(color-mix(in oklab,var(--shadow-raised-color) var(--button-filled-contact),transparent),transparent)}}.\\[--divider\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_14\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,white_10\\%\\,transparent\\)\\)\\]{--divider:light-dark(var(--bleed),#ffffff1a)}@supports (color:color-mix(in lab, red, red)){.\\[--divider\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_14\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,white_10\\%\\,transparent\\)\\)\\]{--divider:light-dark(color-mix(in oklab,var(--bleed) 14%,transparent),oklab(100% 0 5.96046e-8/.1))}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\)\\]{--edge:light-dark(var(--bleed),var(--bleed))}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,color-mix\\(in_oklab\\,var\\(--bleed\\)_8\\%\\,transparent\\)\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),color-mix(in oklab,var(--bleed) 8%,transparent))}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,transparent\\)\\]{--edge:light-dark(var(--bleed),transparent)}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,transparent\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),transparent)}}.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]{--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),var(--dark-edge))}}.\\[--edge\\:light-dark\\(var\\(--rim\\)\\,transparent\\)\\]{--edge:light-dark(var(--rim),transparent)}.\\[--edge\\:var\\(--chosen-edge\\)\\]{--edge:var(--chosen-edge)}.\\[--fill-bottom\\:light-dark\\(oklch\\(from_var\\(--fill\\)_calc\\(l_-_var\\(--button-filled-depth\\)\\)_calc\\(c\\*var\\(--button-filled-depth-chroma\\)\\)_h\\)\\,var\\(--fill\\)\\)\\]{--fill-bottom:light-dark(oklch(from var(--fill) calc(l - var(--button-filled-depth)) calc(c*var(--button-filled-depth-chroma)) h),var(--fill))}.\\[--fill\\:var\\(--button-danger-fill\\,var\\(--color-danger-fill\\)\\)\\]{--fill:var(--button-danger-fill,var(--color-danger-fill))}.\\[--fill\\:var\\(--button-primary-fill\\,var\\(--color-primary\\)\\)\\]{--fill:var(--button-primary-fill,var(--color-primary))}.\\[--fill\\:var\\(--button-quiet-fill\\,var\\(--color-quiet\\)\\)\\]{--fill:var(--button-quiet-fill,var(--color-quiet))}.\\[--fine-edge\\:light-dark\\(transparent\\,var\\(--dark-edge\\)\\)\\]{--fine-edge:light-dark(transparent,var(--dark-edge))}.\\[--gap\\:0px\\]{--gap:0px}.\\[--gap\\:1px\\]{--gap:1px}.\\[--gap\\:2px\\]{--gap:2px}.\\[--gap\\:4px\\]{--gap:4px}.\\[--highlight-bottom\\:color-mix\\(in_oklab\\,var\\(--highlight\\)_var\\(--button-filled-highlight-bottom\\)\\,transparent\\)\\]{--highlight-bottom:var(--highlight)}@supports (color:color-mix(in lab, red, red)){.\\[--highlight-bottom\\:color-mix\\(in_oklab\\,var\\(--highlight\\)_var\\(--button-filled-highlight-bottom\\)\\,transparent\\)\\]{--highlight-bottom:color-mix(in oklab,var(--highlight) var(--button-filled-highlight-bottom),transparent)}}.\\[--highlight\\:light-dark\\(oklch\\(from_var\\(--bevel\\)_calc\\(l_\\+_var\\(--button-filled-highlight\\)\\)_calc\\(c\\*var\\(--button-filled-highlight-chroma\\)\\)_h\\)\\,transparent\\)\\]{--highlight:light-dark(oklch(from var(--bevel) calc(l + var(--button-filled-highlight)) calc(c*var(--button-filled-highlight-chroma)) h),transparent)}.\\[--inset\\:var\\(--toggle-button-group-inset\\)\\]{--inset:var(--toggle-button-group-inset)}.\\[--rim-deep\\:light-dark\\(transparent\\,var\\(--rim\\)\\)\\]{--rim-deep:light-dark(transparent,var(--rim))}.\\[--rim-shade\\:light-dark\\(var\\(--rim\\)\\,color-mix\\(in_oklab\\,var\\(--rim\\)_var\\(--button-filled-shade-dark\\)\\,transparent\\)\\)\\]{--rim-shade:light-dark(var(--rim),var(--rim))}@supports (color:color-mix(in lab, red, red)){.\\[--rim-shade\\:light-dark\\(var\\(--rim\\)\\,color-mix\\(in_oklab\\,var\\(--rim\\)_var\\(--button-filled-shade-dark\\)\\,transparent\\)\\)\\]{--rim-shade:light-dark(var(--rim),color-mix(in oklab,var(--rim) var(--button-filled-shade-dark),transparent))}}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_c_calc\\(h-16\\)\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) c calc(h - 16))}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_c_h\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) c h)}.\\[--rim\\:oklch\\(from_var\\(--fill\\)_calc\\(l\\*var\\(--button-filled-rim\\)\\)_calc\\(c\\*0\\.84\\)_h\\)\\]{--rim:oklch(from var(--fill) calc(l*var(--button-filled-rim)) calc(c * .84) h)}.\\[--shadow-overlay-color\\:var\\(--popover-shadow\\)\\]{--shadow-overlay-color:var(--popover-shadow)}.\\[--shadow-raised-color\\:var\\(--button-shadow\\)\\]{--shadow-raised-color:var(--button-shadow)}.\\[--shadow-raised-color\\:var\\(--checkbox-shadow\\)\\]{--shadow-raised-color:var(--checkbox-shadow)}.\\[--shadow-raised-color\\:var\\(--field-shadow\\)\\]{--shadow-raised-color:var(--field-shadow)}.\\[--shadow-raised-color\\:var\\(--keyboard-shadow\\)\\]{--shadow-raised-color:var(--keyboard-shadow)}.\\[--text-body\\:0\\.6875rem\\]{--text-body:.6875rem}.\\[--text-control\\:0\\.6875rem\\]{--text-control:.6875rem}.\\[--text-label\\:0\\.6875rem\\]{--text-label:.6875rem}.\\[--top-line-strength\\:var\\(--button-danger-top-line-dark-strength\\)\\]{--top-line-strength:var(--button-danger-top-line-dark-strength)}.\\[--top-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-top-line-dark\\)\\)_var\\(--top-line-strength\\,100\\%\\)\\,transparent\\)\\)\\]{--top-line:light-dark(transparent,var(--fill))}@supports (color:color-mix(in lab, red, red)){.\\[--top-line\\:light-dark\\(transparent\\,color-mix\\(in_oklab\\,color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-top-line-dark\\)\\)_var\\(--top-line-strength\\,100\\%\\)\\,transparent\\)\\)\\]{--top-line:light-dark(transparent,color-mix(in oklab,color-mix(in oklab,var(--fill),white var(--button-filled-top-line-dark)) var(--top-line-strength,100%),transparent))}}.\\[--tray\\:0px\\]{--tray:0px}.\\[--tray\\:var\\(--button-danger-tray\\,0px\\)\\]{--tray:var(--button-danger-tray,0px)}.\\[--tray\\:var\\(--button-primary-tray\\,0px\\)\\]{--tray:var(--button-primary-tray,0px)}.\\[--tray\\:var\\(--button-quiet-tray\\,0px\\)\\]{--tray:var(--button-quiet-tray,0px)}.\\[-webkit-tap-highlight-color\\:transparent\\]{-webkit-tap-highlight-color:transparent}.\\[transition\\:translate_var\\(--duration-slow\\)_var\\(--ease-spring\\)\\,width_var\\(--duration-slow\\)_var\\(--ease-spring\\)\\,background-color_200ms_var\\(--ease-standard\\)\\]{transition:translate var(--duration-slow) var(--ease-spring),width var(--duration-slow) var(--ease-spring),background-color .2s var(--ease-standard)}:is(.\\*\\:transition-\\[scale\\]>*){transition-property:scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}:is(.\\*\\:duration-fast>*){--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}:is(.\\*\\:ease-standard>*){--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.not-first\\:ms-\\[0\\.2em\\]:not(:first-child){margin-inline-start:.2em}.not-first\\:mt-1\\.5:not(:first-child){margin-top:calc(var(--spacing) * 1.5)}.not-first\\:border-t:not(:first-child){border-top-style:var(--tw-border-style);border-top-width:1px}.not-first\\:border-bleed\\/8:not(:first-child){border-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.not-first\\:border-bleed\\/8:not(:first-child){border-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.not-first\\:pt-1\\.5:not(:first-child){padding-top:calc(var(--spacing) * 1.5)}.not-data-disabled\\:shadow-raised:not([data-disabled]){--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.not-data-disabled\\:inset-shadow-well:not([data-disabled]),.group-not-data-disabled\\/choice\\:inset-shadow-well:is(:where(.group\\/choice):not([data-disabled]) *){--tw-inset-shadow:inset 0 1px 1px -.5px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 1px 3px -1px var(--tw-inset-shadow-color,var(--shadow-well-color)), inset 0 0 0 .5px var(--tw-inset-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-not-data-selected\\/choice\\:\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *){--edge:light-dark(var(--bleed),var(--dark-edge))}@supports (color:color-mix(in lab, red, red)){.group-not-data-selected\\/choice\\:\\[--edge\\:light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_12\\%\\,transparent\\)\\,var\\(--dark-edge\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *){--edge:light-dark(color-mix(in oklab,var(--bleed) 12%,transparent),var(--dark-edge))}}.group-not-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:light-dark(var(--bleed),var(--color-raised))}@supports (color:color-mix(in lab, red, red)){.group-not-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_16\\%\\,transparent\\)\\,var\\(--color-raised\\)\\)\\]:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:light-dark(color-mix(in oklab,var(--bleed) 16%,transparent),var(--color-raised))}}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:scale-75:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-scale-x:75%;--tw-scale-y:75%;--tw-scale-z:75%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:opacity-0:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){opacity:0}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:blur-\\[3px\\]:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-blur:blur(3px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:duration-100:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-duration:.1s;transition-duration:.1s}.group-not-data-selected\\/choice\\:group-not-data-indeterminate\\/choice\\:ease-exit:is(:where(.group\\/choice):not([data-selected]) *):is(:where(.group\\/choice):not([data-indeterminate]) *){--tw-ease:var(--ease-exit);transition-timing-function:var(--ease-exit)}@media (hover:hover){.group-hover\\/choice\\:group-not-data-disabled\\/choice\\:group-not-data-pressed\\/choice\\:w-4\\.5:is(:where(.group\\/choice):hover *):is(:where(.group\\/choice):not([data-disabled]) *):is(:where(.group\\/choice):not([data-pressed]) *){width:calc(var(--spacing) * 4.5)}}.group-has-focus-visible\\/choice\\:group-not-data-focused\\/choice\\:outline-2:is(:where(.group\\/choice):has(:focus-visible) *):is(:where(.group\\/choice):not([data-focused]) *){outline-style:var(--tw-outline-style);outline-width:2px}.group-data-disabled\\/choice\\:bg-\\[light-dark\\(var\\(--color-white\\)\\,color-mix\\(in_oklab\\,var\\(--color-knob\\)_50\\%\\,transparent\\)\\)\\]:is(:where(.group\\/choice)[data-disabled] *){background-color:light-dark(var(--color-white),var(--color-knob))}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/choice\\:bg-\\[light-dark\\(var\\(--color-white\\)\\,color-mix\\(in_oklab\\,var\\(--color-knob\\)_50\\%\\,transparent\\)\\)\\]:is(:where(.group\\/choice)[data-disabled] *){background-color:light-dark(var(--color-white),color-mix(in oklab,var(--color-knob) 50%,transparent))}}.group-data-disabled\\/choice\\:bg-bleed\\/12:is(:where(.group\\/choice)[data-disabled] *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/choice\\:bg-bleed\\/12:is(:where(.group\\/choice)[data-disabled] *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-disabled\\/choice\\:text-muted:is(:where(.group\\/choice)[data-disabled] *){color:var(--color-muted)}.group-data-disabled\\/choice\\:shadow-none:is(:where(.group\\/choice)[data-disabled] *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-disabled\\/field\\:text-muted:is(:where(.group\\/field)[data-disabled] *){color:var(--color-muted)}.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/4:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/4:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/12:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-disabled\\/field\\:not-in-data-readonly\\:bg-bleed\\/12:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-disabled\\/field\\:not-in-data-readonly\\:shadow-none:is(:where(.group\\/field)[data-disabled] *):not(:where([data-readonly]) *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-focus-visible\\/choice\\:outline-2:is(:where(.group\\/choice)[data-focus-visible] *){outline-style:var(--tw-outline-style);outline-width:2px}.group-data-hovered\\/choice\\:group-not-data-pressed\\/choice\\:w-4\\.5:is(:where(.group\\/choice)[data-hovered] *):is(:where(.group\\/choice):not([data-pressed]) *){width:calc(var(--spacing) * 4.5)}.group-data-invalid\\/choice\\:group-not-data-disabled\\/choice\\:text-danger:is(:where(.group\\/choice)[data-invalid] *):is(:where(.group\\/choice):not([data-disabled]) *){color:var(--color-danger)}.group-data-invalid\\/choice\\:group-not-data-disabled\\/choice\\:shadow-invalid:is(:where(.group\\/choice)[data-invalid] *):is(:where(.group\\/choice):not([data-disabled]) *){--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-invalid\\/field\\:outline-danger:is(:where(.group\\/field)[data-invalid] *){outline-color:var(--color-danger)}.group-data-invalid\\/field\\:not-data-disabled\\:shadow-invalid:is(:where(.group\\/field)[data-invalid] *):not([data-disabled]),.group-data-invalid\\/field\\:group-not-data-disabled\\/field\\:not-in-data-readonly\\:shadow-invalid:is(:where(.group\\/field)[data-invalid] *):is(:where(.group\\/field):not([data-disabled]) *):not(:where([data-readonly]) *){--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-pressed\\/choice\\:w-5:is(:where(.group\\/choice)[data-pressed] *){width:calc(var(--spacing) * 5)}.group-data-pressed\\/choice\\:scale-\\(--checkbox-press-scale\\):is(:where(.group\\/choice)[data-pressed] *){scale:var(--checkbox-press-scale)}.group-data-selected\\/choice\\:translate-x-\\[calc\\(1\\.5rem-100\\%\\)\\]:is(:where(.group\\/choice)[data-selected] *){--tw-translate-x:calc(1.5rem - 100%);translate:var(--tw-translate-x) var(--tw-translate-y)}.group-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\(--switch-on-fill\\,var\\(--color-tone-success\\)\\):is(:where(.group\\/choice)[data-selected] *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:var(--switch-on-fill,var(--color-tone-success))}.group-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\(--switch-on-handle\\,var\\(--color-white\\)\\):is(:where(.group\\/choice)[data-selected] *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:var(--switch-on-handle,var(--color-white))}.group-data-\\[disabled\\]\\/toggle\\:bg-bleed\\/12:is(:where(.group\\/toggle)[data-disabled] *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.group-data-\\[disabled\\]\\/toggle\\:bg-bleed\\/12:is(:where(.group\\/toggle)[data-disabled] *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.group-data-\\[disabled\\]\\/toggle\\:shadow-none:is(:where(.group\\/toggle)[data-disabled] *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-\\[placement\\=bottom\\]\\:rotate-180:is(:where(.group)[data-placement=bottom] *){rotate:180deg}.group-data-\\[placement\\=left\\]\\:-rotate-90:is(:where(.group)[data-placement=left] *){rotate:-90deg}.group-data-\\[placement\\=right\\]\\:rotate-90:is(:where(.group)[data-placement=right] *){rotate:90deg}.group-data-\\[selected\\]\\:font-\\(--option-selected-font-weight\\):is(:where(.group)[data-selected] *){--tw-font-weight:var(--option-selected-font-weight);font-weight:var(--option-selected-font-weight)}.group-data-\\[size\\=small\\]\\/toggle\\:px-2:is(:where(.group\\/toggle)[data-size=small] *){padding-inline:calc(var(--spacing) * 2)}.group-data-\\[size\\=small\\]\\/toggle\\:py-0\\.5:is(:where(.group\\/toggle)[data-size=small] *){padding-block:calc(var(--spacing) * .5)}.group-data-\\[width\\=fill\\]\\/toggle\\:flex-1:is(:where(.group\\/toggle)[data-width=fill] *){flex:1}.placeholder\\:text-\\(color\\:--field-placeholder\\,var\\(--color-muted\\)\\)::placeholder{color:var(--field-placeholder,var(--color-muted))}.before\\:pointer-events-none:before{content:var(--tw-content);pointer-events:none}.before\\:absolute:before{content:var(--tw-content);position:absolute}.before\\:inset-\\(--tray\\):before{content:var(--tw-content);inset:var(--tray)}.before\\:inset-px:before{content:var(--tw-content);inset:1px}.before\\:inset-y-1:before{content:var(--tw-content);inset-block:var(--spacing)}.before\\:left-\\[calc\\(var\\(--gap\\)\\/-2-0\\.5px\\)\\]:before{content:var(--tw-content);left:calc(var(--gap) / -2 - .5px)}.before\\:-z-1:before{content:var(--tw-content);z-index:calc(1 * -1)}.before\\:w-px:before{content:var(--tw-content);width:1px}.before\\:rounded-\\(--button-radius\\):before{content:var(--tw-content);border-radius:var(--button-radius)}.before\\:rounded-\\[calc\\(var\\(--button-radius\\)-1px\\)\\]:before{content:var(--tw-content);border-radius:calc(var(--button-radius) - 1px)}.before\\:rounded-\\[inherit\\]:before{content:var(--tw-content);border-radius:inherit}.before\\:rounded-full:before{content:var(--tw-content);border-radius:3.40282e38px}.before\\:bg-\\(--divider\\):before{content:var(--tw-content);background-color:var(--divider)}.before\\:bg-\\[light-dark\\(var\\(--color-raised\\)\\,var\\(--color-surface\\)\\)\\]:before{content:var(--tw-content);background-color:light-dark(var(--color-raised),var(--color-surface))}.before\\:bg-linear-to-b:before{content:var(--tw-content);--tw-gradient-position:to bottom}@supports (background-image:linear-gradient(in lab, red, red)){.before\\:bg-linear-to-b:before{--tw-gradient-position:to bottom in oklab}}.before\\:bg-linear-to-b:before{background-image:linear-gradient(var(--tw-gradient-stops))}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{--tw-gradient-from:color-mix(in oklab,var(--fill),white var(--button-filled-light))}}.before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-light\\)\\)\\]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:to-\\(color\\:--fill-bottom\\):before{content:var(--tw-content);--tw-gradient-to:var(--fill-bottom);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.before\\:opacity-0:before{content:var(--tw-content);opacity:0}.before\\:shadow-button-danger-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-danger-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-button-primary-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-primary-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:shadow-button-quiet-bevel:before{content:var(--tw-content);--tw-shadow:var(--button-quiet-bevel,inset 0 -1px 1px -.5px var(--highlight-bottom), inset 0 1px 1px -.5px var(--highlight), inset 0 1px 1px -.5px var(--bevel-line), inset 0 1px 3px -1.5px var(--bevel), inset 0 -1px 3px -1.5px var(--rim-shade), inset 0 1px 0 var(--top-line), inset 0 -1px 0 var(--bottom-line), inset 0 -2px 4px -2px var(--rim-deep));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.before\\:transition-\\[background-color\\,box-shadow\\]:before{content:var(--tw-content);transition-property:background-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:transition-opacity:before{content:var(--tw-content);transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:duration-fast:before{content:var(--tw-content);--tw-duration:var(--duration-fast);transition-duration:var(--duration-fast)}.before\\:ease-standard:before{content:var(--tw-content);--tw-ease:var(--ease-standard);transition-timing-function:var(--ease-standard)}.group-data-\\[divided\\]\\/toggle\\:not-first\\:before\\:opacity-100:is(:where(.group\\/toggle)[data-divided] *):not(:first-child):before{content:var(--tw-content);opacity:1}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:inset-x-3:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);inset-inline:calc(var(--spacing) * 3)}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:inset-y-auto:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);inset-block:auto}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:top-\\[calc\\(var\\(--gap\\)\\/-2-0\\.5px\\)\\]:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);top:calc(var(--gap) / -2 - .5px)}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:h-px:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);height:1px}.group-data-\\[orientation\\=vertical\\]\\/toggle\\:before\\:w-auto:is(:where(.group\\/toggle)[data-orientation=vertical] *):before{content:var(--tw-content);width:auto}.after\\:pointer-events-none:after{content:var(--tw-content);pointer-events:none}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:inset-0:after{content:var(--tw-content);inset:0}.after\\:z-1:after{content:var(--tw-content);z-index:1}.after\\:rounded-\\[inherit\\]:after{content:var(--tw-content);border-radius:inherit}.after\\:outline-offset-2:after{content:var(--tw-content);outline-offset:2px}.after\\:outline-ink:after{content:var(--tw-content);outline-color:var(--color-ink)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.first\\:pt-0:first-child{padding-top:0}.last\\:pb-0:last-child{padding-bottom:0}.focus-within\\:outline-2:focus-within,.focus\\:outline-2:focus,.focus-visible\\:not-data-focused\\:outline-2:focus-visible:not([data-focused]){outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:not-data-focused\\:before\\:opacity-0\\!:focus-visible:not([data-focused]):before{content:var(--tw-content);opacity:0!important}.focus-visible\\:not-data-focused\\:after\\:outline-2:focus-visible:not([data-focused]):after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}.active\\:cursor-grabbing:active{cursor:grabbing}@media (hover:hover){.hover\\:enabled\\:not-data-pending\\:bg-bleed\\/4:hover:enabled:not([data-pending]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:bg-bleed\\/4:hover:enabled:not([data-pending]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:bg-linear-to-r:hover:enabled:not([data-pending]){--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:bg-linear-to-r:hover:enabled:not([data-pending]){--tw-gradient-position:to right in oklab}}.hover\\:enabled\\:not-data-pending\\:bg-linear-to-r:hover:enabled:not([data-pending]){background-image:linear-gradient(var(--tw-gradient-stops))}.hover\\:enabled\\:not-data-pending\\:from-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:from-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:from-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:to-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:to-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:to-bleed\\/4:hover:enabled:not([data-pending]){--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:shadow-button-danger-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pending\\:shadow-button-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pending\\:shadow-button-primary-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pending\\:shadow-button-quiet-lifted:hover:enabled:not([data-pending]){--tw-shadow:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:enabled\\:not-data-pressed\\:bg-bleed\\/4:hover:enabled:not([data-pressed]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pressed\\:bg-bleed\\/4:hover:enabled:not([data-pressed]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\]:hover:enabled:not([data-selected]){background-color:light-dark(var(--bleed),var(--color-panel))}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\]:hover:enabled:not([data-selected]){background-color:light-dark(color-mix(in oklab,var(--bleed) 4%,transparent),var(--color-panel))}}.hover\\:enabled\\:not-data-selected\\:bg-bleed\\/4:hover:enabled:not([data-selected]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-selected\\:bg-bleed\\/4:hover:enabled:not([data-selected]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-selected\\:text-ink:hover:enabled:not([data-selected]){color:var(--color-ink)}.hover\\:enabled\\:before\\:opacity-0\\!:hover:enabled:before{content:var(--tw-content);opacity:0!important}.hover\\:enabled\\:not-data-pending\\:before\\:bg-linear-to-r:hover:enabled:not([data-pending]):before{content:var(--tw-content);--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:before\\:bg-linear-to-r:hover:enabled:not([data-pending]):before{--tw-gradient-position:to right in oklab}}.hover\\:enabled\\:not-data-pending\\:before\\:bg-linear-to-r:hover:enabled:not([data-pending]):before{background-image:linear-gradient(var(--tw-gradient-stops))}.hover\\:enabled\\:not-data-pending\\:before\\:from-bleed\\/4:hover:enabled:not([data-pending]):before{content:var(--tw-content);--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:before\\:from-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:before\\:from-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:before\\:to-bleed\\/4:hover:enabled:not([data-pending]):before{content:var(--tw-content);--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:before\\:to-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.hover\\:enabled\\:not-data-pending\\:before\\:to-bleed\\/4:hover:enabled:not([data-pending]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-from:color-mix(in oklab,var(--fill),white calc(var(--button-filled-hover-light) + var(--button-filled-light)))}}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{content:var(--tw-content);--tw-gradient-to:var(--fill)}@supports (color:color-mix(in lab, red, red)){.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-to:color-mix(in oklab,var(--fill),white var(--button-filled-hover-light))}}.hover\\:enabled\\:not-data-pending\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\]:hover:enabled:not([data-pending]):not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}}:where([data-readonly]) .in-data-readonly\\:bg-transparent{background-color:#0000}:where([data-readonly]) .in-data-readonly\\:shadow-\\[0_0_0_\\.5px_var\\(--edge\\)\\]{--tw-shadow:0 0 0 .5px var(--tw-shadow-color,var(--edge));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}:where([data-required]) .in-data-required\\:after\\:ms-0\\.5:after{content:var(--tw-content);margin-inline-start:calc(var(--spacing) * .5)}:where([data-required]) .in-data-required\\:after\\:text-muted:after{content:var(--tw-content);color:var(--color-muted)}:where([data-required]) .in-data-required\\:after\\:content-\\[\\'\\*\\'_\\/_\\'\\'\\]:after{--tw-content:\"*\" / \"\";content:var(--tw-content)}:where([data-show-focus]) .in-data-\\[show-focus\\]\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.data-disabled\\:bg-bleed\\/4[data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:bg-bleed\\/4[data-disabled]{background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-disabled\\:bg-bleed\\/8[data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:bg-bleed\\/8[data-disabled]{background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.data-disabled\\:bg-bleed\\/12[data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:bg-bleed\\/12[data-disabled]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-disabled\\:text-bleed\\/24[data-disabled]{color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:text-bleed\\/24[data-disabled]{color:color-mix(in oklab, var(--bleed) 24%, transparent)}}.data-disabled\\:text-muted[data-disabled]{color:var(--color-muted)}.data-disabled\\:shadow-none[data-disabled]{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/4[data-disabled]:not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/4[data-disabled]:not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/12[data-disabled]:not(:where([data-readonly]) *){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-disabled\\:not-in-data-readonly\\:bg-bleed\\/12[data-disabled]:not(:where([data-readonly]) *){background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-disabled\\:not-in-data-readonly\\:shadow-none[data-disabled]:not(:where([data-readonly]) *){--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-disabled\\:before\\:content-none[data-disabled]:before{content:var(--tw-content);--tw-content:none;content:none}.data-entering\\:animate-enter[data-entering]{animation:var(--animate-enter)}.data-exiting\\:animate-exit[data-exiting]{animation:var(--animate-exit)}.data-exiting\\:animate-fade-out[data-exiting]{animation:var(--animate-fade-out)}.data-focus-visible\\:outline-2[data-focus-visible]{outline-style:var(--tw-outline-style);outline-width:2px}.data-focus-visible\\:after\\:outline-2[data-focus-visible]:after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}.data-focus-within\\:outline-2[data-focus-within],.data-focused\\:outline-2[data-focused]{outline-style:var(--tw-outline-style);outline-width:2px}.data-focused\\:not-data-pressed\\:bg-bleed\\/8[data-focused]:not([data-pressed]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-focused\\:not-data-pressed\\:bg-bleed\\/8[data-focused]:not([data-pressed]){background-color:color-mix(in oklab, var(--bleed) 8%, transparent)}}.data-hovered\\:bg-bleed\\/4[data-hovered]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:bg-bleed\\/4[data-hovered]{background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:bg-linear-to-r[data-hovered]{--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.data-hovered\\:bg-linear-to-r[data-hovered]{--tw-gradient-position:to right in oklab}}.data-hovered\\:bg-linear-to-r[data-hovered]{background-image:linear-gradient(var(--tw-gradient-stops))}.data-hovered\\:from-bleed\\/4[data-hovered]{--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:from-bleed\\/4[data-hovered]{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:from-bleed\\/4[data-hovered]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:to-bleed\\/4[data-hovered]{--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:to-bleed\\/4[data-hovered]{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:to-bleed\\/4[data-hovered]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:shadow-button-danger-lifted[data-hovered]{--tw-shadow:var(--button-danger-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:shadow-button-lifted[data-hovered]{--tw-shadow:var(--button-secondary-shadow-lifted,inset 0 .5px 0 var(--toplight), inset 0 4px 6px -4px var(--glow), inset 0 -4px 6px -4px var(--shade), inset 0 0 0 .5px var(--sheen), 0 0 0 .5px var(--fine-edge,transparent), 0 0 0 1px var(--edge), 0 1px 1px -1px var(--shadow-raised-color), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:shadow-button-primary-lifted[data-hovered]{--tw-shadow:var(--button-primary-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:shadow-button-quiet-lifted[data-hovered]{--tw-shadow:var(--button-quiet-shadow-lifted,0 0 0 1px var(--edge), 0 1px 1px var(--contact), 0 1px 1px -1px var(--close), 0 1px 3px -1.5px var(--shadow-raised-color), 0 2px 4px -2px var(--shadow-raised-color), 0 3px 6px -3px var(--shadow-raised-color), 0 4px 8px -4px var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-hovered\\:not-data-pressed\\:bg-bleed\\/4[data-hovered]:not([data-pressed]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-pressed\\:bg-bleed\\/4[data-hovered]:not([data-pressed]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\][data-hovered]:not([data-selected]){background-color:light-dark(var(--bleed),var(--color-panel))}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-selected\\:bg-\\[light-dark\\(color-mix\\(in_oklab\\,var\\(--bleed\\)_4\\%\\,transparent\\)\\,var\\(--color-panel\\)\\)\\][data-hovered]:not([data-selected]){background-color:light-dark(color-mix(in oklab,var(--bleed) 4%,transparent),var(--color-panel))}}.data-hovered\\:not-data-selected\\:bg-bleed\\/4[data-hovered]:not([data-selected]){background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-selected\\:bg-bleed\\/4[data-hovered]:not([data-selected]){background-color:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:not-data-selected\\:text-ink[data-hovered]:not([data-selected]){color:var(--color-ink)}.data-hovered\\:before\\:bg-linear-to-r[data-hovered]:before{content:var(--tw-content);--tw-gradient-position:to right}@supports (background-image:linear-gradient(in lab, red, red)){.data-hovered\\:before\\:bg-linear-to-r[data-hovered]:before{--tw-gradient-position:to right in oklab}}.data-hovered\\:before\\:bg-linear-to-r[data-hovered]:before{background-image:linear-gradient(var(--tw-gradient-stops))}.data-hovered\\:before\\:from-bleed\\/4[data-hovered]:before{content:var(--tw-content);--tw-gradient-from:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:before\\:from-bleed\\/4[data-hovered]:before{--tw-gradient-from:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:before\\:from-bleed\\/4[data-hovered]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:before\\:to-bleed\\/4[data-hovered]:before{content:var(--tw-content);--tw-gradient-to:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:before\\:to-bleed\\/4[data-hovered]:before{--tw-gradient-to:color-mix(in oklab, var(--bleed) 4%, transparent)}}.data-hovered\\:before\\:to-bleed\\/4[data-hovered]:before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\][data-hovered]:not([data-pressed]):before{content:var(--tw-content);--tw-gradient-from:var(--fill)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-from:color-mix(in oklab,var(--fill),white calc(var(--button-filled-hover-light) + var(--button-filled-light)))}}.data-hovered\\:not-data-pressed\\:before\\:from-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_calc\\(var\\(--button-filled-hover-light\\)\\+var\\(--button-filled-light\\)\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-hovered\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\][data-hovered]:not([data-pressed]):before{content:var(--tw-content);--tw-gradient-to:var(--fill)}@supports (color:color-mix(in lab, red, red)){.data-hovered\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-to:color-mix(in oklab,var(--fill),white var(--button-filled-hover-light))}}.data-hovered\\:not-data-pressed\\:before\\:to-\\[color-mix\\(in_oklab\\,var\\(--fill\\)\\,white_var\\(--button-filled-hover-light\\)\\)\\][data-hovered]:not([data-pressed]):before{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-invalid\\:outline-danger[data-invalid]{outline-color:var(--color-danger)}.data-invalid\\:not-data-disabled\\:not-in-data-readonly\\:shadow-invalid[data-invalid]:not([data-disabled]):not(:where([data-readonly]) *){--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--color-danger));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-pressed\\:bg-bleed\\/12[data-pressed]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-pressed\\:bg-bleed\\/12[data-pressed]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-pressed\\:\\[--shadow-raised-color\\:transparent\\][data-pressed]{--shadow-raised-color:transparent}:is(.data-pressed\\:\\*\\:scale-\\(--button-press-scale\\)[data-pressed]>*){scale:var(--button-press-scale)}.data-pressed\\:before\\:from-\\(color\\:--fill\\)[data-pressed]:before{content:var(--tw-content);--tw-gradient-from:var(--fill);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-pressed\\:before\\:to-\\(color\\:--fill\\)[data-pressed]:before{content:var(--tw-content);--tw-gradient-to:var(--fill);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.data-pressed\\:before\\:shadow-none[data-pressed]:before{content:var(--tw-content);--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-selected\\:bg-\\(--chosen\\)[data-selected]{background-color:var(--chosen)}.data-selected\\:bg-\\(--chosen-tint\\)[data-selected]{background-color:var(--chosen-tint)}.data-selected\\:shadow-raised[data-selected]{--tw-shadow:inset 0 .5px 0 var(--tw-shadow-color,var(--toplight)), inset 0 4px 6px -4px var(--tw-shadow-color,var(--glow)), inset 0 -4px 6px -4px var(--tw-shadow-color,var(--shade)), inset 0 0 0 .5px var(--tw-shadow-color,var(--sheen)), 0 0 0 .5px var(--tw-shadow-color,var(--edge)), 0 1px 1px -1px var(--tw-shadow-color,var(--shadow-raised-color)), 0 1px 3px -1.5px var(--tw-shadow-color,var(--shadow-raised-color)), 0 2px 4px -2px var(--tw-shadow-color,var(--shadow-raised-color));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-selected\\:\\[--edge\\:var\\(--chosen-edge\\)\\][data-selected]{--edge:var(--chosen-edge)}.data-selected\\:not-data-disabled\\:text-\\(color\\:--toggle-button-group-raised-chosen-text\\,var\\(--color-on-chosen-tint\\)\\)[data-selected]:not([data-disabled]){color:var(--toggle-button-group-raised-chosen-text,var(--color-on-chosen-tint))}.data-selected\\:not-data-disabled\\:text-ink[data-selected]:not([data-disabled]){color:var(--color-ink)}.data-selected\\:data-disabled\\:bg-bleed\\/12[data-selected][data-disabled]{background-color:var(--bleed)}@supports (color:color-mix(in lab, red, red)){.data-selected\\:data-disabled\\:bg-bleed\\/12[data-selected][data-disabled]{background-color:color-mix(in oklab, var(--bleed) 12%, transparent)}}.data-selected\\:data-disabled\\:shadow-none[data-selected][data-disabled]{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-\\[focus-visible\\]\\:before\\:opacity-0\\![data-focus-visible]:before,.data-\\[hovered\\]\\:before\\:opacity-0\\![data-hovered]:before{content:var(--tw-content);opacity:0!important}.data-\\[placeholder\\]\\:text-\\(color\\:--field-placeholder\\,var\\(--color-muted\\)\\)[data-placeholder]{color:var(--field-placeholder,var(--color-muted))}.data-\\[pressed\\]\\:before\\:opacity-0\\![data-pressed]:before,.data-\\[selected\\]\\:before\\:opacity-0\\![data-selected]:before{content:var(--tw-content);opacity:0!important}.data-\\[show-focus\\]\\:outline-2[data-show-focus]{outline-style:var(--tw-outline-style);outline-width:2px}.data-\\[show-focus\\]\\:before\\:opacity-0\\![data-show-focus]:before{content:var(--tw-content);opacity:0!important}.data-\\[show-focus\\]\\:after\\:outline-2[data-show-focus]:after{content:var(--tw-content);outline-style:var(--tw-outline-style);outline-width:2px}@media (prefers-reduced-motion:reduce){.motion-reduce\\:w-full{width:100%}.motion-reduce\\:animate-pulse{animation:var(--animate-pulse)}.motion-reduce\\:bg-ink\\/32{background-color:var(--color-ink)}@supports (color:color-mix(in lab, red, red)){.motion-reduce\\:bg-ink\\/32{background-color:color-mix(in oklab, var(--color-ink) 32%, transparent)}}.motion-reduce\\:transition-none{transition-property:none}.motion-reduce\\:\\[animation-duration\\:3s\\]{animation-duration:3s}:is(.motion-reduce\\:\\*\\:transition-none>*){transition-property:none}.motion-reduce\\:before\\:transition-none:before{content:var(--tw-content);transition-property:none}.motion-reduce\\:data-entering\\:animate-fade-in[data-entering]{animation:var(--animate-fade-in)}.motion-reduce\\:data-exiting\\:animate-fade-out[data-exiting]{animation:var(--animate-fade-out)}}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x:calc(100% * -1);scale:var(--tw-scale-x) var(--tw-scale-y)}.rtl\\:group-data-selected\\/choice\\:translate-x-\\[calc\\(100\\%-1\\.5rem\\)\\]:where(:dir(rtl),[dir=rtl],[dir=rtl] *):is(:where(.group\\/choice)[data-selected] *){--tw-translate-x:calc(100% - 1.5rem);translate:var(--tw-translate-x) var(--tw-translate-y)}@media (forced-colors:active){.forced-colors\\:border{border-style:var(--tw-border-style);border-width:1px}.forced-colors\\:border-\\[ButtonBorder\\]{border-color:buttonborder}.forced-colors\\:border-\\[ButtonText\\]{border-color:buttontext}.forced-colors\\:bg-\\[ButtonText\\]{background-color:buttontext}.forced-colors\\:outline-\\[Highlight\\]{outline-color:highlight}.forced-colors\\:group-data-disabled\\/choice\\:border-\\[GrayText\\]:is(:where(.group\\/choice)[data-disabled] *){border-color:graytext}.forced-colors\\:group-data-disabled\\/choice\\:bg-\\[GrayText\\]:is(:where(.group\\/choice)[data-disabled] *){background-color:graytext}.forced-colors\\:group-data-disabled\\/choice\\:text-\\[GrayText\\]:is(:where(.group\\/choice)[data-disabled] *),.forced-colors\\:group-data-disabled\\/field\\:text-\\[GrayText\\]:is(:where(.group\\/field)[data-disabled] *){color:graytext}.forced-colors\\:group-data-invalid\\/choice\\:group-not-data-disabled\\/choice\\:border-\\[Mark\\]:is(:where(.group\\/choice)[data-invalid] *):is(:where(.group\\/choice):not([data-disabled]) *){border-color:mark}.forced-colors\\:group-data-invalid\\/field\\:outline-1:is(:where(.group\\/field)[data-invalid] *){outline-style:var(--tw-outline-style);outline-width:1px}.forced-colors\\:group-data-invalid\\/field\\:outline-\\[Mark\\]:is(:where(.group\\/field)[data-invalid] *){outline-color:mark}.forced-colors\\:group-data-selected\\/choice\\:bg-\\[Highlight\\]:is(:where(.group\\/choice)[data-selected] *){background-color:highlight}.forced-colors\\:group-data-selected\\/choice\\:group-not-data-disabled\\/choice\\:bg-\\[HighlightText\\]:is(:where(.group\\/choice)[data-selected] *):is(:where(.group\\/choice):not([data-disabled]) *){background-color:highlighttext}.forced-colors\\:after\\:outline-\\[Highlight\\]:after{content:var(--tw-content);outline-color:highlight}.forced-colors\\:data-disabled\\:border-\\[GrayText\\][data-disabled]{border-color:graytext}.forced-colors\\:data-disabled\\:text-\\[GrayText\\][data-disabled]{color:graytext}.forced-colors\\:data-focused\\:bg-\\[Highlight\\][data-focused]{background-color:highlight}.forced-colors\\:data-focused\\:text-\\[HighlightText\\][data-focused]{color:highlighttext}.forced-colors\\:data-invalid\\:outline-1[data-invalid]{outline-style:var(--tw-outline-style);outline-width:1px}.forced-colors\\:data-invalid\\:outline-\\[Mark\\][data-invalid]{outline-color:mark}.forced-colors\\:data-selected\\:bg-\\[Highlight\\][data-selected]{background-color:highlight}.forced-colors\\:data-selected\\:not-data-disabled\\:text-\\[HighlightText\\][data-selected]:not([data-disabled]){color:highlighttext}}.on-off-labels\\:flex:where([data-on-off-labels],[data-on-off-labels] *){display:flex}@media (prefers-contrast:more){.on-off-labels\\:flex{display:flex}}.\\[\\&_kbd\\]\\:ms-2 kbd{margin-inline-start:calc(var(--spacing) * 2)}.\\[\\&\\>kbd\\]\\:ms-auto>kbd{margin-inline-start:auto}.\\[\\&\\>kbd\\]\\:shrink-0>kbd{flex-shrink:0}.\\[\\&\\>span\\]\\:max-w-full>span{max-width:100%}.\\[\\&\\>span\\]\\:min-w-0>span{min-width:0}.\\[\\&\\>svg\\]\\:my-\\[calc\\(\\(1lh-1rem\\)\\/2\\)\\]>svg{margin-block:calc(.5lh - .5rem)}:focus-visible:not([data-focused])+.\\[\\:focus-visible\\:not\\(\\[data-focused\\]\\)\\+\\&\\]\\:before\\:opacity-0\\!:before,:hover:enabled+.\\[\\:hover\\:enabled\\+\\&\\]\\:before\\:opacity-0\\!:before{content:var(--tw-content);opacity:0!important}:where(.\\[\\:where\\(\\&\\)\\]\\:relative){position:relative}:where(.\\[\\:where\\(\\&\\)\\]\\:w-fit){width:fit-content}:where(.\\[\\:where\\(\\&\\)\\]\\:w-full){width:100%}:where(.\\[\\:where\\(\\&\\)\\]\\:shrink-0){flex-shrink:0}[data-focus-visible]+.\\[\\[data-focus-visible\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-hovered]+.\\[\\[data-hovered\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-pressed]+.\\[\\[data-pressed\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-selected]+.\\[\\[data-selected\\]\\+\\&\\]\\:before\\:opacity-0\\!:before,[data-show-focus]+.\\[\\[data-show-focus\\]\\+\\&\\]\\:before\\:opacity-0\\!:before{content:var(--tw-content);opacity:0!important}[data-show-focus]>.\\[\\[data-show-focus\\]\\>\\&\\]\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}}@keyframes drawer-backdrop{0%{opacity:0}to{opacity:1}}@keyframes drawer-scale-back{to{transform:translateZ(-120px)}}:host{--text-body:.6875rem;--text-control:.6875rem;--text-label:.6875rem;--button-small-text:.6875rem}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}@keyframes enter{0%{opacity:0;transform:translate(var(--enter-x,0), var(--enter-y,0)) scale(.97)}}@keyframes exit{to{opacity:0;transform:scale(.97)}}@keyframes fade-in{0%{opacity:0}}@keyframes fade-out{to{opacity:0}}@keyframes indeterminate{0%{translate:-100%}to{translate:250%}}", ue = /* @__PURE__ */ d(((e) => {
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
	function ee(e) {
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
	function N(e, r, i, a, o) {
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
				case d: return c = e._init, N(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), N(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += N(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += N(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return N(ee(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function te(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return N(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ne(e) {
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
	var P = typeof reportError == "function" ? reportError : function(e) {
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
	function re(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, P);
		} catch (e) {
			P(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function ie(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else re(ie.bind(null, e));
	}
	var ae = {
		map: te,
		forEach: function(e, t, n) {
			te(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return te(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return te(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ae, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = ie, e.cache = function(e) {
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
			_init: ne
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = re, e.unstable_useCacheRefresh = function() {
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
})), de = /* @__PURE__ */ d(((e, t) => {
	t.exports = ue();
}));
// ../icons/lib/attributes.js
function fe({ size: e = 16, label: t } = {}) {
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
var pe = {
	secondary: .6,
	tertiary: .2
};
function F(e = "monochrome", t = []) {
	if (e === "hierarchical") return {
		"--icon-secondary-opacity": pe.secondary,
		"--icon-tertiary-opacity": pe.tertiary,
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
var I = /* @__PURE__ */ p(de(), 1);
function me(e, t, n) {
	let r = (0, I.forwardRef)(function({ variant: e = "solid", size: r = 16, label: i, rendering: a, palette: o, style: s, ...c }, l) {
		let u = n[`${e}/${r}`];
		if (!u) throw Error(`No ${e} icon called ${t} drawn at ${r}px`);
		let d = F(a, o);
		return (0, I.createElement)("svg", {
			...fe({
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
// ../icons/lib/react/icons/arrow-down.js
var he = /*#__PURE__*/ me("ArrowDown", "arrow-down", {
	"line/16": {
		viewBox: "0 0 16 16",
		body: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8 14V2m-4 8 4 4 4-4\"/>"
	},
	"line/24": {
		viewBox: "0 0 24 24",
		body: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M12 22V2M6 16l6 6 6-6\"/>"
	},
	"solid/16": {
		viewBox: "0 0 16 16",
		body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M3.757 8.84 8 13.082l4.243-4.242a.5.5 0 0 1 .707 0l.353.353a.5.5 0 0 1 0 .707l-4.95 4.95a.5.5 0 0 1-.707 0L2.696 9.9a.5.5 0 0 1 0-.707l.354-.353a.5.5 0 0 1 .707 0\"/><rect width=\"1.5\" height=\"13\" x=\"7.25\" y=\"1\" rx=\".5\"/></g>"
	}
}), ge = /*#__PURE__*/ me("ArrowLeftAndRight", "arrow-left-and-right", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"12.4\" height=\"1.5\" x=\"1.8\" y=\"7.25\" rx=\".5\"/><path d=\"m1.318 7.646 2.828-2.828a.5.5 0 0 1 .707 0l.354.354a.5.5 0 0 1 0 .707L3.085 8l2.122 2.121a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0L1.318 8.354a.5.5 0 0 1 0-.708m13.364.708-2.828 2.828a.5.5 0 0 1-.707 0l-.354-.354a.5.5 0 0 1 0-.707L12.915 8l-2.122-2.121a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0l2.828 2.828a.5.5 0 0 1 0 .708\"/></g>"
} }), _e = /*#__PURE__*/ me("ArrowLeftArrowRight", "arrow-left-arrow-right", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><g transform=\"translate(4 6)\"><path d=\"M6.793 2.379 8.914 4.5 6.793 6.621a.5.5 0 0 0 0 .707l.353.354a.5.5 0 0 0 .708 0l2.828-2.828a.5.5 0 0 0 0-.708L7.854 1.318a.5.5 0 0 0-.708 0l-.353.354a.5.5 0 0 0 0 .707\"/><rect width=\"12\" height=\"1.5\" x=\"-2\" y=\"3.75\" rx=\".5\"/></g><g transform=\"translate(2 1)\"><path d=\"M3.207 2.379 1.086 4.5l2.121 2.121a.5.5 0 0 1 0 .707l-.353.354a.5.5 0 0 1-.708 0L-.682 4.854a.5.5 0 0 1 0-.708l2.828-2.828a.5.5 0 0 1 .708 0l.353.354a.5.5 0 0 1 0 .707\"/><rect width=\"12\" height=\"1.5\" y=\"3.75\" rx=\".5\"/></g></g>"
} }), ve = /*#__PURE__*/ me("ArrowUp", "arrow-up", {
	"line/16": {
		viewBox: "0 0 16 16",
		body: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8 2v12m4-8L8 2 4 6\"/>"
	},
	"line/24": {
		viewBox: "0 0 24 24",
		body: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M12 2v20m6-14-6-6-6 6\"/>"
	},
	"solid/16": {
		viewBox: "0 0 16 16",
		body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M12.243 7.159 8 2.916 3.757 7.16a.5.5 0 0 1-.707 0l-.353-.354a.5.5 0 0 1 0-.707l4.95-4.95a.5.5 0 0 1 .707 0l4.95 4.95a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0\"/><rect width=\"1.5\" height=\"13\" x=\"7.25\" y=\"2\" rx=\".5\"/></g>"
	}
}), ye = /*#__PURE__*/ me("ArrowUpAndDown", "arrow-up-and-down", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"1.5\" height=\"12.4\" x=\"7.25\" y=\"1.8\" rx=\".5\"/><path d=\"m8.354 1.318 2.828 2.828a.5.5 0 0 1 0 .707l-.354.354a.5.5 0 0 1-.707 0L8 3.085 5.879 5.207a.5.5 0 0 1-.707 0l-.354-.354a.5.5 0 0 1 0-.707l2.828-2.828a.5.5 0 0 1 .708 0m-.708 13.364-2.828-2.828a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0L8 12.915l2.121-2.122a.5.5 0 0 1 .707 0l.354.354a.5.5 0 0 1 0 .707l-2.828 2.828a.5.5 0 0 1-.708 0\"/></g>"
} }), be = /*#__PURE__*/ me("Cursorarrow", "cursorarrow", {
	"line/16": {
		viewBox: "0 0 16 16",
		body: "<path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m3.606 1.988 10.404 6.07-6.069.866-3.468 5.202z\" style=\"fill:var(--icon-fill, Canvas)\"/>"
	},
	"line/24": {
		viewBox: "0 0 24 24",
		body: "<path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m4 4 18 6-9 3-3 9z\" style=\"fill:var(--icon-fill, Canvas)\"/>"
	},
	"solid/16": {
		viewBox: "0 0 16 16",
		body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M5 2.076a.5.5 0 0 1 .857-.35l6.25 6.36a.75.75 0 0 1-.522 1.275l-2.011.034 1.558 3.806a.75.75 0 0 1-.41.978l-.463.19a.75.75 0 0 1-.978-.41l-1.558-3.807-1.457 1.385a.75.75 0 0 1-1.26-.443L5 10.993Z\"/>"
	}
}), xe = /*#__PURE__*/ me("Ellipsis", "ellipsis", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><circle cx=\"3\" cy=\"8\" r=\"1.5\"/><circle cx=\"8\" cy=\"8\" r=\"1.5\"/><circle cx=\"13\" cy=\"8\" r=\"1.5\"/></g>"
} }), Se = /*#__PURE__*/ me("Line3Horizontal", "line-3-horizontal", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<g fill=\"currentColor\" fill-rule=\"evenodd\"><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"3.25\" rx=\".5\"/><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"7.25\" rx=\".5\"/><rect width=\"12\" height=\"1.5\" x=\"2\" y=\"11.25\" rx=\".5\"/></g>"
} }), Ce = /*#__PURE__*/ me("Play", "play", {
	"line/16": {
		viewBox: "0 0 16 16",
		body: "<path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M3 2.741a1 1 0 0 1 1.504-.864l9.015 5.26a1 1 0 0 1 0 1.727l-9.015 5.259A1 1 0 0 1 3 13.259z\" style=\"fill:var(--icon-fill, Canvas)\"/>"
	},
	"line/24": {
		viewBox: "0 0 24 24",
		body: "<path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5 3.7a1 1 0 0 1 1.486-.875l14.94 8.3a1 1 0 0 1 0 1.75l-14.94 8.3A1 1 0 0 1 5 20.3z\" style=\"fill:var(--icon-fill, Canvas)\"/>"
	},
	"solid/16": {
		viewBox: "0 0 16 16",
		body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M5 3.902v8.196a.5.5 0 0 0 .765.424l6.557-4.098a.5.5 0 0 0 0-.848L5.765 3.478A.5.5 0 0 0 5 3.902\"/>"
	}
}), we = /*#__PURE__*/ me("RectangleSplit3x1", "rectangle-split-3x1", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2.5 3H5v10H2.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m3.75 0h3.5v10h-3.5zM11 3h2.5a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H11z\"/>"
} }), Te = /*#__PURE__*/ me("Ruler", "ruler", { "solid/16": {
	viewBox: "0 0 16 16",
	body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2 4.5h12a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1M2.75 6h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3A.25.25 0 0 1 2.75 6m2.5 0h.5a.25.25 0 0 1 .25.25V7.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 5 7.5V6.25A.25.25 0 0 1 5.25 6m2.5 0h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3A.25.25 0 0 1 7.75 6m2.5 0h.5a.25.25 0 0 1 .25.25V7.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 10 7.5V6.25a.25.25 0 0 1 .25-.25m2.5 0h.5a.25.25 0 0 1 .25.25v3a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-3a.25.25 0 0 1 .25-.25\"/>"
} }), Ee = /*#__PURE__*/ me("Xmark", "xmark", {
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
}), De = /* @__PURE__ */ d(((e) => {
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
})), Oe = /* @__PURE__ */ d(((e, t) => {
	t.exports = De();
}));
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/chain.mjs
function ke(...e) {
	return (...t) => {
		for (let n of e) typeof n == "function" && n(...t);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var L = typeof document < "u" ? I.useLayoutEffect : () => {}, Ae = {
	prefix: String(Math.round(Math.random() * 1e10)),
	current: 0
}, je = /*#__PURE__*/ I.createContext(Ae), Me = /*#__PURE__*/ I.createContext(!1);
typeof window < "u" && window.document && window.document.createElement;
var Ne = /* @__PURE__ */ new WeakMap();
function Pe(e = !1) {
	let t = (0, I.useContext)(je), n = (0, I.useRef)(null);
	if (n.current === null && !e) {
		let e = I.default.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner?.current;
		if (e) {
			let n = Ne.get(e);
			n == null ? Ne.set(e, {
				id: t.current,
				state: e.memoizedState
			}) : e.memoizedState !== n.state && (t.current = n.id, Ne.delete(e));
		}
		n.current = ++t.current;
	}
	return n.current;
}
function Fe(e) {
	let t = (0, I.useContext)(je), n = Pe(!!e), r = `react-aria${t.prefix}`;
	return e || `${r}-${n}`;
}
function Ie(e) {
	let t = I.useId(), [n] = (0, I.useState)(Ve()), r = n ? "react-aria" : `react-aria${Ae.prefix}`;
	return e || `${r}-${t}`;
}
var Le = typeof I.useId == "function" ? Ie : Fe;
function Re() {
	return !1;
}
function ze() {
	return !0;
}
function Be(e) {
	return () => {};
}
function Ve() {
	return typeof I.useSyncExternalStore == "function" ? I.useSyncExternalStore(Be, Re, ze) : (0, I.useContext)(Me);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useValueEffect.mjs
function He(e) {
	let [t, n] = (0, I.useState)(e), r = (0, I.useRef)(t), i = (0, I.useRef)(null), a = (0, I.useRef)(() => {
		if (!i.current) return;
		let e = i.current.next();
		e.done ? i.current = null : r.current === e.value ? a.current() : n(e.value);
	});
	return L(() => {
		r.current = t, i.current && a.current();
	}), [t, (0, I.useCallback)((e) => {
		i.current = e(r.current), a.current();
	}, [a])];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useId.mjs
var Ue = !!(typeof window < "u" && window.document && window.document.createElement), We = /* @__PURE__ */ new Map(), Ge;
typeof FinalizationRegistry < "u" && (Ge = new FinalizationRegistry((e) => {
	We.delete(e);
}));
var Ke = /* @__PURE__ */ new WeakMap();
function qe(e) {
	let [t, n] = (0, I.useState)(e), r = (0, I.useRef)(null), i = Le(t), a = (0, I.useRef)(null), o = Ke.get(a);
	if (Ge && o !== i && (o != null && Ge.unregister(a), Ge.register(a, i, a), Ke.set(a, i)), Ue) {
		let e = We.get(i);
		e && !e.includes(r) ? e.push(r) : We.set(i, [r]);
	}
	return L(() => {
		let e = i;
		return () => {
			Ge && (Ge.unregister(a), Ke.delete(a)), We.delete(e);
		};
	}, [i]), (0, I.useEffect)(() => {
		let e = r.current;
		return e && n(e), () => {
			e && (r.current = null);
		};
	}), i;
}
function Je(e, t) {
	if (e === t) return e;
	let n = We.get(e);
	if (n) return n.forEach((e) => e.current = t), t;
	let r = We.get(t);
	return r ? (r.forEach((t) => t.current = e), e) : t;
}
function Ye(e = []) {
	let t = qe(), [n, r] = He(t), i = (0, I.useCallback)(() => {
		r(function* () {
			yield t, yield document.getElementById(t) ? t : void 0;
		});
	}, [t, r]);
	return L(i, [
		t,
		i,
		...e
	]), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/mergeRefs.mjs
function Xe(...e) {
	return e.length === 1 && e[0] ? e[0] : (t) => {
		let n = !1, r = e.map((e) => {
			let r = Ze(e, t);
			return n ||= typeof r == "function", r;
		});
		if (n) return () => {
			r.forEach((t, n) => {
				typeof t == "function" ? t() : Ze(e[n], null);
			});
		};
	};
}
function Ze(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
// ../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Qe(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Qe(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function $e() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Qe(e)) && (r && (r += " "), r += t);
	return r;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/mergeProps.mjs
function R(...e) {
	let t = { ...e[0] };
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		for (let e in r) {
			let n = t[e], i = r[e];
			typeof n == "function" && typeof i == "function" && e[0] === "o" && e[1] === "n" && e.charCodeAt(2) >= 65 && e.charCodeAt(2) <= 90 ? t[e] = ke(n, i) : (e === "className" || e === "UNSAFE_className") && typeof n == "string" && typeof i == "string" ? t[e] = $e(n, i) : e === "id" && n && i ? t.id = Je(n, i) : e === "ref" && n && i ? t.ref = Xe(n, i) : t[e] = i === void 0 ? n : i;
		}
	}
	return t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useObjectRef.mjs
function et(e) {
	let t = (0, I.useRef)(null), n = (0, I.useRef)(void 0), r = (0, I.useCallback)((t) => {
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
	return (0, I.useMemo)(() => ({
		get current() {
			return t.current;
		},
		set current(e) {
			t.current = e, n.current &&= (n.current(), void 0), e != null && (n.current = r(e));
		}
	}), [r]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/utils.mjs
var tt = Symbol("default");
function nt({ values: e, children: t }) {
	for (let [n, r] of e) t = /*#__PURE__*/ I.createElement(n.Provider, { value: r }, t);
	return t;
}
function z(e) {
	let { className: t, style: n, children: r, defaultClassName: i, defaultChildren: a, defaultStyle: o, values: s, render: c } = e;
	return (0, I.useMemo)(() => {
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
function rt(e, t) {
	return (n) => t(typeof e == "function" ? e(n) : e, n);
}
function it(e, t) {
	let n = (0, I.useContext)(e);
	if (t === null) return null;
	if (n && typeof n == "object" && "slots" in n && n.slots) {
		let e = t || tt;
		if (!n.slots[e]) {
			let e = new Intl.ListFormat().format(Object.keys(n.slots).map((e) => `"${e}"`)), r = t ? `Invalid slot "${t}".` : "A slot prop is required.";
			throw Error(`${r} Valid slot names are ${e}.`);
		}
		return n.slots[e];
	}
	return n;
}
function at(e, t, n) {
	let { ref: r, ...i } = it(n, e.slot) || {}, a = et((0, I.useMemo)(() => Xe(t, r), [t, r])), o = R(i, e);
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
function ot(e = !0) {
	let [t, n] = (0, I.useState)(e), r = (0, I.useRef)(!1), i = (0, I.useCallback)((e) => {
		r.current = !0, n(!!e);
	}, []);
	return L(() => {
		r.current || n(!1);
	}, []), [i, t];
}
function st(e) {
	let t = /^(data-.*)$/, n = {};
	for (let r in e) t.test(r) || (n[r] = e[r]);
	return n;
}
function ct(e, t, n) {
	let { render: r, ...i } = t, a = (0, I.useRef)(null), o = (0, I.useMemo)(() => Xe(n, a), [n, a]);
	L(() => {}, [e, r]);
	let s = {
		...i,
		ref: o
	};
	return r ? r(s, void 0) : /*#__PURE__*/ I.createElement(e, s);
}
var lt = {}, ut = new Proxy({}, { get(e, t) {
	if (typeof t != "string") return;
	let n = lt[t];
	return n || (n = /*#__PURE__*/ (0, I.forwardRef)(ct.bind(null, t)), lt[t] = n), n;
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
var dt = /*#__PURE__*/ (0, I.createContext)(!1);
function ft(e) {
	if ((0, I.useContext)(dt)) return /*#__PURE__*/ I.createElement(I.Fragment, null, e.children);
	let t = /*#__PURE__*/ I.createElement(dt.Provider, { value: !0 }, e.children);
	return /*#__PURE__*/ I.createElement("template", null, t);
}
function pt(e) {
	let t = (t, n) => (0, I.useContext)(dt) ? null : e(t, n);
	return t.displayName = e.displayName || e.name, (0, I.forwardRef)(t);
}
function mt() {
	return (0, I.useContext)(dt);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Label.mjs
var ht = /*#__PURE__*/ (0, I.createContext)({}), gt = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, ht);
	let { elementType: n = "label", ...r } = e, i = ut[n];
	return /*#__PURE__*/ I.createElement(i, {
		className: "react-aria-Label",
		...r,
		ref: t
	});
}), _t = /* @__PURE__ */ new Set(["id"]), vt = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-details"
]), yt = /* @__PURE__ */ new Set([
	"href",
	"hrefLang",
	"target",
	"rel",
	"download",
	"ping",
	"referrerPolicy"
]), bt = /* @__PURE__ */ new Set([
	"dir",
	"lang",
	"hidden",
	"inert",
	"translate",
	"suppressHydrationWarning"
]), xt = /* @__PURE__ */ new Set(/* @__PURE__ */ "onClick.onAuxClick.onContextMenu.onDoubleClick.onMouseDown.onMouseEnter.onMouseLeave.onMouseMove.onMouseOut.onMouseOver.onMouseUp.onTouchCancel.onTouchEnd.onTouchMove.onTouchStart.onPointerDown.onPointerMove.onPointerUp.onPointerCancel.onPointerEnter.onPointerLeave.onPointerOver.onPointerOut.onGotPointerCapture.onLostPointerCapture.onScroll.onWheel.onAnimationStart.onAnimationEnd.onAnimationIteration.onTransitionCancel.onTransitionEnd.onTransitionRun.onTransitionStart".split(".")), St = /^(data-.*)$/;
function B(e, t = {}) {
	let { labelable: n, isLink: r, global: i, events: a = i, propNames: o } = t, s = {};
	for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (_t.has(t) || n && vt.has(t) || r && yt.has(t) || i && bt.has(t) || a && (xt.has(t) || t.endsWith("Capture") && xt.has(t.slice(0, -7))) || o?.has(t) || St.test(t)) && (s[t] = e[t]);
	return s;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLabels.mjs
function Ct(e, t) {
	let { id: n, "aria-label": r, "aria-labelledby": i } = e;
	return n = qe(n), i && r ? i = [.../* @__PURE__ */ new Set([n, ...i.trim().split(/\s+/)])].join(" ") : i &&= i.trim().split(/\s+/).join(" "), !r && !i && t && (r = t), {
		id: n,
		"aria-label": r,
		"aria-labelledby": i
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/label/useLabel.mjs
function wt(e) {
	let { id: t, label: n, "aria-labelledby": r, "aria-label": i, labelElementType: a = "label" } = e;
	t = qe(t);
	let o = qe(), s = {};
	n && (r = r ? `${o} ${r}` : o, s = {
		id: o,
		htmlFor: a === "label" ? t : void 0
	});
	let c = Ct({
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
var Tt = /* @__PURE__ */ new Set([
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
]), Et = /* @__PURE__ */ new Set([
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
function Dt(e) {
	if (Intl.Locale) {
		let t = new Intl.Locale(e).maximize(), n = typeof t.getTextInfo == "function" ? t.getTextInfo() : t.textInfo;
		if (n) return n.direction === "rtl";
		if (t.script) return Tt.has(t.script);
	}
	let t = e.split("-")[0];
	return Et.has(t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useDefaultLocale.mjs
var Ot = Symbol.for("react-aria.i18n.locale");
function kt() {
	let e = typeof window < "u" && window[Ot] || typeof navigator < "u" && (navigator.language || navigator.userLanguage) || "en-US";
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = "en-US";
	}
	return {
		locale: e,
		direction: Dt(e) ? "rtl" : "ltr"
	};
}
var At = kt(), jt = /* @__PURE__ */ new Set();
function Mt() {
	At = kt();
	for (let e of jt) e(At);
}
function Nt() {
	let e = Ve(), [t, n] = (0, I.useState)(At);
	return (0, I.useEffect)(() => (jt.size === 0 && window.addEventListener("languagechange", Mt), jt.add(n), () => {
		jt.delete(n), jt.size === 0 && window.removeEventListener("languagechange", Mt);
	}), []), e ? {
		locale: typeof window < "u" && window[Ot] || "en-US",
		direction: "ltr"
	} : t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/I18nProvider.mjs
var Pt = /*#__PURE__*/ I.createContext(null);
function Ft() {
	let e = Nt();
	return (0, I.useContext)(Pt) || e;
}
// ../../node_modules/.pnpm/@internationalized+number@3.6.9/node_modules/@internationalized/number/dist/private/NumberFormatter.mjs
var It = /* @__PURE__ */ new Map(), Lt = !1;
try {
	Lt = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var Rt = class {
	constructor(e, t = {}) {
		this.numberFormatter = zt(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		return t = !Lt && this.options.signDisplay != null ? Bt(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), t;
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
		return !Lt && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), e;
	}
};
function zt(e, t = {}) {
	let { numberingSystem: n } = t;
	n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`);
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (It.has(r)) return It.get(r);
	let i = new Intl.NumberFormat(e, t);
	return It.set(r, i), i;
}
function Bt(e, t, n) {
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
var Vt = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), Ht = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], Ut = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return Gt(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return Gt(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return Gt(this.locale, this.options, e).options.numberingSystem;
	}
}, Wt = /* @__PURE__ */ new Map();
function Gt(e, t, n) {
	let r = Kt(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of Ht) if (i !== r.options.numberingSystem) {
			let r = Kt(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function Kt(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = Wt.get(n);
	return r || (r = new qt(e, t), Wt.set(n, r)), r;
}
var qt = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = Xt(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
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
			return new Ut(this.locale, e).parse(new Rt(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && Vt.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = Zt(e, ",", this.symbols.decimal), e = Zt(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = Zt(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = Zt(e, "'", this.symbols.group)), this.symbols.group === "'" && e.includes("’") && t && (e = Zt(e, "’", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = Zt(e, " ", this.symbols.group), e = Zt(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -Infinity, n = Infinity) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = Zt(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, Jt = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), Yt = [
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
function Xt(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = Yt.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: Yt[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !Jt.has(e.type)).map((e) => Qt(e.value)), m = s.flatMap((e) => e.filter((e) => !Jt.has(e.type)).map((e) => Qt(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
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
function Zt(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function Qt(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useNumberFormatter.mjs
function $t(e = {}) {
	let { locale: t } = Ft();
	return (0, I.useMemo)(() => new Rt(t, e), [t, e]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/number.mjs
function en(e, t = -Infinity, n = Infinity) {
	return Math.min(Math.max(e, t), n);
}
function tn(e, t) {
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
function nn(e, t, n, r) {
	t = Number(t), n = Number(n);
	let i = (e - (isNaN(t) ? 0 : t)) % r, a = tn(Math.abs(i) * 2 >= r ? e + Math.sign(i) * (r - Math.abs(i)) : e - i, r);
	return isNaN(t) ? !isNaN(n) && a > n && (a = Math.floor(tn(n / r, r)) * r) : a < t ? a = t : !isNaN(n) && a > n && (a = t + Math.floor(tn((n - t) / r, r)) * r), a = tn(a, r), a;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/progress/useProgressBar.mjs
function rn(e) {
	let { value: t = 0, minValue: n = 0, maxValue: r = 100, valueLabel: i, isIndeterminate: a, formatOptions: o = { style: "percent" } } = e, s = B(e, { labelable: !0 }), { labelProps: c, fieldProps: l } = wt({
		...e,
		labelElementType: "span"
	});
	t = en(t, n, r);
	let u = r - n, d = u === 0 ? 0 : (t - n) / u, f = $t(o);
	if (!a && !i) {
		let e = o.style === "percent" ? d : t;
		i = f.format(e);
	}
	return {
		progressBarProps: R(s, {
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
var an = /*#__PURE__*/ (0, I.createContext)(null), on = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, an);
	let { value: n = 0, minValue: r = 0, maxValue: i = 100, isIndeterminate: a = !1 } = e;
	n = en(n, r, i);
	let [o, s] = ot(!e["aria-label"] && !e["aria-labelledby"]), { progressBarProps: c, labelProps: l } = rn({
		...e,
		label: s
	}), u = i - r, d;
	a || (d = u === 0 ? 0 : (n - r) / u * 100);
	let f = z({
		...e,
		defaultClassName: "react-aria-ProgressBar",
		values: {
			percentage: d,
			valueText: c["aria-valuetext"],
			isIndeterminate: a
		}
	}), p = B(e, { global: !0 });
	return /*#__PURE__*/ I.createElement(ut.div, {
		...R(p, f, c),
		ref: t,
		slot: e.slot || void 0
	}, /*#__PURE__*/ I.createElement(ht.Provider, { value: {
		...l,
		ref: o,
		elementType: "span"
	} }, f.children));
}), sn = 7e3, cn = null;
function ln(e, t = "assertive", n = sn) {
	cn ? cn.announce(e, t, n) : (cn = new dn(), (typeof IS_REACT_ACT_ENVIRONMENT == "boolean" ? IS_REACT_ACT_ENVIRONMENT : typeof jest < "u") ? cn.announce(e, t, n) : setTimeout(() => {
		cn?.isAttached() && cn?.announce(e, t, n);
	}, 100));
}
function un(e) {
	cn && cn.clear(e);
}
var dn = class {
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
	announce(e, t = "assertive", n = sn) {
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
function fn(e) {
	e.focus({ preventScroll: !0 });
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/domHelpers.mjs
var V = (e) => hn(e) ? e.document : gn(e) ? e : e?.ownerDocument ?? (typeof document < "u" ? document : void 0), pn = (e) => V(e)?.defaultView ?? (typeof window < "u" ? window : void 0);
function mn(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function hn(e) {
	return typeof e == "object" && !!e && "window" in e && e.window === e;
}
function gn(e) {
	return mn(e) && e.nodeType === 9;
}
function _n(e) {
	return mn(e) && e.nodeType === 11 && "host" in e;
}
function vn(e, t, n, r) {
	if (n == null || e == null) return () => {};
	let i = Array.isArray(e) ? e : [e];
	for (let e of i) e.addEventListener(t, n, r);
	return () => {
		for (let e of i) e.removeEventListener(t, n, r);
	};
}
function yn(e, t, n, r) {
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
var bn = !1;
function xn() {
	bn = !0;
}
function Sn() {
	return bn;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function H(e, t) {
	if (!Sn()) return t && e ? e.contains(t) : !1;
	if (!e || !t) return !1;
	let n = t;
	for (; n != null;) {
		if (n === e) return !0;
		n = typeof n.assignedElements != "function" && n.assignedSlot?.parentNode ? n.assignedSlot.parentNode : _n(n) ? n.host : n.parentNode;
	}
	return !1;
}
var U = (e = document) => {
	if (!Sn()) return e.activeElement;
	let t = e.activeElement;
	for (; t && "shadowRoot" in t && t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
};
function W(e) {
	if (Sn() && e.target instanceof Element && e.target.shadowRoot) {
		if ("composedPath" in e) return e.composedPath()[0] ?? null;
		if ("composedPath" in e.nativeEvent) return e.nativeEvent.composedPath()[0] ?? null;
	}
	return e.target;
}
function Cn(e, t) {
	if (t === null) return [];
	t ??= pn(e);
	let n = [t];
	if (!Sn() || !e || e === t) return n;
	let r = "getRootNode" in t ? t.getRootNode() : null, i = e.getRootNode() ?? null;
	for (; _n(i) && i !== r;) n.push(i), i = i.host.getRootNode();
	return n;
}
function wn(e) {
	if (!e) return !1;
	let t = e.getRootNode(), n = pn(e);
	if (!(t instanceof n.Document || t instanceof n.ShadowRoot)) return !1;
	let r = t.activeElement;
	return r != null && e.contains(r);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isElementVisible.mjs
var Tn = typeof Element < "u" && "checkVisibility" in Element.prototype;
function En(e) {
	let t = pn(e);
	if (!(e instanceof t.HTMLElement) && !(e instanceof t.SVGElement)) return !1;
	let { display: n, visibility: r } = e.style, i = n !== "none" && r !== "hidden" && r !== "collapse";
	if (i) {
		let { getComputedStyle: t } = pn(e), { display: n, visibility: r } = t(e);
		i = n !== "none" && r !== "hidden" && r !== "collapse";
	}
	return i;
}
function Dn(e, t) {
	return !e.hasAttribute("hidden") && !e.hasAttribute("data-react-aria-prevent-focus") && (e.nodeName === "DETAILS" && t && t.nodeName !== "SUMMARY" ? e.hasAttribute("open") : !0);
}
function On(e, t) {
	return Tn ? e.checkVisibility({ visibilityProperty: !0 }) && !e.closest("[data-react-aria-prevent-focus]") : e.nodeName !== "#comment" && En(e) && Dn(e, t) && (!e.parentElement || On(e.parentElement, e));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isFocusable.mjs
var kn = [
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
], An = kn.join(":not([hidden]),") + ",[tabindex]:not([disabled]):not([hidden])";
kn.push("[tabindex]:not([tabindex=\"-1\"]):not([disabled])");
var jn = kn.join(":not([hidden]):not([tabindex=\"-1\"]),");
function Mn(e, t) {
	return e.matches(An) && !Pn(e) && (t?.skipVisibilityCheck || On(e));
}
function Nn(e) {
	return e.matches(jn) && On(e) && !Pn(e);
}
function Pn(e) {
	let t = e;
	for (; t != null;) {
		if (t instanceof pn(t).HTMLElement && t.inert) return !0;
		t = t.parentElement;
	}
	return !1;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/utils.mjs
function Fn(e) {
	let t = e;
	return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t;
}
function In(e, t) {
	Object.defineProperty(e, "target", { value: t }), Object.defineProperty(e, "currentTarget", { value: t });
}
function Ln(e) {
	let t = (0, I.useRef)({
		isFocused: !1,
		observer: null
	});
	return L(() => {
		let e = t.current;
		return () => {
			e.observer &&= (e.observer.disconnect(), null);
		};
	}, []), (0, I.useCallback)((n) => {
		let r = W(n);
		if (r instanceof HTMLButtonElement || r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement || r instanceof HTMLSelectElement) {
			t.current.isFocused = !0;
			let n = r;
			n.addEventListener("focusout", (r) => {
				if (t.current.isFocused = !1, n.disabled) {
					let t = Fn(r);
					e?.(t);
				}
				t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
			}, { once: !0 }), t.current.observer = new MutationObserver(() => {
				if (t.current.isFocused && n.disabled) {
					t.current.observer?.disconnect();
					let e = n === U() ? null : U();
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
var Rn = !1;
function zn(e) {
	for (; e && !Mn(e, { skipVisibilityCheck: !0 });) e = e.parentElement;
	let t = U(pn(e).document);
	if (!t || t === e) return;
	let n = e?.getRootNode(), r = n != null && _n(n) ? n : pn(e), i = (t) => t === e || mn(t) && H(e, t), a = (e) => e === t || t != null && mn(e) && H(t, e);
	Rn = !0;
	let o = !1, s = (e) => {
		(a(W(e)) || o) && e.stopImmediatePropagation();
	}, c = (n) => {
		(a(W(n)) || o) && (n.stopImmediatePropagation(), !e && !o && (o = !0, fn(t), d()));
	}, l = (e) => {
		(i(W(e)) || o) && e.stopImmediatePropagation();
	}, u = (e) => {
		(i(W(e)) || o) && (e.stopImmediatePropagation(), o || (o = !0, fn(t), d()));
	};
	r.addEventListener("blur", s, !0), r.addEventListener("focusout", c, !0), r.addEventListener("focusin", u, !0), r.addEventListener("focus", l, !0);
	let d = () => {
		cancelAnimationFrame(f), r.removeEventListener("blur", s, !0), r.removeEventListener("focusout", c, !0), r.removeEventListener("focusin", u, !0), r.removeEventListener("focus", l, !0), Rn = !1, o = !1;
	}, f = requestAnimationFrame(d);
	return d;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/platform.mjs
function Bn(e) {
	if (typeof window > "u" || window.navigator == null) return !1;
	let t = window.navigator.userAgentData?.brands;
	return Array.isArray(t) && t.some((t) => e.test(t.brand)) || e.test(window.navigator.userAgent);
}
function Vn(e) {
	return typeof window < "u" && window.navigator != null && e.test(window.navigator.userAgentData?.platform || window.navigator.platform);
}
function Hn(e) {
	let t = null;
	return () => (t ??= e(), t);
}
var Un = Hn(function() {
	return Vn(/^Mac/i);
}), Wn = Hn(function() {
	return Vn(/^iPhone/i);
}), Gn = Hn(function() {
	return Vn(/^iPad/i) || Un() && navigator.maxTouchPoints > 1;
}), Kn = Hn(function() {
	return Wn() || Gn();
}), qn = Hn(function() {
	return Un() || Kn();
}), Jn = Hn(function() {
	return Bn(/AppleWebKit/i) && (Kn() || !Yn());
}), Yn = Hn(function() {
	return Bn(/Chrome|CriOS|CrMo/i);
}), Xn = Hn(function() {
	return Bn(/Android/i);
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function Zn(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : Xn() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Qn(e) {
	return !Xn() && e.width === 0 && e.height === 0 || Xn() && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/openLink.mjs
var $n = /*#__PURE__*/ (0, I.createContext)({
	isNative: !0,
	open: ir,
	useHref: (e) => e
});
function er() {
	return (0, I.useContext)($n);
}
function tr(e, t) {
	let n = e.getAttribute("target");
	return (!n || n === "_self") && e.origin === location.origin && !e.hasAttribute("download") && !t.metaKey && !t.ctrlKey && !t.altKey && !t.shiftKey;
}
function nr(e, t, n = !0) {
	let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t, s = Jn() && Un() && !Gn() ? new KeyboardEvent("keydown", {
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
	nr.isOpening = n, fn(e), e.dispatchEvent(s), nr.isOpening = !1;
}
nr.isOpening = !1;
function rr(e, t) {
	if (e instanceof HTMLAnchorElement) t(e);
	else if (e.hasAttribute("data-href")) {
		let n = document.createElement("a");
		n.href = e.getAttribute("data-href"), e.hasAttribute("data-target") && (n.target = e.getAttribute("data-target")), e.hasAttribute("data-rel") && (n.rel = e.getAttribute("data-rel")), e.hasAttribute("data-download") && (n.download = e.getAttribute("data-download")), e.hasAttribute("data-ping") && (n.ping = e.getAttribute("data-ping")), e.hasAttribute("data-referrer-policy") && (n.referrerPolicy = e.getAttribute("data-referrer-policy")), e.appendChild(n), t(n), e.removeChild(n);
	}
}
function ir(e, t) {
	rr(e, (e) => nr(e, t));
}
function ar(e) {
	let t = er().useHref(e?.href ?? ""), n = {};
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
function or(e, t, n, r) {
	!t.isNative && e.currentTarget instanceof HTMLAnchorElement && e.currentTarget.href && !e.isDefaultPrevented() && tr(e.currentTarget, e) && n && (e.preventDefault(), t.open(e.currentTarget, e, n, r));
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var sr = null, cr = /* @__PURE__ */ new Set(), lr = /* @__PURE__ */ new Map(), ur = !1, dr = !1, fr = {
	Tab: !0,
	Escape: !0
};
function pr(e, t) {
	for (let n of cr) n(e, t);
}
function mr(e) {
	return !(e.metaKey || !Un() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function hr(e) {
	ur = !0, !nr.isOpening && mr(e) && (sr = "keyboard", pr("keyboard", e));
}
function gr(e) {
	sr = "pointer", "pointerType" in e && e.pointerType, (e.type === "mousedown" || e.type === "pointerdown") && (ur = !0, pr("pointer", e));
}
function _r(e) {
	!nr.isOpening && Zn(e) && (ur = !0, sr = "virtual");
}
function vr(e) {
	if (Rn) return;
	let t = W(e), n = pn(t), r = V(t);
	t === n ? dr = !0 : t !== r && e.isTrusted && (!ur && !dr && (sr = "virtual", pr("virtual", e)), ur = !1, dr = !1);
}
function yr() {
	Rn || (ur = !1, dr = !0);
}
function br(e) {
	let t = U(V(W(e)));
	queueMicrotask(() => {
		U(V(W(e))) !== t && Er("keyboard");
	});
}
function xr(e) {
	if (typeof window > "u" || typeof document > "u") return;
	let t = pn(e), n = V(e);
	if (lr.get(t)) return;
	let r = t.HTMLElement.prototype.focus;
	Reflect.defineProperty(t.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: function() {
			ur = !0, r.apply(this, arguments);
		}
	}), n.addEventListener("keydown", hr, !0), n.addEventListener("keyup", hr, !0), n.addEventListener("click", _r, !0), n.addEventListener("invalid", br, !0), t.addEventListener("focus", vr, !0), t.addEventListener("blur", yr, !1), typeof PointerEvent < "u" && (n.addEventListener("pointerdown", gr, !0), n.addEventListener("pointermove", gr, !0), n.addEventListener("pointerup", gr, !0)), t.addEventListener("beforeunload", () => {
		Sr(e);
	}, { once: !0 }), lr.set(t, { focus: r });
}
var Sr = (e, t) => {
	let n = pn(e), r = V(e);
	t && r.removeEventListener("DOMContentLoaded", t), lr.has(n) && (Reflect.defineProperty(n.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: lr.get(n).focus
	}), r.removeEventListener("keydown", hr, !0), r.removeEventListener("keyup", hr, !0), r.removeEventListener("click", _r, !0), r.removeEventListener("invalid", br, !0), n.removeEventListener("focus", vr, !0), n.removeEventListener("blur", yr, !1), typeof PointerEvent < "u" && (r.removeEventListener("pointerdown", gr, !0), r.removeEventListener("pointermove", gr, !0), r.removeEventListener("pointerup", gr, !0)), lr.delete(n));
};
function Cr(e) {
	let t = V(e), n;
	return t.readyState === "loading" ? (n = () => {
		xr(e);
	}, t.addEventListener("DOMContentLoaded", n)) : xr(e), () => Sr(e, n);
}
typeof document < "u" && Cr();
function wr() {
	return sr !== "pointer";
}
function Tr() {
	return sr;
}
function Er(e) {
	sr = e, pr(e, null);
}
var Dr = /* @__PURE__ */ new Set([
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
function Or(e, t, n) {
	let r = n ? W(n) : void 0, i = V(r), a = pn(r), o = a === void 0 ? HTMLInputElement : a.HTMLInputElement, s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement, c = a === void 0 ? HTMLElement : a.HTMLElement, l = a === void 0 ? KeyboardEvent : a.KeyboardEvent, u = U(i);
	return e = e || u instanceof o && !Dr.has(u.type) || u instanceof s || u instanceof c && u.isContentEditable, !(e && t === "keyboard" && n instanceof l && !fr[n.key]);
}
function kr(e, t, n) {
	xr(), (0, I.useEffect)(() => {
		if (n?.enabled === !1) return;
		let t = (t, r) => {
			Or(!!n?.isTextInput, t, r) && e(wr());
		};
		return cr.add(t), () => {
			cr.delete(t);
		};
	}, t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/runAfterTransition.mjs
var Ar = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Set();
function Mr(e) {
	return "propertyName" in e;
}
function Nr(e) {
	let t = W(e);
	if (!Mr(e) || !t) return;
	let n = Ar.get(t);
	n || (n = /* @__PURE__ */ new Set(), Ar.set(t, n), t.addEventListener("transitioncancel", Pr, { once: !0 })), n.add(e.propertyName);
}
function Pr(e) {
	let t = W(e);
	if (!Mr(e) || !t) return;
	let n = Ar.get(t);
	if (n && (n.delete(e.propertyName), n.size === 0 && (t.removeEventListener("transitioncancel", Pr), Ar.delete(t)), Ar.size === 0)) for (let e of jr) e(!0), jr.delete(e);
}
function Fr() {
	vn(document, "transitionrun", Nr), vn(document, "transitionend", Pr);
}
function Ir() {
	for (let [e] of Ar) "isConnected" in e && !e.isConnected && Ar.delete(e);
}
typeof document < "u" && (document.readyState === "loading" ? vn(document, "DOMContentLoaded", Fr) : Fr());
function Lr(e) {
	let t = window.requestAnimationFrame(() => {
		if (Ir(), Ar.size === 0) return e(!1);
		jr.add(e);
	});
	return () => {
		window.cancelAnimationFrame(t), jr.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/focusSafely.mjs
function Rr(e) {
	if (!e.isConnected) return;
	let t = V(e);
	if (Tr() === "virtual") {
		let n = U(t);
		Lr(() => {
			let r = U(t);
			(r === n || r === t.body) && e.isConnected && fn(e);
		});
	} else fn(e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocus.mjs
function zr(e) {
	let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: i } = e, a = (0, I.useCallback)((e) => {
		if (W(e) === e.currentTarget) return r && r(e), i && i(!1), !0;
	}, [r, i]), o = Ln(a), s = (0, I.useCallback)((e) => {
		let t = W(e), r = V(t), a = r ? U(r) : U();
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
function Br(e) {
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
var Vr = /* @__PURE__ */ new Set([
	"shift",
	"alt",
	"control",
	"meta",
	"mod"
]), Hr = [
	"Alt",
	"Control",
	"Meta",
	"Shift"
];
function Ur(e) {
	let t = /* @__PURE__ */ new Set();
	return e.alt && t.add("Alt"), e.shift && t.add("Shift"), e.ctrl && t.add("Control"), e.meta && t.add("Meta"), e.mod && t.add(Un() ? "Meta" : "Control"), t;
}
function Wr(e) {
	let t = /* @__PURE__ */ new Set();
	return e.altKey && t.add("Alt"), e.ctrlKey && t.add("Control"), e.metaKey && t.add("Meta"), e.shiftKey && t.add("Shift"), t;
}
function Gr(e) {
	return Hr.filter((t) => e.has(t));
}
function Kr(e) {
	let t = e.split("+").reduce((e, t) => {
		let n = t.toLowerCase();
		return Vr.has(n) ? n === "shift" ? e.shift = !0 : n === "alt" ? e.alt = !0 : n === "control" ? e.ctrl = !0 : n === "meta" ? e.meta = !0 : n === "mod" && (e.mod = !0) : e.key = t, e;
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
function qr(e) {
	return e.toLowerCase();
}
var Jr = {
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
function Yr(e) {
	let t = qr(e);
	return Jr[t] ?? t;
}
function Xr(e) {
	let t = Gr(Ur(e)), n = Yr(e.key);
	return t.length > 0 ? `${t.join("+")}+${n}` : n;
}
function Zr(e) {
	let t = Gr(Wr(e)), n = qr(e.key);
	return (t.length > 0 ? `${t.join("+")}+` : "") + n;
}
function Qr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e)) {
		let e = Kr(n);
		t.set(Xr(e), r);
	}
	return (e) => {
		let n = Zr(e), r = t.get(n), i = r?.(e);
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
function $r(e) {
	let { shortcuts: t, allowRepeats: n = !1, allowComposing: r = !1 } = e, i, a;
	if (t) {
		let o = Qr(t), s = Br((e) => {
			H(e.currentTarget, W(e)) ? e.nativeEvent?.repeat && !n || e.nativeEvent?.isComposing && !r ? e.continuePropagation() : o(e) : e.continuePropagation();
		}), c = Br((e) => {
			H(e.currentTarget, W(e)) && (e.nativeEvent?.repeat && !n || e.nativeEvent?.isComposing), e.continuePropagation();
		});
		i = e.onKeyDown ? ke(e.onKeyDown, s) : s, a = e.onKeyUp ? ke(e.onKeyUp, c) : c;
	} else i = Br(e.onKeyDown), a = Br(e.onKeyUp);
	return { keyboardProps: e.isDisabled ? {} : {
		onKeyDown: i,
		onKeyUp: a
	} };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useSyncRef.mjs
function ei(e, t) {
	L(() => {
		if (e && e.ref && t) return e.ref.current = t.current, () => {
			e.ref && (e.ref.current = null);
		};
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useFocusable.mjs
var ti = /*#__PURE__*/ I.createContext(null);
function ni(e) {
	let t = (0, I.useContext)(ti) || {};
	ei(t, e);
	let { ref: n, ...r } = t;
	return r;
}
var ri = /*#__PURE__*/ I.forwardRef(function(e, t) {
	let { children: n, ...r } = e, i = et(t), a = {
		...r,
		ref: i
	};
	return /*#__PURE__*/ I.createElement(ti.Provider, { value: a }, n);
});
function ii(e, t) {
	let { focusProps: n } = zr(e), { keyboardProps: r } = $r(e), i = R(n, r), a = ni(t), o = e.isDisabled ? {} : a, s = (0, I.useRef)(e.autoFocus);
	(0, I.useEffect)(() => {
		s.current && t.current && Rr(t.current), s.current = !1;
	}, [t]);
	let c = e.excludeFromTabOrder ? -1 : 0;
	return e.isDisabled && (c = void 0), { focusableProps: R({
		...i,
		tabIndex: c
	}, o) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/textSelection.mjs
var ai = "default", oi = "", si = /* @__PURE__ */ new WeakMap();
function ci(e) {
	if (Kn() && Jn()) {
		if (ai === "default") {
			let t = V(e);
			oi = t.documentElement.style.webkitUserSelect, t.documentElement.style.webkitUserSelect = "none";
		}
		ai = "disabled";
	} else if (e instanceof HTMLElement || e instanceof SVGElement) {
		let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		si.set(e, e.style[t]), e.style[t] = "none";
	}
}
function li(e) {
	if (Kn() && Jn()) {
		if (ai !== "disabled") return;
		ai = "restoring", setTimeout(() => {
			Lr(() => {
				if (ai === "restoring") {
					let t = V(e);
					t.documentElement.style.webkitUserSelect === "none" && (t.documentElement.style.webkitUserSelect = oi || ""), oi = "", ai = "default";
				}
			});
		}, 300);
	} else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && si.has(e)) {
		let t = si.get(e), n = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		e.style[n] === "none" && (e.style[n] = t), e.getAttribute("style") === "" && e.removeAttribute("style"), si.delete(e);
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getMetaValue.mjs
function ui(e, t) {
	let n = pn(t), r = V(t);
	if (r == null || n == null) return;
	let i, a = `meta[name="${CSS.escape(e)}"], meta[property="${CSS.escape(e)}"]`, o = r.querySelector(a);
	return o && o instanceof n.HTMLMetaElement && (e === "csp-nonce" && o.nonce && (i ??= o.nonce || void 0), o.content && (i ??= o.content || void 0)), e === "csp-nonce" && (i ??= n.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0), i;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getNonce.mjs
var di = /* @__PURE__ */ new WeakMap();
function fi(e) {
	let t = V(e), n = di.get(t);
	return n ??= ui("csp-nonce", t), n !== void 0 && di.set(t, n), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/context.mjs
var pi = I.createContext({ register: () => {} });
pi.displayName = "PressResponderContext";
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useEffectEvent.mjs
var mi = I.useInsertionEffect ?? L;
function hi(e) {
	let t = (0, I.useRef)(null);
	return mi(() => {
		t.current = e;
	}, [e]), (0, I.useCallback)((...e) => {
		let n = t.current;
		return n?.(...e);
	}, []);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function gi() {
	let e = (0, I.useRef)(/* @__PURE__ */ new Map()), t = (0, I.useCallback)((t, n, r, i) => {
		let a = i?.once ? (...t) => {
			e.current.delete(r), r(...t);
		} : r;
		e.current.set(r, {
			type: n,
			eventTarget: t,
			fn: a,
			options: i
		}), t.addEventListener(n, a, i);
	}, []), n = (0, I.useCallback)((t, n, r, i) => {
		let a = e.current.get(r)?.fn || r;
		t.removeEventListener(n, a, i), e.current.delete(r);
	}, []), r = (0, I.useCallback)(() => {
		e.current.forEach((e, t) => {
			n(e.eventTarget, e.type, t, e.options);
		});
	}, [n]);
	return (0, I.useEffect)(() => r, [r]), {
		addGlobalListener: t,
		removeGlobalListener: n,
		removeAllGlobalListeners: r
	};
}
// ../../node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom.production.js
var _i = /* @__PURE__ */ d(((e) => {
	var t = de();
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
})), vi = /* @__PURE__ */ d(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = _i();
})), yi = /* @__PURE__ */ p(vi(), 1);
function bi(e) {
	let t = (0, I.useContext)(pi);
	if (t) {
		let { register: n, ref: r, ...i } = t;
		e = R(i, e), n();
	}
	return ei(t, e.ref), e;
}
var xi = class {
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
}, Si = Symbol("linkClicked"), Ci = "react-aria-pressable-style", wi = "data-react-aria-pressable";
function Ti(e) {
	let { onPress: t, onPressChange: n, onPressStart: r, onPressEnd: i, onPressUp: a, onClick: o, isDisabled: s, isPressed: c, preventFocusOnPress: l, shouldCancelOnPointerExit: u, allowTextSelectionOnPress: d, ref: f, ...p } = bi(e), [m, h] = (0, I.useState)(!1), g = (0, I.useRef)({
		isPressed: !1,
		ignoreEmulatedMouseEvents: !1,
		didFirePressStart: !1,
		isTriggeringEvent: !1,
		activePointerId: null,
		target: null,
		isOverTarget: !1,
		pointerType: null,
		disposables: []
	}), { addGlobalListener: _, removeAllGlobalListeners: v } = gi(), y = (0, I.useCallback)((e, t) => {
		let i = g.current;
		if (s || i.didFirePressStart) return !1;
		let a = !0;
		if (i.isTriggeringEvent = !0, r) {
			let n = new xi("pressstart", t, e);
			r(n), a = n.shouldStopPropagation;
		}
		return n && n(!0), i.isTriggeringEvent = !1, i.didFirePressStart = !0, h(!0), a;
	}, [
		s,
		r,
		n
	]), b = (0, I.useCallback)((e, r, a = !0) => {
		let o = g.current;
		if (!o.didFirePressStart) return !1;
		o.didFirePressStart = !1, o.isTriggeringEvent = !0;
		let c = !0;
		if (i) {
			let t = new xi("pressend", r, e);
			i(t), c = t.shouldStopPropagation;
		}
		if (n && n(!1), h(!1), t && a && !s) {
			let n = new xi("press", r, e);
			t(n), c &&= n.shouldStopPropagation;
		}
		return o.isTriggeringEvent = !1, c;
	}, [
		s,
		i,
		n,
		t
	]), x = hi(b), S = hi((0, I.useCallback)((e, t) => {
		let n = g.current;
		if (s) return !1;
		if (a) {
			n.isTriggeringEvent = !0;
			let r = new xi("pressup", t, e);
			return a(r), n.isTriggeringEvent = !1, r.shouldStopPropagation;
		}
		return !0;
	}, [s, a])), C = (0, I.useCallback)((e) => {
		let t = g.current;
		if (t.isPressed && t.target) {
			t.didFirePressStart && t.pointerType != null && b(Oi(t.target, e), t.pointerType, !1), t.isPressed = !1, t.isOverTarget = !1, t.activePointerId = null, t.pointerType = null, v(), d || li(t.target);
			for (let e of t.disposables) e();
			t.disposables = [];
		}
	}, [
		d,
		v,
		b
	]), w = hi(C);
	(0, I.useEffect)(() => {
		s && g.current.isPressed && w({
			currentTarget: g.current.target,
			shiftKey: !1,
			ctrlKey: !1,
			metaKey: !1,
			altKey: !1
		});
	}, [s]);
	let T = (0, I.useCallback)((e) => {
		u && C(e);
	}, [u, C]), E = (0, I.useCallback)((e) => {
		s || o?.(e);
	}, [s, o]), D = (0, I.useCallback)((e, t) => {
		if (!s && o) {
			let n = new MouseEvent("click", e);
			In(n, t), o(Fn(n));
		}
	}, [s, o]), O = (0, I.useMemo)(() => {
		let e = g.current, t = {
			onKeyDown(t) {
				if (Di(t.nativeEvent, t.currentTarget) && H(t.currentTarget, W(t))) {
					Ai(W(t), t.key) && t.preventDefault();
					let r = !0;
					!e.isPressed && !t.repeat && (e.target = t.currentTarget, e.isPressed = !0, e.pointerType = "keyboard", r = y(t, "keyboard"));
					let i = t.currentTarget;
					_(V(t.currentTarget), "keyup", ke((t) => {
						Di(t, i) && !t.repeat && H(i, W(t)) && e.target && S(Oi(e.target, t), "keyboard");
					}, n), !0), r && t.stopPropagation(), t.metaKey && Un() && e.metaKeyEvents?.set(t.key, t.nativeEvent);
				} else t.key === "Meta" && (e.metaKeyEvents = /* @__PURE__ */ new Map());
			},
			onClick(t) {
				if ((!t || H(t.currentTarget, W(t))) && t && t.button === 0 && !e.isTriggeringEvent && !nr.isOpening) {
					let n = !0;
					if (s && t.preventDefault(), !e.ignoreEmulatedMouseEvents && !e.isPressed && (e.pointerType === "virtual" || Zn(t.nativeEvent))) {
						let e = y(t, "virtual"), r = S(t, "virtual"), i = x(t, "virtual");
						E(t), n = e && r && i;
					} else if (e.isPressed && e.pointerType !== "keyboard") {
						let r = e.pointerType || t.nativeEvent.pointerType || "virtual", i = S(Oi(t.currentTarget, t), r), a = x(Oi(t.currentTarget, t), r, !0);
						n = i && a, e.isOverTarget = !1, E(t), w(t);
					}
					e.ignoreEmulatedMouseEvents = !1, n && t.stopPropagation();
				}
			}
		}, n = (t) => {
			if (e.isPressed && e.target && Di(t, e.target)) {
				Ai(W(t), t.key) && t.preventDefault();
				let n = W(t), r = H(e.target, n);
				x(Oi(e.target, t), "keyboard", r), r && D(t, e.target), v(), t.key !== "Enter" && Ei(e.target) && H(e.target, n) && !t[Si] && (t[Si] = !0, nr(e.target, t, !1)), e.isPressed = !1, e.metaKeyEvents?.delete(t.key);
			} else if (t.key === "Meta" && e.metaKeyEvents?.size) {
				let t = e.metaKeyEvents;
				e.metaKeyEvents = void 0;
				for (let n of t.values()) e.target?.dispatchEvent(new KeyboardEvent("keyup", n));
			}
		};
		if (typeof PointerEvent < "u") {
			t.onPointerDown = (t) => {
				if (t.button !== 0 || !H(t.currentTarget, W(t))) return;
				if (Qn(t.nativeEvent)) {
					e.pointerType = "virtual";
					return;
				}
				e.pointerType = t.pointerType;
				let i = !0;
				if (!e.isPressed) {
					e.isPressed = !0, e.isOverTarget = !0, e.activePointerId = t.pointerId, e.target = t.currentTarget, d || ci(e.target), i = y(t, e.pointerType);
					let a = W(t);
					"releasePointerCapture" in a && ("hasPointerCapture" in a ? a.hasPointerCapture(t.pointerId) && a.releasePointerCapture(t.pointerId) : a.releasePointerCapture(t.pointerId)), _(V(t.currentTarget), "pointerup", n, !1), _(V(t.currentTarget), "pointercancel", r, !1);
				}
				i && t.stopPropagation();
			}, t.onMouseDown = (t) => {
				if (H(t.currentTarget, W(t)) && t.button === 0) {
					if (l) {
						let n = zn(t.target);
						n && e.disposables.push(n);
					}
					t.stopPropagation();
				}
			}, t.onPointerUp = (t) => {
				H(t.currentTarget, W(t)) && e.pointerType !== "virtual" && t.button === 0 && !e.isPressed && S(t, e.pointerType || t.pointerType);
			}, t.onPointerEnter = (t) => {
				t.pointerId === e.activePointerId && e.target && !e.isOverTarget && e.pointerType != null && (e.isOverTarget = !0, y(Oi(e.target, t), e.pointerType));
			}, t.onPointerLeave = (t) => {
				t.pointerId === e.activePointerId && e.target && e.isOverTarget && e.pointerType != null && (e.isOverTarget = !1, x(Oi(e.target, t), e.pointerType, !1), T(t));
			};
			let n = (t) => {
				if (t.pointerId === e.activePointerId && e.isPressed && t.button === 0 && e.target) {
					if (H(e.target, W(t)) && e.pointerType != null) {
						let n = !1, r = setTimeout(() => {
							e.isPressed && e.target instanceof HTMLElement && (n ? w(t) : (fn(e.target), e.target.click()));
						}, 80);
						_(t.currentTarget, "click", () => n = !0, !0), e.disposables.push(() => clearTimeout(r));
					} else w(t);
					e.isOverTarget = !1;
				}
			}, r = (e) => {
				w(e);
			};
			t.onDragStart = (e) => {
				H(e.currentTarget, W(e)) && w(e);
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
	return (0, I.useEffect)(() => {
		if (!f) return;
		let e = V(f.current);
		if (!e || !e.head || e.getElementById(Ci)) return;
		let t = e.createElement("style");
		t.id = Ci;
		let n = fi(e);
		n && (t.nonce = n), t.textContent = `
@layer {
  [${wi}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(), e.head.prepend(t);
	}, [f]), (0, I.useEffect)(() => {
		let e = g.current;
		return () => {
			d || li(e.target ?? void 0);
			for (let t of e.disposables) t();
			e.disposables = [];
		};
	}, [d]), {
		isPressed: c || m,
		pressProps: R(p, O, { [wi]: !0 })
	};
}
function Ei(e) {
	return e.tagName === "A" && e.hasAttribute("href");
}
function Di(e, t) {
	let { key: n, code: r } = e, i = t, a = i.getAttribute("role");
	return (n === "Enter" || n === " " || n === "Spacebar" || r === "Space") && !(i instanceof pn(i).HTMLInputElement && !Mi(i, n) || i instanceof pn(i).HTMLTextAreaElement || i.isContentEditable) && !((a === "link" || !a && Ei(i)) && n !== "Enter");
}
function Oi(e, t) {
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
function ki(e) {
	return e instanceof HTMLInputElement ? !1 : e instanceof HTMLButtonElement ? e.type !== "submit" && e.type !== "reset" : !Ei(e);
}
function Ai(e, t) {
	return Un() && t === "Enter" ? !1 : e instanceof HTMLInputElement ? t === "Enter" && (e.type === "checkbox" || e.type === "radio") ? !1 : !Mi(e, t) : ki(e);
}
var ji = /* @__PURE__ */ new Set([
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
function Mi(e, t) {
	return e.type === "checkbox" || e.type === "radio" ? t === " " : ji.has(e.type);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useButton.mjs
function Ni(e, t) {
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
	let { pressProps: _, isPressed: v } = Ti({
		onPressStart: a,
		onPressEnd: o,
		onPressChange: c,
		onPress: i,
		onPressUp: s,
		onClick: d,
		isDisabled: r,
		preventFocusOnPress: l,
		ref: t
	}), { focusableProps: y } = ii(e, t);
	u && (y.tabIndex = r ? -1 : y.tabIndex);
	let b = R(y, _, B(e, { labelable: !0 }));
	return {
		isPressed: v,
		buttonProps: R(g, b, {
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
function Pi(e) {
	let { isDisabled: t, onBlurWithin: n, onFocusWithin: r, onFocusWithinChange: i } = e, a = (0, I.useRef)({ isFocusWithin: !1 }), { addGlobalListener: o, removeAllGlobalListeners: s } = gi(), c = (0, I.useCallback)((e) => {
		H(e.currentTarget, W(e)) && a.current.isFocusWithin && !H(e.currentTarget, e.relatedTarget) && (a.current.isFocusWithin = !1, s(), n && n(e), i && i(!1));
	}, [
		n,
		i,
		a,
		s
	]), l = Ln(c), u = (0, I.useCallback)((e) => {
		if (!H(e.currentTarget, W(e))) return;
		let t = W(e), n = V(t), s = U(n);
		if (!a.current.isFocusWithin && s === t) {
			r && r(e), i && i(!0), a.current.isFocusWithin = !0, l(e);
			let t = e.currentTarget;
			o(n, "focus", (e) => {
				let r = W(e);
				if (a.current.isFocusWithin && !H(t, r)) {
					let e = new n.defaultView.FocusEvent("blur", { relatedTarget: r });
					In(e, t);
					let i = Fn(e);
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
function Fi(e = {}) {
	let { autoFocus: t = !1, isTextInput: n, within: r } = e, i = (0, I.useRef)({
		isFocused: !1,
		isFocusVisible: t || wr()
	}), [a, o] = (0, I.useState)(!1), [s, c] = (0, I.useState)(() => i.current.isFocused && i.current.isFocusVisible), l = (0, I.useCallback)(() => c(i.current.isFocused && i.current.isFocusVisible), []), u = (0, I.useCallback)((e) => {
		i.current.isFocused = e, i.current.isFocusVisible = wr(), o(e), l();
	}, [l]);
	kr((e) => {
		i.current.isFocusVisible = e, l();
	}, [n, a], {
		enabled: a,
		isTextInput: n
	});
	let { focusProps: d } = zr({
		isDisabled: r,
		onFocusChange: u
	}), { focusWithinProps: f } = Pi({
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
var Ii = !1, Li = 0;
function Ri() {
	Ii = !0, setTimeout(() => {
		Ii = !1;
	}, 500);
}
function zi(e) {
	e.pointerType === "touch" && Ri();
}
function Bi() {
	let e = V(null);
	if (e !== void 0) return Li === 0 && typeof PointerEvent < "u" && e.addEventListener("pointerup", zi), Li++, () => {
		Li--, !(Li > 0) && typeof PointerEvent < "u" && e.removeEventListener("pointerup", zi);
	};
}
function Vi(e) {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e, [a, o] = (0, I.useState)(!1), s = (0, I.useRef)({
		isHovered: !1,
		ignoreEmulatedMouseEvents: !1,
		pointerType: "",
		target: null
	}).current;
	(0, I.useEffect)(Bi, []);
	let { addGlobalListener: c, removeAllGlobalListeners: l } = gi(), { hoverProps: u, triggerHoverEnd: d } = (0, I.useMemo)(() => {
		let e = (e, r) => {
			if (s.pointerType = r, i || r === "touch" || s.isHovered || !H(e.currentTarget, W(e))) return;
			s.isHovered = !0;
			let l = e.currentTarget;
			s.target = l, c(V(W(e)), "pointerover", (e) => {
				s.isHovered && s.target && !H(s.target, W(e)) && a(e, e.pointerType);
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
			Ii && t.pointerType === "mouse" || e(t, t.pointerType);
		}, u.onPointerLeave = (e) => {
			!i && H(e.currentTarget, W(e)) && a(e, e.pointerType);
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
	return (0, I.useEffect)(() => {
		i && d({ currentTarget: s.target }, s.pointerType);
	}, [i]), {
		hoverProps: u,
		isHovered: a
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Button.mjs
var Hi = /*#__PURE__*/ (0, I.createContext)({}), Ui = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, Hi);
	let n = e, { isPending: r } = n, { buttonProps: i, isPressed: a } = Ni(e, t);
	i = Gi(i, r);
	let { focusProps: o, isFocused: s, isFocusVisible: c } = Fi(e), { hoverProps: l, isHovered: u } = Vi({
		...e,
		isDisabled: e.isDisabled || r
	}), d = {
		isHovered: u,
		isPressed: (n.isPressed || a) && !r,
		isFocused: s,
		isFocusVisible: c,
		isDisabled: e.isDisabled || !1,
		isPending: r ?? !1
	}, f = z({
		...e,
		values: d,
		defaultClassName: "react-aria-Button"
	}), p = qe(i.id), m = qe(), h = i["aria-labelledby"];
	r && (h ? h = `${h} ${m}` : i["aria-label"] && (h = `${p} ${m}`));
	let g = (0, I.useRef)(r);
	(0, I.useEffect)(() => {
		let e = { "aria-labelledby": h || p };
		(!g.current && s && r || g.current && s && !r) && ln(e, "assertive"), g.current = r;
	}, [
		r,
		s,
		h,
		p
	]);
	let _ = B(e, { global: !0 });
	return delete _.onClick, /*#__PURE__*/ I.createElement(ut.button, {
		...R(_, f, i, o, l),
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
	}, /*#__PURE__*/ I.createElement(an.Provider, { value: { id: m } }, f.children));
}), Wi = /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/;
function Gi(e, t) {
	if (t) {
		for (let t in e) t.startsWith("on") && !Wi.test(t) && (e[t] = void 0);
		e.href = void 0, e.target = void 0;
	}
	return e;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Text.mjs
var Ki = /*#__PURE__*/ (0, I.createContext)({}), qi = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, Ki);
	let { elementType: n = "span", ...r } = e, i = ut[n];
	return /*#__PURE__*/ I.createElement(i, {
		className: "react-aria-Text",
		...r,
		ref: t
	});
}), Ji = /*#__PURE__*/ (0, I.createContext)(null), Yi = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	return (0, I.useContext)(Ji)?.isInvalid ? /*#__PURE__*/ I.createElement(Xi, {
		...e,
		ref: t
	}) : null;
}), Xi = /*#__PURE__*/ (0, I.forwardRef)((e, t) => {
	let n = (0, I.useContext)(Ji), { elementType: r, ...i } = e, a = B(i, { global: !0 }), o = z({
		...i,
		defaultClassName: "react-aria-FieldError",
		defaultChildren: n.validationErrors.length === 0 ? void 0 : n.validationErrors.join(" "),
		values: n
	});
	return o.children == null ? null : /*#__PURE__*/ I.createElement(qi, {
		slot: "errorMessage",
		elementType: r,
		...a,
		...o,
		ref: t
	});
}), Zi = Array.isArray, Qi = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (Zi(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : Qi(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, G = /\s+/g, $i = Array.isArray, ea = (e) => typeof e != "string" || !e ? e : e.replace(G, " ").trim(), ta = / {2}|[\t-\r\u00a0]/, na = (e) => {
	let t = e.length;
	return t === 0 ? !1 : e.charCodeAt(0) === 32 || e.charCodeAt(t - 1) === 32 || ta.test(e);
}, ra = (e) => na(e) ? ea(e) : e, ia = function() {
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
		let r = typeof e == "string" ? e : Qi(e);
		r && (t && (t += " "), t += r);
	}
	return t ? na(t) ? ea(t) : t : "";
}, aa = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, oa = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, sa = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? ia(n[e], r) : r;
	}
	return e;
}, ca = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		$i(r) ? ca(r, t) : r && t.push(r);
	}
}, la = (...e) => {
	let t = [];
	return ca(e, t), t;
}, ua = (e) => typeof e == "object" && !!e && !$i(e), da = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = $i(t) || $i(n) ? la(n, t) : ua(t) && ua(n) ? da(t, n) : ua(t) && typeof n == "string" ? da(t, { base: n }) : typeof t == "string" && ua(n) ? da({ base: t }, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, fa = {
	twMerge: !0,
	twMergeConfig: {}
}, pa = 256, ma = /* @__PURE__ */ Symbol("tv-cache-miss"), ha = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", ga = /* @__PURE__ */ Symbol("tv-non-finite"), _a = (e, t) => {
	if (typeof t == "number" && !Number.isFinite(t)) throw ga;
	return t;
}, va = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	let t = typeof e;
	if (t === "string") return e;
	if (t === "boolean") return e ? "true" : "false";
	if (t === "number" || t === "bigint") return String(e);
	if (t === "object") try {
		return JSON.stringify(e, _a);
	} catch {
		return null;
	}
	return null;
}, ya = 0, ba = 1, xa = 2, Sa = 0, Ca = 1, wa = 2, Ta = 3, Ea = 0, Da = 1, Oa = 2, ka = (e) => {
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, Aa = (e) => typeof e == "number" && !Number.isFinite(e), ja = (e, t, n) => {
	try {
		return e.kinds[t] = Ta, e.tokens[t] = JSON.stringify(n, _a), !0;
	} catch {
		return !1;
	}
}, Ma = (e, t, n) => {
	if (typeof n != "object" || !n) return e.kinds[t] = Sa, e.tokens[t] = n, !0;
	if (Array.isArray(n)) {
		for (let r = 0; r < n.length; r++) {
			let i = n[r];
			if (typeof i == "object" && i) return ja(e, t, n);
			if (Aa(i)) return !1;
		}
		return e.kinds[t] = Ca, e.tokens[t] = n.slice(), !0;
	}
	if (ka(n)) {
		let r = [];
		for (let i in n) {
			let a = n[i];
			if (Aa(a)) return !1;
			if (typeof a == "object" && a) return ja(e, t, n);
			if (typeof a == "bigint") return !1;
			r.push(i, a);
		}
		return e.kinds[t] = wa, e.tokens[t] = r, !0;
	}
	return ja(e, t, n);
}, Na = (e, t, n) => {
	if (e === Sa) return Object.is(t, n) ? Ea : Da;
	if (typeof n != "object" || !n) return Da;
	if (e === Ca) {
		let e = t;
		if (!Array.isArray(n) || n.length !== e.length) return Da;
		for (let t = 0; t < e.length; t++) if (!Object.is(e[t], n[t])) return Da;
		return Ea;
	}
	if (e === wa) {
		if (Array.isArray(n) || !ka(n)) return Da;
		let e = t, r = 0;
		for (let t in n) {
			if (r >= e.length || e[r] !== t || !Object.is(e[r + 1], n[t])) return Da;
			r += 2;
		}
		return r === e.length ? Ea : Da;
	}
	try {
		return JSON.stringify(n, _a) === t ? Ea : Da;
	} catch {
		return Oa;
	}
}, Pa = (e) => Array.isArray(e) ? e : void 0, Fa = (e, t, n) => {
	let r = Pa(n);
	e.kinds[t] = r === void 0 ? Sa : Ca, e.tokens[t] = r === void 0 ? void 0 : r.slice();
}, Ia = (e, t, n) => {
	let r = 0;
	for (let n = 0; n < t.length; n++) {
		let { conditionKeys: i, source: a } = t[n];
		for (let t = 0; t < i.length; t++) if (!Ma(e, r++, a[i[t]])) return !1;
		if (!Ma(e, r++, a.class) || !Ma(e, r++, a.className)) return !1;
	}
	for (let t = 0; t < n.length; t++) {
		let { conditionKeys: i, source: a } = n[t];
		for (let t = 0; t < i.length; t++) if (!Ma(e, r++, a[i[t]])) return !1;
		if (Fa(e, r++, a.slots), !Ma(e, r++, a.class) || !Ma(e, r++, a.className)) return !1;
	}
	return e.kinds.length = r, e.tokens.length = r, !0;
}, La = ({ kinds: e, tokens: t }, n, r) => {
	let i = e.length, a = 0, o;
	for (let r = 0; r < n.length; r++) {
		let { conditionKeys: s, source: c } = n[r];
		if (a + s.length + 2 > i) return Da;
		for (let n = 0; n < s.length; n++, a++) if (o = Na(e[a], t[a], c[s[n]]), o !== Ea) return o;
		if (o = Na(e[a], t[a], c.class), o !== Ea || (a++, o = Na(e[a], t[a], c.className), o !== Ea)) return o;
		a++;
	}
	for (let n = 0; n < r.length; n++) {
		let { conditionKeys: s, source: c } = r[n];
		if (a + s.length + 3 > i) return Da;
		for (let n = 0; n < s.length; n++, a++) if (o = Na(e[a], t[a], c[s[n]]), o !== Ea) return o;
		if (o = Na(e[a], t[a], Pa(c.slots)), o !== Ea || (a++, o = Na(e[a], t[a], c.class), o !== Ea) || (a++, o = Na(e[a], t[a], c.className), o !== Ea)) return o;
		a++;
	}
	return a === i ? Ea : Da;
}, Ra = () => {
	let e = null;
	return (t, n) => {
		if (e !== null) {
			let r = La(e, t, n);
			if (r === Ea) return ya;
			if (r === Oa) return e = null, xa;
		}
		let r = {
			kinds: [],
			tokens: []
		};
		return Ia(r, t, n) ? (e = r, ba) : (e = null, xa);
	};
}, za = /* @__PURE__ */ Symbol("tv-uncacheable"), Ba = () => ({
	children: /* @__PURE__ */ new Map(),
	hasLeaf: !1,
	leaf: void 0
}), Va = (e, t, n, r) => {
	let i = t[e];
	return n && n[e] !== void 0 && (i = n[e]), r && r[e] !== void 0 && (i = r[e]), i;
}, Ha = (e, t, n) => {
	let r = e.children.get(t);
	if (!r) {
		if (!n) return;
		r = Ba(), e.children.set(t, r);
	}
	return r;
}, Ua = (e, t = pa) => {
	let n = Ba(), r = null, i = 0, a = /* @__PURE__ */ Object.create(null);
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
			let a = va(Va(e[t], n, r, i));
			if (a === null) return za;
			if (s = Ha(s, a, o), !s) return;
		}
		if (a) for (let e = 0; e < a.length; e++) {
			let t = a[e], c = va(Va(t, n, r, i));
			if (c === null) return za;
			if (s = Ha(s, t + "\0" + c, o), !s) return;
		}
		return s;
	};
	return {
		get(e, t, a) {
			let c = o(e, t, a), l = s(n, e, t, a, c, !1);
			if (l === za) return za;
			if (l && l.hasLeaf) return l.leaf;
			if (r) {
				let o = s(r, e, t, a, c, !1);
				if (o === za) return za;
				if (o && o.hasLeaf) {
					let r = s(n, e, t, a, c, !0);
					return r !== za && r && (r.hasLeaf || i++, r.hasLeaf = !0, r.leaf = o.leaf), o.leaf;
				}
			}
			return ma;
		},
		set(e, a, c, l) {
			i >= t && (r = n, n = Ba(), i = 0);
			let u = o(e, a, c), d = s(n, e, a, c, u, !0);
			d !== za && d && (d.hasLeaf || i++, d.hasLeaf = !0, d.leaf = l);
		},
		clear() {
			n = Ba(), r = null, i = 0;
		}
	};
}, Wa = (e) => (t, n) => ha(n) ? e.override(t, n.class, n.className) : t, Ga = () => ({
	base: void 0,
	variants: {},
	defaultVariants: {},
	slots: {},
	compoundVariants: [],
	compoundSlots: []
}), Ka = (e) => ({
	base: e.base,
	variants: e.variants ?? {},
	defaultVariants: e.defaultVariants ?? {},
	slots: e.slots ?? {},
	compoundVariants: e.compoundVariants ?? [],
	compoundSlots: e.compoundSlots ?? []
}), qa = (e, t) => {
	let n = e.base != null || t.base != null ? ia(e.base, t.base) : void 0, r = oa(t.variants) ? e.variants : oa(e.variants) ? t.variants : da(t.variants, e.variants), i = oa(t.defaultVariants) ? e.defaultVariants : {
		...e.defaultVariants,
		...t.defaultVariants
	}, a = oa(e.slots), o = oa(t.slots), s;
	s = a && o ? {} : a ? e.base == null ? { ...t.slots } : sa({ base: e.base }, { ...t.slots }) : o ? t.base == null ? { ...e.slots } : sa({ ...e.slots }, { base: t.base }) : sa({ ...e.slots }, t.slots);
	let c = oa(t.compoundVariants) ? e.compoundVariants : oa(e.compoundVariants) ? t.compoundVariants : la(e.compoundVariants, t.compoundVariants), l = oa(t.compoundSlots) ? e.compoundSlots : oa(e.compoundSlots) ? t.compoundSlots : la(e.compoundSlots, t.compoundSlots);
	return {
		base: n,
		variants: r,
		defaultVariants: i,
		slots: s,
		compoundVariants: c,
		compoundSlots: l
	};
}, Ja = (e) => {
	let t = Ga();
	for (let n = 0; n < e.length; n++) t = qa(t, Ka(e[n]));
	return t;
}, Ya = (e) => e ? ra(Qi(e)) : "", Xa = (e) => {
	let t = Ya(e.class), n = Ya(e.className);
	return t ? n ? t + " " + n : t : n;
}, Za = (e, t, n) => {
	if (!n) return;
	let r = e[t];
	e[t] = r ? r + " " + n : n;
}, Qa = (e) => {
	let t = {}, n = [e.class, e.className];
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		if (typeof r == "string" || Array.isArray(r)) Za(t, "base", Ya(r));
		else if (r && typeof r == "object") for (let e in r) Za(t, e, Ya(r[e]));
	}
	return t;
}, $a = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: oa(a),
			normalizedFrom: null,
			normalized: null
		});
	}
	return n;
}, eo = (e, t, n, r) => {
	let i;
	if (!r || typeof n == "string" || Array.isArray(n)) i = Ya(n);
	else if (n && typeof n == "object") {
		let e = {};
		for (let t in n) {
			let r = Ya(n[t]);
			r && (e[t] = r);
		}
		i = e;
	} else i = "";
	return (e.normalizedFrom ??= {})[t] = n, (e.normalized ??= {})[t] = i, i;
}, to = (e, t) => {
	for (let t = 0; t < e.length; t++) e[t].classes = null, e[t].slotClasses = null;
	for (let e = 0; e < t.length; e++) t[e].classes = null;
}, no = (e) => {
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
}, ro = (e) => {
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
}, io = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, ao = (e, t) => {
	let { extend: n = null, base: r, slots: i, variants: a = {}, compoundVariants: o = [], compoundSlots: s = [], defaultVariants: c = {} } = e, l = i !== void 0, u = l ? i : {}, d = n, f = null;
	if (Array.isArray(d)) {
		let e = d.filter(Boolean);
		e.length === 1 ? f = e[0] : e.length > 1 && (f = Ja(e));
	} else d != null && (f = d);
	let p = {
		...fa,
		...t
	}, m = f?.base ? ia(f.base, r) : r, h = f?.variants && !oa(f.variants) ? da(a, f.variants) : a, g = f?.defaultVariants && !oa(f.defaultVariants) ? {
		...f.defaultVariants,
		...c
	} : c, _ = !f?.slots || oa(f.slots), v = l ? _ && f?.base ? ia(r, f.base) : typeof r == "string" || r == null ? r : ia(r) : void 0, y = l ? {
		base: v,
		...u
	} : {}, b = _ ? y : sa({ ...f?.slots }, oa(y) ? { base: r } : y), x = !f?.compoundVariants || oa(f.compoundVariants) ? o : la(f?.compoundVariants, o), S = !f?.compoundSlots || oa(f.compoundSlots) ? s : la(f?.compoundSlots, s), C = Object.keys(h);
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
}, oo = (e) => (e.compiledVariants === null && (e.compiledVariants = $a(e.variants, e.variantKeys), e.compiledCompoundVariants = no(e.compoundVariants), e.compiledCompoundSlots = ro(e.compoundSlots), e.compiledCompoundSlotsBySlot = io(e.compiledCompoundSlots), e.slotKeys = Object.keys(e.slots)), e), so = [], co = [], lo = (e, t, n, r) => {
	let i = t[e];
	return n && n[e] !== void 0 && (i = n[e]), r && r[e] !== void 0 && (i = r[e]), i;
}, uo = (e) => e == null || e === !1, fo = (e, t) => {
	if (!Array.isArray(e)) return e === t || uo(e) && uo(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || uo(r) && uo(t)) return !0;
	}
	return !1;
}, po = (e, t) => `${aa(e[t]) || "false"}`, mo = (e, t, n, r, i) => {
	if (e.isEmpty) return "";
	let a = r?.[e.key] ?? n?.[e.key];
	if (a === null) return "";
	let o = aa(a);
	if (typeof o == "object") return "";
	let s = t?.[e.key], c = (o ?? aa(s)) || "false", l = e.values[c];
	if (!l) return "";
	if (typeof l == "string") return l;
	let u = e.normalizedFrom;
	return u !== null && u[c] === l ? e.normalized[c] : eo(e, c, l, i);
}, ho = (e, t) => typeof e == "string" ? t === "base" ? e : "" : e[t] ?? "", go = (e, t, n, r) => {
	let { conditionKeys: i, source: a } = e;
	for (let e = 0; e < i.length; e++) {
		let o = i[e];
		if (!fo(a[o], lo(o, t, n, r))) return !1;
	}
	return !0;
}, _o = (e, t, n, r, i, a) => {
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = mo(s, r, i, void 0, !1);
		c && (e[t++] = c, a && (a[s.key] = c));
	}
	return t;
}, vo = (e, t, n, r, i, a, o, s) => {
	for (let c = 0; c < r.length; c++) {
		let l = r[c], u = ho(mo(l, i, a, o, !0), n);
		u && (e[t++] = u, s && (s[l.key] = u));
	}
	return t;
}, yo = (e, t, n, r, i) => {
	for (let a = 0; a < n.length; a++) {
		let o = n[a], s = o.classes;
		s !== "" && go(o, r, i) && (s === null && (s = o.classes = Xa(o.source)), s && (e[t++] = s));
	}
	return t;
}, bo = (e, t, n, r, i, a, o) => {
	for (let s = 0; s < r.length; s++) {
		let c = r[s], l = c.slotClasses;
		if (l !== null && !l[n] || !go(c, i, a, o)) continue;
		l === null && (l = c.slotClasses = Qa(c.source));
		let u = l[n];
		u && (e[t++] = u);
	}
	return t;
}, xo = (e, t, n, r, i, a) => {
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = s.classes;
		c !== "" && go(s, r, i, a) && (c === null && (c = s.classes = Xa(s.source)), c && (e[t++] = c));
	}
	return t;
}, So = 0, Co = 1, wo = 2, To = (e, t) => {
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
}, Eo = (e, t, n, r) => {
	let i = Co;
	for (let a in e) {
		let o = e[a];
		if (a === "class" || a === "className") {
			o != null && o !== "" && (i = wo);
			continue;
		}
		if (o === void 0) continue;
		if (t[a] === void 0) {
			if (r()[a]) return So;
			continue;
		}
		let s = n[a];
		if (o === s) continue;
		if (o === null) return So;
		let c = typeof o;
		if (c === typeof s && (c === "string" || c === "boolean") && o !== "" && s !== "") return So;
		let l = aa(o);
		if (typeof l == "object" || `${l || "false"}` !== po(n, a)) return So;
	}
	return i;
}, Do = () => ({
	defaults: [],
	optionKeys: [],
	options: []
}), Oo = (e, t, n) => {
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = po(t, i.key);
		n.defaults[r] = t[i.key], n.optionKeys[r] = a, n.options[r] = i.isEmpty ? void 0 : i.values[a];
	}
}, ko = (e, t, n) => {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (t[i.key] !== n.defaults[r] || !i.isEmpty && i.values[n.optionKeys[r]] !== n.options[r]) return !1;
	}
	return !0;
}, Ao = (e, t) => {
	let { base: n, deferredError: r } = e, i = ma, a = Wa(t);
	return ((e) => {
		if (r) throw r;
		if (i === ma) {
			let e = Ya(n);
			co[0] = e, i = t.parts(co, +!!e);
		}
		return a(i, e);
	});
}, jo = (e, t) => {
	let { base: n, defaultVariants: r, deferredError: i, variantKeys: a, variants: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = so, u = "", d = !1, f = null, p = null, m = null, h = Wa(t), g = 1, _ = null, v = null, y = () => {
		(c === null || s === null) && (oo(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? so, u = Ya(n), d = s.length > 0 || l.length > 0);
	}, b = () => f ??= To(s, l), x = (e) => {
		let n = co, i = 0;
		return u && (n[i++] = u), i = _o(n, i, c, r, e), s.length > 0 && (i = yo(n, i, s, r, e)), t.parts(n, i);
	}, S = () => {
		let e = (m ??= Ra())(s, l);
		return e === ya || (to(s, l), e !== xa && (p = null, _ = null, !0));
	}, C = () => (_ !== null && ko(c, r, v) || (_ = x(void 0), Oo(c, r, v ??= Do())), _);
	return ((e) => {
		if (i) throw i;
		y();
		let t = e == null ? Co : Eo(e, o, r, b);
		if (t !== So) {
			let n;
			return d ? g > 0 ? (g = 0, n = x(e)) : n = S() ? C() : x(e) : (g = 0, n = C()), t === wo ? h(n, e) : n;
		}
		let n;
		if (g > 0) g--, n = x(e);
		else if (d && !S()) n = x(e);
		else {
			p ??= Ua(a);
			let t = p.get(r, e);
			t === za ? n = x(e) : t === ma ? (n = x(e), p.set(r, e, void 0, n)) : n = t;
		}
		return h(n, e);
	});
}, Mo = (e, t) => {
	let { defaultVariants: n, deferredError: r, slots: i, variantKeys: a, variants: o } = e, s = null, c = null, l = null, u = null, d = null, f = !1, p = null, m = null, h = null, g = null, _ = 1, v = null, y = null, b = null, x = () => {
		if (u !== null) return;
		(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && oo(e), s = e.compiledVariants, c = e.compiledCompoundVariants, l = e.compiledCompoundSlots;
		let r = e.compiledCompoundSlotsBySlot;
		u = e.slotKeys, f = c.length > 0 || l.length > 0, m = Wa(t);
		let a = Array(u.length);
		for (let e = 0; e < u.length; e++) {
			let o = u[e], l = r[o] ?? so, d, p = "";
			a[e] = (e, r) => {
				let a = co, u = 0, m = i[o];
				return m !== d && (d = m, p = Ya(m)), p && (a[u++] = p), u = vo(a, u, o, s, n, e, r), f && (u = bo(a, u, o, c, n, e, r), u = xo(a, u, l, n, e, r)), t.parts(a, u);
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
		let e = (g ??= Ra())(c, l);
		return e === ya || (to(c, l), e !== xa && (h = null, v = null, !0));
	}, w = () => p ??= To(c, l), T = () => {
		if (!ko(s, n, y)) return !1;
		let e = u, t = b;
		for (let n = 0; n < e.length; n++) if (i[e[n]] !== t[n]) return !1;
		return !0;
	}, E = () => {
		if (v === null || !T()) {
			v = S(void 0), Oo(s, n, y ??= Do());
			let e = u, t = b ??= [];
			for (let n = 0; n < e.length; n++) t[n] = i[e[n]];
		}
		return v;
	};
	return ((e) => {
		if (r) throw r;
		if (x(), (e == null ? Co : Eo(e, o, n, w)) !== So) return f ? _ > 0 ? (_ = 0, S(e)) : C() ? E() : S(e) : (_ = 0, E());
		if (_ > 0) return _--, S(e);
		if (f && !C()) return S(e);
		h ??= Ua(a);
		let t = h.get(n, e);
		if (t === za) return S(e);
		if (t !== ma) return t;
		let i = S(e);
		return h.set(n, e, void 0, i), i;
	});
}, No = (e, t) => {
	if (e.mode === "plain") return Ao(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? Mo(e, t) : jo(e, t), n(r)));
}, Po = (e, t) => {
	let n = {
		...e,
		...t
	};
	return e.twMergeConfig && t.twMergeConfig && (n.twMergeConfig = {
		...e.twMergeConfig,
		...t.twMergeConfig
	}), n;
}, Fo = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Io = (e, t) => {
	let n = (n, r) => {
		let i = ao(n, r), a = No(i, e(i.config));
		return Fo(a, i), t ? t(a, i, Fo) : a;
	};
	return {
		tv: n,
		createTV: (e) => (t, r) => n(t, r && e ? Po(e, r) : r ?? e)
	};
}, K = (e) => !e || e.indexOf(" ") === -1, Lo = (e, t) => {
	if (t === 0) return "";
	let n = e[0];
	for (let r = 1; r < t; r++) n += " " + e[r];
	return ra(n);
}, Ro = {
	parts: Lo,
	override: (e, t, n) => ia(e, t, n)
}, zo = (e) => {
	let t = (t) => K(t) ? t : e(t);
	return {
		parts: (e, n) => t(Lo(e, n)),
		override: (e, n, r) => t(ia(e, n, r))
	};
}, Bo = Io((e) => typeof e.twMerge == "function" ? zo(e.twMerge) : Ro);
Bo.tv;
var Vo = Bo.createTV, Ho = Vo(), Uo = Ho({
	extend: Ho({
		base: "focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2",
		variants: { isFocusVisible: {
			false: "outline-0",
			true: "outline-2"
		} },
		defaultVariants: { isFocusVisible: !1 }
	}),
	base: "outline-offset-(--focus-ring-offset) outline-ink forced-colors:outline-[Highlight]"
});
function Wo(e, t) {
	return rt(e, (e) => e ? `${t} ${e}` : t);
}
// ../ui/lib/Field.js
var q = Oe(), Go = Ho({ slots: {
	label: "w-fit cursor-default font-(family-name:--typeface-body) text-control font-(--field-label-font-weight) text-ink in-data-required:after:ms-0.5 in-data-required:after:text-muted in-data-required:after:content-['*'_/_'']",
	description: "font-(family-name:--typeface-body) text-control text-muted",
	error: "font-(family-name:--typeface-body) text-label text-danger"
} }), Ko = Go(), qo = "group/field flex flex-col gap-1", Jo = "in-data-readonly:bg-transparent in-data-readonly:shadow-[0_0_0_.5px_var(--edge)]";
function Yo(e) {
	return (0, q.jsx)(gt, {
		...e,
		className: Ko.label({ className: e.className })
	});
}
function Xo(e) {
	return (0, q.jsx)(qi, {
		...e,
		slot: "description",
		className: Ko.description({ className: e.className })
	});
}
function Zo(e) {
	return (0, q.jsx)(Yi, {
		...e,
		className: Wo(e.className, Ko.error())
	});
}
Ho({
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
var Qo = Ho({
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
}), $o = 6.5;
function es({ size: e, ...t }) {
	return (0, q.jsx)(on, {
		...t,
		className: rt(t.className, (t, { isIndeterminate: n }) => Qo({
			size: e,
			isIndeterminate: n
		}).base({ className: t })),
		children: ({ percentage: t = 0, isIndeterminate: n }) => {
			let r = Qo({
				size: e,
				isIndeterminate: n
			});
			return (0, q.jsxs)("svg", {
				"aria-hidden": "true",
				viewBox: "0 0 16 16",
				className: r.svg(),
				children: [(0, q.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: $o,
					className: r.track()
				}), (n || t > 0) && (0, q.jsx)("circle", {
					cx: "8",
					cy: "8",
					r: $o,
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
var ts = Ho({
	extend: Uo,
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
}), ns = "px-[round(1em*4/13,1px)]", rs = "inline-flex items-center gap-[round(1em*4/13,1px)] [&>svg]:my-[calc((1lh-1rem)/2)]", is = "opacity-0", as = "absolute inset-0 m-auto", os = (e) => typeof e == "string" || Array.isArray(e) && e.some((e) => typeof e == "string");
function ss({ variant: e, shape: t, size: n, align: r, start: i, end: a, ...o }) {
	return (0, q.jsx)(Ui, {
		...o,
		className: rt(o.className, (i) => ts({
			variant: e,
			shape: t,
			size: n,
			align: r,
			className: i
		})),
		children: rt(o.children, (e, { isPending: t }) => (0, q.jsxs)(q.Fragment, { children: [(0, q.jsxs)("span", {
			className: t ? `${rs} ${is}` : rs,
			children: [
				i,
				os(e) ? (0, q.jsx)("span", {
					className: ns,
					children: e
				}) : e,
				a
			]
		}), t && (0, q.jsx)(es, {
			"aria-label": "Pending",
			isIndeterminate: !0,
			className: as
		})] }))
	});
}
// ../ui/lib/glyphs.js
var cs = "size-4 shrink-0 fill-none stroke-current stroke-[1.5]", ls = ({ className: e = cs }) => (0, q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, q.jsx)("path", {
		d: "m3.5 8.5 3 3 6-7",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), us = ({ className: e = cs }) => (0, q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, q.jsx)("path", {
		d: "M4 8h8",
		strokeLinecap: "round"
	})
}), ds = ({ className: e = cs }) => (0, q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, q.jsx)("path", {
		d: "M8 4v8M4 8h8",
		strokeLinecap: "round"
	})
}), fs = ({ className: e = cs }) => (0, q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, q.jsx)("path", {
		d: "m4 6 4 4 4-4",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), ps = ({ className: e = cs }) => (0, q.jsx)("svg", {
	"aria-hidden": "true",
	viewBox: "0 0 16 16",
	className: e,
	children: (0, q.jsx)("path", {
		d: "m6 4 4 4-4 4",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), ms = class {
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
}, hs = class extends ms {
	filter(e, t, n) {
		let [r, i] = ys(e, t, this.firstChildKey, n), a = this.clone();
		return a.firstChildKey = r, a.lastChildKey = i, a;
	}
};
(class extends ms {
	static {
		this.type = "header";
	}
});
var gs = class extends ms {
	static {
		this.type = "loader";
	}
}, _s = class extends hs {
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
(class extends hs {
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
var vs = class {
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
		let t = new this.constructor(), [n, r] = ys(this, t, this.firstKey, e);
		return t?.commit(n, r), t;
	}
	constructor() {
		this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.frozen = !1, this.itemCount = 0;
	}
};
function ys(e, t, n, r) {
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
var bs = class {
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
}, xs = class e extends bs {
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
}, Ss = class extends bs {
	constructor(e) {
		super(null), this.nodeType = 11, this.ownerDocument = this, this.dirtyNodes = /* @__PURE__ */ new Set(), this.isSSR = !1, this.nodeId = 0, this.nodesByProps = /* @__PURE__ */ new WeakMap(), this.keyOwners = /* @__PURE__ */ new Map(), this.nextCollection = null, this.subscriptions = /* @__PURE__ */ new Set(), this.queuedRender = !1, this.inSubscription = !1, this.collection = e, this.nextCollection = e;
	}
	get isConnected() {
		return !0;
	}
	createElement(e) {
		return new xs(e, this);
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
		for (let e of this.dirtyNodes) e instanceof xs && (!e.isConnected || e.isHidden) ? this.removeNode(e) : e.updateChildIndices();
		for (let e of this.dirtyNodes) e instanceof xs ? (e.isConnected && !e.isHidden && (e.updateNode(), this.addNode(e)), e.node && this.dirtyNodes.delete(e), e.isMutated = !1) : this.dirtyNodes.delete(e);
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
function Cs(e) {
	let { children: t, items: n, idScope: r, addIdAndValue: i, dependencies: a = [] } = e, o = (0, I.useMemo)(() => void 0, [t]), s = (0, I.useMemo)(() => /* @__PURE__ */ new WeakMap(), [...a, o]);
	return (0, I.useMemo)(() => {
		if (n && typeof t == "function") {
			let e = [];
			for (let a of n) {
				let n = ws(a) ? a : null, o = n ? s.get(n) : null;
				if (!o) {
					o = t(a);
					let c = o.props.id ?? a?.key ?? a?.id;
					r != null && o.props.id == null && c != null && (c = r + ":" + c);
					let l = c ?? e.length;
					o = (0, I.cloneElement)(o, i ? {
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
function ws(e) {
	switch (typeof e) {
		case "object": return e != null;
		case "function":
		case "symbol": return !0;
		default: return !1;
	}
}
// ../../node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var Ts = /* @__PURE__ */ d(((e) => {
	var t = de();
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
})), Es = (/* @__PURE__ */ d(((e, t) => {
	t.exports = Ts();
})))(), Ds = /*#__PURE__*/ (0, I.createContext)(!1), Os = /*#__PURE__*/ (0, I.createContext)(null);
function ks(e) {
	if ((0, I.useContext)(Os)) return e.content;
	let { collection: t, document: n } = Ns(e.createCollection);
	return /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement(ft, null, /*#__PURE__*/ I.createElement(Os.Provider, { value: n }, e.content)), /*#__PURE__*/ I.createElement(As, {
		render: e.children,
		collection: t
	}));
}
function As({ collection: e, render: t }) {
	return t(e);
}
function js(e, t, n) {
	let r = Ve(), i = (0, I.useRef)(r);
	i.current = r;
	let a = (0, I.useCallback)(() => i.current ? n() : t(), [t, n]);
	return (0, Es.useSyncExternalStore)(e, a);
}
var Ms = typeof I.useSyncExternalStore == "function" ? I.useSyncExternalStore : js;
function Ns(e) {
	let [t] = (0, I.useState)(() => new Ss(e?.() || new vs()));
	return {
		collection: Ms((0, I.useCallback)((e) => t.subscribe(e), [t]), (0, I.useCallback)(() => {
			let e = t.getCollection();
			return t.isSSR && t.resetAfterSSR(), e;
		}, [t]), (0, I.useCallback)(() => (t.isSSR = !0, t.getCollection()), [t])),
		document: t
	};
}
var Ps = /*#__PURE__*/ (0, I.createContext)(null);
function Fs(e) {
	return class extends ms {
		static {
			this.type = e;
		}
	};
}
function Is(e, t, n, r, i, a) {
	typeof e == "string" && (e = Fs(e));
	let o = (0, I.useCallback)((i) => {
		i?.setProps(t, n, e, r, a);
	}, [
		t,
		n,
		r,
		a,
		e
	]), s = (0, I.useContext)(Ps);
	if (s) {
		let o = s.ownerDocument.nodesByProps.get(t);
		return o || (o = s.ownerDocument.createElement(e.type), o.setProps(t, n, e, r, a), s.appendChild(o), s.ownerDocument.updateCollection(), s.ownerDocument.nodesByProps.set(t, o)), i ? /*#__PURE__*/ I.createElement(Ps.Provider, { value: o }, i) : null;
	}
	return /*#__PURE__*/ I.createElement(e.type, { ref: o }, i);
}
function Ls(e, t) {
	let n = ({ node: e }) => t(e.props, e.props.ref, e), r = (0, I.forwardRef)((r, i) => {
		let a = (0, I.useContext)(ti);
		if (!(0, I.useContext)(Ds)) {
			if (t.length >= 3) throw Error(t.name + " cannot be rendered outside a collection.");
			return t(r, i);
		}
		return Is(e, r, i, "children" in r ? r.children : null, null, (e) => /*#__PURE__*/ I.createElement(ti.Provider, { value: a }, /*#__PURE__*/ I.createElement(n, { node: e })));
	});
	return r.displayName = t.name, r;
}
function Rs(e) {
	return Cs({
		...e,
		addIdAndValue: !0
	});
}
var zs = /*#__PURE__*/ (0, I.createContext)(null);
function Bs(e) {
	let t = (0, I.useContext)(zs), n = (t?.dependencies || []).concat(e.dependencies), r = e.idScope ?? t?.idScope, i = Rs({
		...e,
		idScope: r,
		dependencies: n
	});
	return (0, I.useContext)(Os) && (i = /*#__PURE__*/ I.createElement(Vs, null, i)), t = (0, I.useMemo)(() => ({
		dependencies: n,
		idScope: r
	}), [r, ...n]), /*#__PURE__*/ I.createElement(zs.Provider, { value: t }, i);
}
function Vs({ children: e }) {
	let t = (0, I.useContext)(Os), n = (0, I.useMemo)(() => /*#__PURE__*/ I.createElement(Os.Provider, { value: null }, /*#__PURE__*/ I.createElement(Ds.Provider, { value: !0 }, e)), [e]);
	return Ve() ? /*#__PURE__*/ I.createElement(Ps.Provider, { value: t }, n) : /*#__PURE__*/ (0, yi.createPortal)(n, t);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Collection.mjs
var Hs = /*#__PURE__*/ (0, I.createContext)(null), Us = {
	CollectionRoot({ collection: e, renderDropIndicator: t }) {
		return Ws(e, null, t);
	},
	CollectionBranch({ collection: e, parent: t, renderDropIndicator: n }) {
		return Ws(e, t, n);
	}
};
function Ws(e, t, n) {
	return Cs({
		items: t ? e.getChildren(t.key) : e,
		dependencies: [n],
		children(t) {
			if (t.type === "content") return /*#__PURE__*/ I.createElement(I.Fragment, null);
			let r = t.render(t);
			return !n || t.type !== "item" ? r : /*#__PURE__*/ I.createElement(I.Fragment, null, n({
				type: "item",
				key: t.key,
				dropPosition: "before"
			}), r, Gs(e, t, n));
		}
	});
}
function Gs(e, t, n) {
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
			/*#__PURE__*/ (0, I.isValidElement)(t) && s.push(/*#__PURE__*/ (0, I.cloneElement)(t, { key: `${r.key}-after` })), r = r.parentKey == null ? null : e.getItem(r.parentKey);
		}
	}
	return s;
}
var Ks = /*#__PURE__*/ (0, I.createContext)(Us);
function qs(e) {
	return (0, I.useMemo)(() => e == null ? null : /* @__PURE__ */ new Set([e]), [e]);
}
// ../../node_modules/.pnpm/@internationalized+string@3.2.10/node_modules/@internationalized/string/dist/private/LocalizedStringDictionary.mjs
var Js = Symbol.for("react-aria.i18n.locale"), Ys = Symbol.for("react-aria.i18n.strings"), Xs = void 0, Zs = class e {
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
		return t || (t = Qs(e, this.strings, this.defaultLocale), this.strings[e] = t), t;
	}
	static getGlobalDictionaryForPackage(t) {
		if (typeof window > "u") return null;
		let n = window[Js];
		if (Xs === void 0) {
			let t = window[Ys];
			if (!t) return null;
			Xs = {};
			for (let r in t) Xs[r] = new e({ [n]: t[r] }, n);
		}
		let r = Xs?.[t];
		if (!r) throw Error(`Strings for package "${t}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`);
		return r;
	}
};
function Qs(e, t, n = "en-US") {
	if (t[e]) return t[e];
	let r = $s(e), i = ec(e);
	if (i && t[`${r}-${i}`]) return t[`${r}-${i}`];
	if (t[r]) return t[r];
	for (let e in t) if (e.startsWith(r + "-")) return t[e];
	return t[n];
}
function $s(e) {
	return Intl.Locale ? new Intl.Locale(e).language : e.split("-")[0];
}
function ec(e) {
	if (Intl.Locale) return new Intl.Locale(e).script;
}
// ../../node_modules/.pnpm/@internationalized+string@3.2.10/node_modules/@internationalized/string/dist/private/LocalizedStringFormatter.mjs
var tc = /* @__PURE__ */ new Map(), nc = /* @__PURE__ */ new Map(), rc = class {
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
		let i = this.locale + ":" + n, a = tc.get(i);
		return a || (a = new Intl.PluralRules(this.locale, { type: n }), tc.set(i, a)), r = t[a.select(e)] || t.other, typeof r == "function" ? r() : r;
	}
	number(e) {
		let t = nc.get(this.locale);
		return t || (t = new Intl.NumberFormat(this.locale), nc.set(this.locale, t)), t.format(e);
	}
	select(e, t) {
		let n = e[t] || e.other;
		return typeof n == "function" ? n() : n;
	}
}, ic = /* @__PURE__ */ new WeakMap();
function ac(e) {
	let t = ic.get(e);
	return t || (t = new Zs(e), ic.set(e, t)), t;
}
function oc(e, t) {
	return t && Zs.getGlobalDictionaryForPackage(t) || ac(e);
}
function sc(e, t) {
	let { locale: n } = Ft(), r = oc(e, t);
	return (0, I.useMemo)(() => new rc(n, r), [n, r]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/constants.mjs
var cc = "react-aria-clear-focus", lc = "react-aria-focus";
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/virtualFocus.mjs
function uc(e) {
	let t = pc(V(e));
	t !== e && (t && dc(t, e), e && fc(e, t));
}
function dc(e, t) {
	e.dispatchEvent(new FocusEvent("blur", { relatedTarget: t })), e.dispatchEvent(new FocusEvent("focusout", {
		bubbles: !0,
		relatedTarget: t
	}));
}
function fc(e, t) {
	e.dispatchEvent(new FocusEvent("focus", { relatedTarget: t })), e.dispatchEvent(new FocusEvent("focusin", {
		bubbles: !0,
		relatedTarget: t
	}));
}
function pc(e) {
	let t = U(e), n = t?.getAttribute("aria-activedescendant");
	return n && e.getElementById(n) || t;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/keyboard.mjs
var mc = 100, hc = 600, J = {
	isOpen: !1,
	screenWidth: 0,
	screenHeight: 0,
	screenAngle: 0,
	screenTimeout: 0,
	startTimeStamp: 0,
	endTimeStamp: 0,
	resizeTimeStamp: 0,
	resizeTimeout: 0
}, gc = /* @__PURE__ */ new Set([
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
function _c() {
	let e = Number(window.visualViewport?.width ?? window.innerWidth), t = Number(window.visualViewport?.height ?? window.innerHeight), n = Number(window.visualViewport?.scale ?? 1);
	return {
		width: e * n,
		height: t * n,
		angle: window.screen.orientation?.angle ?? 0
	};
}
function vc(e) {
	J.resizeTimeStamp <= e.timeStamp + 50 && (J.resizeTimeStamp = e.timeStamp + 150, window.clearTimeout(J.resizeTimeout), J.resizeTimeout = window.setTimeout(yc, 150));
}
function yc() {
	let e = ui("viewport");
	if (Xn() && e?.includes("overlays-content")) return;
	let t = performance.now(), n = _c(), r = t - J.startTimeStamp, i = J.screenHeight - n.height, a = J.screenAngle - n.angle;
	Math.abs(a) % 180 && J.screenWidth - n.height < mc && (J.screenWidth = n.width, J.screenHeight = n.height, J.screenAngle = n.angle, i = 0), r > hc && (window.clearTimeout(J.screenTimeout), J.screenTimeout = window.setTimeout(() => {
		let e = wc(document.hasFocus() ? U() : null), t = _c();
		Math.abs(J.screenAngle - t.angle) % 180 || J.isOpen && e || (J.screenWidth = t.width, J.screenHeight = t.height, J.screenAngle = t.angle, J.isOpen = !1);
	}, hc)), r <= hc && i >= mc && (J.endTimeStamp = t), J.isOpen = i >= mc;
}
function bc() {
	let e = _c(), t = J.screenAngle - e.angle;
	if (Math.abs(t) % 180 && !J.isOpen) {
		let e = J.screenWidth;
		J.screenWidth = J.screenHeight, J.screenHeight = e;
	}
	J.isOpen || (J.screenAngle = e.angle);
}
function xc(e) {
	let t = wc(W(e)), n = performance.now(), r = _c(), i = J.screenHeight - r.height;
	i < mc && t && (J.screenWidth = r.width, J.screenHeight = r.height, J.screenAngle = r.angle, J.startTimeStamp = n), t && window.clearTimeout(J.screenTimeout), i >= mc && t && (J.endTimeStamp = n);
}
function Sc() {
	let e = _c();
	vn(window.visualViewport, "resize", Jn() ? yc : vc), vn(window.screen.orientation, "change", bc), vn(window, "focus", xc, {
		capture: !0,
		passive: !0
	}), J.screenWidth = e.width, J.screenHeight = e.height, J.screenAngle = e.angle;
}
typeof document < "u" && (document.readyState === "loading" ? vn(document, "DOMContentLoaded", Sc) : Sc());
function Cc() {
	let e = ui("viewport");
	return Xn() && e?.includes("overlays-content") ? !1 : J.isOpen ? !0 : J.startTimeStamp ? J.endTimeStamp >= J.startTimeStamp ? !0 : performance.now() - J.startTimeStamp <= hc ? J.endTimeStamp > 0 || window.navigator.maxTouchPoints > 0 : !1 : window.navigator.maxTouchPoints > 0;
}
function wc(e) {
	if (!(e instanceof Element) || !Mn(e)) return !1;
	let t = e instanceof HTMLTextAreaElement, n = e instanceof HTMLElement && e.isContentEditable, r = e instanceof HTMLInputElement && !gc.has(e.type);
	return t || n || r;
}
function Tc(e) {
	return Un() ? e.metaKey : e.ctrlKey;
}
function Ec() {
	return J.isOpen;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useEvent.mjs
function Dc(e, t, n, r) {
	let i = hi(n), a = n == null;
	(0, I.useEffect)(() => {
		if (!(a || e.current == null)) return vn(e.current, t, i, r);
	}, [
		e,
		t,
		r,
		a
	]);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/utils/useControlledState.mjs
var Oc = I.useInsertionEffect ?? I.useLayoutEffect;
function kc(e, t, n) {
	let [r, i] = (0, I.useState)(e || t), a = (0, I.useRef)(r), o = (0, I.useRef)(e !== void 0), s = e !== void 0;
	(0, I.useEffect)(() => {
		o.current, o.current = s;
	}, [s]);
	let c = s ? e : r;
	Oc(() => {
		a.current = c;
	});
	let [, l] = (0, I.useReducer)(() => ({}), {});
	return [c, (0, I.useCallback)((e, ...t) => {
		let r = typeof e == "function" ? e(a.current) : e;
		Object.is(a.current, r) || (a.current = r, i(r), l(), n?.(r, ...t));
	}, [n])];
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Autocomplete.mjs
var Ac = /*#__PURE__*/ (0, I.createContext)(null), jc = /*#__PURE__*/ (0, I.createContext)(null), Mc = /*#__PURE__*/ (0, I.createContext)({}), Nc = /*#__PURE__*/ (0, I.createContext)({}), Pc = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	return [e, t] = at(e, t, Nc), /*#__PURE__*/ I.createElement(ut.kbd, {
		dir: "ltr",
		...e,
		ref: t
	});
}), Fc = /*#__PURE__*/ (0, I.createContext)({ placement: "bottom" }), Ic = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, Fc);
	let n = e.placement, r = {
		position: "absolute",
		transform: n === "top" || n === "bottom" ? "translateX(-50%)" : "translateY(-50%)"
	};
	n != null && (r[n] = "100%");
	let i = z({
		...e,
		defaultClassName: "react-aria-OverlayArrow",
		values: { placement: n }
	});
	i.style && Object.keys(i.style).forEach((e) => i.style[e] === void 0 && delete i.style[e]);
	let a = B(e);
	return /*#__PURE__*/ I.createElement(ut.div, {
		...a,
		...i,
		style: {
			...r,
			...i.style
		},
		ref: t,
		"data-placement": n
	});
}), Lc = class {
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
		if (!H(this.root, e)) throw Error("Cannot set currentNode to a node that is not contained by the root node.");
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
		return H(e, t) ? (t && (this.currentNode = t), t) : (this.currentNode = e, null);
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
function Rc(e, t, n, r) {
	return Sn() ? new Lc(e, t, n, r) : e.createTreeWalker(t, n, r);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/ariaHideOutside.mjs
var zc = typeof HTMLElement < "u" && "inert" in HTMLElement.prototype;
function Bc(e) {
	return e.dataset.liveAnnouncer === "true" || e.dataset.reactAriaTopLayer !== void 0;
}
var Vc = /* @__PURE__ */ new WeakMap(), Hc = [];
function Uc(e, t) {
	let n = pn(e?.[0]), r = t instanceof n.Element ? { root: t } : t, i = r?.root ?? document.body, a = r?.shouldUseInert && zc, o = new Set(e), s = /* @__PURE__ */ new Set(), c = (e) => a && e instanceof n.HTMLElement ? e.inert : e.getAttribute("aria-hidden") === "true", l = (e, t) => {
		a && e instanceof n.HTMLElement ? e.inert = t : t ? e.setAttribute("aria-hidden", "true") : (e.removeAttribute("aria-hidden"), e instanceof n.HTMLElement && (e.inert = !1));
	}, u = /* @__PURE__ */ new Set();
	if (Sn()) {
		let t = i.getRootNode();
		for (let n of e) {
			let e = n.getRootNode();
			for (; _n(e) && e !== t;) u.add(e), e = e.host.getRootNode();
		}
	}
	let d = (e) => {
		for (let t of e.querySelectorAll("[data-live-announcer], [data-react-aria-top-layer]")) o.add(t);
		let t = (e) => {
			if (s.has(e) || o.has(e) || e.parentElement && s.has(e.parentElement) && e.parentElement.getAttribute("role") !== "row") return NodeFilter.FILTER_REJECT;
			for (let t of o) if (H(e, t)) return NodeFilter.FILTER_SKIP;
			return NodeFilter.FILTER_ACCEPT;
		}, n = Rc(V(e), e, NodeFilter.SHOW_ELEMENT, { acceptNode: t }), r = t(e);
		if (r === NodeFilter.FILTER_ACCEPT && f(e), r !== NodeFilter.FILTER_REJECT) {
			let e = n.nextNode();
			for (; e != null;) f(e), e = n.nextNode();
		}
	}, f = (e) => {
		let t = Vc.get(e) ?? 0;
		c(e) && t === 0 || (t === 0 && l(e, !0), s.add(e), Vc.set(e, t + 1));
	};
	Hc.length && Hc[Hc.length - 1].disconnect(), d(i);
	let p = new MutationObserver((e) => {
		for (let t of e) if (t.type === "childList") {
			if (t.target.isConnected && ![...o, ...s].some((e) => H(e, t.target))) for (let e of t.addedNodes) (e instanceof HTMLElement || e instanceof SVGElement) && Bc(e) ? o.add(e) : e instanceof Element && d(e);
			if (Sn()) {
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
	if (Sn()) for (let e of u) {
		let t = new MutationObserver((e) => {
			for (let t of e) if (t.type === "childList") {
				if (t.target.isConnected && ![...o, ...s].some((e) => H(e, t.target))) for (let e of t.addedNodes) (e instanceof HTMLElement || e instanceof SVGElement) && Bc(e) ? o.add(e) : e instanceof Element && d(e);
				if (Sn()) {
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
	return Hc.push(h), () => {
		if (p.disconnect(), Sn()) for (let e of m) e.disconnect();
		for (let e of s) {
			let t = Vc.get(e);
			t != null && (t === 1 ? (l(e, !1), Vc.delete(e)) : Vc.set(e, t - 1));
		}
		h === Hc[Hc.length - 1] ? (Hc.pop(), Hc.length && Hc[Hc.length - 1].observe()) : Hc.splice(Hc.indexOf(h), 1);
	};
}
function Wc(e) {
	let t = Hc[Hc.length - 1];
	if (t && !t.visibleNodes.has(e)) return t.visibleNodes.add(e), () => {
		t.visibleNodes.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/calculatePosition.mjs
var Gc = {
	top: "top",
	bottom: "top",
	left: "left",
	right: "left"
}, Kc = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, qc = {
	top: "left",
	left: "top"
}, Jc = {
	top: "height",
	left: "width"
}, Yc = {
	width: "totalWidth",
	height: "totalHeight"
}, Xc = {}, Zc = () => typeof document < "u" ? window.visualViewport : null;
function Qc(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = {}, l = (t?.scale ?? 1) > 1;
	if (e.tagName === "BODY" || e.tagName === "HTML") {
		let l = document.documentElement;
		i = l.clientWidth, a = l.clientHeight, n = t?.width ?? i, r = t?.height ?? a, c.top = l.scrollTop || e.scrollTop, c.left = l.scrollLeft || e.scrollLeft, t && (o = Math.max(0, t.pageTop - (c.top ?? 0)), s = Math.max(0, t.pageLeft - (c.left ?? 0)));
	} else ({width: n, height: r, top: o, left: s} = ll(e, !1)), c.top = e.scrollTop, c.left = e.scrollLeft, i = n, a = r;
	return Jn() && (e.tagName === "BODY" || e.tagName === "HTML") && l && (c.top = 0, c.left = 0, o = t?.pageTop ?? 0, s = t?.pageLeft ?? 0), {
		width: n,
		height: r,
		totalWidth: i,
		totalHeight: a,
		scroll: c,
		top: o,
		left: s
	};
}
function $c(e) {
	return {
		top: e.scrollTop,
		left: e.scrollLeft,
		width: e.scrollWidth,
		height: e.scrollHeight
	};
}
function el(e, t, n, r, i, a, o) {
	let s = i.scroll[e] ?? 0, c = r[Jc[e]], l = o[e] + r.scroll[Gc[e]] + a, u = o[e] + r.scroll[Gc[e]] + c - a, d = t - s + r.scroll[Gc[e]] + o[e] - r[Gc[e]], f = t - s + n + r.scroll[Gc[e]] + o[e] - r[Gc[e]];
	return d < l ? l - d : f > u ? Math.max(u - f, l - d) : 0;
}
function tl(e) {
	let t = window.getComputedStyle(e);
	return {
		top: parseInt(t.marginTop, 10) || 0,
		bottom: parseInt(t.marginBottom, 10) || 0,
		left: parseInt(t.marginLeft, 10) || 0,
		right: parseInt(t.marginRight, 10) || 0
	};
}
function nl(e) {
	if (Xc[e]) return Xc[e];
	let [t, n] = e.split(" "), r = Gc[t] || "right", i = qc[r];
	Gc[n] || (n = "center");
	let a = Jc[r], o = Jc[i];
	return Xc[e] = {
		placement: t,
		crossPlacement: n,
		axis: r,
		crossAxis: i,
		size: a,
		crossSize: o
	}, Xc[e];
}
function rl(e, t, n, r, i, a, o, s, c, l, u) {
	let { placement: d, crossPlacement: f, axis: p, crossAxis: m, size: h, crossSize: g } = r, _ = {};
	_[m] = e[m] ?? 0, f === "center" ? _[m] += ((e[g] ?? 0) - (n[g] ?? 0)) / 2 : f !== m && (_[m] += (e[g] ?? 0) - (n[g] ?? 0)), _[m] += a;
	let v = e[m] - n[g] + c + l, y = e[m] + e[g] - c - l;
	if (_[m] = en(_[m], v, y), d === p) {
		let t = s ? u[h] : u[Yc[h]];
		_[Kc[p]] = Math.floor(t - e[p] + i);
	} else _[p] = Math.floor(e[p] + e[h] + i);
	return _;
}
function il(e, t, n, r, i, a, o, s, c, l, u) {
	let d = (e.top == null ? c[Yc.height] - (e.bottom ?? 0) - o : e.top) - (c.scroll.top ?? 0), f = l ? n.top : 0, p = {
		top: Math.max(t.top + f, (u?.offsetTop ?? t.top) + f),
		bottom: Math.min(t.top + t.height + f, (u?.offsetTop ?? 0) + (u?.height ?? 0))
	};
	return s === "top" ? Math.max(0, d + o - p.top - ((i.top ?? 0) + (i.bottom ?? 0) + a)) : Math.max(0, p.bottom - d - ((i.top ?? 0) + (i.bottom ?? 0) + a));
}
function al(e, t, n, r, i, a, o, s) {
	let { placement: c, axis: l, size: u } = a;
	return c === l ? Math.max(0, n[l] - (o.scroll[l] ?? 0) - (e[l] + (s ? t[l] : 0)) - (r[l] ?? 0) - r[Kc[l]] - i) : Math.max(0, e[u] + e[l] + (s ? t[l] : 0) - n[l] - n[u] + (o.scroll[l] ?? 0) - (r[l] ?? 0) - r[Kc[l]] - i);
}
function ol(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _) {
	let v = nl(e), { size: y, crossAxis: b, crossSize: x, placement: S, crossPlacement: C } = v, w = rl(t, s, n, v, u, d, l, f, m, h, c), T = u, E = al(s, l, t, i, a + u, v, c, g);
	if (o && n[y] > E) {
		let e = nl(`${Kc[S]} ${C}`), r = rl(t, s, n, e, u, d, l, f, m, h, c);
		al(s, l, t, i, a + u, e, c, g) > E && (v = e, w = r, T = u);
	}
	let D = "bottom";
	v.axis === "top" ? v.placement === "top" ? D = "top" : v.placement === "bottom" && (D = "bottom") : v.crossAxis === "top" && (v.crossPlacement === "top" ? D = "bottom" : v.crossPlacement === "bottom" && (D = "top"));
	let O = el(b, w[b], n[x], s, c, a, l);
	w[b] += O;
	let k = il(w, s, l, f, i, a, n.height, D, c, g, _);
	p && p < k && (k = p), n.height = Math.min(n.height, k), w = rl(t, s, n, v, T, d, l, f, m, h, c), O = el(b, w[b], n[x], s, c, a, l), w[b] += O;
	let A = {}, j = t[b] - w[b] - i[Gc[b]], M = j + .5 * t[x], ee = m / 2 + h, N = Gc[b] === "left" ? (i.left ?? 0) + (i.right ?? 0) : (i.top ?? 0) + (i.bottom ?? 0), te = n[x] - N - m / 2 - h;
	A[b] = en(en(M, t[b] + m / 2 - (w[b] + i[Gc[b]]), t[b] + t[x] - m / 2 - (w[b] + i[Gc[b]])), ee, te), {placement: S, crossPlacement: C} = v, m ? j = A[b] : C === "right" ? j += t[x] : C === "center" && (j += t[x] / 2);
	let ne = S === "left" || S === "top" ? n[y] : 0, P = {
		x: S === "top" || S === "bottom" ? j : ne,
		y: S === "left" || S === "right" ? j : ne
	};
	return {
		position: w,
		maxHeight: k,
		arrowOffsetLeft: A.left,
		arrowOffsetTop: A.top,
		placement: S,
		triggerAnchorPoint: P
	};
}
function sl(e) {
	let { placement: t, targetNode: n, overlayNode: r, scrollNode: i, padding: a, shouldFlip: o, boundaryElement: s, offset: c, crossOffset: l, maxHeight: u, arrowSize: d = 0, arrowBoundaryOffset: f = 0, targetRect: p } = e, m = Zc(), h = r instanceof HTMLElement ? dl(r) : document.documentElement, g = h === document.documentElement, _ = window.getComputedStyle(h).position, v = !!_ && _ !== "static", y = g ? ll(n, !1, p) : ul(n, h, !1, p);
	if (!g) {
		let { marginTop: e, marginLeft: t } = window.getComputedStyle(n);
		y.top += parseInt(e, 10) || 0, y.left += parseInt(t, 10) || 0;
	}
	let b = ll(r, !0), x = tl(r);
	b.width += (x.left ?? 0) + (x.right ?? 0), b.height += (x.top ?? 0) + (x.bottom ?? 0);
	let S = $c(i), C = Qc(s, m), w = Qc(h, m), T;
	if ((s.tagName === "BODY" || s.tagName === "HTML") && !g) {
		let e = cl(h, !1);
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
	} : ul(s, h, !1);
	let E = H(s, h);
	return ol(t, y, b, S, x, a, o, C, w, T, c, l, v, u, d, f, E, m);
}
function cl(e, t) {
	let { top: n, left: r, width: i, height: a } = e.getBoundingClientRect();
	return t && e instanceof e.ownerDocument.defaultView.HTMLElement && (i = e.offsetWidth, a = e.offsetHeight), {
		top: n,
		left: r,
		width: i,
		height: a
	};
}
function ll(e, t, n) {
	let { top: r, left: i, width: a, height: o } = n || cl(e, t), { scrollTop: s, scrollLeft: c, clientTop: l, clientLeft: u } = document.documentElement;
	return {
		top: r + s - l,
		left: i + c - u,
		width: a,
		height: o
	};
}
function ul(e, t, n, r) {
	let i = window.getComputedStyle(e), a;
	if (i.position === "fixed") a = r || cl(e, n);
	else {
		a = ll(e, n, r);
		let i = ll(t, n), o = window.getComputedStyle(t);
		i.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop, i.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft, a.top -= i.top, a.left -= i.left;
	}
	return a.top -= parseInt(i.marginTop, 10) || 0, a.left -= parseInt(i.marginLeft, 10) || 0, a;
}
function dl(e) {
	let t = e.offsetParent;
	if (t && t === document.body && window.getComputedStyle(t).position === "static" && !fl(t) && (t = document.documentElement), t == null) for (t = e.parentElement; t && !fl(t);) t = t.parentElement;
	return t || document.documentElement;
}
function fl(e) {
	let t = window.getComputedStyle(e);
	return t.transform !== "none" || /transform|perspective/.test(t.willChange) || t.filter !== "none" || t.contain === "paint" || "backdropFilter" in t && t.backdropFilter !== "none" || "WebkitBackdropFilter" in t && t.WebkitBackdropFilter !== "none";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useCloseOnScroll.mjs
var pl = /* @__PURE__ */ new WeakMap();
function ml(e) {
	let { triggerRef: t, isOpen: n, onClose: r } = e;
	(0, I.useEffect)(() => !n || r === null ? void 0 : vn(Cn(t.current), "scroll", (e) => {
		let n = W(e);
		if (!t.current || n instanceof Node && !H(n, t.current) || n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) return;
		let i = r || pl.get(t.current);
		i && i();
	}, !0), [
		n,
		r,
		t
	]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useResizeObserver.mjs
function hl() {
	return window.ResizeObserver !== void 0;
}
function gl(e) {
	let { ref: t, box: n, onResize: r } = e, i = hi(r);
	(0, I.useEffect)(() => {
		let e = t?.current;
		if (e) {
			if (hl()) {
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
var _l = typeof document < "u" ? window.visualViewport : null;
function vl(e) {
	let { direction: t } = Ft(), { arrowSize: n, targetRef: r, overlayRef: i, arrowRef: a, scrollRef: o = i, placement: s = "bottom", containerPadding: c = 12, shouldFlip: l = !0, boundaryElement: u = typeof document < "u" ? document.body : null, offset: d = 0, crossOffset: f = 0, shouldUpdatePosition: p = !0, isOpen: m = !0, onClose: h, maxHeight: g, arrowBoundaryOffset: _ = 0, getTargetRect: v } = e, [y, b] = (0, I.useState)(null), x = [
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
	], S = (0, I.useRef)(_l?.scale);
	(0, I.useEffect)(() => {
		m && (S.current = _l?.scale);
	}, [m]);
	let C = (0, I.useCallback)(() => {
		if (p === !1 || !m || !i.current || !r.current || !u || _l?.scale !== S.current) return;
		let e = null;
		if (o.current && wn(o.current)) {
			let t = U()?.getBoundingClientRect(), n = o.current.getBoundingClientRect();
			e = {
				type: "top",
				offset: (t?.top ?? 0) - n.top
			}, e.offset > n.height / 2 && (e.type = "bottom", e.offset = (t?.bottom ?? 0) - n.bottom);
		}
		let h = i.current;
		!g && i.current && (h.style.top = "0px", h.style.bottom = "", h.style.maxHeight = (window.visualViewport?.height ?? window.innerHeight) + "px");
		let y = sl({
			placement: bl(s, t),
			overlayNode: i.current,
			targetNode: r.current,
			scrollNode: o.current || i.current,
			padding: c,
			shouldFlip: l,
			boundaryElement: u,
			offset: d,
			crossOffset: f,
			maxHeight: g,
			arrowSize: n ?? (a?.current ? cl(a.current, !0).width : 0),
			arrowBoundaryOffset: _,
			targetRect: v?.(r.current)
		});
		if (!y.position) return;
		h.style.top = "", h.style.bottom = "", h.style.left = "", h.style.right = "", Object.keys(y.position).forEach((e) => h.style[e] = y.position[e] + "px"), h.style.maxHeight = y.maxHeight == null ? "" : y.maxHeight + "px";
		let x = U();
		if (e && x && o.current) {
			let t = x.getBoundingClientRect(), n = o.current.getBoundingClientRect(), r = t[e.type] - n[e.type];
			o.current.scrollTop += r - e.offset;
		}
		b(y);
	}, x);
	L(C, x), yl(C), gl({
		ref: i,
		onResize: C
	}), gl({
		ref: r,
		onResize: C
	});
	let w = (0, I.useRef)(!1);
	L(() => {
		let e, t = () => {
			w.current = !0, clearTimeout(e), e = setTimeout(() => {
				w.current = !1;
			}, 500), C();
		}, n = () => {
			w.current && t();
		};
		_l?.addEventListener("resize", t), _l?.addEventListener("scroll", n);
		let r = vn(Cn(window), "scroll", n);
		return () => {
			_l?.removeEventListener("resize", t), _l?.removeEventListener("scroll", n), r();
		};
	}, [C]);
	let T = (0, I.useCallback)(() => {
		w.current || h?.();
	}, [h, w]);
	return ml({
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
function yl(e) {
	L(() => (window.addEventListener("resize", e, !1), () => {
		window.removeEventListener("resize", e, !1);
	}), [e]);
}
function bl(e, t) {
	return t === "rtl" ? e.replace("start", "right").replace("end", "left") : e.replace("start", "left").replace("end", "right");
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/focus/FocusScope.mjs
var xl = /*#__PURE__*/ I.createContext(null), Sl = "react-aria-focus-scope-restore", Cl = null;
function wl(e) {
	let { children: t, contain: n, restoreFocus: r, autoFocus: i } = e, a = (0, I.useRef)(null), o = (0, I.useRef)(null), s = (0, I.useRef)([]), { parentNode: c } = (0, I.useContext)(xl) || {}, l = (0, I.useMemo)(() => new Jl({ scopeRef: s }), [s]);
	L(() => {
		let e = c || Yl.root;
		if (Yl.getTreeNode(e.scopeRef) && Cl && !Fl(Cl, e.scopeRef)) {
			let t = Yl.getTreeNode(Cl);
			t && (e = t);
		}
		e.addChild(l), Yl.addNode(l);
	}, [l, c]), L(() => {
		let e = Yl.getTreeNode(s);
		e && (e.contain = !!n);
	}, [n]), L(() => {
		let e = a.current?.nextSibling, t = [], n = (e) => e.stopPropagation();
		for (; e && e !== o.current;) t.push(e), e.addEventListener(Sl, n), e = e.nextSibling;
		return s.current = t, () => {
			for (let e of t) e.removeEventListener(Sl, n);
		};
	}, [t]), Bl(s, r, n), Al(s, n), Hl(s, r, n), zl(s, i), (0, I.useEffect)(() => {
		let e = U(V(s.current ? s.current[0] : void 0)), t = null;
		if (Ml(e, s.current)) {
			for (let n of Yl.traverse()) n.scopeRef && Ml(e, n.scopeRef.current) && (t = n);
			t === Yl.getTreeNode(s) && (Cl = t.scopeRef);
		}
	}, [s]), L(() => () => {
		let e = Yl.getTreeNode(s)?.parent?.scopeRef ?? null;
		s !== Cl && !Fl(s, Cl) || e && !Yl.getTreeNode(e) || (Cl = e), Yl.removeTreeNode(s);
	}, [s]);
	let u = (0, I.useMemo)(() => Tl(s), []), d = (0, I.useMemo)(() => ({
		focusManager: u,
		parentNode: l
	}), [l, u]);
	return /*#__PURE__*/ I.createElement(xl.Provider, { value: d }, /*#__PURE__*/ I.createElement("span", {
		"data-focus-scope-start": !0,
		hidden: !0,
		ref: a
	}), t, /*#__PURE__*/ I.createElement("span", {
		"data-focus-scope-end": !0,
		hidden: !0,
		ref: o
	}));
}
function Tl(e) {
	return {
		focusNext(t = {}) {
			let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || U(V(n[0] ?? void 0)), c = n[0].previousElementSibling, l = Wl(El(n), {
				tabbable: i,
				accept: o
			}, n);
			l.currentNode = Ml(s, n) ? s : c;
			let u = l.nextNode();
			return !u && a && (l.currentNode = c, u = l.nextNode()), u && Il(u, !0), u;
		},
		focusPrevious(t = {}) {
			let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || U(V(n[0] ?? void 0)), c = n[n.length - 1].nextElementSibling, l = Wl(El(n), {
				tabbable: i,
				accept: o
			}, n);
			l.currentNode = Ml(s, n) ? s : c;
			let u = l.previousNode();
			return !u && a && (l.currentNode = c, u = l.previousNode()), u && Il(u, !0), u;
		},
		focusFirst(t = {}) {
			let n = e.current, { tabbable: r, accept: i } = t, a = Wl(El(n), {
				tabbable: r,
				accept: i
			}, n);
			a.currentNode = n[0].previousElementSibling;
			let o = a.nextNode();
			return o && Il(o, !0), o;
		},
		focusLast(t = {}) {
			let n = e.current, { tabbable: r, accept: i } = t, a = Wl(El(n), {
				tabbable: r,
				accept: i
			}, n);
			a.currentNode = n[n.length - 1].nextElementSibling;
			let o = a.previousNode();
			return o && Il(o, !0), o;
		}
	};
}
function El(e) {
	return e[0].parentElement;
}
function Dl(e) {
	let t = Yl.getTreeNode(Cl);
	for (; t && t.scopeRef !== e;) {
		if (t.contain) return !1;
		t = t.parent;
	}
	return !0;
}
function Ol(e) {
	if (!e.form) return Array.from(V(e).querySelectorAll(`input[type="radio"][name="${CSS.escape(e.name)}"]`)).filter((e) => !e.form);
	let t = e.form.elements.namedItem(e.name), n = pn(e);
	return t instanceof n.RadioNodeList ? Array.from(t).filter((e) => e instanceof n.HTMLInputElement) : t instanceof n.HTMLInputElement ? [t] : [];
}
function kl(e) {
	if (e.checked) return !0;
	let t = Ol(e);
	return t.length > 0 && !t.some((e) => e.checked);
}
function Al(e, t) {
	let n = (0, I.useRef)(void 0), r = (0, I.useRef)(void 0);
	L(() => {
		let i = e.current;
		if (!t) {
			r.current &&= (cancelAnimationFrame(r.current), void 0);
			return;
		}
		let a = V(i ? i[0] : void 0), o = (t) => {
			if (t.key !== "Tab" || t.altKey || t.ctrlKey || t.metaKey || !Dl(e) || t.isComposing) return;
			let n = U(a), r = e.current;
			if (!r || !Ml(n, r)) return;
			let i = Wl(El(r), { tabbable: !0 }, r);
			if (!n) return;
			i.currentNode = n;
			let o = t.shiftKey ? i.previousNode() : i.nextNode();
			o ||= (i.currentNode = t.shiftKey ? r[r.length - 1].nextElementSibling : r[0].previousElementSibling, t.shiftKey ? i.previousNode() : i.nextNode()), t.preventDefault(), o && (Il(o, !0), o instanceof pn(o).HTMLInputElement && o.select());
		}, s = (t) => {
			(!Cl || Fl(Cl, e)) && Ml(W(t), e.current) ? (Cl = e, n.current = W(t)) : Dl(e) && !Nl(W(t), e) ? n.current ? Il(n.current) : Cl && Cl.current && Rl(Cl.current) : Dl(e) && (n.current = W(t));
		}, c = (t) => {
			r.current && cancelAnimationFrame(r.current), r.current = requestAnimationFrame(() => {
				let r = Tr(), i = (r === "virtual" || r === null) && Xn() && Yn(), o = U(a);
				if (!i && o && Dl(e) && !Nl(o, e)) {
					Cl = e;
					let r = W(t);
					r && r.isConnected ? (n.current = r, Il(n.current)) : Cl.current && Rl(Cl.current);
				}
			});
		};
		return a.addEventListener("keydown", o, !1), a.addEventListener("focusin", s, !1), i?.forEach((e) => e.addEventListener("focusin", s, !1)), i?.forEach((e) => e.addEventListener("focusout", c, !1)), () => {
			a.removeEventListener("keydown", o, !1), a.removeEventListener("focusin", s, !1), i?.forEach((e) => e.removeEventListener("focusin", s, !1)), i?.forEach((e) => e.removeEventListener("focusout", c, !1));
		};
	}, [e, t]), L(() => () => {
		r.current && cancelAnimationFrame(r.current);
	}, [r]);
}
function jl(e) {
	return Nl(e);
}
function Ml(e, t) {
	return !e || !t ? !1 : t.some((t) => H(t, e));
}
function Nl(e, t = null) {
	if (e instanceof Element && e.closest("[data-react-aria-top-layer]")) return !0;
	for (let { scopeRef: n } of Yl.traverse(Yl.getTreeNode(t))) if (n && Ml(e, n.current)) return !0;
	return !1;
}
function Pl(e) {
	return Nl(e, Cl);
}
function Fl(e, t) {
	let n = Yl.getTreeNode(t)?.parent;
	for (; n;) {
		if (n.scopeRef === e) return !0;
		n = n.parent;
	}
	return !1;
}
function Il(e, t = !1) {
	if (e != null && !t) try {
		Rr(e);
	} catch {}
	else if (e != null) try {
		e.focus();
	} catch {}
}
function Ll(e, t = !0) {
	let n = e[0].previousElementSibling, r = El(e), i = Wl(r, { tabbable: t }, e);
	i.currentNode = n;
	let a = i.nextNode();
	return t && !a && (r = El(e), i = Wl(r, { tabbable: !1 }, e), i.currentNode = n, a = i.nextNode()), a;
}
function Rl(e, t = !0) {
	Il(Ll(e, t));
}
function zl(e, t) {
	let n = I.useRef(t);
	(0, I.useEffect)(() => {
		n.current && (Cl = e, !Ml(U(V(e.current ? e.current[0] : void 0)), Cl.current) && e.current && Rl(e.current)), n.current = !1;
	}, [e]);
}
function Bl(e, t, n) {
	L(() => {
		if (t || n) return;
		let r = e.current, i = V(r ? r[0] : void 0), a = (t) => {
			let n = W(t);
			Ml(n, e.current) ? Cl = e : jl(n) || (Cl = null);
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
function Vl(e) {
	let t = Yl.getTreeNode(Cl);
	for (; t && t.scopeRef !== e;) {
		if (t.nodeToRestore) return !1;
		t = t.parent;
	}
	return t?.scopeRef === e;
}
function Hl(e, t, n) {
	let r = (0, I.useRef)(typeof document < "u" ? U(V(e.current ? e.current[0] : void 0)) : null);
	L(() => {
		let r = e.current, i = V(r ? r[0] : void 0);
		if (!t || n) return;
		let a = () => {
			(!Cl || Fl(Cl, e)) && Ml(U(i), e.current) && (Cl = e);
		};
		return i.addEventListener("focusin", a, !1), r?.forEach((e) => e.addEventListener("focusin", a, !1)), () => {
			i.removeEventListener("focusin", a, !1), r?.forEach((e) => e.removeEventListener("focusin", a, !1));
		};
	}, [e, n]), L(() => {
		let r = V(e.current ? e.current[0] : void 0);
		if (!t) return;
		let i = (t) => {
			if (t.key !== "Tab" || t.altKey || t.ctrlKey || t.metaKey || !Dl(e) || t.isComposing) return;
			let n = r.activeElement;
			if (!Nl(n, e) || !Vl(e)) return;
			let i = Yl.getTreeNode(e);
			if (!i) return;
			let a = i.nodeToRestore, o = Wl(r.body, { tabbable: !0 });
			o.currentNode = n;
			let s = t.shiftKey ? o.previousNode() : o.nextNode();
			if (a && a.isConnected && a !== r.body || (a = void 0, i.nodeToRestore = void 0), (!s || !Nl(s, e)) && a) {
				o.currentNode = a;
				do
					s = t.shiftKey ? o.previousNode() : o.nextNode();
				while (Nl(s, e));
				t.preventDefault(), t.stopPropagation(), s ? Il(s, !0) : jl(a) ? Il(a, !0) : n.blur();
			}
		};
		return n || r.addEventListener("keydown", i, !0), () => {
			n || r.removeEventListener("keydown", i, !0);
		};
	}, [
		e,
		t,
		n
	]), L(() => {
		let n = V(e.current ? e.current[0] : void 0);
		if (!t) return;
		let i = Yl.getTreeNode(e);
		if (i) return i.nodeToRestore = r.current ?? void 0, () => {
			let r = Yl.getTreeNode(e);
			if (!r) return;
			let i = r.nodeToRestore, a = U(n);
			if (t && i && (a && Nl(a, e) || a === n.body && Vl(e))) {
				let t = Yl.clone();
				requestAnimationFrame(() => {
					if (n.activeElement === n.body) {
						let n = t.getTreeNode(e);
						for (; n;) {
							if (n.nodeToRestore && n.nodeToRestore.isConnected) {
								Ul(n.nodeToRestore);
								return;
							}
							n = n.parent;
						}
						for (n = t.getTreeNode(e); n;) {
							if (n.scopeRef && n.scopeRef.current && Yl.getTreeNode(n.scopeRef)) {
								let e = Ll(n.scopeRef.current, !0);
								if (e) {
									Ul(e);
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
function Ul(e) {
	e.dispatchEvent(new CustomEvent(Sl, {
		bubbles: !0,
		cancelable: !0
	})) && Il(e);
}
function Wl(e, t, n) {
	let r = t?.tabbable ? Nn : Mn, i = V(e?.nodeType === Node.ELEMENT_NODE ? e : null), a = Rc(i, e || i, NodeFilter.SHOW_ELEMENT, { acceptNode(e) {
		return H(t?.from, e) || t?.tabbable && e.tagName === "INPUT" && e.getAttribute("type") === "radio" && (!kl(e) || a.currentNode.tagName === "INPUT" && a.currentNode.type === "radio" && a.currentNode.name === e.name) ? NodeFilter.FILTER_REJECT : r(e) && (!n || Ml(e, n)) && (!t?.accept || t.accept(e)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	return t?.from && (a.currentNode = t.from), a;
}
function Gl(e, t = {}) {
	return {
		focusNext(n = {}) {
			let r = e.current;
			if (!r) return null;
			let { from: i, tabbable: a = t.tabbable, wrap: o = t.wrap, accept: s = t.accept } = n, c = i || U(V(r)), l = Wl(r, {
				tabbable: a,
				accept: s
			});
			H(r, c) && (l.currentNode = c);
			let u = l.nextNode();
			return !u && o && (l.currentNode = r, u = l.nextNode()), u && Il(u, !0), u;
		},
		focusPrevious(n = t) {
			let r = e.current;
			if (!r) return null;
			let { from: i, tabbable: a = t.tabbable, wrap: o = t.wrap, accept: s = t.accept } = n, c = i || U(V(r)), l = Wl(r, {
				tabbable: a,
				accept: s
			});
			if (H(r, c)) l.currentNode = c;
			else {
				let e = Kl(l);
				return e && Il(e, !0), e ?? null;
			}
			let u = l.previousNode();
			if (!u && o) {
				l.currentNode = r;
				let e = Kl(l);
				if (!e) return null;
				u = e;
			}
			return u && Il(u, !0), u ?? null;
		},
		focusFirst(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = Wl(r, {
				tabbable: i,
				accept: a
			}).nextNode();
			return o && Il(o, !0), o;
		},
		focusLast(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = Kl(Wl(r, {
				tabbable: i,
				accept: a
			}));
			return o && Il(o, !0), o ?? null;
		}
	};
}
function Kl(e) {
	let t, n;
	do
		n = e.lastChild(), n && (t = n);
	while (n);
	return t;
}
var ql = class e {
	constructor() {
		this.fastMap = /* @__PURE__ */ new Map(), this.root = new Jl({ scopeRef: null }), this.fastMap.set(null, this.root);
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
		let i = new Jl({ scopeRef: e });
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
		for (let e of this.traverse()) e !== t && t.nodeToRestore && e.nodeToRestore && t.scopeRef && t.scopeRef.current && Ml(e.nodeToRestore, t.scopeRef.current) && (e.nodeToRestore = t.nodeToRestore);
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
}, Jl = class {
	constructor(e) {
		this.children = /* @__PURE__ */ new Set(), this.contain = !1, this.scopeRef = e.scopeRef;
	}
	addChild(e) {
		this.children.add(e), e.parent = this;
	}
	removeChild(e) {
		this.children.delete(e), e.parent = void 0;
	}
}, Yl = new ql();
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useInteractOutside.mjs
function Xl(e) {
	let { ref: t, onInteractOutside: n, isDisabled: r, onInteractOutsideStart: i } = e, a = (0, I.useRef)({
		isPointerDown: !1,
		ignoreEmulatedMouseEvents: !1
	}), o = hi((e) => {
		n && Zl(e, t) && (i && i(e), a.current.isPointerDown = !0);
	}), s = hi((e) => {
		n && n(e);
	});
	(0, I.useEffect)(() => {
		let e = a.current;
		if (r) return;
		let n = t.current, i = V(n);
		if (typeof PointerEvent < "u") {
			let n = (n) => {
				e.isPointerDown && Zl(n, t) && s(n), e.isPointerDown = !1;
			};
			return i.addEventListener("pointerdown", o, !0), i.addEventListener("click", n, !0), () => {
				i.removeEventListener("pointerdown", o, !0), i.removeEventListener("click", n, !0);
			};
		}
	}, [t, r]);
}
function Zl(e, t) {
	if (e.button > 0) return !1;
	let n = W(e);
	if (n) {
		let e = n.ownerDocument;
		if (!e || !H(e.documentElement, n) || n.closest("[data-react-aria-top-layer]")) return !1;
	}
	return t.current ? !e.composedPath().includes(t.current) : !1;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useOverlay.mjs
var Ql = [];
function $l(e, t) {
	let { onClose: n, shouldCloseOnBlur: r, isOpen: i, isDismissable: a = !1, isKeyboardDismissDisabled: o = !1, shouldCloseOnInteractOutside: s } = e, c = (0, I.useRef)(void 0);
	(0, I.useEffect)(() => {
		if (i && !Ql.includes(t)) return Ql.push(t), () => {
			let e = Ql.indexOf(t);
			e >= 0 && Ql.splice(e, 1);
		};
	}, [i, t]);
	let l = () => {
		Ql[Ql.length - 1] === t && n && n();
	}, u = (e) => {
		let n = Ql[Ql.length - 1];
		c.current = n, (!s || s(W(e))) && n === t && e.stopPropagation();
	}, d = (e) => {
		(!s || s(W(e))) && (Ql[Ql.length - 1] === t && e.stopPropagation(), c.current === t && l()), c.current = void 0;
	}, { keyboardProps: f } = $r({ shortcuts: { Escape: () => {
		if (!o) l();
		else return !1;
	} } });
	Xl({
		ref: t,
		onInteractOutside: a && i ? d : void 0,
		onInteractOutsideStart: u
	});
	let { focusWithinProps: p } = Pi({
		isDisabled: !r,
		onBlurWithin: (e) => {
			e.relatedTarget && !Pl(e.relatedTarget) && (!s || s(e.relatedTarget)) && n?.();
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
function Y(e, t) {
	if (!e) return !1;
	let n = window.getComputedStyle(e), r = document.scrollingElement || document.documentElement, i = /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
	return e === r && n.overflow !== "hidden" && (i = !0), i && t && (i = e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth), i;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getScrollParent.mjs
function eu(e, t) {
	let n = e;
	for (Y(n, t) && (n = n.parentElement); n && !Y(n, t);) n = n.parentElement;
	return n || document.scrollingElement || document.documentElement;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/runAfterKeyboard.mjs
var tu = 200, nu = 50, ru = 600, iu = /* @__PURE__ */ new WeakMap(), au = /* @__PURE__ */ new Set(), ou = /* @__PURE__ */ new Set();
function su(e, t) {
	let n = Ec();
	if (e !== n || t.aborted) for (let e of ou) e(n), ou.delete(e);
	if (!e && n && Jn() && !t.aborted) window.clearInterval(iu.get(window)), iu.set(window, cu(tu));
	else {
		if (e !== n || t.aborted) for (let e of au) e(n), au.delete(e);
		(ou.size + au.size <= 0 || t.aborted) && (window.clearInterval(iu.get(window)), iu.delete(window));
	}
}
function cu(e = ru) {
	return window.setInterval(su, nu, Ec(), AbortSignal.timeout(e));
}
function lu(e) {
	if (!Cc()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = wc(document.hasFocus() ? U() : null);
			if (Ec() === t || Ec() && !t) return e(t);
			ou.add(e), iu.has(window) || iu.set(window, cu());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), ou.delete(e);
	};
}
function uu(e) {
	if (!Cc()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = wc(document.hasFocus() ? U() : null);
			if (Ec() === t) return e(t);
			au.add(e), iu.has(window) || iu.set(window, cu());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), au.delete(e);
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/usePreventScroll.mjs
var du = typeof document < "u" && window.visualViewport, fu = 0, pu;
function mu(e = {}) {
	let { isDisabled: t, UNSTABLE_overrideFocus: n } = e;
	L(() => {
		if (!t) return fu++, fu === 1 && (pu = Kn() && Jn() ? gu() : hu(n)), () => {
			fu--, fu === 0 && pu();
		};
	}, [t, n]);
}
function hu(e) {
	let t = window.innerWidth - document.documentElement.clientWidth;
	return ke(t > 0 && ("scrollbarGutter" in document.documentElement.style ? yn(document.documentElement, "scrollbar-gutter", "stable") : yn(document.documentElement, "padding-right", `${t}px`)), yn(document.documentElement, "overflow", "hidden"), e && vu(), e && Cc() && _u());
}
function gu() {
	let e = yn(document.documentElement, "overflow", "hidden"), t, n = !1, r = (e) => {
		let r = W(e);
		t = Y(r, !0) ? r : eu(r, !0), n = !1;
		let i = r.ownerDocument.defaultView.getSelection();
		i && !i.isCollapsed && i.containsNode(r, !0) && (n = !0), e.composedPath().some((e) => e instanceof HTMLInputElement && e.type === "range") && (n = !0), "selectionStart" in r && "selectionEnd" in r && r.selectionStart < r.selectionEnd && r.ownerDocument.activeElement === r && (n = !0);
	}, i = document.createElement("style"), a = fi();
	a && (i.nonce = a), i.textContent = "@layer {\n  * {\n    overscroll-behavior: contain;\n  }\n}", document.head.prepend(i);
	let o = (e) => {
		e.touches.length === 2 || n || (!t || t === document.documentElement || t === document.body || t.scrollHeight === t.clientHeight && t.scrollWidth === t.clientWidth) && e.preventDefault();
	}, s = vu(), c = ke(vn(document, "touchstart", r, {
		passive: !1,
		capture: !0
	}), vn(document, "touchmove", o, {
		passive: !1,
		capture: !0
	}), _u());
	return () => {
		e(), c(), i.remove(), s();
	};
}
function _u() {
	return vn(document, "blur", (e) => {
		let t = W(e), n = e.relatedTarget;
		n && wc(n) ? n.focus() : n || (t.parentElement?.closest("[tabindex]"))?.focus({ preventScroll: !0 });
	}, !0);
}
function vu() {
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
					U() === this && yu(this);
				};
				lu((t) => t ? e() : uu(() => e()));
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
function yu(e) {
	let t = document.scrollingElement || document.documentElement, n = e;
	for (; n && n !== t && n.isConnected;) {
		let e = eu(n);
		if (e !== document.documentElement && e !== document.body && e !== n) {
			let t = e.getBoundingClientRect(), r = n.getBoundingClientRect();
			if (r.top < t.top || r.bottom > t.top + n.clientHeight) {
				let n = t.bottom;
				du && (n = Math.min(n, du.offsetTop + du.height));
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
function bu(e, t) {
	let { triggerRef: n, popoverRef: r, groupRef: i, isNonModal: a, isKeyboardDismissDisabled: o, shouldCloseOnInteractOutside: s, ...c } = e, l = c.trigger === "SubmenuTrigger", { overlayProps: u, underlayProps: d } = $l({
		isOpen: t.isOpen,
		onClose: t.close,
		shouldCloseOnBlur: !0,
		isDismissable: !a || l,
		isKeyboardDismissDisabled: o,
		shouldCloseOnInteractOutside: s
	}, i ?? r), { overlayProps: f, arrowProps: p, placement: m, triggerAnchorPoint: h } = vl({
		...c,
		targetRef: n,
		overlayRef: r,
		isOpen: t.isOpen,
		onClose: a && !l ? t.close : null,
		getTargetRect: c.getTargetRect ?? (t.point ? () => new DOMRect(t.point.x, t.point.y, 0, 0) : void 0)
	});
	mu({ isDisabled: a || !t.isOpen }), (0, I.useEffect)(() => {
		if (t.isOpen && r.current) return a ? Wc(i?.current ?? r.current) : Uc([i?.current ?? r.current], { shouldUseInert: !0 });
	}, [
		a,
		t.isOpen,
		r,
		i
	]);
	let { focusWithinProps: g } = Pi(e);
	return {
		popoverProps: R(u, f, g),
		arrowProps: p,
		underlayProps: d,
		placement: m,
		triggerAnchorPoint: h
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ar-AE.mjs
var xu = {};
xu = { dismiss: "تجاهل" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/bg-BG.mjs
var Su = {};
Su = { dismiss: "Отхвърляне" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/cs-CZ.mjs
var Cu = {};
Cu = { dismiss: "Odstranit" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/da-DK.mjs
var wu = {};
wu = { dismiss: "Luk" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/de-DE.mjs
var Tu = {};
Tu = { dismiss: "Schließen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/el-GR.mjs
var Eu = {};
Eu = { dismiss: "Απόρριψη" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/en-US.mjs
var Du = {};
Du = { dismiss: "Dismiss" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/es-ES.mjs
var Ou = {};
Ou = { dismiss: "Descartar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/et-EE.mjs
var ku = {};
ku = { dismiss: "Lõpeta" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/fi-FI.mjs
var Au = {};
Au = { dismiss: "Hylkää" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/fr-FR.mjs
var ju = {};
ju = { dismiss: "Rejeter" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/he-IL.mjs
var Mu = {};
Mu = { dismiss: "התעלם" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/hr-HR.mjs
var Nu = {};
Nu = { dismiss: "Odbaci" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/hu-HU.mjs
var Pu = {};
Pu = { dismiss: "Elutasítás" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/it-IT.mjs
var Fu = {};
Fu = { dismiss: "Ignora" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ja-JP.mjs
var Iu = {};
Iu = { dismiss: "閉じる" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ko-KR.mjs
var Lu = {};
Lu = { dismiss: "무시" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/lt-LT.mjs
var Ru = {};
Ru = { dismiss: "Atmesti" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/lv-LV.mjs
var zu = {};
zu = { dismiss: "Nerādīt" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/nb-NO.mjs
var Bu = {};
Bu = { dismiss: "Lukk" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/nl-NL.mjs
var Vu = {};
Vu = { dismiss: "Negeren" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pl-PL.mjs
var Hu = {};
Hu = { dismiss: "Zignoruj" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pt-BR.mjs
var Uu = {};
Uu = { dismiss: "Descartar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/pt-PT.mjs
var Wu = {};
Wu = { dismiss: "Dispensar" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ro-RO.mjs
var Gu = {};
Gu = { dismiss: "Revocare" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/ru-RU.mjs
var Ku = {};
Ku = { dismiss: "Пропустить" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sk-SK.mjs
var qu = {};
qu = { dismiss: "Zrušiť" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sl-SI.mjs
var Ju = {};
Ju = { dismiss: "Opusti" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sr-SP.mjs
var Yu = {};
Yu = { dismiss: "Odbaci" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/sv-SE.mjs
var Xu = {};
Xu = { dismiss: "Avvisa" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/tr-TR.mjs
var X = {};
X = { dismiss: "Kapat" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/uk-UA.mjs
var Z = {};
Z = { dismiss: "Скасувати" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/zh-CN.mjs
var Zu = {};
Zu = { dismiss: "取消" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/overlays/zh-TW.mjs
var Qu = {};
Qu = { dismiss: "關閉" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/intlStrings.mjs
var $u = {};
$u = {
	"ar-AE": xu,
	"bg-BG": Su,
	"cs-CZ": Cu,
	"da-DK": wu,
	"de-DE": Tu,
	"el-GR": Eu,
	"en-US": Du,
	"es-ES": Ou,
	"et-EE": ku,
	"fi-FI": Au,
	"fr-FR": ju,
	"he-IL": Mu,
	"hr-HR": Nu,
	"hu-HU": Pu,
	"it-IT": Fu,
	"ja-JP": Iu,
	"ko-KR": Lu,
	"lt-LT": Ru,
	"lv-LV": zu,
	"nb-NO": Bu,
	"nl-NL": Vu,
	"pl-PL": Hu,
	"pt-BR": Uu,
	"pt-PT": Wu,
	"ro-RO": Gu,
	"ru-RU": Ku,
	"sk-SK": qu,
	"sl-SI": Ju,
	"sr-SP": Yu,
	"sv-SE": Xu,
	"tr-TR": X,
	"uk-UA": Z,
	"zh-CN": Zu,
	"zh-TW": Qu
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/visually-hidden/VisuallyHidden.mjs
var ed = {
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
function td(e = {}) {
	let { style: t, isFocusable: n } = e, [r, i] = (0, I.useState)(!1), { focusWithinProps: a } = Pi({
		isDisabled: !n,
		onFocusWithinChange: (e) => i(e)
	}), o = (0, I.useMemo)(() => r ? t : t ? {
		...ed,
		...t
	} : ed, [r]);
	return { visuallyHiddenProps: {
		...a,
		style: o
	} };
}
function nd(e) {
	let { children: t, elementType: n = "div", isFocusable: r, style: i, ...a } = e, { visuallyHiddenProps: o } = td(e);
	return /*#__PURE__*/ I.createElement(n, R(a, o), t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/DismissButton.mjs
function rd(e) {
	return e && e.__esModule ? e.default : e;
}
function id(e) {
	let { onDismiss: t, ...n } = e, r = Ct(n, sc(rd($u), "@react-aria/overlays").format("dismiss")), i = () => {
		t && t();
	};
	return /*#__PURE__*/ I.createElement(nd, null, /*#__PURE__*/ I.createElement("button", {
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
var ad = /*#__PURE__*/ I.forwardRef(({ children: e, ...t }, n) => {
	let r = (0, I.useRef)(!1), i = (0, I.useContext)(pi), a = R(i || {}, {
		...t,
		register() {
			r.current = !0, i && i.register();
		}
	});
	return a.ref = et(n || i?.ref), ei(i, a.ref), (0, I.useEffect)(() => {
		r.current ||= !0;
	}, []), /*#__PURE__*/ I.createElement(pi.Provider, { value: a }, e);
});
function od({ children: e }) {
	let t = (0, I.useMemo)(() => ({ register: () => {} }), []);
	return /*#__PURE__*/ I.createElement(pi.Provider, { value: t }, e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/PortalProvider.mjs
var sd = /*#__PURE__*/ (0, I.createContext)({});
function cd(e) {
	let { getContainer: t } = e, { getContainer: n } = ld();
	return /*#__PURE__*/ I.createElement(sd.Provider, { value: { getContainer: t === null ? void 0 : t ?? n } }, e.children);
}
function ld() {
	return (0, I.useContext)(sd) ?? {};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/Overlay.mjs
var ud = /*#__PURE__*/ I.createContext(null);
function dd(e) {
	let t = Ve(), { portalContainer: n = t ? null : document.body, isExiting: r } = e, [i, a] = (0, I.useState)(!1), o = (0, I.useMemo)(() => ({
		contain: i,
		setContain: a
	}), [i, a]), { getContainer: s } = ld();
	if (!e.portalContainer && s && (n = s()), !n) return null;
	let c = e.children;
	return e.disableFocusManagement || (c = /*#__PURE__*/ I.createElement(wl, {
		restoreFocus: !0,
		contain: (e.shouldContainFocus || i) && !r
	}, c)), c = /*#__PURE__*/ I.createElement(ud.Provider, { value: o }, /*#__PURE__*/ I.createElement(od, null, /*#__PURE__*/ I.createElement(ti.Provider, { value: null }, c))), /*#__PURE__*/ yi.createPortal(c, n);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/overlays/useOverlayTriggerState.mjs
function fd(e) {
	let [t, n] = kc(e.isOpen, e.defaultOpen || !1, e.onOpenChange), [r, i] = (0, I.useState)(null);
	return {
		isOpen: t,
		setOpen: n,
		open: (0, I.useCallback)(() => {
			n(!0);
		}, [n]),
		close: (0, I.useCallback)(() => {
			n(!1);
		}, [n]),
		toggle: (0, I.useCallback)(() => {
			n(!t);
		}, [n, t]),
		point: r,
		setPoint: i
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/animation.mjs
function pd(e, t = !0, n) {
	let [r, i] = (0, I.useState)(!0), a = r && t;
	return L(() => {
		if (!t && e.current) return ke(yn(e.current, "opacity", "0"), yn(e.current, "clip", "rect(0 0 0 0)"), yn(e.current, "clip-path", "inset(50%)"), yn(e.current, "mask-image", "linear-gradient(#0000, #0000)"));
	}, [e, t]), L(() => {
		if (a && e.current && "getAnimations" in e.current) for (let t of e.current.getAnimations()) t instanceof CSSTransition && t.cancel();
	}, [e, a]), hd(e, a, n, (0, I.useCallback)(() => i(!1), [])), a;
}
function md(e, t, n) {
	let [r, i] = (0, I.useState)(t ? "open" : "closed");
	switch (r) {
		case "open":
			t || i("exiting");
			break;
		case "closed":
		case "exiting": t && i("open");
	}
	let a = r === "exiting";
	return hd(e, a, n, (0, I.useCallback)(() => {
		i((e) => e === "exiting" ? "closed" : e);
	}, [])), a;
}
function hd(e, t, n, r) {
	let i = (0, I.useRef)(null), a = hi(n);
	L(() => {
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
				(0, yi.flushSync)(() => {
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
var gd = /*#__PURE__*/ (0, I.createContext)(null), _d = /*#__PURE__*/ (0, I.createContext)(null), vd = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, gd);
	let n = (0, I.useContext)(Sd), r = fd(e), i = e.isOpen != null || e.defaultOpen != null || !n ? r : n, a = md(t, i.isOpen), o = e.isExiting || !e.shouldSkipAnimation && a || !1, s = mt(), { direction: c } = Ft();
	if (s) {
		let t = e.children;
		return typeof t == "function" && (t = t({
			trigger: e.trigger || null,
			placement: "bottom",
			isEntering: !1,
			isExiting: !1,
			defaultChildren: null
		})), /*#__PURE__*/ I.createElement(I.Fragment, null, t);
	}
	return i && !i.isOpen && !o ? null : /*#__PURE__*/ I.createElement(yd, {
		...e,
		triggerRef: e.triggerRef,
		state: i,
		popoverRef: t,
		isExiting: o,
		dir: c
	});
});
function yd({ state: e, isExiting: t, UNSTABLE_portalContainer: n, clearContexts: r, ...i }) {
	let a = (0, I.useRef)(null), o = (0, I.useRef)(null), s = (0, I.useContext)(_d), c = s && i.trigger === "SubmenuTrigger", [l, u] = (0, I.useState)(!1), { popoverProps: d, underlayProps: f, arrowProps: p, placement: m, triggerAnchorPoint: h } = bu({
		...i,
		offset: i.offset ?? 8,
		arrowRef: a,
		groupRef: c ? s : o
	}, e), g = i.popoverRef, _ = pd(g, !!m && l), v = i.isEntering || !i.shouldSkipAnimation && _ || !1, y = z({
		...i,
		defaultClassName: "react-aria-Popover",
		values: {
			trigger: i.trigger || null,
			placement: m,
			isEntering: v,
			isExiting: t
		}
	}), b = !i.isNonModal || i.trigger === "SubmenuTrigger" || i.trigger === "PreviewTrigger", [x, S] = (0, I.useState)(i.trigger === "PreviewTrigger");
	L(() => {
		g.current && S(b && !g.current.querySelector("[role=dialog]"));
	}, [g, b]), (0, I.useEffect)(() => {
		x && i.trigger !== "PreviewTrigger" && (i.trigger !== "SubmenuTrigger" || Tr() !== "pointer") && g.current && !wn(g.current) && Rr(g.current);
	}, [
		x,
		g,
		i.trigger
	]);
	let C = (0, I.useMemo)(() => {
		let e = y.children;
		for (let t of [gd, ...r ?? []]) e = /*#__PURE__*/ I.createElement(t.Provider, { value: null }, e);
		return e;
	}, [y.children, r]), [w, T] = (0, I.useState)(null), E = (0, I.useCallback)(() => {
		i.triggerRef.current && T(i.triggerRef.current.getBoundingClientRect().width + "px");
	}, [i.triggerRef]);
	L(E, [E]), gl({
		ref: y.style?.["--trigger-width"] ? void 0 : i.triggerRef,
		onResize: E
	});
	let D = {
		...d.style,
		"--trigger-anchor-point": h ? `${h.x}px ${h.y}px` : void 0,
		...y.style,
		"--trigger-width": y.style?.["--trigger-width"] || w
	};
	L(() => lu(() => u(!0)), []);
	let O = /*#__PURE__*/ I.createElement(ut.div, {
		...R(B(i, { global: !0 }), d),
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
	}, !i.isNonModal && /*#__PURE__*/ I.createElement(id, { onDismiss: e.close }), /*#__PURE__*/ I.createElement(Fc.Provider, { value: {
		...p,
		placement: m,
		ref: a
	} }, C), /*#__PURE__*/ I.createElement(id, { onDismiss: e.close }));
	return c ? /*#__PURE__*/ I.createElement(dd, {
		...i,
		shouldContainFocus: x && i.trigger !== "PreviewTrigger",
		isExiting: t,
		portalContainer: n ?? s?.current ?? void 0
	}, O) : /*#__PURE__*/ I.createElement(dd, {
		...i,
		shouldContainFocus: x && i.trigger !== "PreviewTrigger",
		isExiting: t,
		portalContainer: n
	}, !i.isNonModal && e.isOpen && /*#__PURE__*/ I.createElement("div", {
		"data-testid": "underlay",
		...f,
		style: {
			position: "fixed",
			inset: 0
		}
	}), /*#__PURE__*/ I.createElement("div", {
		ref: o,
		style: { display: "contents" }
	}, /*#__PURE__*/ I.createElement(_d.Provider, { value: o }, O)));
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/menu/useMenuTriggerState.mjs
function bd(e) {
	let t = fd(e), [n, r] = (0, I.useState)(null), [i, a] = (0, I.useState)([]), o = () => {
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
function xd(e, t, n) {
	let { type: r } = e, { isOpen: i } = t;
	(0, I.useEffect)(() => {
		n && n.current && pl.set(n.current, t.close);
	});
	let a;
	r === "menu" ? a = !0 : r === "listbox" && (a = "listbox");
	let o = qe();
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
var Sd = /*#__PURE__*/ (0, I.createContext)(null), Cd = /*#__PURE__*/ (0, I.createContext)(null);
function wd(e) {
	let t = (0, I.useRef)({});
	return /*#__PURE__*/ I.createElement(Cd.Provider, { value: t }, e.children);
}
var Td = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	let { name: n, isVisible: r = !0, children: i, className: a, style: o, render: s, ...c } = e, [l, u] = (0, I.useState)(r ? "visible" : "hidden"), d = (0, I.useContext)(Cd);
	if (!d) throw Error("<SharedElement> must be rendered inside a <SharedElementTransition>");
	r && l === "hidden" && u("visible"), t = et(t), L(() => {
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
		} else e && r && !a ? (queueMicrotask(() => (0, yi.flushSync)(() => u("entering"))), o = requestAnimationFrame(() => {
			o = null, u("visible");
		})) : e && !r && queueMicrotask(() => {
			i[n] ? (delete i[n], (0, yi.flushSync)(() => u("exiting")), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => u("hidden")).catch(() => {})) : u("hidden");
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
	let f = z({
		children: i,
		className: a,
		style: o,
		render: s,
		values: {
			isEntering: l === "entering",
			isExiting: l === "exiting"
		}
	});
	return l === "hidden" ? null : /*#__PURE__*/ I.createElement(ut.div, {
		...c,
		...f,
		ref: t,
		"data-entering": l === "entering" || void 0,
		"data-exiting": l === "exiting" || void 0
	});
}), Ed = /*#__PURE__*/ (0, I.createContext)({ isSelected: !1 }), Dd = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, Ed);
	let { isSelected: n, ...r } = e;
	return /*#__PURE__*/ I.createElement(Td, {
		...r,
		ref: t,
		className: e.className || "react-aria-SelectionIndicator",
		name: "SelectionIndicator",
		isVisible: n
	});
});
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/separator/useSeparator.mjs
function Od(e) {
	let t = B(e, { labelable: !0 }), n;
	return e.orientation === "vertical" && (n = "vertical"), e.elementType === "hr" ? { separatorProps: t } : { separatorProps: {
		...t,
		role: "separator",
		"aria-orientation": n
	} };
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Separator.mjs
var kd = /*#__PURE__*/ (0, I.createContext)({}), Ad = /*#__PURE__*/ Ls(class extends ms {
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
	[e, t] = at(e, t, kd);
	let { elementType: n, orientation: r, style: i, className: a, slot: o, ...s } = e, c = n || "hr";
	c === "hr" && r === "vertical" && (c = "div");
	let l = ut[c], { separatorProps: u } = Od({
		...s,
		elementType: n,
		orientation: r
	}), d = B(e, { global: !0 });
	return /*#__PURE__*/ I.createElement(l, {
		render: e.render,
		...R(d, u),
		style: i,
		className: a ?? "react-aria-Separator",
		ref: t,
		slot: o || void 0
	});
}), jd = {};
jd = { longPressMessage: "اضغط مطولاً أو اضغط على Alt + السهم لأسفل لفتح القائمة" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/bg-BG.mjs
var Md = {};
Md = { longPressMessage: "Натиснете продължително или натиснете Alt+ стрелка надолу, за да отворите менюто" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/cs-CZ.mjs
var Nd = {};
Nd = { longPressMessage: "Dlouhým stiskem nebo stisknutím kláves Alt + šipka dolů otevřete nabídku" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/da-DK.mjs
var Pd = {};
Pd = { longPressMessage: "Langt tryk eller tryk på Alt + pil ned for at åbne menuen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/de-DE.mjs
var Fd = {};
Fd = { longPressMessage: "Drücken Sie lange oder drücken Sie Alt + Nach-unten, um das Menü zu öffnen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/el-GR.mjs
var Id = {};
Id = { longPressMessage: "Πιέστε παρατεταμένα ή πατήστε Alt + κάτω βέλος για να ανοίξετε το μενού" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/en-US.mjs
var Ld = {};
Ld = { longPressMessage: "Long press or press Alt + ArrowDown to open menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/es-ES.mjs
var Rd = {};
Rd = { longPressMessage: "Mantenga pulsado o pulse Alt + flecha abajo para abrir el menú" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/et-EE.mjs
var zd = {};
zd = { longPressMessage: "Menüü avamiseks vajutage pikalt või vajutage klahve Alt + allanool" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/fi-FI.mjs
var Bd = {};
Bd = { longPressMessage: "Avaa valikko painamalla pohjassa tai näppäinyhdistelmällä Alt + Alanuoli" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/fr-FR.mjs
var Vd = {};
Vd = { longPressMessage: "Appuyez de manière prolongée ou appuyez sur Alt\xA0+\xA0Flèche vers le bas pour ouvrir le menu." };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/he-IL.mjs
var Hd = {};
Hd = { longPressMessage: "לחץ לחיצה ארוכה או הקש Alt + ArrowDown כדי לפתוח את התפריט" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/hr-HR.mjs
var Ud = {};
Ud = { longPressMessage: "Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/hu-HU.mjs
var Wd = {};
Wd = { longPressMessage: "Nyomja meg hosszan, vagy nyomja meg az Alt + lefele nyíl gombot a menü megnyitásához" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/it-IT.mjs
var Gd = {};
Gd = { longPressMessage: "Premi a lungo o premi Alt + Freccia giù per aprire il menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ja-JP.mjs
var Kd = {};
Kd = { longPressMessage: "長押しまたは Alt+下矢印キーでメニューを開く" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ko-KR.mjs
var qd = {};
qd = { longPressMessage: "길게 누르거나 Alt + 아래쪽 화살표를 눌러 메뉴 열기" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/lt-LT.mjs
var Jd = {};
Jd = { longPressMessage: "Norėdami atidaryti meniu, nuspaudę palaikykite arba paspauskite „Alt + ArrowDown“." };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/lv-LV.mjs
var Yd = {};
Yd = { longPressMessage: "Lai atvērtu izvēlni, turiet nospiestu vai nospiediet taustiņu kombināciju Alt + lejupvērstā bultiņa" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/nb-NO.mjs
var Xd = {};
Xd = { longPressMessage: "Langt trykk eller trykk Alt + PilNed for å åpne menyen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/nl-NL.mjs
var Zd = {};
Zd = { longPressMessage: "Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pl-PL.mjs
var Qd = {};
Qd = { longPressMessage: "Naciśnij i przytrzymaj lub naciśnij klawisze Alt + Strzałka w dół, aby otworzyć menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pt-BR.mjs
var $d = {};
$d = { longPressMessage: "Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/pt-PT.mjs
var ef = {};
ef = { longPressMessage: "Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ro-RO.mjs
var tf = {};
tf = { longPressMessage: "Apăsați lung sau apăsați pe Alt + săgeată în jos pentru a deschide meniul" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/ru-RU.mjs
var nf = {};
nf = { longPressMessage: "Нажмите и удерживайте или нажмите Alt + Стрелка вниз, чтобы открыть меню" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sk-SK.mjs
var rf = {};
rf = { longPressMessage: "Ponuku otvoríte dlhým stlačením alebo stlačením klávesu Alt + klávesu so šípkou nadol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sl-SI.mjs
var af = {};
af = { longPressMessage: "Za odprtje menija pritisnite in držite gumb ali pritisnite Alt+puščica navzdol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sr-SP.mjs
var of = {};
of = { longPressMessage: "Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/sv-SE.mjs
var sf = {};
sf = { longPressMessage: "Håll nedtryckt eller tryck på Alt + pil nedåt för att öppna menyn" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/tr-TR.mjs
var cf = {};
cf = { longPressMessage: "Menüyü açmak için uzun basın veya Alt + Aşağı Ok tuşuna basın" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/uk-UA.mjs
var lf = {};
lf = { longPressMessage: "Довго або звичайно натисніть комбінацію клавіш Alt і стрілка вниз, щоб відкрити меню" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/zh-CN.mjs
var uf = {};
uf = { longPressMessage: "长按或按 Alt + 向下方向键以打开菜单" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/menu/zh-TW.mjs
var df = {};
df = { longPressMessage: "長按或按 Alt+向下鍵以開啟功能表" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/intlStrings.mjs
var ff = {};
ff = {
	"ar-AE": jd,
	"bg-BG": Md,
	"cs-CZ": Nd,
	"da-DK": Pd,
	"de-DE": Fd,
	"el-GR": Id,
	"en-US": Ld,
	"es-ES": Rd,
	"et-EE": zd,
	"fi-FI": Bd,
	"fr-FR": Vd,
	"he-IL": Hd,
	"hr-HR": Ud,
	"hu-HU": Wd,
	"it-IT": Gd,
	"ja-JP": Kd,
	"ko-KR": qd,
	"lt-LT": Jd,
	"lv-LV": Yd,
	"nb-NO": Xd,
	"nl-NL": Zd,
	"pl-PL": Qd,
	"pt-BR": $d,
	"pt-PT": ef,
	"ro-RO": tf,
	"ru-RU": nf,
	"sk-SK": rf,
	"sl-SI": af,
	"sr-SP": of,
	"sv-SE": sf,
	"tr-TR": cf,
	"uk-UA": lf,
	"zh-CN": uf,
	"zh-TW": df
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useDescription.mjs
var pf = 0, mf = /* @__PURE__ */ new Map();
function hf(e) {
	let [t, n] = (0, I.useState)();
	return L(() => {
		if (!e) return;
		let t = mf.get(e);
		if (t) n(t.element.id);
		else {
			let r = `react-aria-description-${pf++}`;
			n(r);
			let i = document.createElement("div");
			i.id = r, i.style.display = "none", i.textContent = e, document.body.appendChild(i), t = {
				refCount: 0,
				element: i
			}, mf.set(e, t);
		}
		return t.refCount++, () => {
			t && --t.refCount === 0 && (t.element.remove(), mf.delete(e));
		};
	}, [e]), { "aria-describedby": e ? t : void 0 };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useLongPress.mjs
var gf = 500;
function _f(e) {
	let { isDisabled: t, pointerType: n, onLongPressStart: r, onLongPressEnd: i, onLongPress: a, threshold: o = gf, accessibilityDescription: s } = e, c = (0, I.useRef)(void 0), { addGlobalListener: l, removeAllGlobalListeners: u } = gi(), d = (e) => n ? e.pointerType === n : e.pointerType === "mouse" || e.pointerType === "touch", { pressProps: f } = Ti({
		isDisabled: t,
		onPressStart(e) {
			if (e.continuePropagation(), d(e)) {
				r && r({
					...e,
					type: "longpressstart"
				}), c.current = setTimeout(() => {
					e.target.dispatchEvent(new PointerEvent("pointercancel", { bubbles: !0 })), l(e.target, "click", (e) => e.preventDefault(), { once: !0 }), V(e.target).activeElement !== e.target && fn(e.target), a && a({
						...e,
						type: "longpress"
					}), c.current = void 0;
				}, o), e.pointerType === "touch" && l(e.target, "contextmenu", (e) => e.preventDefault(), { once: !0 });
				let t = pn(e.target);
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
	return { longPressProps: R(f, hf(a && !t ? s : void 0)) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/interactions/useContextMenu.mjs
function vf(e) {
	let { onContextMenu: t } = e, n = (0, I.useRef)(!1), { longPressProps: r } = _f({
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
	return t ? { contextMenuProps: R(Kn() ? r : {}, {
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
			if (Un() && e.ctrlKey && e.key === "Enter") {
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
function yf(e) {
	return e && e.__esModule ? e.default : e;
}
function bf(e, t, n) {
	let { type: r = "menu", isDisabled: i, trigger: a = "press" } = e, o = qe(), { triggerProps: s, overlayProps: c } = xd({ type: r }, t, n), l = (e, n, r = "first") => {
		if (!e || n.isDefaultPrevented()) return !1;
		t.toggle(r);
	}, { keyboardProps: u } = $r({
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
	}), d = sc(yf(ff), "@react-aria/menu"), { longPressProps: f } = _f({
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
			e.pointerType !== "touch" && e.pointerType !== "keyboard" && !i && (fn(e.target), t.open(e.pointerType === "virtual" ? "first" : null));
		},
		onPress(e) {
			e.pointerType === "touch" && !i && (fn(e.target), t.toggle());
		}
	};
	delete s.onPress;
	let { contextMenuProps: m } = vf({ onContextMenu(e) {
		let n = e.target.getBoundingClientRect();
		t.setPoint({
			x: n.x + e.x,
			y: n.y + e.y
		}), t.open();
	} });
	(0, I.useEffect)(() => {
		if (t.isOpen && a === "contextMenu") {
			let e = (e) => {
				(e.button === 2 || e.button === 0 && e.ctrlKey === !0) && W(e) === document.body && t.close();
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
var xf = /* @__PURE__ */ new WeakMap();
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/utils.mjs
function Sf(e) {
	return qn() ? e.altKey : e.ctrlKey;
}
function Cf(e, t) {
	let n = `[data-key="${CSS.escape(String(t))}"]`, r = e.current?.dataset.collection;
	return r && (n = `[data-collection="${CSS.escape(r)}"]${n}`), e.current?.querySelector(n);
}
var wf = /* @__PURE__ */ new WeakMap();
function Tf(e) {
	let t = qe();
	return wf.set(e, t), t;
}
function Ef(e) {
	return wf.get(e);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/getScrollParents.mjs
function Df(e, t) {
	let n = [], r = document.scrollingElement || document.documentElement;
	for (; e && (Y(e, t) && n.push(e), e !== r);) e = e.parentElement;
	return n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/scrollIntoView.mjs
function Of(e, t, n = {}) {
	e !== t && kf(e, t, t.getBoundingClientRect(), n);
}
function kf(e, t, n, r = {}) {
	let { block: i = "nearest", inline: a = "nearest" } = r, o = e.scrollTop, s = e.scrollLeft, c = e.getBoundingClientRect(), l = window.getComputedStyle(t), u = window.getComputedStyle(e), d = document.scrollingElement || document.documentElement, f = e === d, p = e === d ? 0 : c.top, m = e === d ? e.clientHeight : c.bottom, h = e === d ? 0 : c.left, g = e === d ? e.clientWidth : c.right, _ = parseFloat(l.scrollMarginTop) || 0, v = parseFloat(l.scrollMarginBottom) || 0, y = parseFloat(l.scrollMarginLeft) || 0, b = parseFloat(l.scrollMarginRight) || 0, x = parseFloat(u.scrollPaddingTop) || 0, S = parseFloat(u.scrollPaddingBottom) || 0, C = parseFloat(u.scrollPaddingLeft) || 0, w = parseFloat(u.scrollPaddingRight) || 0, T = parseFloat(u.borderTopWidth) || 0, E = parseFloat(u.borderBottomWidth) || 0, D = parseFloat(u.borderLeftWidth) || 0, O = parseFloat(u.borderRightWidth) || 0, k = n.top - _, A = n.bottom + v, j = n.left - y, M = n.right + b, ee = e === d ? 0 : D + O, N = e === d ? 0 : T + E, te = e === d ? 0 : e.offsetWidth - e.clientWidth - ee, ne = e === d ? 0 : e.offsetHeight - e.clientHeight - N, P = p + (f ? 0 : T) + x, re = m - (f ? 0 : E) - S - ne, ie = h + (f ? 0 : D) + C, ae = g - (f ? 0 : O) - w;
	Kn() && Jn() || u.direction === "ltr" ? ae -= te : u.direction === "rtl" && (ie += te);
	let oe = k < P || A > re, se = j < ie || M > ae;
	if (oe && i === "start") o += k - P;
	else if (oe && i === "center") o += (k + A) / 2 - (P + re) / 2;
	else if (oe && i === "end") o += A - re;
	else if (oe && i === "nearest") {
		let e = k - P, t = A - re;
		o += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	if (se && a === "start") s += j - ie;
	else if (se && a === "center") s += (j + M) / 2 - (ie + ae) / 2;
	else if (se && a === "end") s += M - ae;
	else if (se && a === "nearest") {
		let e = j - ie, t = M - ae;
		s += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	e.scrollTo({
		left: s,
		top: o
	});
}
function Af(e, t = {}) {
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
			let { left: t, top: r } = e.getBoundingClientRect(), i = Df(e, !0);
			for (let t of i) Of(t, e);
			let { left: a, top: o } = e.getBoundingClientRect();
			if (Math.abs(t - a) > 1 || Math.abs(r - o) > 1) {
				i = n ? Df(n, !0) : [];
				for (let e of i) Of(e, n, {
					block: "center",
					inline: "center"
				});
				for (let t of Df(e, !0)) Of(t, e);
			}
		}
	}
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useTypeSelect.mjs
var jf = 1e3;
function Mf(e) {
	let { keyboardDelegate: t, selectionManager: n, onTypeSelect: r } = e, i = (0, I.useRef)({
		search: "",
		timeout: void 0
	});
	return (0, I.useEffect)(() => {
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
				}, jf);
			}
		} : void 0,
		onKeyDown: t.getKeyForSearch ? (e) => {
			let a = Nf(e.key);
			if (!(!a || e.ctrlKey || e.metaKey || e.altKey || !H(e.currentTarget, W(e)) || i.current.search.length === 0 && a === " ")) {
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
				}, jf);
			}
		} : void 0
	} };
}
function Nf(e) {
	return e.length === 1 || !/^[A-Z]/i.test(e) ? e : "";
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useUpdateLayoutEffect.mjs
function Pf(e, t) {
	let n = (0, I.useRef)(!0), r = (0, I.useRef)(null);
	L(() => (n.current = !0, () => {
		n.current = !1;
	}), []), L(() => {
		n.current ? n.current = !1 : (!r.current || t.some((e, t) => !Object.is(e, r[t]))) && e(), r.current = t;
	}, t);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableCollection.mjs
function Ff(e) {
	let { selectionManager: t, keyboardDelegate: n, ref: r, autoFocus: i = !1, shouldFocusWrap: a = !1, disallowEmptySelection: o = !1, disallowSelectAll: s = !1, escapeKeyBehavior: c = "clearSelection", selectOnFocus: l = t.selectionBehavior === "replace", disallowTypeAhead: u = !1, shouldUseVirtualFocus: d, allowsTabNavigation: f = !1, scrollRef: p = r, linkBehavior: m = "action", UNSTABLE_focusOnEntry: h } = e, { direction: g } = Ft(), _ = er(), v = (e, n, i) => {
		if (n != null) {
			if (t.isLink(n) && m === "selection" && l && !Sf(e)) {
				(0, yi.flushSync)(() => {
					t.setFocusedKey(n, i);
				});
				let a = Cf(r, n), o = t.getItemProps(n);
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
			if (l && !Sf(e)) {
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
			let r = n.getFirstKey(t.focusedKey, Tc(e));
			if (t.setFocusedKey(r), r != null) {
				if (Tc(e) && e.shiftKey && t.selectionMode === "multiple") {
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
			let r = n.getLastKey(t.focusedKey, Tc(e));
			if (t.setFocusedKey(r), r != null) {
				if (Tc(e) && e.shiftKey && t.selectionMode === "multiple") {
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
			let e = Wl(r.current, { tabbable: !0 }), t, n;
			do
				n = e.lastChild(), n && (t = n);
			while (n);
			let i = U();
			t && (!wn(t) || i && !Nn(i)) && fn(t);
		}
		return {
			shouldContinuePropagation: !0,
			shouldPreventDefault: !1
		};
	}, A = () => (!f && r.current && r.current.focus(), {
		shouldContinuePropagation: !0,
		shouldPreventDefault: !1
	}), j = (e, t) => ({
		[Un() ? e + "+Shift+Alt" : e + "+Shift+Control"]: t,
		[e + "+Shift"]: t,
		[Un() ? e + "+Alt" : e + "+Control"]: t,
		[e]: t
	}), { keyboardProps: M } = $r({
		shortcuts: {
			...j("ArrowDown", y),
			...j("ArrowUp", b),
			...j("ArrowLeft", S),
			...j("ArrowRight", C),
			...j("PageDown", T),
			...j("PageUp", E)
		},
		allowRepeats: !0
	}), { keyboardProps: ee } = $r({ shortcuts: {
		...j("Home", x),
		...j("End", w),
		"Mod+A": D,
		Escape: O,
		Tab: k,
		"Tab+Shift": A
	} }), N = (0, I.useRef)({
		top: 0,
		left: 0
	});
	Dc(p, "scroll", () => {
		N.current = {
			top: p.current?.scrollTop ?? 0,
			left: p.current?.scrollLeft ?? 0
		};
	});
	let te = (e) => {
		if (t.isFocused) {
			H(e.currentTarget, W(e)) || t.setFocused(!1);
			return;
		}
		if (!H(e.currentTarget, W(e))) return;
		let i = Tr();
		t.setFocused(!0);
		let a = (e) => {
			e != null && (t.setFocusedKey(e), l && !t.isSelected(e) && t.replaceSelection(e));
		};
		if (h && (i === "keyboard" || i === "virtual")) a(h === "first" ? n.getFirstKey?.() : n.getLastKey?.());
		else if (t.focusedKey == null) {
			let r = e.relatedTarget;
			r && e.currentTarget.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? a(t.lastSelectedKey ?? n.getLastKey?.()) : a(t.firstSelectedKey ?? n.getFirstKey?.());
		} else p.current && (p.current.scrollTop = N.current.top, p.current.scrollLeft = N.current.left);
		if (t.focusedKey != null && p.current) {
			let e = Cf(r, t.focusedKey);
			e instanceof HTMLElement && (!wn(e) && !d && fn(e), (i === "keyboard" || h && i === "virtual") && Af(e, { containingElement: r.current }));
		}
	}, ne = (e) => {
		H(e.currentTarget, e.relatedTarget) || t.setFocused(!1);
	}, P = (0, I.useRef)(!1);
	Dc(r, lc, d ? (e) => {
		let { detail: n } = e;
		e.stopPropagation(), t.setFocused(!0), n?.focusStrategy === "first" && (P.current = !0);
	} : void 0);
	let re = n.getFirstKey?.() ?? null;
	Pf(() => {
		if (P.current) {
			if (re == null) {
				let e = U();
				uc(r.current), fc(e, null), t.collection.size > 0 && (P.current = !1);
			} else t.setFocusedKey(re), P.current = !1;
		}
	}, [re, t.collection.size]), Pf(() => {
		t.collection.size > 0 && (P.current = !1);
	}, [t.focusedKey]), Dc(r, cc, d ? (e) => {
		e.stopPropagation(), t.setFocused(!1), e.detail?.clearFocusKey && t.setFocusedKey(null);
	} : void 0);
	let ie = (0, I.useRef)(i), ae = (0, I.useRef)(!1);
	(0, I.useEffect)(() => {
		if (ie.current) {
			let e = null;
			i === "first" && (e = n.getFirstKey?.() ?? null), i === "last" && (e = n.getLastKey?.() ?? null);
			let a = t.selectedKeys;
			if (a.size) {
				for (let n of a) if (t.canSelectItem(n)) {
					e = n;
					break;
				}
			}
			t.setFocused(!0), t.setFocusedKey(e), e != null && l && !a.size && t.canSelectItem(e) && t.replaceSelection(e), e == null && !d && r.current && Rr(r.current), t.collection.size > 0 && (ie.current = !1, ae.current = !0);
		}
	});
	let oe = (0, I.useRef)(t.focusedKey), se = (0, I.useRef)(null);
	(0, I.useEffect)(() => {
		if (t.isFocused && t.focusedKey != null && (t.focusedKey !== oe.current || ae.current) && p.current && r.current) {
			let e = Tr(), n = Cf(r, t.focusedKey);
			if (!(n instanceof HTMLElement)) return;
			(e === "keyboard" || ae.current) && (se.current && cancelAnimationFrame(se.current), se.current = requestAnimationFrame(() => {
				p.current && (Of(p.current, n), e !== "virtual" && Af(n, { containingElement: r.current }));
			}));
		}
		!d && t.isFocused && t.focusedKey == null && oe.current != null && r.current && Rr(r.current), oe.current = t.focusedKey, ae.current = !1;
	}), (0, I.useEffect)(() => () => {
		se.current && cancelAnimationFrame(se.current);
	}, []), Dc(r, "react-aria-focus-scope-restore", (e) => {
		e.preventDefault(), t.setFocused(!0);
	});
	let ce = {
		...R(ee, M),
		onFocus: te,
		onBlur: ne,
		onMouseDown(e) {
			p.current === W(e) && e.preventDefault();
		}
	}, { typeSelectProps: le } = Mf({
		keyboardDelegate: n,
		selectionManager: t
	});
	u || (ce = R(le, ce));
	let ue;
	d || (ue = t.focusedKey == null ? 0 : -1);
	let de = Tf(t.collection);
	return { collectionProps: R(ce, {
		tabIndex: ue,
		"data-collection": de
	}) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/DOMLayoutDelegate.mjs
var If = class {
	constructor(e) {
		this.ref = e;
	}
	getItemRect(e) {
		let t = this.ref.current;
		if (!t) return null;
		let n = e == null ? null : Cf(this.ref, e);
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
}, Lf = class {
	constructor(...e) {
		if (e.length === 1) {
			let t = e[0];
			this.collection = t.collection, this.ref = t.ref, this.collator = t.collator, this.disabledKeys = t.disabledKeys || /* @__PURE__ */ new Set(), this.disabledBehavior = t.disabledBehavior || "all", this.orientation = t.orientation || "vertical", this.direction = t.direction, this.layout = t.layout || "stack", this.layoutDelegate = t.layoutDelegate || new If(t.ref);
		} else this.collection = e[0], this.disabledKeys = e[1], this.ref = e[2], this.collator = e[3], this.layout = "stack", this.orientation = "vertical", this.disabledBehavior = "all", this.layoutDelegate = new If(this.ref);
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
		let t = this.getNextKey(e), n = Cf(this.ref, e);
		if (t != null) {
			let e = Cf(this.ref, t);
			return !n || !e ? !1 : n.getBoundingClientRect().top > e.getBoundingClientRect().top;
		}
		let r = this.getPreviousKey(e);
		if (r != null) {
			let e = Cf(this.ref, r);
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
		if (t && !Y(t)) return this.getFirstKey();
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
		if (t && !Y(t)) return this.getLastKey();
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
}, Rf = /* @__PURE__ */ new Map();
function zf(e) {
	let { locale: t } = Ft(), n = t + (e ? Object.entries(e).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (Rf.has(n)) return Rf.get(n);
	let r = new Intl.Collator(t, e);
	return Rf.set(n, r), r;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/selection/useSelectableList.mjs
function Bf(e) {
	let { selectionManager: t, collection: n, disabledKeys: r, ref: i, keyboardDelegate: a, layoutDelegate: o, orientation: s } = e, c = zf({
		usage: "search",
		sensitivity: "base"
	}), l = t.disabledBehavior, u = (0, I.useMemo)(() => a || new Lf({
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
	]), { collectionProps: d } = Ff({
		...e,
		ref: i,
		selectionManager: t,
		keyboardDelegate: u
	});
	return { listProps: d };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenu.mjs
function Q(e, t, n) {
	let { shouldFocusWrap: r = !0, onKeyDown: i, onKeyUp: a, ...o } = e;
	!e["aria-label"] && e["aria-labelledby"];
	let s = B(e, { labelable: !0 }), { listProps: c } = Bf({
		...o,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		shouldFocusWrap: r,
		linkBehavior: "override"
	});
	return xf.set(t, {
		onClose: e.onClose,
		onAction: e.onAction,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus
	}), { menuProps: R(s, {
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
function Vf(e) {
	let { id: t, selectionManager: n, key: r, ref: i, shouldSelectOnPressUp: a, shouldUseVirtualFocus: o, focus: s, isDisabled: c, onAction: l, allowsDifferentPressOrigin: u, linkBehavior: d = "action" } = e, f = er();
	t = qe(t);
	let p = (e) => {
		if (e.pointerType === "keyboard" && Sf(e)) n.toggleSelection(r);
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
			n.selectionMode === "single" ? n.isSelected(r) && !n.disallowEmptySelection ? n.toggleSelection(r) : n.replaceSelection(r) : e && e.shiftKey ? n.extendSelection(r) : n.selectionBehavior === "toggle" || e && (Tc(e) || e.pointerType === "touch" || e.pointerType === "virtual") ? n.toggleSelection(r) : n.replaceSelection(r);
		}
	};
	(0, I.useEffect)(() => {
		r === n.focusedKey && n.isFocused && (o ? uc(i.current) : s ? s() : U() !== i.current && i.current && Rr(i.current));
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
			W(e) === i.current && n.setFocusedKey(r);
		}
	} : c && (m.onMouseDown = (e) => {
		e.preventDefault();
	}), (0, I.useEffect)(() => {
		c && n.focusedKey === r && n.setFocusedKey(null);
	}, [
		n,
		c,
		r
	]);
	let h = n.isLink(r) && d === "override", g = l && e.UNSTABLE_itemBehavior === "action", _ = n.isLink(r) && d !== "selection" && d !== "none", v = !c && n.canSelectItem(r) && !h && !g, y = (l || _) && !c, b = y && (n.selectionBehavior === "replace" ? !v : !v || n.isEmpty), x = y && v && n.selectionBehavior === "replace", S = b || x, C = (0, I.useRef)(null), w = S && v, T = (0, I.useRef)(!1), E = (0, I.useRef)(!1), D = n.getItemProps(r), O = (e) => {
		l && (l(), i.current?.dispatchEvent(new CustomEvent("react-aria-item-action", { bubbles: !0 }))), _ && i.current && f.open(i.current, e, D.href, D.routerOptions);
	}, k = { ref: i };
	a ? (k.onPressStart = (e) => {
		C.current = e.pointerType, T.current = w, e.pointerType === "keyboard" && (!S || Uf(e.key)) && p(e);
	}, u ? (k.onPressUp = b ? void 0 : (e) => {
		e.pointerType === "mouse" && v && p(e);
	}, k.onPress = b ? O : (e) => {
		e.pointerType !== "keyboard" && e.pointerType !== "mouse" && v && p(e);
	}) : k.onPress = (e) => {
		if (b || x && e.pointerType !== "mouse") {
			if (e.pointerType === "keyboard" && !Hf(e.key)) return;
			O(e);
		} else e.pointerType !== "keyboard" && v && p(e);
	}) : (k.onPressStart = (e) => {
		C.current = e.pointerType, T.current = w, E.current = b, v && (e.pointerType === "mouse" && !b || e.pointerType === "keyboard" && (!y || Uf(e.key))) && p(e);
	}, k.onPress = (e) => {
		(e.pointerType === "touch" || e.pointerType === "pen" || e.pointerType === "virtual" || e.pointerType === "keyboard" && S && Hf(e.key) || e.pointerType === "mouse" && E.current) && (S ? O(e) : v && p(e));
	});
	let A = Ef(n.collection);
	if (m["data-collection"] = A, m["data-key"] = r, k.preventFocusOnPress = o, o && (k = R(k, {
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
	]) D[e] && (k[e] = ke(k[e], D[e]));
	let { pressProps: j, isPressed: M } = Ti(k), ee = x ? (e) => {
		C.current === "mouse" && (e.stopPropagation(), e.preventDefault(), O(e));
	} : void 0, { longPressProps: N } = _f({
		isDisabled: !w,
		onLongPress(e) {
			e.pointerType === "touch" && (p(e), n.setSelectionBehavior("toggle"));
		}
	}), te = (e) => {
		C.current === "touch" && T.current && e.preventDefault();
	}, ne = d !== "none" && n.isLink(r) ? (e) => {
		nr.isOpening || e.preventDefault();
	} : void 0, P = R(m, v || b || o && !c ? j : {}, w ? N : {}, {
		onDoubleClick: ee,
		onDragStartCapture: te,
		onClick: ne,
		id: t
	}, o ? { onMouseDown: (e) => e.preventDefault() } : void 0), re = (e) => {
		let t = e;
		for (; t && t !== i.current;) {
			let e = t.getAttribute("data-collection");
			if (e != null) return e !== A;
			t = t.parentElement;
		}
		return Nn(e);
	}, ie = P.onPointerDown;
	P.onPointerDown = (e) => {
		let t = W(e);
		t && t !== i.current && re(t) ? e.stopPropagation() : ie?.(e);
	};
	let ae = P.onMouseDown;
	return P.onMouseDown = (e) => {
		let t = W(e);
		t && t !== i.current && re(t) ? e.stopPropagation() : ae?.(e);
	}, {
		itemProps: P,
		isPressed: M,
		isSelected: n.isSelected(r),
		isFocused: n.isFocused && n.focusedKey === r,
		isDisabled: c,
		allowsSelection: v,
		hasAction: S
	};
}
function Hf(e) {
	return e === "Enter";
}
function Uf(e) {
	return e === " ";
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/getChildNodes.mjs
function Wf(e, t) {
	return typeof t.getChildren == "function" ? t.getChildren(e.key) : e.childNodes;
}
function Gf(e) {
	return Kf(e, 0);
}
function Kf(e, t) {
	if (t < 0) return;
	let n = 0;
	for (let r of e) {
		if (n === t) return r;
		n++;
	}
}
function qf(e, t, n) {
	if (t.parentKey === n.parentKey) return t.index - n.index;
	let r = [...Jf(e, t), t], i = [...Jf(e, n), n], a = r.slice(0, i.length).findIndex((e, t) => e !== i[t]);
	return a === -1 ? r.findIndex((e) => e === n) >= 0 ? 1 : (i.findIndex((e) => e === t), -1) : (t = r[a], n = i[a], t.index - n.index);
}
function Jf(e, t) {
	let n = [], r = t;
	for (; r?.parentKey != null;) r = e.getItem(r.parentKey), r && n.unshift(r);
	return n;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/getItemCount.mjs
var Yf = /* @__PURE__ */ new WeakMap();
function Xf(e) {
	let t = Yf.get(e);
	if (t != null) return t;
	let n = 0, r = (t) => {
		for (let i of t) i.type === "section" ? r(Wf(i, e)) : i.type === "item" && n++;
	};
	return r(e), Yf.set(e, n), n;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuItem.mjs
function Zf(e, t, n) {
	let { id: r, key: i, closeOnSelect: a, shouldCloseOnSelect: o, isVirtualized: s, "aria-haspopup": c, onPressStart: l, onPressUp: u, onPress: d, onPressChange: f, onPressEnd: p, onClick: m, onHoverStart: h, onHoverChange: g, onHoverEnd: _, onKeyDown: v, onKeyUp: y, onFocus: b, onFocusChange: x, onBlur: S, selectionManager: C = t.selectionManager } = e, w = !!c, T = w && e["aria-expanded"] === "true", E = e.isDisabled ?? C.isDisabled(i), D = e.isSelected ?? C.isSelected(i), O = xf.get(t), k = t.collection.getItem(i), A = e.onClose || O.onClose, j = er(), M = () => {
		if (!w && (k?.props?.onAction ? k.props.onAction() : e.onAction && e.onAction(i), O.onAction)) {
			let e = O.onAction;
			e(i, k?.value);
		}
	}, ee = "menuitem";
	w || (C.selectionMode === "single" ? ee = "menuitemradio" : C.selectionMode === "multiple" && (ee = "menuitemcheckbox"));
	let N = Ye(), te = Ye(), ne = Ye(), P = {
		id: r,
		"aria-disabled": E || void 0,
		role: ee,
		"aria-label": e["aria-label"],
		"aria-labelledby": N,
		"aria-describedby": [
			e["aria-describedby"],
			te,
			ne
		].filter(Boolean).join(" ") || void 0,
		"aria-controls": e["aria-controls"],
		"aria-haspopup": c,
		"aria-expanded": e["aria-expanded"]
	};
	if (C.selectionMode !== "none" && !w && (P["aria-checked"] = D), s) {
		let e = Number(k?.index);
		P["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1, P["aria-setsize"] = Xf(t.collection);
	}
	let re = (0, I.useRef)(!1), ie = (e) => {
		f?.(e), re.current = e;
	}, ae = (0, I.useRef)(null), oe = (e) => {
		e.pointerType !== "keyboard" && (ae.current = { pointerType: e.pointerType }), e.pointerType === "mouse" && (re.current || e.target.click()), u?.(e);
	}, se = (e) => {
		m?.(e), M(), or(e, j, k.props.href, k?.props.routerOptions);
		let t = ae.current?.pointerType === "keyboard" ? ae.current?.key === "Enter" || C.selectionMode === "none" || C.isLink(i) : C.selectionMode !== "multiple" || C.isLink(i);
		t = o ?? a ?? t, A && !w && t && A(), ae.current = null;
	}, { itemProps: ce, isFocused: le } = Vf({
		id: r,
		selectionManager: C,
		key: i,
		ref: n,
		shouldSelectOnPressUp: !0,
		allowsDifferentPressOrigin: !0,
		linkBehavior: "none",
		shouldUseVirtualFocus: O.shouldUseVirtualFocus
	}), { pressProps: ue, isPressed: de } = Ti({
		onPressStart: l,
		onPress: d,
		onPressUp: oe,
		onPressChange: ie,
		onPressEnd: p,
		isDisabled: E
	}), { hoverProps: fe } = Vi({
		isDisabled: E,
		onHoverStart(e) {
			!wr() && !(T && c) && (C.setFocused(!0), C.setFocusedKey(i)), h?.(e);
		},
		onHoverChange: g,
		onHoverEnd: _
	}), { keyboardProps: pe } = $r({
		shortcuts: {
			" ": (e) => {
				ae.current = {
					pointerType: "keyboard",
					key: " "
				}, W(e).click(), Er("keyboard");
			},
			Enter: (e) => {
				ae.current = {
					pointerType: "keyboard",
					key: "Enter"
				};
				let t = W(e);
				if (t.tagName !== "A") t.click(), Er("keyboard");
				else return Er("keyboard"), {
					shouldPreventDefault: !1,
					shouldContinuePropagation: !1
				};
			}
		},
		onKeyDown: v,
		onKeyUp: y
	}), { focusableProps: F } = ii({
		onBlur: S,
		onFocus: b,
		onFocusChange: x
	}, n), me = B(k?.props);
	delete me.id;
	let he = ar(k?.props);
	return {
		menuItemProps: {
			...P,
			...R(me, he, w ? {
				onFocus: ce.onFocus,
				"data-collection": ce["data-collection"],
				"data-key": ce["data-key"]
			} : ce, ue, fe, pe, F, O.shouldUseVirtualFocus || w ? { onMouseDown: (e) => e.preventDefault() } : void 0, E ? void 0 : { onClick: se }),
			tabIndex: ce.tabIndex != null && T && !O.shouldUseVirtualFocus ? -1 : ce.tabIndex
		},
		labelProps: { id: N },
		descriptionProps: { id: te },
		keyboardShortcutProps: { id: ne },
		isFocused: le,
		isFocusVisible: le && C.isFocused && wr() && !T,
		isSelected: D,
		isPressed: de,
		isDisabled: E
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/menu/useMenuSection.mjs
function Qf(e) {
	let { heading: t, "aria-label": n } = e, r = qe();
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
function $f(e) {
	let t = I.version.split(".");
	return parseInt(t[0], 10) >= 19 ? e : e ? "true" : void 0;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useLoadMoreSentinel.mjs
function ep(e, t) {
	let { collection: n, onLoadMore: r, scrollOffset: i = 1, direction: a = "end" } = e, o = (0, I.useRef)(null), s = hi((e) => {
		for (let t of e) t.isIntersecting && r && r();
	});
	L(() => {
		if (t.current) {
			let e = 100 * i, n = a === "start" ? `${e}% 0px 0px 0px` : `0px ${e}% ${e}% ${e}%`;
			o.current = new IntersectionObserver(s, {
				root: eu(t?.current),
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
var tp = class e extends Set {
	constructor(t, n, r) {
		super(t), t instanceof e ? (this.anchorKey = n ?? t.anchorKey, this.currentKey = r ?? t.currentKey) : (this.anchorKey = n ?? null, this.currentKey = r ?? null);
	}
}, np = class e {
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
			(!e || n && qf(this.collection, n, e) < 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get lastSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && qf(this.collection, n, e) > 0) && (e = n);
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
		if (this.state.selectedKeys === "all") n = new tp([t], t, t);
		else {
			let e = this.state.selectedKeys, r = e.anchorKey ?? t;
			n = new tp(e, r, t);
			for (let i of this.getKeyRange(r, e.currentKey ?? t)) n.delete(i);
			for (let e of this.getKeyRange(t, r)) this.canSelectItem(e) && n.add(e);
		}
		this.state.setSelectedKeys(n);
	}
	getKeyRange(e, t) {
		let n = this.collection.getItem(e), r = this.collection.getItem(t);
		return n && r ? qf(this.collection, n, r) <= 0 ? this.getKeyRangeInternal(e, t) : this.getKeyRangeInternal(t, e) : [];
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
		let n = new tp(this.state.selectedKeys === "all" ? this.getSelectAllKeys() : this.state.selectedKeys);
		n.has(t) ? n.delete(t) : this.canSelectItem(t) && (n.add(t), n.anchorKey = t, n.currentKey = t), !(this.disallowEmptySelection && n.size === 0) && this.state.setSelectedKeys(n);
	}
	replaceSelection(e) {
		if (this.selectionMode === "none") return;
		let t = this.getKey(e);
		if (t == null) return;
		let n = this.canSelectItem(t) ? new tp([t], t, t) : new tp();
		this.state.setSelectedKeys(n);
	}
	setSelectedKeys(e) {
		if (this.selectionMode === "none") return;
		let t = new tp();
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
					i?.type === "item" && t.push(r), i?.hasChildNodes && (this.allowsCellSelection || i.type !== "item") && n(Gf(Wf(i, e))?.key ?? null);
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
		!this.disallowEmptySelection && (this.state.selectedKeys === "all" || this.state.selectedKeys.size > 0) && this.state.setSelectedKeys(new tp());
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
}, rp = class {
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
}, ip = class {
	build(e, t) {
		return this.context = t, ap(() => this.iterateCollection(e));
	}
	*iterateCollection(e) {
		let { children: t, items: n } = e;
		if (I.isValidElement(t) && t.type === I.Fragment) yield* this.iterateCollection({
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
			I.Children.forEach(t, (t) => {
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
		if (I.isValidElement(e.element) && e.element.type === I.Fragment) {
			let i = [];
			I.Children.forEach(e.element.props.children, (e) => {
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
		if (I.isValidElement(i)) {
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
					wrapper: op(e.wrapper, a.wrapper)
				}, this.getChildState(t, a), n ? `${n}${i.key}` : i.key, r)];
				for (let t of u) {
					if (t.value = a.value ?? e.value ?? null, t.value && this.cache.set(t.value, t), e.type && t.type !== e.type) throw Error(`Unsupported type <${sp(t.type)}> in <${sp(r?.type ?? "unknown parent type")}>. Only <${sp(e.type)}> is supported.`);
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
			childNodes: ap(function* () {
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
function ap(e) {
	let t = [], n = null;
	return { *[Symbol.iterator]() {
		for (let e of t) yield e;
		n ||= e();
		for (let e of n) t.push(e), yield e;
	} };
}
function op(e, t) {
	if (e && t) return (n) => e(t(n));
	if (e) return e;
	if (t) return t;
}
function sp(e) {
	return e[0].toUpperCase() + e.slice(1);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/collections/useCollection.mjs
function cp(e, t, n) {
	let r = (0, I.useMemo)(() => new ip(), []), { children: i, items: a, collection: o } = e;
	return (0, I.useMemo)(() => o || t(r.build({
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
function lp(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function up(e) {
	let { selectionMode: t = "none", disallowEmptySelection: n = !1, allowDuplicateSelectionEvents: r, selectionBehavior: i = "toggle", disabledBehavior: a = "all" } = e, o = (0, I.useRef)(!1), [, s] = (0, I.useState)(!1), c = (0, I.useRef)(null), l = (0, I.useRef)(null), [, u] = (0, I.useState)(null), [d, f] = kc((0, I.useMemo)(() => dp(e.selectedKeys), [e.selectedKeys]), (0, I.useMemo)(() => dp(e.defaultSelectedKeys, new tp()), [e.defaultSelectedKeys]), e.onSelectionChange), p = (0, I.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), [m, h] = (0, I.useState)(i);
	i === "replace" && m === "toggle" && typeof d == "object" && d.size === 0 && h("replace");
	let g = (0, I.useRef)(i);
	return (0, I.useEffect)(() => {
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
			(r || !lp(e, d)) && f(e);
		},
		disabledKeys: p,
		disabledBehavior: a
	};
}
function dp(e, t) {
	return e ? e === "all" ? "all" : new tp(e) : t;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/tree/useTreeState.mjs
function fp(e) {
	let { onExpandedChange: t } = e, [n, r] = kc(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : /* @__PURE__ */ new Set(), t), i = up(e), a = (0, I.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), o = cp(e, (0, I.useCallback)((e) => new rp(e, { expandedKeys: n }), [n]), null);
	return (0, I.useEffect)(() => {
		i.focusedKey != null && !o.getItem(i.focusedKey) && i.setFocusedKey(null);
	}, [o, i.focusedKey]), {
		collection: o,
		expandedKeys: n,
		disabledKeys: a,
		toggleKey: (e) => {
			r(pp(n, e));
		},
		setExpandedKeys: r,
		selectionManager: new np(o, i)
	};
}
function pp(e, t) {
	let n = new Set(e);
	return n.has(t) ? n.delete(t) : n.add(t), n;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Menu.mjs
var mp = /*#__PURE__*/ (0, I.createContext)(null), hp = /*#__PURE__*/ (0, I.createContext)(null), gp = /*#__PURE__*/ (0, I.createContext)(null), _p = /*#__PURE__*/ (0, I.createContext)(null);
function vp(e) {
	let t = bd(e), n = (0, I.useRef)(null), { menuTriggerProps: r, menuProps: i } = bf({
		...e,
		type: "menu"
	}, t, n), a = (0, I.useRef)(null);
	return mt() ? null : /*#__PURE__*/ I.createElement(nt, { values: [
		[mp, {
			...i,
			ref: a
		}],
		[Sd, t],
		[gp, t],
		[gd, {
			trigger: "MenuTrigger",
			triggerRef: n,
			scrollRef: a,
			placement: "bottom start",
			"aria-labelledby": i["aria-labelledby"],
			offset: e.trigger === "contextMenu" ? 0 : void 0
		}]
	] }, /*#__PURE__*/ I.createElement(ad, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var yp = /*#__PURE__*/ (0, I.createContext)(null);
(class extends ms {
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
var bp = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	return [e, t] = at(e, t, mp), /*#__PURE__*/ I.createElement(ks, { content: /*#__PURE__*/ I.createElement(Bs, e) }, (n) => /*#__PURE__*/ I.createElement(xp, {
		props: e,
		collection: n,
		menuRef: t
	}));
});
function xp({ props: e, collection: t, menuRef: n }) {
	[e, n] = at(e, n, Ac);
	let { filter: r, ...i } = e, a = (0, I.useMemo)(() => r ? t.filter(r) : t, [t, r]), o = fp({
		...e,
		collection: a,
		children: void 0
	}), s = (0, I.useContext)(gp), { isVirtualized: c, CollectionRoot: l } = (0, I.useContext)(Ks), { menuProps: u } = Q({
		...e,
		isVirtualized: c,
		onClose: e.onClose || s?.close
	}, o, n), d = z({
		...e,
		children: void 0,
		defaultClassName: "react-aria-Menu",
		values: { isEmpty: o.collection.size === 0 }
	}), f = null;
	o.collection.size === 0 && e.renderEmptyState && (f = /*#__PURE__*/ I.createElement("div", {
		role: "menuitem",
		style: { display: "contents" }
	}, e.renderEmptyState()));
	let p = B(e, { global: !0 });
	return /*#__PURE__*/ I.createElement(wl, null, /*#__PURE__*/ I.createElement(ut.div, {
		...R(p, d, u),
		ref: n,
		slot: e.slot || void 0,
		"data-empty": o.collection.size === 0 || void 0,
		onScroll: e.onScroll
	}, /*#__PURE__*/ I.createElement(nt, { values: [
		[hp, o],
		[kd, { elementType: "div" }],
		[Hs, {
			name: "MenuSection",
			render: Cp
		}],
		[yp, {
			parentMenuRef: n,
			shouldUseVirtualFocus: i?.shouldUseVirtualFocus
		}],
		[wp, { shouldCloseOnSelect: e.shouldCloseOnSelect }],
		[Ac, null],
		[jc, null],
		[_p, o.selectionManager],
		[gp, s ?? bd({})]
	] }, /*#__PURE__*/ I.createElement(wd, null, /*#__PURE__*/ I.createElement(l, {
		collection: o.collection,
		persistedKeys: qs(o.selectionManager.focusedKey),
		scrollRef: n
	}))), f));
}
var Sp = class extends np {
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
function Cp(e, t, n, r = "react-aria-MenuSection") {
	let i = (0, I.useContext)(hp), { CollectionBranch: a } = (0, I.useContext)(Ks), [o, s] = ot(), { headingProps: c, groupProps: l } = Qf({
		heading: s,
		"aria-label": n.props["aria-label"] ?? void 0
	}), u = z({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		className: n.props?.className,
		style: n.props?.style,
		values: void 0
	}), d = (0, I.useContext)(_p), f = up(e), p = e.selectionMode == null ? d : new Sp(d, f), m = it(wp)?.shouldCloseOnSelect, h = B(e, { global: !0 });
	return delete h.id, /*#__PURE__*/ I.createElement(ut.section, {
		...R(h, u, l),
		ref: t
	}, /*#__PURE__*/ I.createElement(nt, { values: [
		[Mc, {
			...c,
			ref: o
		}],
		[_p, p],
		[wp, { shouldCloseOnSelect: e.shouldCloseOnSelect ?? m }]
	] }, /*#__PURE__*/ I.createElement(a, {
		collection: i.collection,
		parent: n
	})));
}
var wp = /*#__PURE__*/ (0, I.createContext)(null), Tp = /*#__PURE__*/ Ls(_s, function(e, t, n) {
	[e, t] = at(e, t, wp);
	let r = it(wp)?.id, i = (0, I.useContext)(hp), a = et(t), o = (0, I.useContext)(_p), { isVirtualized: s } = (0, I.useContext)(Ks), { menuItemProps: c, labelProps: l, descriptionProps: u, keyboardShortcutProps: d, ...f } = Zf({
		...e,
		id: r,
		key: n.key,
		selectionManager: o,
		isVirtualized: s
	}, i, a), { hoverProps: p, isHovered: m } = Vi({ isDisabled: f.isDisabled }), h = z({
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
	}), g = e.href ? ut.a : ut.div, _ = B(e, { global: !0 });
	return delete _.id, delete _.onClick, /*#__PURE__*/ I.createElement(g, {
		...R(_, h, c, p),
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
	}, /*#__PURE__*/ I.createElement(nt, { values: [
		[Ki, { slots: {
			[tt]: l,
			label: l,
			description: u
		} }],
		[Nc, d],
		[Ed, { isSelected: f.isSelected }]
	] }, h.children));
});
Ls(gs, function(e, t, n) {
	let r = (0, I.useContext)(hp), { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e, c = (0, I.useRef)(null);
	ep((0, I.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: c,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]), c);
	let l = z({
		...s,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-MenuLoadingIndicator",
		values: void 0
	});
	return /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement("div", {
		style: {
			position: "relative",
			width: 0,
			height: 0
		},
		inert: $f(!0)
	}, /*#__PURE__*/ I.createElement("div", {
		"data-testid": "loadMoreSentinel",
		ref: c,
		style: {
			position: "absolute",
			height: 1,
			width: 1
		}
	})), i && l.children && /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement(ut.div, {
		...R(B(e, { global: !0 }), { tabIndex: -1 }),
		...l,
		role: "menuitem",
		ref: t
	}, l.children)));
});
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/DragAndDrop.mjs
var Ep = /*#__PURE__*/ (0, I.createContext)({}), Dp = /*#__PURE__*/ (0, I.createContext)(null), Op = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	let { render: n } = (0, I.useContext)(Dp);
	return /*#__PURE__*/ I.createElement(I.Fragment, null, n(e, t));
});
function kp(e, t) {
	let n = e?.renderDropIndicator, r = e?.isVirtualDragging?.(), i = (0, I.useCallback)((e) => {
		if (r || t?.isDropTarget(e)) return n ? n(e) : /*#__PURE__*/ I.createElement(Op, { target: e });
	}, [
		t?.target,
		r,
		n
	]);
	return e?.useDropIndicator ? i : void 0;
}
function Ap(e, t, n) {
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
	return (0, I.useMemo)(() => new Set([r, i].filter((e) => e != null)), [r, i]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/utils.mjs
var jp = /* @__PURE__ */ new WeakMap();
function Mp(e) {
	return typeof e == "string" ? e.replace(/\s*/g, "") : "" + e;
}
function Np(e, t) {
	let n = jp.get(e);
	if (!n) throw Error("Unknown list");
	return `${n.id}-option-${Mp(t)}`;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useListBox.mjs
function Pp(e, t, n) {
	let r = B(e, { labelable: !0 }), i = e.selectionBehavior || "toggle", a = e.orientation || "vertical", o = e.linkBehavior || (i === "replace" ? "action" : "override");
	i === "toggle" && o === "action" && (o = "override");
	let { listProps: s } = Bf({
		...e,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		linkBehavior: o
	}), { focusWithinProps: c } = Pi({
		onFocusWithin: e.onFocus,
		onBlurWithin: e.onBlur,
		onFocusWithinChange: e.onFocusChange
	}), l = qe(e.id);
	jp.set(t, {
		id: l,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp,
		shouldFocusOnHover: e.shouldFocusOnHover,
		isVirtualized: e.isVirtualized,
		onAction: e.onAction,
		linkBehavior: o,
		UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior
	});
	let { labelProps: u, fieldProps: d } = wt({
		...e,
		id: l,
		labelElementType: "span"
	});
	return {
		labelProps: u,
		listBoxProps: R(r, c, t.selectionManager.selectionMode === "multiple" ? { "aria-multiselectable": "true" } : {}, {
			role: "listbox",
			"aria-orientation": a,
			...R(d, s)
		})
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useOption.mjs
function Fp(e, t, n) {
	let { key: r } = e, i = jp.get(t), a = e.isDisabled ?? t.selectionManager.isDisabled(r), o = e.isSelected ?? t.selectionManager.isSelected(r), s = e.shouldSelectOnPressUp ?? i?.shouldSelectOnPressUp, c = e.shouldFocusOnHover ?? i?.shouldFocusOnHover, l = e.shouldUseVirtualFocus ?? i?.shouldUseVirtualFocus, u = e.isVirtualized ?? i?.isVirtualized, d = Ye(), f = Ye(), p = {
		role: "option",
		"aria-disabled": a || void 0,
		"aria-selected": t.selectionManager.selectionMode === "none" ? void 0 : o,
		"aria-label": e["aria-label"],
		"aria-labelledby": d,
		"aria-describedby": f
	}, m = t.collection.getItem(r);
	if (u) {
		let e = Number(m?.index);
		p["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1, p["aria-setsize"] = Xf(t.collection);
	}
	let h = i?.onAction ? () => i?.onAction?.(r) : void 0, g = Np(t, r), { itemProps: _, isPressed: v, isFocused: y, hasAction: b, allowsSelection: x } = Vf({
		selectionManager: t.selectionManager,
		key: r,
		ref: n,
		shouldSelectOnPressUp: s,
		allowsDifferentPressOrigin: s && c,
		isVirtualized: u,
		shouldUseVirtualFocus: l,
		isDisabled: a,
		onAction: h || m?.props?.onAction ? ke(m?.props?.onAction, h) : void 0,
		linkBehavior: i?.linkBehavior,
		UNSTABLE_itemBehavior: i?.UNSTABLE_itemBehavior,
		id: g
	}), { hoverProps: S } = Vi({
		isDisabled: a || !c,
		onHoverStart() {
			wr() || (t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(r));
		}
	}), C = B(m?.props);
	delete C.id;
	let w = ar(m?.props);
	return {
		optionProps: {
			...p,
			...R(C, _, S, w),
			id: g
		},
		labelProps: { id: d },
		descriptionProps: { id: f },
		isFocused: y,
		isFocusVisible: y && t.selectionManager.isFocused && wr(),
		isSelected: o,
		isDisabled: a,
		isPressed: v,
		allowsSelection: x,
		hasAction: b
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/listbox/useListBoxSection.mjs
function Ip(e) {
	let { heading: t, "aria-label": n } = e, r = qe();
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
var Lp = class {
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
function Rp(e) {
	let { filter: t, layoutDelegate: n } = e, r = up(e), i = (0, I.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [e.disabledKeys]), a = cp(e, (0, I.useCallback)((e) => t ? new Lp(t(e)) : new Lp(e), [t]), (0, I.useMemo)(() => ({ suppressTextValueWarning: e.suppressTextValueWarning }), [e.suppressTextValueWarning])), o = (0, I.useMemo)(() => new np(a, r, { layoutDelegate: n }), [
		a,
		r,
		n
	]);
	return Bp(a, o), {
		collection: a,
		disabledKeys: i,
		selectionManager: o
	};
}
function zp(e, t) {
	let n = (0, I.useMemo)(() => t ? e.collection.filter(t) : e.collection, [e.collection, t]), r = e.selectionManager.withCollection(n);
	return Bp(n, r), {
		collection: n,
		selectionManager: r,
		disabledKeys: e.disabledKeys
	};
}
function Bp(e, t) {
	let n = (0, I.useRef)(null);
	(0, I.useEffect)(() => {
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
var Vp = /*#__PURE__*/ (0, I.createContext)(null), Hp = /*#__PURE__*/ (0, I.createContext)(null), Up = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, Vp);
	let n = (0, I.useContext)(Hp);
	return n ? /*#__PURE__*/ I.createElement(Gp, {
		state: n,
		props: e,
		listBoxRef: t
	}) : /*#__PURE__*/ I.createElement(ks, { content: /*#__PURE__*/ I.createElement(Bs, e) }, (n) => /*#__PURE__*/ I.createElement(Wp, {
		props: e,
		listBoxRef: t,
		collection: n
	}));
});
function Wp({ props: e, listBoxRef: t, collection: n }) {
	e = {
		...e,
		collection: n,
		children: null,
		items: null
	};
	let { layoutDelegate: r } = (0, I.useContext)(Ks), i = Rp({
		...e,
		layoutDelegate: r
	});
	return /*#__PURE__*/ I.createElement(Gp, {
		state: i,
		props: e,
		listBoxRef: t
	});
}
function Gp({ state: e, props: t, listBoxRef: n }) {
	[t, n] = at(t, n, Ac);
	let { dragAndDropHooks: r, layout: i = "stack", orientation: a = "vertical", filter: o } = t, s = zp(e, o), { collection: c, selectionManager: l } = s, u = !!r?.useDraggableCollectionState, d = !!r?.useDroppableCollectionState, { direction: f } = Ft(), { disabledBehavior: p, disabledKeys: m } = l, h = zf({
		usage: "search",
		sensitivity: "base"
	}), { isVirtualized: g, layoutDelegate: _, dropTargetDelegate: v, CollectionRoot: y } = (0, I.useContext)(Ks), b = (0, I.useMemo)(() => t.keyboardDelegate || new Lf({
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
	]), { listBoxProps: x } = Pp({
		...t,
		shouldSelectOnPressUp: u || t.shouldSelectOnPressUp,
		keyboardDelegate: b,
		isVirtualized: g
	}, s, n);
	(0, I.useRef)(u), (0, I.useRef)(d), (0, I.useEffect)(() => {}, [u, d]);
	let S, C, w, T = !1, E = null, D = (0, I.useRef)(null);
	if (u && r) {
		S = r.useDraggableCollectionState({
			collection: c,
			selectionManager: l,
			preview: r.renderDragPreview ? D : void 0
		}), r.useDraggableCollection({}, S, n);
		let e = r.DragPreview;
		E = r.renderDragPreview ? /*#__PURE__*/ I.createElement(e, { ref: D }, r.renderDragPreview) : null;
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
	let { focusProps: O, isFocused: k, isFocusVisible: A } = Fi(), j = s.collection.size === 0, M = {
		isDropTarget: T,
		isEmpty: j,
		isFocused: k,
		isFocusVisible: A,
		layout: t.layout || "stack",
		orientation: a,
		state: s
	}, ee = z({
		...t,
		children: void 0,
		defaultClassName: "react-aria-ListBox",
		values: M
	}), N = null;
	j && t.renderEmptyState && (N = /*#__PURE__*/ I.createElement("div", {
		role: "option",
		style: { display: "contents" }
	}, t.renderEmptyState(M)));
	let te = B(t, { global: !0 });
	return /*#__PURE__*/ I.createElement(wl, null, /*#__PURE__*/ I.createElement(ut.div, {
		...R(te, ee, x, O, w?.collectionProps),
		ref: n,
		slot: t.slot || void 0,
		onScroll: t.onScroll,
		"data-drop-target": T || void 0,
		"data-empty": j || void 0,
		"data-focused": k || void 0,
		"data-focus-visible": A || void 0,
		"data-layout": t.layout || "stack",
		"data-orientation": a
	}, /*#__PURE__*/ I.createElement(nt, { values: [
		[Vp, t],
		[Hp, s],
		[Ep, {
			dragAndDropHooks: r,
			dragState: S,
			dropState: C
		}],
		[kd, { elementType: "div" }],
		[Dp, { render: Jp }],
		[Hs, {
			name: "ListBoxSection",
			render: Kp
		}]
	] }, /*#__PURE__*/ I.createElement(wd, null, /*#__PURE__*/ I.createElement(y, {
		collection: c,
		scrollRef: n,
		persistedKeys: Ap(l, r, C),
		renderDropIndicator: kp(r, C)
	}))), N, E));
}
function Kp(e, t, n, r = "react-aria-ListBoxSection") {
	let i = (0, I.useContext)(Hp), { dragAndDropHooks: a, dropState: o } = (0, I.useContext)(Ep), { CollectionBranch: s } = (0, I.useContext)(Ks), [c, l] = ot(), { headingProps: u, groupProps: d } = Ip({
		heading: l,
		"aria-label": e["aria-label"] ?? void 0
	}), f = z({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		values: void 0
	}), p = B(e, { global: !0 });
	return delete p.id, /*#__PURE__*/ I.createElement(ut.section, {
		...R(p, f, d),
		ref: t
	}, /*#__PURE__*/ I.createElement(Mc.Provider, { value: {
		...u,
		ref: c
	} }, /*#__PURE__*/ I.createElement(s, {
		collection: i.collection,
		parent: n,
		renderDropIndicator: kp(a, o)
	})));
}
var qp = /*#__PURE__*/ Ls(_s, function(e, t, n) {
	let r = et(t), i = (0, I.useContext)(Hp), { dragAndDropHooks: a, dragState: o, dropState: s } = (0, I.useContext)(Ep), c = o && !(o.isDisabled || o.selectionManager.isDisabled(n.key)), { optionProps: l, labelProps: u, descriptionProps: d, ...f } = Fp({
		key: n.key,
		"aria-label": e?.["aria-label"]
	}, i, r), { hoverProps: p, isHovered: m } = Vi({
		isDisabled: !f.allowsSelection && !f.hasAction && !c,
		onHoverStart: n.props.onHoverStart,
		onHoverChange: n.props.onHoverChange,
		onHoverEnd: n.props.onHoverEnd
	}), { keyboardProps: h } = $r(e), { focusProps: g } = zr(e), _ = null;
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
	let y = o && o.isDragging(n.key), b = z({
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
	(0, I.useEffect)(() => {
		n.textValue;
	}, [n.textValue]);
	let x = e.href ? ut.a : ut.div, S = B(e, { global: !0 });
	return delete S.id, delete S.onClick, e.href && l.tabIndex == null && (l.tabIndex = -1), /*#__PURE__*/ I.createElement(x, {
		...R(S, b, l, p, h, g, _?.dragProps, v?.dropProps),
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
	}, /*#__PURE__*/ I.createElement(nt, { values: [[Ki, { slots: {
		[tt]: u,
		label: u,
		description: d
	} }], [Ed, { isSelected: f.isSelected }]] }, b.children));
});
function Jp(e, t) {
	t = et(t);
	let { dragAndDropHooks: n, dropState: r } = (0, I.useContext)(Ep), { dropIndicatorProps: i, isHidden: a, isDropTarget: o } = n.useDropIndicator(e, r, t);
	return a ? null : /*#__PURE__*/ I.createElement(Xp, {
		...e,
		dropIndicatorProps: i,
		isDropTarget: o,
		ref: t
	});
}
function Yp(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, ...i } = e, a = z({
		...i,
		defaultClassName: "react-aria-DropIndicator",
		values: { isDropTarget: r }
	});
	return /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement(ut.div, {
		...n,
		...a,
		role: "option",
		ref: t,
		"data-drop-target": r || void 0
	}));
}
var Xp = /*#__PURE__*/ (0, I.forwardRef)(Yp);
Ls(gs, function(e, t, n) {
	let r = (0, I.useContext)(Hp), { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e, c = (0, I.useRef)(null);
	ep((0, I.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: c,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]), c);
	let l = z({
		...s,
		id: void 0,
		children: n.rendered,
		defaultClassName: "react-aria-ListBoxLoadingIndicator",
		values: void 0
	});
	return /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement("div", {
		style: {
			position: "relative",
			width: 0,
			height: 0
		},
		inert: $f(!0)
	}, /*#__PURE__*/ I.createElement("div", {
		"data-testid": "loadMoreSentinel",
		ref: c,
		style: {
			position: "absolute",
			height: 1,
			width: 1
		}
	})), i && l.children && /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement(ut.div, {
		...R(B(e, { global: !0 }), { tabIndex: -1 }),
		...l,
		role: "option",
		ref: t
	}, l.children)));
});
// ../ui/lib/ListBox.js
function Zp(e) {
	return (0, q.jsx)(Up, {
		...e,
		className: Wo(e.className, "max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0")
	});
}
var Qp = [
	"group flex cursor-default items-center gap-3 rounded-(--option-radius) px-(--option-padding-x) py-(--option-padding-y) font-(family-name:--typeface-body) text-control outline-0 select-none forced-color-adjust-none",
	"data-focused:not-data-pressed:bg-bleed/8 forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText] data-pressed:bg-bleed/12",
	"data-disabled:text-muted"
], $p = Ho({ base: [...Qp, "text-(color:--option-text,var(--color-ink))"] });
function em(e) {
	return I.Children.map(e, (e) => typeof e == "string" || typeof e == "number" ? (0, q.jsx)("span", {
		className: "min-w-0 truncate",
		children: e
	}) : e);
}
function tm(e) {
	let t = e.textValue ?? (typeof e.children == "string" ? e.children : void 0);
	return (0, q.jsx)(qp, {
		...e,
		textValue: t,
		className: rt(e.className, (e) => $p({ className: e })),
		children: rt(e.children, (e, { isSelected: t }) => (0, q.jsxs)(q.Fragment, { children: [(0, q.jsx)("span", {
			className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight)",
			children: em(e)
		}), t && (0, q.jsx)(ls, {})] }))
	});
}
Ho({ base: "not-first:mt-1.5 not-first:border-t not-first:border-bleed/8 not-first:pt-1.5" });
// ../ui/lib/Popover.js
var nm = Ho({ base: ["rounded-(--popover-radius) bg-(--popover-fill,var(--color-overlay)) [--bleed:var(--overlay-bleed)] text-(color:--popover-text,var(--color-ink)) shadow-overlay [--shadow-overlay-color:var(--popover-shadow)] outline-0", "data-entering:animate-enter motion-reduce:data-entering:animate-fade-in data-exiting:animate-exit motion-reduce:data-exiting:animate-fade-out"] });
function rm({ showArrow: e = !1, children: t, ...n }) {
	return (0, q.jsxs)(vd, {
		offset: e ? 12 : 8,
		...n,
		className: rt(n.className, (e) => nm({ className: e })),
		children: [e && (0, q.jsx)(Ic, {
			className: "group",
			children: (0, q.jsx)("svg", {
				"aria-hidden": "true",
				width: 14,
				height: 8,
				viewBox: "0 0 14 8",
				className: "block fill-(--popover-fill,var(--color-overlay)) drop-shadow-[0_1px_0_var(--edge)] group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90",
				children: (0, q.jsx)("path", { d: "M0 0 7 7 14 0Z" })
			})
		}), t]
	});
}
// ../ui/lib/Menu.js
var im = (0, I.createContext)(!1);
function am({ placement: e, ...t }) {
	let n = (0, I.useContext)(im);
	return (0, q.jsx)(rm, {
		placement: e,
		offset: n ? -2 : void 0,
		crossOffset: n ? -4 : void 0,
		className: "min-w-52",
		children: (0, q.jsx)(bp, {
			...t,
			className: Wo(t.className, "max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0")
		})
	});
}
var om = Ho({
	base: Qp,
	variants: { variant: {
		default: "text-(color:--option-text,var(--color-ink))",
		danger: "text-danger"
	} },
	defaultVariants: { variant: "default" }
});
function sm({ variant: e, ...t }) {
	let n = t.textValue ?? (typeof t.children == "string" ? t.children : void 0);
	return (0, q.jsx)(Tp, {
		...t,
		textValue: n,
		className: rt(t.className, (t) => om({
			variant: e,
			className: t
		})),
		children: rt(t.children, (e, { selectionMode: t, isSelected: n, hasSubmenu: r }) => (0, q.jsxs)(q.Fragment, { children: [
			(0, q.jsx)("span", {
				className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight) [&>kbd]:ms-auto [&>kbd]:shrink-0",
				children: em(e)
			}),
			t !== "none" && n && (0, q.jsx)(ls, {}),
			r && (0, q.jsx)(ps, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })
		] }))
	});
}
function cm(e) {
	return (0, q.jsx)(Ad, {
		...e,
		className: ["mx-3 my-1.5 border-b border-bleed/8", e.className].filter(Boolean).join(" ")
	});
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/form/useFormValidationState.mjs
var lm = {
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
}, um = {
	...lm,
	customError: !0,
	valid: !1
}, dm = {
	isInvalid: !1,
	validationDetails: lm,
	validationErrors: []
}, fm = (0, I.createContext)({}), pm = "__reactAriaFormValidationState";
function mm(e) {
	if (e.__reactAriaFormValidationState) {
		let { realtimeValidation: t, displayValidation: n, updateValidation: r, resetValidation: i, commitValidation: a } = e[pm];
		return {
			realtimeValidation: t,
			displayValidation: n,
			updateValidation: r,
			resetValidation: i,
			commitValidation: a
		};
	}
	return hm(e);
}
function hm(e) {
	let { isInvalid: t, validationState: n, name: r, value: i, builtinValidation: a, validate: o, validationBehavior: s = "aria" } = e;
	n && (t ||= n === "invalid");
	let c = t === void 0 ? null : {
		isInvalid: t,
		validationErrors: [],
		validationDetails: um
	}, l = (0, I.useMemo)(() => !o || i == null ? null : vm(_m(o, i)), [o, i]);
	a?.validationDetails.valid && (a = void 0);
	let u = (0, I.useContext)(fm), d = (0, I.useMemo)(() => r ? Array.isArray(r) ? r.flatMap((e) => gm(u[e])) : gm(u[r]) : [], [u, r]), [f, p] = (0, I.useState)(u), [m, h] = (0, I.useState)(!1);
	u !== f && (p(u), h(!1));
	let g = (0, I.useMemo)(() => vm(m ? [] : d), [m, d]), _ = (0, I.useRef)(dm), [v, y] = (0, I.useState)(dm), b = (0, I.useRef)(dm), x = () => {
		if (!S) return;
		C(!1);
		let e = l || a || _.current;
		ym(e, b.current) || (b.current = e, y(e));
	}, [S, C] = (0, I.useState)(!1);
	return (0, I.useEffect)(x), {
		realtimeValidation: c || g || l || a || dm,
		displayValidation: s === "native" ? c || g || v : c || g || l || a || v,
		updateValidation(e) {
			s === "aria" && !ym(v, e) ? y(e) : _.current = e;
		},
		resetValidation() {
			let e = dm;
			ym(e, b.current) || (b.current = e, y(e)), s === "native" && C(!1), h(!0);
		},
		commitValidation() {
			s === "native" && C(!0), h(!0);
		}
	};
}
function gm(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function _m(e, t) {
	if (typeof e == "function") {
		let n = e(t);
		if (n && typeof n != "boolean") return gm(n);
	}
	return [];
}
function vm(e) {
	return e.length ? {
		isInvalid: !0,
		validationErrors: e,
		validationDetails: um
	} : null;
}
function ym(e, t) {
	return e === t || !!e && !!t && e.isInvalid === t.isInvalid && e.validationErrors.length === t.validationErrors.length && e.validationErrors.every((e, n) => e === t.validationErrors[n]) && Object.entries(e.validationDetails).every(([e, n]) => t.validationDetails[e] === n);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Form.mjs
var bm = /*#__PURE__*/ (0, I.createContext)(null);
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/label/useField.mjs
function xm(e) {
	let { description: t, errorMessage: n, isInvalid: r, validationState: i } = e, { labelProps: a, fieldProps: o } = wt(e), s = Ye([
		!!t,
		!!n,
		r,
		i
	]), c = Ye([
		!!t,
		!!n,
		r,
		i
	]);
	return o = R(o, { "aria-describedby": [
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
function Sm(e, t, n) {
	let r = hi((e) => {
		n && !e.defaultPrevented && n(t);
	});
	(0, I.useEffect)(() => {
		let t = e?.current?.form;
		return t?.addEventListener("reset", r), () => {
			t?.removeEventListener("reset", r);
		};
	}, [e]);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/form/useFormValidation.mjs
function Cm(e, t, n) {
	let { validationBehavior: r, focus: i } = e;
	L(() => {
		if (r === "native" && n?.current && "setCustomValidity" in n.current && !n.current.disabled) {
			let e = t.realtimeValidation.isInvalid ? t.realtimeValidation.validationErrors.join(" ") || "Invalid value." : "";
			n.current.setCustomValidity(e), n.current.hasAttribute("title") || (n.current.title = ""), t.realtimeValidation.isInvalid || t.updateValidation(Tm(n.current));
		}
	});
	let a = (0, I.useRef)(!1), o = hi(() => {
		a.current || t.resetValidation();
	}), s = hi((e) => {
		t.displayValidation.isInvalid || t.commitValidation();
		let r = n?.current?.form;
		!e.defaultPrevented && n && r && Em(r) === n.current && (i ? i() : n.current?.focus(), Er("keyboard")), e.preventDefault();
	}), c = hi(() => {
		t.commitValidation();
	});
	(0, I.useEffect)(() => {
		let e = n?.current;
		if (!e) return;
		let t = e.form, r = t?.reset;
		return t && (t.reset = () => {
			a.current = !window.event || window.event.type === "message" && W(window.event) instanceof MessagePort, r?.call(t), a.current = !1;
		}), e.addEventListener("invalid", s), e.addEventListener("change", c), t?.addEventListener("reset", o), () => {
			e.removeEventListener("invalid", s), e.removeEventListener("change", c), t?.removeEventListener("reset", o), t && (t.reset = r);
		};
	}, [n, r]);
}
function wm(e) {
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
function Tm(e) {
	return {
		isInvalid: !e.validity.valid,
		validationDetails: wm(e),
		validationErrors: e.validationMessage ? [e.validationMessage] : []
	};
}
function Em(e) {
	for (let t = 0; t < e.elements.length; t++) {
		let n = e.elements[t];
		if (n.validity?.valid === !1) return n;
	}
	return null;
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/utils/useSlot.mjs
function Dm(e = !0) {
	let [t, n] = (0, I.useState)(e), r = (0, I.useRef)(!1), i = (0, I.useCallback)((e) => {
		r.current = !0, n(!!e);
	}, []);
	return L(() => {
		r.current || n(!1);
	}, []), [i, t];
}
function Om(e = !0) {
	let t = qe(), [n, r] = Dm(e);
	return {
		id: r ? t : void 0,
		ref: n
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/toggle/useToggle.mjs
function km(e, t, n) {
	let { isDisabled: r = !1, isReadOnly: i = !1, value: a, name: o, form: s, children: c, isRequired: l, validationBehavior: u = "aria", "aria-label": d, "aria-labelledby": f, "aria-describedby": p, onPressStart: m, onPressEnd: h, onPressChange: g, onPress: _, onPressUp: v, onClick: y } = e, b = mm({
		...e,
		value: t.isSelected
	}), { isInvalid: x, validationErrors: S, validationDetails: C } = b.displayValidation;
	Cm(e, b, n);
	let w = (e) => {
		e.stopPropagation(), t.setSelected(W(e).checked);
	}, { pressProps: T, isPressed: E } = Ti({
		onPressStart: m,
		onPressEnd: h,
		onPressChange: g,
		onPress: _,
		onPressUp: v,
		onClick: y,
		isDisabled: r
	}), [D, O] = (0, I.useState)(!1), { pressProps: k } = Ti({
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
			let { [pm]: i } = e, { commitValidation: a } = i || b;
			a();
		},
		isDisabled: r || i
	}), { focusableProps: A } = ii(e, n), j = R(T, A), M = B(e, { labelable: !0 });
	Sm(n, t.defaultSelected, t.setSelected);
	let ee = Om(), N = Om();
	return {
		labelProps: R(k, { onClick: (e) => e.preventDefault() }),
		inputProps: R(M, {
			checked: t.isSelected,
			"aria-required": l && u === "aria" || void 0,
			required: l && u === "native",
			"aria-invalid": x || e.validationState === "invalid" || void 0,
			"aria-errormessage": e["aria-errormessage"],
			"aria-controls": e["aria-controls"],
			"aria-readonly": i || void 0,
			"aria-describedby": [
				ee.id,
				N.id,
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
		descriptionProps: ee,
		errorMessageProps: N,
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
function Am(e = {}) {
	let { isReadOnly: t } = e, [n, r] = kc(e.isSelected, e.defaultSelected || !1, e.onChange), [i] = (0, I.useState)(n);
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
var jm = Ho({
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
}), Mm = "group-data-focus-visible/choice:outline-2 group-has-focus-visible/choice:group-not-data-focused/choice:outline-2";
Ho({
	extend: Uo,
	base: [
		"my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-(--checkbox-radius) bg-(--checkbox-fill,var(--color-raised)) text-(color:--checkbox-mark,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--checkbox-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2",
		Mm,
		"group-data-pressed/choice:scale-(--checkbox-press-scale)",
		"group-data-invalid/choice:group-not-data-disabled/choice:text-danger group-data-invalid/choice:group-not-data-disabled/choice:shadow-invalid forced-colors:group-data-invalid/choice:group-not-data-disabled/choice:border-[Mark]",
		"group-data-disabled/choice:bg-bleed/12 group-data-disabled/choice:text-muted group-data-disabled/choice:shadow-none forced-colors:group-data-disabled/choice:border-[GrayText] forced-colors:group-data-disabled/choice:text-[GrayText]"
	]
})();
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Group.mjs
var Nm = /*#__PURE__*/ (0, I.createContext)({}), Pm = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, Nm);
	let { isDisabled: n, isInvalid: r, isReadOnly: i, onHoverStart: a, onHoverChange: o, onHoverEnd: s, ...c } = e;
	n ??= !!e["aria-disabled"] && e["aria-disabled"] !== "false", r ??= !!e["aria-invalid"] && e["aria-invalid"] !== "false";
	let { hoverProps: l, isHovered: u } = Vi({
		onHoverStart: a,
		onHoverChange: o,
		onHoverEnd: s,
		isDisabled: n
	}), { isFocused: d, isFocusVisible: f, focusProps: p } = Fi({ within: !0 }), m = z({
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
	return /*#__PURE__*/ I.createElement(ut.div, {
		...R(c, p, l),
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
}), Fm = /*#__PURE__*/ (0, I.createContext)({}), Im = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, Lm = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, Fm);
	let { hoverProps: n, isHovered: r } = Vi({
		...e,
		isDisabled: e.disabled
	}), { isFocused: i, isFocusVisible: a, focusProps: o } = Fi({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), s = !!e["aria-invalid"] && e["aria-invalid"] !== "false", c = z({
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
	return /*#__PURE__*/ I.createElement(ut.input, {
		...R(Im(e), o, n),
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
function Rm(e, t) {
	let { inputElementType: n = "input", isDisabled: r = !1, isRequired: i = !1, isReadOnly: a = !1, type: o = "text", validationBehavior: s = "aria" } = e, [c, l] = kc(e.value, e.defaultValue || "", e.onChange), { focusableProps: u } = ii(e, t), d = mm({
		...e,
		value: c
	}), { isInvalid: f, validationErrors: p, validationDetails: m } = d.displayValidation, { labelProps: h, fieldProps: g, descriptionProps: _, errorMessageProps: v } = xm({
		...e,
		isInvalid: f,
		errorMessage: e.errorMessage || p
	}), y = B(e, { labelable: !0 }), b = {
		type: o,
		pattern: e.pattern
	}, [x] = (0, I.useState)(c);
	return Sm(t, e.defaultValue ?? x, l), Cm(e, d, t), {
		labelProps: h,
		inputProps: R(y, n === "input" ? b : void 0, {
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
			onChange: (e) => l(W(e).value),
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
function zm() {
	return typeof window < "u" && window.InputEvent && typeof InputEvent.prototype.getTargetRanges == "function";
}
function Bm(e, t, n) {
	let r = hi((e) => {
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
	(0, I.useEffect)(() => {
		if (!zm() || !n.current) return;
		let e = n.current;
		return e.addEventListener("beforeinput", r, !1), () => {
			e.removeEventListener("beforeinput", r, !1);
		};
	}, [n]);
	let i = zm() ? null : (e) => {
		let n = W(e).value.slice(0, W(e).selectionStart) + e.data + W(e).value.slice(W(e).selectionEnd);
		t.validate(n) || e.preventDefault();
	}, { labelProps: a, inputProps: o, descriptionProps: s, errorMessageProps: c, ...l } = Rm(e, n), u = (0, I.useRef)(null);
	return {
		inputProps: R(o, {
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
function Vm(e, t) {
	let { onScroll: n, isDisabled: r } = e, i = (0, I.useCallback)((e) => {
		e.ctrlKey || (e.preventDefault(), e.stopPropagation(), n && n({
			deltaX: e.deltaX,
			deltaY: e.deltaY
		}));
	}, [n]);
	Dc(t, "wheel", r ? void 0 : i);
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ar-AE.mjs
var Hm = {};
Hm = { Empty: "فارغ" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/bg-BG.mjs
var Um = {};
Um = { Empty: "Изпразни" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/cs-CZ.mjs
var Wm = {};
Wm = { Empty: "Prázdné" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/da-DK.mjs
var Gm = {};
Gm = { Empty: "Tom" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/de-DE.mjs
var Km = {};
Km = { Empty: "Leer" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/el-GR.mjs
var qm = {};
qm = { Empty: "Άδειο" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/en-US.mjs
var Jm = {};
Jm = { Empty: "Empty" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/es-ES.mjs
var Ym = {};
Ym = { Empty: "Vacío" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/et-EE.mjs
var Xm = {};
Xm = { Empty: "Tühjenda" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/fi-FI.mjs
var Zm = {};
Zm = { Empty: "Tyhjä" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/fr-FR.mjs
var Qm = {};
Qm = { Empty: "Vide" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/he-IL.mjs
var $m = {};
$m = { Empty: "ריק" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/hr-HR.mjs
var eh = {};
eh = { Empty: "Prazno" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/hu-HU.mjs
var th = {};
th = { Empty: "Üres" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/it-IT.mjs
var nh = {};
nh = { Empty: "Vuoto" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ja-JP.mjs
var rh = {};
rh = { Empty: "空" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ko-KR.mjs
var ih = {};
ih = { Empty: "비어 있음" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/lt-LT.mjs
var ah = {};
ah = { Empty: "Tuščias" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/lv-LV.mjs
var oh = {};
oh = { Empty: "Tukšs" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/nb-NO.mjs
var sh = {};
sh = { Empty: "Tom" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/nl-NL.mjs
var ch = {};
ch = { Empty: "Leeg" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pl-PL.mjs
var lh = {};
lh = { Empty: "Pusty" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pt-BR.mjs
var uh = {};
uh = { Empty: "Vazio" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/pt-PT.mjs
var dh = {};
dh = { Empty: "Vazio" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ro-RO.mjs
var fh = {};
fh = { Empty: "Gol" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/ru-RU.mjs
var ph = {};
ph = { Empty: "Не заполнено" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sk-SK.mjs
var mh = {};
mh = { Empty: "Prázdne" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sl-SI.mjs
var hh = {};
hh = { Empty: "Prazen" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sr-SP.mjs
var gh = {};
gh = { Empty: "Prazno" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/sv-SE.mjs
var _h = {};
_h = { Empty: "Tomt" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/tr-TR.mjs
var vh = {};
vh = { Empty: "Boş" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/uk-UA.mjs
var yh = {};
yh = { Empty: "Пусто" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/zh-CN.mjs
var bh = {};
bh = { Empty: "空" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/spinbutton/zh-TW.mjs
var xh = {};
xh = { Empty: "空白" };
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/spinbutton/intlStrings.mjs
var Sh = {};
Sh = {
	"ar-AE": Hm,
	"bg-BG": Um,
	"cs-CZ": Wm,
	"da-DK": Gm,
	"de-DE": Km,
	"el-GR": qm,
	"en-US": Jm,
	"es-ES": Ym,
	"et-EE": Xm,
	"fi-FI": Zm,
	"fr-FR": Qm,
	"he-IL": $m,
	"hr-HR": eh,
	"hu-HU": th,
	"it-IT": nh,
	"ja-JP": rh,
	"ko-KR": ih,
	"lt-LT": ah,
	"lv-LV": oh,
	"nb-NO": sh,
	"nl-NL": ch,
	"pl-PL": lh,
	"pt-BR": uh,
	"pt-PT": dh,
	"ro-RO": fh,
	"ru-RU": ph,
	"sk-SK": mh,
	"sl-SI": hh,
	"sr-SP": gh,
	"sv-SE": _h,
	"tr-TR": vh,
	"uk-UA": yh,
	"zh-CN": bh,
	"zh-TW": xh
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/spinbutton/useSpinButton.mjs
function Ch(e) {
	return e && e.__esModule ? e.default : e;
}
var wh = () => {};
function Th(e) {
	let t = (0, I.useRef)(void 0), { value: n, textValue: r, minValue: i, maxValue: a, isDisabled: o, isReadOnly: s, isRequired: c, onIncrement: l, onIncrementPage: u, onDecrement: d, onDecrementPage: f, onDecrementToMin: p, onIncrementToMax: m } = e, h = sc(Ch(Sh), "@react-aria/spinbutton"), g = (0, I.useRef)(!1), _ = (0, I.useCallback)(() => {
		clearTimeout(t.current), g.current = !1;
	}, []), v = hi(() => {
		_();
	});
	(0, I.useEffect)(() => () => v(), []);
	let { keyboardProps: y } = $r({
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
	}), b = (0, I.useRef)(!1), x = () => {
		b.current = !0;
	}, S = () => {
		b.current = !1;
	}, C = r === "" ? h.format("Empty") : (r || `${n}`).replace("-", "−");
	(0, I.useEffect)(() => {
		b.current && (un("assertive"), ln(C, "assertive"));
	}, [C]);
	let w = (0, I.useCallback)(() => {
		_();
	}, [_]), T = hi(l ?? wh), E = hi(d ?? wh), D = hi(() => {
		(a === void 0 || isNaN(a) || n === void 0 || isNaN(n) || n < a) && (T(), O(60));
	}), O = hi((e) => {
		v(), g.current = !0, t.current = window.setTimeout(D, e);
	}), k = hi(() => {
		(i === void 0 || isNaN(i) || n === void 0 || isNaN(n) || n > i) && (E(), A(60));
	}), A = hi((e) => {
		v(), g.current = !0, t.current = window.setTimeout(k, e);
	}), j = (e) => {
		e.preventDefault();
	}, { addGlobalListener: M, removeAllGlobalListeners: ee } = gi(), N = (0, I.useRef)(!1), [te, ne] = (0, I.useState)(null);
	(0, I.useEffect)(() => {
		te === "touch" ? O(600) : te ? O(400) : te || v();
	}, [te]);
	let [P, re] = (0, I.useState)(null);
	return (0, I.useEffect)(() => {
		P === "touch" ? A(600) : P ? A(400) : P || v();
	}, [P]), {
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
				_(), e.pointerType === "touch" ? (M(window, "pointercancel", w, { capture: !0 }), N.current = !1, ne("touch")) : (l?.(), ne("mouse")), M(window, "contextmenu", j);
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (N.current = !0), ee(), ne(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && N.current && l?.(), N.current = !1, ne(null);
			},
			onFocus: x,
			onBlur: S
		},
		decrementButtonProps: {
			onPressStart: (e) => {
				_(), e.pointerType === "touch" ? (M(window, "pointercancel", w, { capture: !0 }), N.current = !1, re("touch")) : (d?.(), re("mouse"));
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (N.current = !0), ee(), re(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && N.current && d?.(), N.current = !1, re(null);
			},
			onFocus: x,
			onBlur: S
		}
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ar-AE.mjs
var Eh = {};
Eh = {
	decrease: (e) => `\u{62E}\u{641}\u{636} ${e.fieldLabel}`,
	increase: (e) => `\u{632}\u{64A}\u{627}\u{62F}\u{629} ${e.fieldLabel}`,
	numberField: "حقل رقمي"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/bg-BG.mjs
var Dh = {};
Dh = {
	decrease: (e) => `\u{41D}\u{430}\u{43C}\u{430}\u{43B}\u{44F}\u{432}\u{430}\u{43D}\u{435} ${e.fieldLabel}`,
	increase: (e) => `\u{423}\u{441}\u{438}\u{43B}\u{432}\u{430}\u{43D}\u{435} ${e.fieldLabel}`,
	numberField: "Номер на полето"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/cs-CZ.mjs
var Oh = {};
Oh = {
	decrease: (e) => `Sn\xed\u{17E}it ${e.fieldLabel}`,
	increase: (e) => `Zv\xfd\u{161}it ${e.fieldLabel}`,
	numberField: "Číselné pole"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/da-DK.mjs
var kh = {};
kh = {
	decrease: (e) => `Reducer ${e.fieldLabel}`,
	increase: (e) => `\xd8g ${e.fieldLabel}`,
	numberField: "Talfelt"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/de-DE.mjs
var Ah = {};
Ah = {
	decrease: (e) => `${e.fieldLabel} verringern`,
	increase: (e) => `${e.fieldLabel} erh\xf6hen`,
	numberField: "Nummernfeld"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/el-GR.mjs
var jh = {};
jh = {
	decrease: (e) => `\u{39C}\u{3B5}\u{3AF}\u{3C9}\u{3C3}\u{3B7} ${e.fieldLabel}`,
	increase: (e) => `\u{391}\u{3CD}\u{3BE}\u{3B7}\u{3C3}\u{3B7} ${e.fieldLabel}`,
	numberField: "Πεδίο αριθμού"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/en-US.mjs
var Mh = {};
Mh = {
	decrease: (e) => `Decrease ${e.fieldLabel}`,
	increase: (e) => `Increase ${e.fieldLabel}`,
	numberField: "Number field"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/es-ES.mjs
var Nh = {};
Nh = {
	decrease: (e) => `Reducir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo de número"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/et-EE.mjs
var Ph = {};
Ph = {
	decrease: (e) => `V\xe4henda ${e.fieldLabel}`,
	increase: (e) => `Suurenda ${e.fieldLabel}`,
	numberField: "Numbri väli"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/fi-FI.mjs
var Fh = {};
Fh = {
	decrease: (e) => `V\xe4henn\xe4 ${e.fieldLabel}`,
	increase: (e) => `Lis\xe4\xe4 ${e.fieldLabel}`,
	numberField: "Numerokenttä"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/fr-FR.mjs
var Ih = {};
Ih = {
	decrease: (e) => `Diminuer ${e.fieldLabel}`,
	increase: (e) => `Augmenter ${e.fieldLabel}`,
	numberField: "Champ de nombre"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/he-IL.mjs
var Lh = {};
Lh = {
	decrease: (e) => `\u{5D4}\u{5E7}\u{5D8}\u{5DF} ${e.fieldLabel}`,
	increase: (e) => `\u{5D4}\u{5D2}\u{5D3}\u{5DC} ${e.fieldLabel}`,
	numberField: "שדה מספר"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/hr-HR.mjs
var Rh = {};
Rh = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Pove\u{107}aj ${e.fieldLabel}`,
	numberField: "Polje broja"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/hu-HU.mjs
var zh = {};
zh = {
	decrease: (e) => `${e.fieldLabel} cs\xf6kkent\xe9se`,
	increase: (e) => `${e.fieldLabel} n\xf6vel\xe9se`,
	numberField: "Számmező"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/it-IT.mjs
var Bh = {};
Bh = {
	decrease: (e) => `Riduci ${e.fieldLabel}`,
	increase: (e) => `Aumenta ${e.fieldLabel}`,
	numberField: "Campo numero"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ja-JP.mjs
var Vh = {};
Vh = {
	decrease: (e) => `${e.fieldLabel}\u{3092}\u{7E2E}\u{5C0F}`,
	increase: (e) => `${e.fieldLabel}\u{3092}\u{62E1}\u{5927}`,
	numberField: "数値フィールド"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ko-KR.mjs
var Hh = {};
Hh = {
	decrease: (e) => `${e.fieldLabel} \u{AC10}\u{C18C}`,
	increase: (e) => `${e.fieldLabel} \u{C99D}\u{AC00}`,
	numberField: "번호 필드"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/lt-LT.mjs
var Uh = {};
Uh = {
	decrease: (e) => `Suma\u{17E}inti ${e.fieldLabel}`,
	increase: (e) => `Padidinti ${e.fieldLabel}`,
	numberField: "Numerio laukas"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/lv-LV.mjs
var Wh = {};
Wh = {
	decrease: (e) => `Samazin\u{101}\u{161}ana ${e.fieldLabel}`,
	increase: (e) => `Palielin\u{101}\u{161}ana ${e.fieldLabel}`,
	numberField: "Skaitļu lauks"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/nb-NO.mjs
var Gh = {};
Gh = {
	decrease: (e) => `Reduser ${e.fieldLabel}`,
	increase: (e) => `\xd8k ${e.fieldLabel}`,
	numberField: "Tallfelt"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/nl-NL.mjs
var Kh = {};
Kh = {
	decrease: (e) => `${e.fieldLabel} verlagen`,
	increase: (e) => `${e.fieldLabel} verhogen`,
	numberField: "Getalveld"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pl-PL.mjs
var qh = {};
qh = {
	decrease: (e) => `Zmniejsz ${e.fieldLabel}`,
	increase: (e) => `Zwi\u{119}ksz ${e.fieldLabel}`,
	numberField: "Pole numeru"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pt-BR.mjs
var Jh = {};
Jh = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo de número"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/pt-PT.mjs
var Yh = {};
Yh = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: "Campo numérico"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ro-RO.mjs
var Xh = {};
Xh = {
	decrease: (e) => `Sc\u{103}dere ${e.fieldLabel}`,
	increase: (e) => `Cre\u{219}tere ${e.fieldLabel}`,
	numberField: "Câmp numeric"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/ru-RU.mjs
var Zh = {};
Zh = {
	decrease: (e) => `\u{423}\u{43C}\u{435}\u{43D}\u{44C}\u{448}\u{435}\u{43D}\u{438}\u{435} ${e.fieldLabel}`,
	increase: (e) => `\u{423}\u{432}\u{435}\u{43B}\u{438}\u{447}\u{435}\u{43D}\u{438}\u{435} ${e.fieldLabel}`,
	numberField: "Числовое поле"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sk-SK.mjs
var Qh = {};
Qh = {
	decrease: (e) => `Zn\xed\u{17E}i\u{165} ${e.fieldLabel}`,
	increase: (e) => `Zv\xfd\u{161}i\u{165} ${e.fieldLabel}`,
	numberField: "Číselné pole"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sl-SI.mjs
var $h = {};
$h = {
	decrease: (e) => `Upadati ${e.fieldLabel}`,
	increase: (e) => `Pove\u{10D}ajte ${e.fieldLabel}`,
	numberField: "Številčno polje"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sr-SP.mjs
var eg = {};
eg = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Pove\u{107}aj ${e.fieldLabel}`,
	numberField: "Polje broja"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/sv-SE.mjs
var tg = {};
tg = {
	decrease: (e) => `Minska ${e.fieldLabel}`,
	increase: (e) => `\xd6ka ${e.fieldLabel}`,
	numberField: "Nummerfält"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/tr-TR.mjs
var ng = {};
ng = {
	decrease: (e) => `${e.fieldLabel} azalt`,
	increase: (e) => `${e.fieldLabel} artt\u{131}r`,
	numberField: "Sayı alanı"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/uk-UA.mjs
var rg = {};
rg = {
	decrease: (e) => `\u{417}\u{43C}\u{435}\u{43D}\u{448}\u{438}\u{442}\u{438} ${e.fieldLabel}`,
	increase: (e) => `\u{417}\u{431}\u{456}\u{43B}\u{44C}\u{448}\u{438}\u{442}\u{438} ${e.fieldLabel}`,
	numberField: "Поле номера"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/zh-CN.mjs
var ig = {};
ig = {
	decrease: (e) => `\u{964D}\u{4F4E} ${e.fieldLabel}`,
	increase: (e) => `\u{63D0}\u{9AD8} ${e.fieldLabel}`,
	numberField: "数字字段"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/intl/numberfield/zh-TW.mjs
var ag = {};
ag = {
	decrease: (e) => `\u{7E2E}\u{5C0F} ${e.fieldLabel}`,
	increase: (e) => `\u{653E}\u{5927} ${e.fieldLabel}`,
	numberField: "數字欄位"
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/numberfield/intlStrings.mjs
var og = {};
og = {
	"ar-AE": Eh,
	"bg-BG": Dh,
	"cs-CZ": Oh,
	"da-DK": kh,
	"de-DE": Ah,
	"el-GR": jh,
	"en-US": Mh,
	"es-ES": Nh,
	"et-EE": Ph,
	"fi-FI": Fh,
	"fr-FR": Ih,
	"he-IL": Lh,
	"hr-HR": Rh,
	"hu-HU": zh,
	"it-IT": Bh,
	"ja-JP": Vh,
	"ko-KR": Hh,
	"lt-LT": Uh,
	"lv-LV": Wh,
	"nb-NO": Gh,
	"nl-NL": Kh,
	"pl-PL": qh,
	"pt-BR": Jh,
	"pt-PT": Yh,
	"ro-RO": Xh,
	"ru-RU": Zh,
	"sk-SK": Qh,
	"sl-SI": $h,
	"sr-SP": eg,
	"sv-SE": tg,
	"tr-TR": ng,
	"uk-UA": rg,
	"zh-CN": ig,
	"zh-TW": ag
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/numberfield/useNumberField.mjs
function sg(e) {
	return e && e.__esModule ? e.default : e;
}
function cg(e, t, n) {
	let { id: r, decrementAriaLabel: i, incrementAriaLabel: a, isDisabled: o, isReadOnly: s, isRequired: c, minValue: l, maxValue: u, autoFocus: d, label: f, formatOptions: p, onBlur: m = () => {}, onFocus: h, onFocusChange: g, onKeyDown: _, onKeyUp: v, description: y, errorMessage: b, isWheelDisabled: x, ...S } = e, { increment: C, incrementToMax: w, decrement: T, decrementToMin: E, numberValue: D, inputValue: O, commit: k, commitValidation: A } = t, j = sc(sg(og), "@react-aria/numberfield"), M = (0, I.useCallback)(() => {
		let e = n.current?.value ?? "";
		(0, yi.flushSync)(() => {
			k();
		}), n.current?.value !== e && ln(n.current?.value ?? "", "assertive");
	}, [k, n]), ee = qe(r), { focusProps: N } = zr({ onBlur() {
		M();
	} }), te = $t(p), ne = (0, I.useMemo)(() => te.resolvedOptions(), [te]), P = $t({
		...p,
		currencySign: void 0
	}), { spinButtonProps: re, incrementButtonProps: ie, decrementButtonProps: ae } = Th({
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
		textValue: (0, I.useMemo)(() => isNaN(D) ? "" : P.format(D), [P, D])
	}), [oe, se] = (0, I.useState)(!1), { focusWithinProps: ce } = Pi({
		isDisabled: o,
		onFocusWithinChange: se
	});
	Vm({
		onScroll: (0, I.useCallback)((e) => {
			Math.abs(e.deltaY) <= Math.abs(e.deltaX) || (e.deltaY > 0 ? C() : e.deltaY < 0 && T());
		}, [T, C]),
		isDisabled: x || o || s || !oe
	}, n);
	let le = (ne.maximumFractionDigits ?? 0) > 0, ue = t.minValue === void 0 || isNaN(t.minValue) || t.minValue < 0, de = "numeric";
	Wn() ? ue ? de = "text" : le && (de = "decimal") : Xn() && (ue ? de = "numeric" : le && (de = "decimal"));
	let fe = (e) => {
		t.validate(e) && t.setInputValue(e);
	}, pe = (t) => {
		e.onPaste?.(t);
		let n = W(t);
		n && (n.selectionEnd ?? -1) - (n.selectionStart ?? 0) === n.value.length && (t.preventDefault(), k(t.clipboardData?.getData?.("text/plain")?.trim() ?? ""));
	}, F = B(e), { keyboardProps: me } = $r({
		isDisabled: o || s,
		shortcuts: { Enter: () => ((0, yi.flushSync)(() => {
			k();
		}), A(), { shouldPreventDefault: !1 }) },
		onKeyDown: _,
		onKeyUp: v
	}), { isInvalid: he, validationErrors: ge, validationDetails: _e } = t.displayValidation, { labelProps: ve, inputProps: ye, descriptionProps: be, errorMessageProps: xe } = Bm({
		...S,
		...F,
		name: void 0,
		form: void 0,
		label: f,
		autoFocus: d,
		isDisabled: o,
		isReadOnly: s,
		isRequired: c,
		validate: void 0,
		[pm]: t,
		value: O,
		defaultValue: "!",
		autoComplete: "off",
		"aria-label": e["aria-label"] || void 0,
		"aria-labelledby": e["aria-labelledby"] || void 0,
		id: ee,
		type: "text",
		inputMode: de,
		onChange: fe,
		onBlur: m,
		onFocus: h,
		onFocusChange: g,
		onPaste: pe,
		description: y,
		errorMessage: b
	}, t, n), Se = R(me, ye);
	Sm(n, t.defaultNumberValue, t.setNumberValue), ug(t, e.validationBehavior, e.commitBehavior, n, t.minValue, t.maxValue, e.step, t.numberValue);
	let Ce = R(re, N, Se, {
		role: null,
		"aria-roledescription": Kn() ? null : j.format("numberField"),
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuenow": null,
		"aria-valuetext": null,
		autoCorrect: "off",
		spellCheck: "false"
	});
	e.validationBehavior === "native" && (Ce["aria-required"] = void 0);
	let we = (e) => {
		U() !== n.current && (e.pointerType === "mouse" ? n.current?.focus() : e.target.focus());
	}, Te = e["aria-label"] || (typeof e.label == "string" ? e.label : ""), Ee;
	Te || (Ee = e.label == null ? e["aria-labelledby"] : ve.id);
	let De = qe(), Oe = qe(), ke = R(ie, {
		"aria-label": a || j.format("increase", { fieldLabel: Te }).trim(),
		id: Ee && !a ? De : null,
		"aria-labelledby": Ee && !a ? `${De} ${Ee}` : null,
		"aria-controls": ee,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canIncrement,
		onPressStart: we
	}), L = R(ae, {
		"aria-label": i || j.format("decrease", { fieldLabel: Te }).trim(),
		id: Ee && !i ? Oe : null,
		"aria-labelledby": Ee && !i ? `${Oe} ${Ee}` : null,
		"aria-controls": ee,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canDecrement,
		onPressStart: we
	});
	return {
		groupProps: {
			...ce,
			role: "group",
			"aria-disabled": o,
			"aria-invalid": he ? "true" : void 0
		},
		labelProps: ve,
		inputProps: Ce,
		incrementButtonProps: ke,
		decrementButtonProps: L,
		errorMessageProps: xe,
		descriptionProps: be,
		isInvalid: he,
		validationErrors: ge,
		validationDetails: _e
	};
}
var lg = null;
function ug(e, t, n, r, i, a, o, s) {
	L(() => {
		let c = r.current;
		if (n !== "validate" || e.realtimeValidation.isInvalid || !c || c.disabled || (!lg && typeof document < "u" && (lg = document.createElement("input"), lg.type = "number"), !lg)) return;
		lg.min = i != null && !isNaN(i) ? String(i) : "", lg.max = a != null && !isNaN(a) ? String(a) : "", lg.step = o != null && !isNaN(o) ? String(o) : "", lg.value = s != null && !isNaN(s) ? String(s) : "";
		let l = c.validity.valid && lg.validity.valid, u = c.validationMessage || lg.validationMessage, d = {
			isInvalid: !l,
			validationErrors: u ? [u] : [],
			validationDetails: {
				badInput: c.validity.badInput,
				customError: c.validity.customError,
				patternMismatch: c.validity.patternMismatch,
				rangeOverflow: lg.validity.rangeOverflow,
				rangeUnderflow: lg.validity.rangeUnderflow,
				stepMismatch: lg.validity.stepMismatch,
				tooLong: c.validity.tooLong,
				tooShort: c.validity.tooShort,
				typeMismatch: c.validity.typeMismatch,
				valueMissing: c.validity.valueMissing,
				valid: l
			}
		};
		e.updateValidation(d), t === "native" && !lg.validity.valid && c.setCustomValidity(lg.validationMessage);
	});
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/numberfield/useNumberFieldState.mjs
function dg(e) {
	let { minValue: t, maxValue: n, step: r, formatOptions: i, value: a, defaultValue: o = NaN, onChange: s, locale: c, isDisabled: l, isReadOnly: u, commitBehavior: d = "snap" } = e;
	a === null && (a = NaN);
	let f = (0, I.useCallback)((e) => r === void 0 || isNaN(r) ? en(e, t, n) : nn(e, t, n, r), [
		r,
		t,
		n
	]);
	a !== void 0 && !isNaN(a) && d === "snap" && (a = f(a)), !isNaN(o) && d === "snap" && (o = f(o));
	let [p, m] = kc(a, isNaN(o) ? NaN : o, s), [h] = (0, I.useState)(p), [g, _] = (0, I.useState)(() => isNaN(p) ? "" : new Rt(c, i).format(p)), v = (0, I.useMemo)(() => new Ut(c, i), [c, i]), y = (0, I.useMemo)(() => v.getNumberingSystem(g), [v, g]), b = (0, I.useMemo)(() => new Rt(c, {
		...i,
		numberingSystem: y
	}), [
		c,
		i,
		y
	]), x = (0, I.useMemo)(() => b.resolvedOptions(), [b]), S = (0, I.useCallback)((e) => isNaN(e) || e === null ? "" : b.format(e), [b]), C = mm({
		...e,
		value: p
	}), w = r !== void 0 && !isNaN(r) ? r : 1;
	x.style === "percent" && (r === void 0 || isNaN(r)) && (w = .01);
	let [T, E] = (0, I.useState)(p), [D, O] = (0, I.useState)(c), [k, A] = (0, I.useState)(i);
	Object.is(p, T) && c === D && fg(i, k) || (_(S(p)), E(p), O(c), A(i));
	let j = (0, I.useMemo)(() => v.parse(g), [v, g]), M = (e) => {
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
	}, ee = (e, r = 0) => {
		let i = j;
		if (isNaN(i)) return nn(isNaN(r) ? 0 : r, t, n, w);
		{
			let r = nn(i, t, n, w);
			return e === "+" && r > i || e === "-" && r < i ? r : nn(pg(e, i, w), t, n, w);
		}
	}, N = () => {
		let e = ee("+", t);
		e === p && _(S(e)), m(e), C.commitValidation();
	}, te = () => {
		let e = ee("-", n);
		e === p && _(S(e)), m(e), C.commitValidation();
	}, ne = () => {
		n != null && (m(nn(n, t, n, w)), C.commitValidation());
	}, P = () => {
		t != null && (m(t), C.commitValidation());
	}, re = (0, I.useMemo)(() => !l && !u && (isNaN(j) || n === void 0 || isNaN(n) || nn(j, t, n, w) > j || pg("+", j, w) <= n), [
		l,
		u,
		t,
		n,
		w,
		j
	]), ie = (0, I.useMemo)(() => !l && !u && (isNaN(j) || t === void 0 || isNaN(t) || nn(j, t, n, w) < j || pg("-", j, w) >= t), [
		l,
		u,
		t,
		n,
		w,
		j
	]), ae = (e) => v.isValidPartialNumber(e, t, n);
	return {
		...C,
		validate: ae,
		increment: N,
		incrementToMax: ne,
		decrement: te,
		decrementToMin: P,
		canIncrement: re,
		canDecrement: ie,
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
function fg(e, t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r of n) if (t[r] !== e[r]) return !1;
	return !0;
}
function pg(e, t, n) {
	let r = e === "+" ? t + n : t - n;
	if (t % 1 != 0 || n % 1 != 0) {
		let i = t.toString().split("."), a = n.toString().split("."), o = i[1] && i[1].length || 0, s = a[1] && a[1].length || 0, c = 10 ** Math.max(o, s);
		t = Math.round(t * c), n = Math.round(n * c), r = e === "+" ? t + n : t - n, r /= c;
	}
	return r;
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/NumberField.mjs
var mg = /*#__PURE__*/ (0, I.createContext)(null), hg = /*#__PURE__*/ (0, I.createContext)(null), gg = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, mg);
	let { validationBehavior: n } = it(bm) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = Ft(), a = dg({
		...e,
		locale: i,
		validationBehavior: r
	}), o = (0, I.useRef)(null), [s, c] = ot(!e["aria-label"] && !e["aria-labelledby"]), { labelProps: l, groupProps: u, inputProps: d, incrementButtonProps: f, decrementButtonProps: p, descriptionProps: m, errorMessageProps: h, ...g } = cg({
		...st(e),
		label: c,
		validationBehavior: r
	}, a, o), _ = z({
		...e,
		values: {
			state: a,
			isDisabled: e.isDisabled || !1,
			isInvalid: g.isInvalid || !1,
			isRequired: e.isRequired || !1,
			isReadOnly: e.isReadOnly || !1
		},
		defaultClassName: "react-aria-NumberField"
	}), v = B(e, { global: !0 });
	return delete v.id, /*#__PURE__*/ I.createElement(nt, { values: [
		[hg, a],
		[Nm, u],
		[Fm, {
			...d,
			ref: o
		}],
		[ht, {
			...l,
			ref: s
		}],
		[Hi, { slots: {
			increment: f,
			decrement: p
		} }],
		[Ki, { slots: {
			description: m,
			errorMessage: h
		} }],
		[Ji, g]
	] }, /*#__PURE__*/ I.createElement(ut.div, {
		...v,
		..._,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-invalid": g.isInvalid || void 0
	}), e.name && /*#__PURE__*/ I.createElement("input", {
		type: "hidden",
		name: e.name,
		form: e.form,
		value: isNaN(a.numberValue) ? "" : a.numberValue,
		disabled: e.isDisabled || void 0
	}));
}), _g = /*#__PURE__*/ (0, I.createContext)({}), vg = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, yg = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, _g);
	let { hoverProps: n, isHovered: r } = Vi(e), { isFocused: i, isFocusVisible: a, focusProps: o } = Fi({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), s = !!e["aria-invalid"] && e["aria-invalid"] !== "false", c = z({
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
	return /*#__PURE__*/ I.createElement(ut.textarea, {
		...R(vg(e), o, n),
		...c,
		ref: t,
		"data-focused": i || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": r || void 0,
		"data-focus-visible": a || void 0,
		"data-invalid": s || void 0
	});
}), bg = /*#__PURE__*/ (0, I.createContext)(null), xg = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, bg);
	let { validationBehavior: n } = it(bm) || {}, r = e.validationBehavior ?? n ?? "native", i = (0, I.useRef)(null);
	[e, i] = at(e, i, jc);
	let [a, o] = ot(!e["aria-label"] && !e["aria-labelledby"]), [s, c] = (0, I.useState)("input"), { labelProps: l, inputProps: u, descriptionProps: d, errorMessageProps: f, ...p } = Rm({
		...st(e),
		inputElementType: s,
		label: o,
		validationBehavior: r
	}, i), m = (0, I.useCallback)((e) => {
		i.current = e, e && c(e instanceof HTMLTextAreaElement ? "textarea" : "input");
	}, [i]), h = z({
		...e,
		values: {
			isDisabled: e.isDisabled || !1,
			isInvalid: p.isInvalid,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TextField"
	}), g = B(e, { global: !0 });
	return delete g.id, /*#__PURE__*/ I.createElement(ut.div, {
		...g,
		...h,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": p.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, /*#__PURE__*/ I.createElement(nt, { values: [
		[ht, {
			...l,
			ref: a
		}],
		[Fm, {
			...u,
			ref: m
		}],
		[_g, {
			...u,
			ref: m
		}],
		[Nm, {
			role: "presentation",
			isInvalid: p.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[Ki, { slots: {
			description: d,
			errorMessage: f
		} }],
		[Ji, p]
	] }, h.children));
}), Sg = Ho({
	slots: {
		group: [
			"flex items-center rounded-(--field-radius) outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2",
			Jo,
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
function Cg({ label: e, description: t, errorMessage: n, placeholder: r, variant: i, size: a, start: o, ...s }) {
	let c = Sg({
		variant: i,
		size: a,
		lead: o ? "icon" : "padding"
	});
	return (0, q.jsxs)(gg, {
		...s,
		className: Wo(s.className, qo),
		children: [
			e && (0, q.jsx)(Yo, {
				className: "pb-0.5",
				children: e
			}),
			(0, q.jsxs)(Pm, {
				className: c.group(),
				children: [
					o && (0, q.jsx)("span", {
						className: c.start(),
						children: o
					}),
					(0, q.jsx)(Lm, {
						placeholder: r,
						className: c.input()
					}),
					(0, q.jsx)(Ui, {
						slot: "decrement",
						className: c.stepper(),
						children: (0, q.jsx)(us, {})
					}),
					(0, q.jsx)(Ui, {
						slot: "increment",
						className: c.stepper(),
						children: (0, q.jsx)(ds, {})
					})
				]
			}),
			t && (0, q.jsx)(Xo, { children: t }),
			(0, q.jsx)(Zo, { children: n })
		]
	});
}
// ../ui/lib/TextField.js
var wg = Ho({
	base: [
		"w-full rounded-(--field-radius) font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) placeholder:text-(color:--field-placeholder,var(--color-muted)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2",
		Jo,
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
}), Tg = Ho({
	base: "pointer-events-none absolute inset-y-0 flex items-center text-muted",
	variants: { size: {
		medium: "start-[calc(var(--field-padding-x)-2px)]",
		small: "start-[calc(var(--field-small-padding-x)-2px)]"
	} },
	defaultVariants: { size: "medium" }
}), Eg = {
	medium: "ps-[calc(var(--field-padding-x)+1.25rem)]",
	small: "ps-[calc(var(--field-small-padding-x)+1.125rem)]"
};
function Dg({ label: e, description: t, errorMessage: n, placeholder: r, isMultiline: i = !1, rows: a = 4, variant: o, size: s, start: c, ...l }) {
	return (0, q.jsxs)(xg, {
		...l,
		className: Wo(l.className, qo),
		children: [
			e && (0, q.jsx)(Yo, {
				className: "pb-0.5",
				children: e
			}),
			i ? (0, q.jsx)(yg, {
				placeholder: r,
				rows: a,
				className: wg({
					variant: o,
					size: s,
					className: "resize-y leading-[1.5]"
				})
			}) : c ? (0, q.jsxs)("span", {
				className: "relative flex",
				children: [(0, q.jsx)("span", {
					className: Tg({ size: s }),
					children: c
				}), (0, q.jsx)(Lm, {
					placeholder: r,
					className: wg({
						variant: o,
						size: s,
						className: Eg[s ?? "medium"]
					})
				})]
			}) : (0, q.jsx)(Lm, {
				placeholder: r,
				className: wg({
					variant: o,
					size: s
				})
			}),
			t && (0, q.jsx)(Xo, { children: t }),
			(0, q.jsx)(Zo, { children: n })
		]
	});
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ar-AE.mjs
var Og = {};
Og = {
	colorSwatchPicker: "تغييرات الألوان",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "حدد عنصرًا",
	tableResizer: "أداة تغيير الحجم"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/bg-BG.mjs
var kg = {};
kg = {
	colorSwatchPicker: "Цветови мостри",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Изберете предмет",
	tableResizer: "Преоразмерител"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/cs-CZ.mjs
var Ag = {};
Ag = {
	colorSwatchPicker: "Vzorky barev",
	dropzoneLabel: "Místo pro přetažení",
	selectPlaceholder: "Vyberte položku",
	tableResizer: "Změna velikosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/da-DK.mjs
var jg = {};
jg = {
	colorSwatchPicker: "Farveprøver",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Vælg et element",
	tableResizer: "Størrelsesændring"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/de-DE.mjs
var Mg = {};
Mg = {
	colorSwatchPicker: "Farbfelder",
	dropzoneLabel: "Ablegebereich",
	selectPlaceholder: "Element wählen",
	tableResizer: "Größenanpassung"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/el-GR.mjs
var Ng = {};
Ng = {
	colorSwatchPicker: "Χρωματικά δείγματα",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Επιλέξτε ένα αντικείμενο",
	tableResizer: "Αλλαγή μεγέθους"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/en-US.mjs
var Pg = {};
Pg = {
	selectPlaceholder: "Select an item",
	tableResizer: "Resizer",
	dropzoneLabel: "DropZone",
	colorSwatchPicker: "Color swatches"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/es-ES.mjs
var Fg = {};
Fg = {
	colorSwatchPicker: "Muestras de colores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Seleccionar un artículo",
	tableResizer: "Cambiador de tamaño"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/et-EE.mjs
var Ig = {};
Ig = {
	colorSwatchPicker: "Värvinäidised",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Valige üksus",
	tableResizer: "Suuruse muutja"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/fi-FI.mjs
var Lg = {};
Lg = {
	colorSwatchPicker: "Värimallit",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Valitse kohde",
	tableResizer: "Koon muuttaja"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/fr-FR.mjs
var Rg = {};
Rg = {
	colorSwatchPicker: "Échantillons de couleurs",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Sélectionner un élément",
	tableResizer: "Redimensionneur"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/he-IL.mjs
var zg = {};
zg = {
	colorSwatchPicker: "דוגמיות צבע",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "בחר פריט",
	tableResizer: "שינוי גודל"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/hr-HR.mjs
var Bg = {};
Bg = {
	colorSwatchPicker: "Uzorci boja",
	dropzoneLabel: "Zona spuštanja",
	selectPlaceholder: "Odaberite stavku",
	tableResizer: "Promjena veličine"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/hu-HU.mjs
var Vg = {};
Vg = {
	colorSwatchPicker: "Színtárak",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Válasszon ki egy elemet",
	tableResizer: "Átméretező"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/it-IT.mjs
var Hg = {};
Hg = {
	colorSwatchPicker: "Campioni di colore",
	dropzoneLabel: "Zona di rilascio",
	selectPlaceholder: "Seleziona un elemento",
	tableResizer: "Ridimensionamento"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ja-JP.mjs
var Ug = {};
Ug = {
	colorSwatchPicker: "カラースウォッチ",
	dropzoneLabel: "ドロップゾーン",
	selectPlaceholder: "項目を選択",
	tableResizer: "サイズ変更ツール"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ko-KR.mjs
var Wg = {};
Wg = {
	colorSwatchPicker: "색상 견본",
	dropzoneLabel: "드롭 영역",
	selectPlaceholder: "항목 선택",
	tableResizer: "크기 조정기"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/lt-LT.mjs
var Gg = {};
Gg = {
	colorSwatchPicker: "Spalvų pavyzdžiai",
	dropzoneLabel: "„DropZone“",
	selectPlaceholder: "Pasirinkite elementą",
	tableResizer: "Dydžio keitiklis"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/lv-LV.mjs
var Kg = {};
Kg = {
	colorSwatchPicker: "Krāsu paraugi",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izvēlēties vienumu",
	tableResizer: "Izmēra mainītājs"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/nb-NO.mjs
var qg = {};
qg = {
	colorSwatchPicker: "Fargekart",
	dropzoneLabel: "Droppsone",
	selectPlaceholder: "Velg et element",
	tableResizer: "Størrelsesendrer"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/nl-NL.mjs
var Jg = {};
Jg = {
	colorSwatchPicker: "kleurstalen",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecteer een item",
	tableResizer: "Resizer"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pl-PL.mjs
var Yg = {};
Yg = {
	colorSwatchPicker: "Próbki kolorów",
	dropzoneLabel: "Strefa upuszczania",
	selectPlaceholder: "Wybierz element",
	tableResizer: "Zmiana rozmiaru"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pt-BR.mjs
var Xg = {};
Xg = {
	colorSwatchPicker: "Amostras de cores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecione um item",
	tableResizer: "Redimensionador"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/pt-PT.mjs
var Zg = {};
Zg = {
	colorSwatchPicker: "Amostras de cores",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Selecione um item",
	tableResizer: "Redimensionador"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ro-RO.mjs
var Qg = {};
Qg = {
	colorSwatchPicker: "Specimene de culoare",
	dropzoneLabel: "Zonă de plasare",
	selectPlaceholder: "Selectați un element",
	tableResizer: "Instrument de redimensionare"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/ru-RU.mjs
var $g = {};
$g = {
	colorSwatchPicker: "Цветовые образцы",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Выберите элемент",
	tableResizer: "Средство изменения размера"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sk-SK.mjs
var e_ = {};
e_ = {
	colorSwatchPicker: "Vzorkovníky farieb",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Vyberte položku",
	tableResizer: "Nástroj na zmenu veľkosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sl-SI.mjs
var t_ = {};
t_ = {
	colorSwatchPicker: "Barvne palete",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izberite element",
	tableResizer: "Spreminjanje velikosti"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sr-SP.mjs
var n_ = {};
n_ = {
	colorSwatchPicker: "Uzorci boje",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Izaberite stavku",
	tableResizer: "Promena veličine"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/sv-SE.mjs
var r_ = {};
r_ = {
	colorSwatchPicker: "Färgrutor",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Välj en artikel",
	tableResizer: "Storleksändrare"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/tr-TR.mjs
var i_ = {};
i_ = {
	colorSwatchPicker: "Renk örnekleri",
	dropzoneLabel: "Bırakma Bölgesi",
	selectPlaceholder: "Bir öğe seçin",
	tableResizer: "Yeniden boyutlandırıcı"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/uk-UA.mjs
var a_ = {};
a_ = {
	colorSwatchPicker: "Зразки кольорів",
	dropzoneLabel: "DropZone",
	selectPlaceholder: "Виберіть елемент",
	tableResizer: "Засіб змінення розміру"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/zh-CN.mjs
var o_ = {};
o_ = {
	colorSwatchPicker: "颜色色板",
	dropzoneLabel: "放置区域",
	selectPlaceholder: "选择一个项目",
	tableResizer: "尺寸调整器"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intl/zh-TW.mjs
var s_ = {};
s_ = {
	colorSwatchPicker: "色票",
	dropzoneLabel: "放置區",
	selectPlaceholder: "選取項目",
	tableResizer: "大小調整器"
};
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/intlStrings.mjs
var c_ = {};
c_ = {
	"ar-AE": Og,
	"bg-BG": kg,
	"cs-CZ": Ag,
	"da-DK": jg,
	"de-DE": Mg,
	"el-GR": Ng,
	"en-US": Pg,
	"es-ES": Fg,
	"et-EE": Ig,
	"fi-FI": Lg,
	"fr-FR": Rg,
	"he-IL": zg,
	"hr-HR": Bg,
	"hu-HU": Vg,
	"it-IT": Hg,
	"ja-JP": Ug,
	"ko-KR": Wg,
	"lt-LT": Gg,
	"lv-LV": Kg,
	"nb-NO": qg,
	"nl-NL": Jg,
	"pl-PL": Yg,
	"pt-BR": Xg,
	"pt-PT": Zg,
	"ro-RO": Qg,
	"ru-RU": $g,
	"sk-SK": e_,
	"sl-SI": t_,
	"sr-SP": n_,
	"sv-SE": r_,
	"tr-TR": i_,
	"uk-UA": a_,
	"zh-CN": o_,
	"zh-TW": s_
};
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/select/useSelect.mjs
var l_ = /* @__PURE__ */ new WeakMap();
function u_(e, t, n) {
	let { keyboardDelegate: r, isDisabled: i, isRequired: a, name: o, form: s, validationBehavior: c = "aria" } = e, l = zf({
		usage: "search",
		sensitivity: "base"
	}), u = (0, I.useMemo)(() => r || new Lf(t.collection, t.disabledKeys, n, l), [
		r,
		t.collection,
		t.disabledKeys,
		l,
		n
	]), { menuTriggerProps: d, menuProps: f } = bf({
		isDisabled: i,
		type: "listbox"
	}, t, n), { keyboardProps: p } = $r({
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
	}), { typeSelectProps: m } = Mf({
		keyboardDelegate: u,
		selectionManager: t.selectionManager,
		onTypeSelect(e) {
			t.setSelectedKey(e);
		}
	}), { isInvalid: h, validationErrors: g, validationDetails: _ } = t.displayValidation, { labelProps: v, fieldProps: y, descriptionProps: b, errorMessageProps: x } = xm({
		...e,
		labelElementType: "span",
		isInvalid: h,
		errorMessage: e.errorMessage || g
	});
	t.selectionManager.selectionMode === "multiple" && (m = {});
	let S = B(e, { labelable: !0 }), C = R(m, d, y), w = qe();
	return l_.set(t, {
		isDisabled: i,
		isRequired: a,
		name: o,
		form: s,
		validationBehavior: c
	}), {
		labelProps: {
			...v,
			onClick: () => {
				e.isDisabled || (n.current?.focus(), Er("keyboard"));
			}
		},
		triggerProps: R(S, {
			...C,
			isDisabled: i,
			onKeyDown: ke(C.onKeyDown, p.onKeyDown),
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
				H(n.currentTarget, n.relatedTarget) || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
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
function d_(e, t, n) {
	let r = l_.get(t) || {}, { autoComplete: i, name: a = r.name, form: o = r.form, isDisabled: s = r.isDisabled } = e, { validationBehavior: c, isRequired: l } = r, { visuallyHiddenProps: u } = td({ style: {
		position: "fixed",
		top: 0,
		left: 0
	} });
	Sm(e.selectRef, t.defaultValue, t.setValue), Cm({
		validationBehavior: c,
		focus: () => n.current?.focus()
	}, t, e.selectRef);
	let d = t.setValue, f = (0, I.useCallback)((e) => {
		let t = W(e);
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
function f_(e) {
	let { state: t, triggerRef: n, label: r, name: i, form: a, isDisabled: o } = e, s = (0, I.useRef)(null), c = (0, I.useRef)(null), { containerProps: l, selectProps: u } = d_({
		...e,
		selectRef: t.collection.size <= 300 ? s : c
	}, t, n), d = Array.isArray(t.value) ? t.value : [t.value];
	if (t.collection.size <= 300) return /*#__PURE__*/ I.createElement("div", {
		...l,
		"data-testid": "hidden-select-container"
	}, /*#__PURE__*/ I.createElement("label", null, r, /*#__PURE__*/ I.createElement("select", {
		...u,
		ref: s
	}, /*#__PURE__*/ I.createElement("option", {
		value: "",
		label: "\xA0"
	}, "\xA0"), [...t.collection.getKeys()].map((e) => {
		let n = t.collection.getItem(e);
		if (n && n.type === "item") return /*#__PURE__*/ I.createElement("option", {
			key: n.key,
			value: n.key
		}, n.textValue);
	}), t.collection.size === 0 && i && d.map((e, t) => /*#__PURE__*/ I.createElement("option", {
		key: t,
		value: e ?? ""
	})))));
	if (i) {
		let { validationBehavior: e } = l_.get(t) || {};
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
			return e === "native" ? /*#__PURE__*/ I.createElement("input", {
				key: n,
				...r,
				ref: n === 0 ? c : null,
				style: { display: "none" },
				type: "text",
				required: n === 0 && u.required,
				onChange: () => {}
			}) : /*#__PURE__*/ I.createElement("input", {
				key: n,
				...r,
				ref: n === 0 ? c : null
			});
		});
		return /*#__PURE__*/ I.createElement(I.Fragment, null, n);
	}
	return null;
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/select/useSelectState.mjs
function p_(e) {
	let { selectionMode: t = "single", shouldCloseOnSelect: n = t === "single" } = e, r = fd(e), [i, a] = (0, I.useState)(null), o = (0, I.useMemo)(() => e.defaultValue === void 0 ? t === "single" ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
		e.defaultValue,
		e.defaultSelectedKey,
		t
	]), [s, c] = kc((0, I.useMemo)(() => e.value === void 0 ? t === "single" ? e.selectedKey : void 0 : e.value, [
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
	}, d = Rp({
		...e,
		selectionMode: t,
		disallowEmptySelection: t === "single",
		allowDuplicateSelectionEvents: !0,
		selectedKeys: (0, I.useMemo)(() => m_(l), [l]),
		onSelectionChange: (e) => {
			if (e !== "all") {
				if (t === "single") {
					let t = e.values().next().value ?? null;
					u(t);
				} else u([...e]);
				n && r.close(), m.commitValidation();
			}
		}
	}), f = d.selectionManager.firstSelectedKey, p = (0, I.useMemo)(() => [...d.selectionManager.selectedKeys].map((e) => d.collection.getItem(e)).filter((e) => e != null), [d.selectionManager.selectedKeys, d.collection]), m = mm({
		...e,
		value: Array.isArray(l) && l.length === 0 ? null : l
	}), [h, g] = (0, I.useState)(!1), [_] = (0, I.useState)(l);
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
function m_(e) {
	if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/i18n/useListFormatter.mjs
function h_(e = {}) {
	let { locale: t } = Ft();
	return (0, I.useMemo)(() => new Intl.ListFormat(t, e), [t, e]);
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Select.mjs
function g_(e) {
	return e && e.__esModule ? e.default : e;
}
var __ = /*#__PURE__*/ (0, I.createContext)(null), v_ = /*#__PURE__*/ (0, I.createContext)(null), y_ = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, __);
	let { children: n, isDisabled: r = !1, isInvalid: i = !1, isRequired: a = !1 } = e, o = (0, I.useMemo)(() => typeof n == "function" ? n({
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
	return /*#__PURE__*/ I.createElement(ks, { content: o }, (n) => /*#__PURE__*/ I.createElement(x_, {
		props: e,
		collection: n,
		selectRef: t
	}));
}), b_ = [
	ht,
	Hi,
	Ki
];
function x_({ props: e, selectRef: t, collection: n }) {
	let { validationBehavior: r } = it(bm) || {}, i = e.validationBehavior ?? r ?? "native", a = p_({
		...e,
		collection: n,
		children: void 0,
		validationBehavior: i
	}), { isFocusVisible: o, focusProps: s } = Fi({ within: !0 }), c = (0, I.useRef)(null), [l, u] = ot(!e["aria-label"] && !e["aria-labelledby"]), { labelProps: d, triggerProps: f, valueProps: p, menuProps: m, descriptionProps: h, errorMessageProps: g, hiddenSelectProps: _, ...v } = u_({
		...st(e),
		label: u,
		validationBehavior: i
	}, a, c), y = (0, I.useMemo)(() => ({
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
	]), b = z({
		...e,
		values: y,
		defaultClassName: "react-aria-Select"
	}), x = B(e, { global: !0 });
	delete x.id;
	let S = (0, I.useRef)(null);
	return /*#__PURE__*/ I.createElement(nt, { values: [
		[__, e],
		[v_, a],
		[S_, p],
		[ht, {
			...d,
			ref: l,
			elementType: "span"
		}],
		[Hi, {
			...f,
			ref: c,
			isPressed: a.isOpen,
			autoFocus: e.autoFocus
		}],
		[Sd, a],
		[gd, {
			trigger: "Select",
			triggerRef: c,
			scrollRef: S,
			placement: "bottom start",
			"aria-labelledby": m["aria-labelledby"],
			clearContexts: b_
		}],
		[Vp, {
			...m,
			ref: S
		}],
		[Hp, a],
		[Ki, { slots: {
			description: h,
			errorMessage: g
		} }],
		[Ji, v]
	] }, /*#__PURE__*/ I.createElement(ut.div, {
		...R(x, b, s),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": a.isFocused || void 0,
		"data-focus-visible": o || void 0,
		"data-open": a.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": v.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, b.children, /*#__PURE__*/ I.createElement(f_, {
		..._,
		autoComplete: e.autoComplete
	})));
}
var S_ = /*#__PURE__*/ (0, I.createContext)(null), C_ = /*#__PURE__*/ pt(function(e, t) {
	[e, t] = at(e, t, S_);
	let n = (0, I.useContext)(v_), { placeholder: r } = it(__), i = n.selectedItems.map((e) => {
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
	}), a = h_(), o = (0, I.useMemo)(() => n.selectedItems.map((e) => e?.textValue), [n.selectedItems]), s = n.selectionManager.selectionMode, c = (0, I.useMemo)(() => s === "single" ? o[0] ?? "" : a.format(o), [
		s,
		a,
		o
	]), l = (0, I.useMemo)(() => {
		if (s === "single") return i[0];
		let e = a.formatToParts(o);
		if (e.length === 0) return null;
		let t = 0;
		return e.map((e) => e.type === "element" ? /*#__PURE__*/ I.createElement(I.Fragment, { key: t }, i[t++]) : e.value);
	}, [
		s,
		a,
		o,
		i
	]), u = sc(g_(c_), "react-aria-components"), d = z({
		...e,
		defaultChildren: l ?? r ?? u.format("selectPlaceholder"),
		defaultClassName: "react-aria-SelectValue",
		values: {
			selectedItem: n.selectedItems[0]?.value ?? null,
			selectedItems: (0, I.useMemo)(() => n.selectedItems.map((e) => e.value ?? null), [n.selectedItems]),
			selectedText: c,
			isPlaceholder: n.selectedItems.length === 0,
			state: n
		}
	}), f = B(e, { global: !0 });
	return /*#__PURE__*/ I.createElement(ut.span, {
		ref: t,
		...f,
		...d,
		"data-placeholder": n.selectedItems.length === 0 || void 0
	}, /*#__PURE__*/ I.createElement(Ki.Provider, { value: void 0 }, d.children));
}), w_ = Ho({
	extend: Uo,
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
function T_({ label: e, description: t, errorMessage: n, items: r, children: i, variant: a, size: o, start: s, ...c }) {
	return (0, q.jsxs)(y_, {
		...c,
		className: Wo(c.className, qo),
		children: [
			e && (0, q.jsx)(Yo, {
				className: "pb-0.5",
				children: e
			}),
			(0, q.jsxs)(Ui, {
				className: w_({
					variant: a,
					size: o
				}),
				children: [
					s && (0, q.jsx)("span", {
						className: "-ms-0.5 -me-0.5 flex shrink-0 items-center text-muted",
						children: s
					}),
					(0, q.jsx)(C_, {
						className: "min-w-0 flex-1 truncate data-[placeholder]:text-(color:--field-placeholder,var(--color-muted))",
						children: ({ isPlaceholder: e, selectedText: t, defaultChildren: n }) => e ? n : t
					}),
					(0, q.jsx)(fs, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })
				]
			}),
			t && (0, q.jsx)(Xo, { children: t }),
			(0, q.jsx)(Zo, { children: n }),
			(0, q.jsx)(rm, {
				className: "max-w-[max(var(--trigger-width),20rem)] min-w-(--trigger-width)",
				children: (0, q.jsx)(Zp, {
					items: r,
					children: i
				})
			})
		]
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/overlays/useModal.mjs
var E_ = /*#__PURE__*/ I.createContext(null);
function D_(e) {
	let { children: t } = e, n = (0, I.useContext)(E_), [r, i] = (0, I.useState)(0), a = (0, I.useMemo)(() => ({
		parent: n,
		modalCount: r,
		addModal() {
			i((e) => e + 1), n && n.addModal();
		},
		removeModal() {
			i((e) => e - 1), n && n.removeModal();
		}
	}), [n, r]);
	return /*#__PURE__*/ I.createElement(E_.Provider, { value: a }, t);
}
function O_() {
	let e = (0, I.useContext)(E_);
	return { modalProviderProps: { "aria-hidden": e && e.modalCount > 0 ? !0 : void 0 } };
}
function k_(e) {
	let { modalProviderProps: t } = O_();
	return /*#__PURE__*/ I.createElement("div", {
		"data-overlay-container": !0,
		...e,
		...t
	});
}
function A_(e) {
	return /*#__PURE__*/ I.createElement(D_, null, /*#__PURE__*/ I.createElement(k_, e));
}
function j_(e) {
	let t = Ve(), { portalContainer: n = t ? null : document.body, ...r } = e, { getContainer: i } = ld();
	if (!e.portalContainer && i && (n = i()), I.useEffect(() => {
		if (n?.closest("[data-overlay-container]")) throw Error("An OverlayContainer must not be inside another container. Please change the portalContainer prop.");
	}, [n]), !n) return null;
	let a = /*#__PURE__*/ I.createElement(A_, r);
	return /*#__PURE__*/ yi.createPortal(a, n);
}
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/tooltip/useTooltipTriggerState.mjs
var M_ = 1500, N_ = 500, P_ = {}, F_ = 0, I_ = !1, L_ = null, R_ = null;
function z_(e = {}) {
	let { delay: t = M_, closeDelay: n = N_ } = e, { isOpen: r, open: i, close: a } = fd(e), [o, s] = (0, I.useState)(!1), c = (0, I.useMemo)(() => `${++F_}`, []), l = (0, I.useRef)(null), u = (0, I.useRef)(a), d = () => {
		P_[c] = m;
	}, f = () => {
		for (let e in P_) e !== c && (P_[e](!0, !0), delete P_[e]);
	}, p = (e) => {
		l.current && clearTimeout(l.current), l.current = null, f(), d(), s(!!e), I_ = !0, i(), L_ &&= (clearTimeout(L_), null), R_ &&= (clearTimeout(R_), null);
	}, m = (e, t) => {
		s(!!t), e || n <= 0 ? (l.current && clearTimeout(l.current), l.current = null, u.current()) : l.current ||= setTimeout(() => {
			l.current = null, u.current();
		}, n), L_ &&= (clearTimeout(L_), null), I_ && (R_ && clearTimeout(R_), R_ = setTimeout(() => {
			delete P_[c], R_ = null, I_ = !1;
		}, Math.max(N_, n)));
	}, h = () => {
		f(), d(), !r && !I_ ? (L_ && clearTimeout(L_), L_ = setTimeout(() => {
			L_ = null, I_ = !0, p(!1);
		}, t)) : r || p(!0);
	};
	return (0, I.useEffect)(() => {
		u.current = a;
	}, [a]), (0, I.useEffect)(() => () => {
		l.current && clearTimeout(l.current), P_[c] && delete P_[c];
	}, [c]), {
		isOpen: r,
		shouldSkipAnimation: o,
		open: (e) => {
			!e && t > 0 && !l.current ? h() : p(I_);
		},
		close: m
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/tooltip/useTooltip.mjs
function B_(e, t) {
	let n = B(e, { labelable: !0 }), { hoverProps: r } = Vi({
		onHoverStart: () => t?.open(!0),
		onHoverEnd: () => t?.close()
	});
	return { tooltipProps: R(n, r, { role: "tooltip" }) };
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/tooltip/useTooltipTrigger.mjs
function V_(e, t, n) {
	let { isDisabled: r, trigger: i, shouldCloseOnPress: a = !0 } = e, o = qe(), s = (0, I.useRef)(!1), c = (0, I.useRef)(!1), l = () => {
		(s.current || c.current) && t.open(c.current);
	}, u = (e) => {
		!s.current && !c.current && t.close(e);
	};
	(0, I.useEffect)(() => {
		let e = (e) => {
			n && n.current && e.key === "Escape" && (e.stopPropagation(), t.close(!0));
		};
		if (t.isOpen) return document.addEventListener("keydown", e, !0), () => {
			document.removeEventListener("keydown", e, !0);
		};
	}, [n, t]);
	let d = () => {
		i !== "focus" && (Tr() === "pointer" ? s.current = !0 : s.current = !1, l());
	}, f = () => {
		i !== "focus" && (c.current = !1, s.current = !1, u());
	}, p = () => {
		a && (c.current = !1, s.current = !1, u(!0));
	}, m = () => {
		wr() && (c.current = !0, l());
	}, h = () => {
		c.current = !1, s.current = !1, u(!0);
	}, { hoverProps: g } = Vi({
		isDisabled: r,
		onHoverStart: d,
		onHoverEnd: f
	}), { focusableProps: _ } = ii({
		isDisabled: r,
		onFocus: m,
		onBlur: h
	}, n);
	return {
		triggerProps: {
			"aria-describedby": t.isOpen ? o : void 0,
			...R(_, g, {
				onPointerDown: p,
				onKeyDown: p
			}),
			tabIndex: void 0
		},
		tooltipProps: { id: o }
	};
}
// ../../node_modules/.pnpm/react-aria-components@1.22.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria-components/dist/private/Tooltip.mjs
var H_ = /*#__PURE__*/ (0, I.createContext)(null), U_ = /*#__PURE__*/ (0, I.createContext)(null);
function W_(e) {
	let t = z_(e), n = (0, I.useRef)(null), { triggerProps: r, tooltipProps: i } = V_(e, t, n);
	return /*#__PURE__*/ I.createElement(nt, { values: [[H_, t], [U_, {
		...i,
		triggerRef: n
	}]] }, /*#__PURE__*/ I.createElement(ri, {
		...r,
		ref: n
	}, e.children));
}
var G_ = /*#__PURE__*/ (0, I.forwardRef)(function({ UNSTABLE_portalContainer: e, ...t }, n) {
	[t, n] = at(t, n, U_);
	let r = (0, I.useContext)(H_), i = z_(t), a = t.isOpen != null || t.defaultOpen != null || !r ? i : r, o = md(n, a.isOpen), s = t.isExiting || !a.shouldSkipAnimation && o || !1;
	return !a.isOpen && !s ? null : /*#__PURE__*/ I.createElement(j_, { portalContainer: e }, /*#__PURE__*/ I.createElement(K_, {
		...t,
		tooltipRef: n,
		isExiting: s
	}));
});
function K_(e) {
	let t = (0, I.useContext)(H_), n = (0, I.useRef)(null), { overlayProps: r, arrowProps: i, placement: a, triggerAnchorPoint: o } = vl({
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
	}), s = pd(e.tooltipRef, !!a), c = e.isEntering || !t.shouldSkipAnimation && s || !1, l = z({
		...e,
		defaultClassName: "react-aria-Tooltip",
		values: {
			placement: a,
			isEntering: c,
			isExiting: e.isExiting,
			state: t
		}
	});
	e = R(e, r);
	let { tooltipProps: u } = B_(e, t), d = B(e, { global: !0 });
	return /*#__PURE__*/ I.createElement(ut.div, {
		...R(d, l, u),
		ref: e.tooltipRef,
		style: {
			...r.style,
			"--trigger-anchor-point": o ? `${o.x}px ${o.y}px` : void 0,
			...l.style
		},
		"data-placement": a ?? void 0,
		"data-entering": c || void 0,
		"data-exiting": e.isExiting || void 0
	}, /*#__PURE__*/ I.createElement(Fc.Provider, { value: {
		...i,
		placement: a,
		ref: n
	} }, l.children));
}
// ../ui/lib/Keyboard.js
var q_ = (0, I.createContext)("raised"), J_ = Ho({
	base: "font-(family-name:--typeface-body) whitespace-nowrap",
	variants: { variant: {
		raised: "mx-[0.25ch] inline-block min-w-[calc(1lh+var(--keyboard-padding-y)*2)] text-center rounded-(--keyboard-radius) bg-(--keyboard-fill,var(--color-raised)) px-(--keyboard-padding-x) py-(--keyboard-padding-y) text-(color:--keyboard-text,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--keyboard-shadow)]",
		plain: "text-current/64"
	} }
}), Y_ = {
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
}, X_ = RegExp(`[${Object.keys(Y_).join("")}]|[^${Object.keys(Y_).join("")}]+`, "gu"), Z_ = (e) => (e.match(X_) ?? []).map((e) => e.trim()).filter(Boolean), Q_ = "not-first:ms-[0.2em]";
function $_(e) {
	return typeof e == "string" ? Z_(e).map((e, t) => {
		let n = Y_[e];
		return n ? (0, q.jsxs)("span", {
			className: Q_,
			children: [(0, q.jsx)("svg", {
				"aria-hidden": "true",
				viewBox: `0 0 ${n.width} 12`,
				className: "inline-block h-[1cap] overflow-visible align-baseline",
				style: { width: `calc(1cap * ${n.width / 12})` },
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: (0, q.jsx)("path", { d: n.path })
			}), (0, q.jsx)("span", {
				className: "sr-only",
				children: e
			})]
		}, t) : (0, q.jsx)("span", {
			className: Q_,
			children: e
		}, t);
	}) : e;
}
function ev({ variant: e, children: t, ...n }) {
	let r = it(Nc)?.id != null, i = (0, I.useContext)(q_);
	return (0, q.jsx)(Pc, {
		"aria-hidden": r || void 0,
		...n,
		className: J_({
			variant: e ?? i,
			className: n.className
		}),
		children: $_(t)
	});
}
// ../ui/lib/Tooltip.js
var tv = Ho({ base: ["max-w-64 rounded-(--tooltip-radius) bg-(--tooltip-fill,var(--color-inverse)) px-(--tooltip-padding-x) py-(--tooltip-padding-y) font-(family-name:--typeface-body) text-label text-(color:--tooltip-text,var(--color-paper)) [&_kbd]:ms-2", "data-entering:animate-enter motion-reduce:data-entering:animate-fade-in data-exiting:animate-fade-out"] });
function nv({ showArrow: e = !1, children: t, ...n }) {
	return (0, q.jsxs)(G_, {
		offset: 8,
		...n,
		className: rt(n.className, (e) => tv({ className: e })),
		children: [e && (0, q.jsx)(Ic, {
			className: "group",
			children: (0, q.jsx)("svg", {
				"aria-hidden": "true",
				width: 10,
				height: 5,
				viewBox: "0 0 10 5",
				className: "block fill-inverse group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90",
				children: (0, q.jsx)("path", { d: "M0 0 5 5 10 0Z" })
			})
		}), (0, q.jsx)(q_.Provider, {
			value: "plain",
			children: t
		})]
	});
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/button/useToggleButton.mjs
function rv(e, t, n) {
	let { isSelected: r } = t, { isPressed: i, buttonProps: a } = Ni({
		...e,
		onPress: ke(t.toggle, e.onPress)
	}, n);
	return {
		isPressed: i,
		isSelected: r,
		isDisabled: e.isDisabled || !1,
		buttonProps: R(a, { "aria-pressed": r })
	};
}
// ../../node_modules/.pnpm/react-aria@3.53.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/react-aria/dist/private/toolbar/useToolbar.mjs
function iv(e, t) {
	let { "aria-label": n, "aria-labelledby": r, orientation: i = "horizontal" } = e, [a, o] = (0, I.useState)(!1);
	L(() => {
		o(!!(t.current && t.current.parentElement?.closest("[role=\"toolbar\"]")));
	});
	let { direction: s } = Ft(), c = s === "rtl" && i === "horizontal", l = Gl(t), u = (e) => {
		if (H(e.currentTarget, W(e))) {
			if (i === "horizontal" && e.key === "ArrowRight" || i === "vertical" && e.key === "ArrowDown") c ? l.focusPrevious() : l.focusNext();
			else if (i === "horizontal" && e.key === "ArrowLeft" || i === "vertical" && e.key === "ArrowUp") c ? l.focusNext() : l.focusPrevious();
			else if (e.key === "Tab") {
				d.current = U(), e.shiftKey ? l.focusFirst() : l.focusLast();
				return;
			} else return;
			e.stopPropagation(), e.preventDefault();
		}
	}, d = (0, I.useRef)(null), f = (e) => {
		!H(e.currentTarget, e.relatedTarget) && !d.current && (d.current = W(e));
	}, p = (e) => {
		d.current && !H(e.currentTarget, e.relatedTarget) && H(t.current, W(e)) && (d.current?.focus(), d.current = null);
	};
	return { toolbarProps: {
		...B(e, { labelable: !0 }),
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
function av(e, t, n) {
	let { isDisabled: r } = e, { toolbarProps: i } = iv(e, n);
	return { groupProps: {
		...i,
		role: t.selectionMode === "single" ? "radiogroup" : i.role,
		"aria-disabled": r
	} };
}
function ov(e, t, n) {
	let r = {
		isSelected: t.selectedKeys.has(e.id),
		defaultSelected: !1,
		setSelected(n) {
			t.setSelected(e.id, n);
		},
		toggle() {
			t.toggleKey(e.id);
		}
	}, { isPressed: i, isSelected: a, isDisabled: o, buttonProps: s } = rv({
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
function sv(e, t, n) {
	let { labelProps: r, inputProps: i, isSelected: a, ...o } = km(e, t, n);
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
var cv = /*#__PURE__*/ (0, I.createContext)(null), lv = /*#__PURE__*/ (0, I.createContext)(null), uv = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	let { inputRef: n = null, ...r } = e;
	[e, t] = at(r, t, cv);
	let i = et((0, I.useMemo)(() => Xe(n, e.inputRef === void 0 ? null : e.inputRef), [n, e.inputRef])), a = Am(e), o = sv({
		...st(e),
		children: typeof e.children == "function" || e.children
	}, a, i);
	return /*#__PURE__*/ I.createElement(nt, { values: [[lv, a], [dv, {
		...o,
		inputRef: i,
		defaultClassName: "react-aria-Switch"
	}]] }, /*#__PURE__*/ I.createElement(fv, {
		...e,
		ref: t
	}));
}), dv = /*#__PURE__*/ (0, I.createContext)(null), fv = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	let { labelProps: n, inputProps: r, isSelected: i, isDisabled: a, isReadOnly: o, isPressed: s, isInvalid: c, inputRef: l, defaultClassName: u, isRequired: d } = (0, I.useContext)(dv), { isFocused: f, isFocusVisible: p, focusProps: m } = Fi(), h = a || o, g = (0, I.useContext)(lv), { hoverProps: _, isHovered: v } = Vi({
		...e,
		isDisabled: h
	}), y = z({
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
	}), b = B(e, { global: !0 });
	return delete b.id, delete b.onClick, /*#__PURE__*/ I.createElement(ut.label, {
		...R(b, n, _, y),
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
	}, /*#__PURE__*/ I.createElement(nd, { elementType: "span" }, /*#__PURE__*/ I.createElement("input", {
		...R(r, m),
		ref: l
	})), y.children);
}), pv = Ho({
	slots: {
		track: [
			Uo(),
			"relative my-[calc((1lh-1rem)/2)] flex w-7 shrink-0 items-center p-0.5 transition-colors duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2",
			Mm,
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
}), mv = Ho({
	slots: {
		base: "",
		text: "flex min-w-0 flex-col",
		description: "font-(family-name:--typeface-body) text-control text-muted"
	},
	variants: { isInGroup: { true: { base: "border-t border-bleed/8 py-(--switch-group-padding-y) first:border-t-0 first:pt-0 last:pb-0" } } }
}), hv = (0, I.createContext)(!1);
function gv({ shape: e, placement: t, description: n, ...r }) {
	let i = (0, I.useContext)(hv), a = (0, I.useId)(), o = (0, I.useId)(), s = mv({ isInGroup: i });
	return (0, q.jsx)(uv, {
		...r,
		"aria-labelledby": r["aria-labelledby"] ?? (n ? a : void 0),
		"aria-describedby": [r["aria-describedby"], n ? o : void 0].filter(Boolean).join(" ") || void 0,
		className: rt(r.className, (e) => jm({
			placement: t ?? (i ? "end" : "start"),
			isInRow: i,
			className: s.base({ className: e })
		})),
		children: rt(r.children, (t) => {
			let r = pv({ shape: e });
			return (0, q.jsxs)(q.Fragment, { children: [(0, q.jsxs)("span", {
				className: r.track(),
				children: [
					(0, q.jsx)("span", {
						"aria-hidden": !0,
						className: r.on(),
						children: (0, q.jsx)("span", { className: "h-1.5 w-px rounded-full bg-current" })
					}),
					(0, q.jsx)("span", {
						"aria-hidden": !0,
						className: r.off(),
						children: (0, q.jsx)("span", { className: "size-1 rounded-full border border-muted" })
					}),
					(0, q.jsx)("span", { className: r.handle() })
				]
			}), n ? (0, q.jsxs)("span", {
				className: s.text(),
				children: [(0, q.jsx)("span", {
					id: a,
					children: t
				}), (0, q.jsx)("span", {
					id: o,
					className: s.description(),
					children: n
				})]
			}) : t] });
		})
	});
}
Go();
// ../../node_modules/.pnpm/react-stately@3.51.0_react@19.3.1/node_modules/react-stately/dist/private/toggle/useToggleGroupState.mjs
function _v(e) {
	let { selectionMode: t = "single", disallowEmptySelection: n, isDisabled: r = !1 } = e, [i, a] = kc((0, I.useMemo)(() => e.selectedKeys ? new Set(e.selectedKeys) : void 0, [e.selectedKeys]), (0, I.useMemo)(() => e.defaultSelectedKeys ? new Set(e.defaultSelectedKeys) : /* @__PURE__ */ new Set(), [e.defaultSelectedKeys]), e.onSelectionChange);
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
var vv = /*#__PURE__*/ (0, I.createContext)({}), yv = /*#__PURE__*/ (0, I.createContext)(null), bv = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, vv);
	let n = _v(e), { groupProps: r } = av(e, n, t), i = z({
		...e,
		values: {
			orientation: e.orientation || "horizontal",
			isDisabled: n.isDisabled,
			state: n
		},
		defaultClassName: "react-aria-ToggleButtonGroup"
	}), a = B(e, { global: !0 });
	return /*#__PURE__*/ I.createElement(ut.div, {
		...R(a, i, r),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || "horizontal",
		"data-disabled": e.isDisabled || void 0
	}, /*#__PURE__*/ I.createElement(yv.Provider, { value: n }, /*#__PURE__*/ I.createElement(wd, null, i.children)));
}), xv = /*#__PURE__*/ (0, I.createContext)({}), Sv = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	[e, t] = at(e, t, xv);
	let n = (0, I.useContext)(yv), r = Am(n && e.id != null ? {
		isSelected: n.selectedKeys.has(e.id),
		onChange(t) {
			n.setSelected(e.id, t);
		}
	} : e), { buttonProps: i, isPressed: a, isSelected: o, isDisabled: s } = n && e.id != null ? ov({
		...e,
		id: e.id
	}, n, t) : rv({
		...e,
		id: e.id == null ? void 0 : String(e.id)
	}, r, t), { focusProps: c, isFocused: l, isFocusVisible: u } = Fi(e), { hoverProps: d, isHovered: f } = Vi({
		...e,
		isDisabled: s
	}), p = z({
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
	}), m = B(e, { global: !0 });
	return delete m.id, delete m.onClick, /*#__PURE__*/ I.createElement(ut.button, {
		...R(m, p, i, c, d),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": l || void 0,
		"data-disabled": s || void 0,
		"data-pressed": a || void 0,
		"data-selected": o || void 0,
		"data-hovered": f || void 0,
		"data-focus-visible": u || void 0
	}, /*#__PURE__*/ I.createElement(Ed.Provider, { value: { isSelected: o } }, p.children));
}), Cv = Ho({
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
}), wv = Ho({
	base: [
		"inline-flex cursor-default items-center justify-center gap-1.5 group-data-[width=fill]/toggle:flex-1 rounded-[calc(var(--toggle-button-group-radius)-var(--inset,0px))] font-(family-name:--typeface-body) text-control font-(--toggle-button-group-font-weight) text-muted [&>svg]:my-[calc((1lh-1rem)/2)] transition-[color,background-color] duration-fast ease-standard group-data-[size=small]/toggle:px-2 group-data-[size=small]/toggle:py-0.5 motion-reduce:transition-none [:where(&)]:relative",
		"forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:not-data-disabled:text-[HighlightText]",
		"data-hovered:not-data-selected:text-ink hover:enabled:not-data-selected:text-ink",
		"forced-colors:data-disabled:text-[GrayText]"
	],
	variants: {
		isInGroup: {
			false: ["px-3 py-1.5", Uo()],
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
}), Tv = "absolute top-0 left-0 -z-10 size-full rounded-[inherit] bg-(--chosen) shadow-raised [--edge:var(--chosen-edge)] transition-[translate,width,height] duration-base ease-move group-data-[disabled]/toggle:bg-bleed/12 group-data-[disabled]/toggle:shadow-none motion-reduce:transition-none", Ev = (0, I.createContext)("well");
function Dv() {
	let e = (0, I.useRef)(null);
	return (0, I.useLayoutEffect)(() => {
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				let t = e.current?.style;
				t && (t.translate = "", t.width = "", t.height = "");
			});
		});
		return () => cancelAnimationFrame(t);
	}, []), (0, q.jsx)(Dd, {
		ref: e,
		className: Tv
	});
}
var Ov = {
	0: "[--gap:0px]",
	1: "[--gap:1px]",
	2: "[--gap:2px]",
	4: "[--gap:4px]"
};
function kv({ size: e = "medium", selectionMode: t = "single", disallowEmptySelection: n = t === "single", gap: r = 2, variant: i = t === "multiple" ? "raised" : "well", hasDividers: a = i !== "ghost", width: o = "hug", ...s }) {
	return (0, q.jsx)(Ev, {
		value: i,
		children: (0, q.jsx)(bv, {
			"data-size": e,
			"data-divided": a || void 0,
			"data-width": o,
			selectionMode: t,
			disallowEmptySelection: n,
			...s,
			className: rt(s.className, (e) => Cv({
				orientation: s.orientation ?? "horizontal",
				variant: i,
				width: o,
				className: [Ov[r], e]
			}))
		})
	});
}
function Av(e) {
	let t = (0, I.useContext)(yv), n = (0, I.useContext)(Ev), r = t?.selectionMode === "single" && n === "well";
	return (0, q.jsx)(Sv, {
		...e,
		className: rt(e.className, (e) => wv({
			isInGroup: t != null,
			variant: n,
			hasIndicator: r,
			className: e
		})),
		children: rt(e.children, (e) => (0, q.jsxs)(q.Fragment, { children: [r && (0, q.jsx)(Dv, {}), e] }))
	});
}
// ../../node_modules/.pnpm/scheduler@0.28.0/node_modules/scheduler/cjs/scheduler.production.js
var jv = /* @__PURE__ */ d(((e) => {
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
})), Mv = /* @__PURE__ */ d(((e, t) => {
	t.exports = jv();
})), Nv = /* @__PURE__ */ d(((e) => {
	var t = Mv(), n = de(), r = vi();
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
	var w = Object.assign, T = Symbol.for("react.element"), E = Symbol.for("react.transitional.element"), D = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), A = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), M = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), re = Symbol.for("react.activity"), ie = Symbol.for("react.legacy_hidden"), ae = Symbol.for("react.memo_cache_sentinel"), oe = Symbol.for("react.view_transition"), se = Symbol.for("react.recoverable"), ce = Symbol.iterator;
	function le(e) {
		return typeof e != "object" || !e ? null : (e = ce && e[ce] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ue = Symbol.for("react.client.reference");
	function fe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ue ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case O: return "Fragment";
			case A: return "Profiler";
			case k: return "StrictMode";
			case N: return "Suspense";
			case te: return "SuspenseList";
			case re: return "Activity";
			case oe: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case D: return "Portal";
			case M: return e.displayName || "Context";
			case j: return (e._context.displayName || "Context") + ".Consumer";
			case ee:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ne: return t = e.displayName || null, t === null ? fe(e.type) || "Memo" : t;
			case P:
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
	function ve(e) {
		0 > ge || (e.current = he[ge], he[ge] = null, ge--);
	}
	function ye(e, t) {
		ge++, he[ge] = e.current, e.current = t;
	}
	var be = _e(null), xe = _e(null), Se = _e(null), Ce = _e(null);
	function we(e, t) {
		switch (ye(Se, t), ye(xe, e), ye(be, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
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
		ve(be), ye(be, e);
	}
	function Te() {
		ve(be), ve(xe), ve(Se);
	}
	function Ee(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, ye(Ce, e)), t = be.current;
		var n = dp(t, e.type);
		t !== n && (ye(xe, e), ye(be, n));
	}
	function De(e) {
		xe.current === e && (ve(be), ve(xe)), Ce.current === e && (ve(Ce), sh._currentValue = me);
	}
	var Oe, ke;
	function L(e) {
		if (Oe === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Oe = t && t[1] || "", ke = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Oe + e + ke;
	}
	var Ae = !1;
	function je(e, t) {
		if (!e || Ae) return "";
		Ae = !0;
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
			Ae = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? L(n) : "";
	}
	function Me(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return L(e.type);
			case 16: return L("Lazy");
			case 13: return e.child !== t && t !== null ? L("Suspense Fallback") : L("Suspense");
			case 19: return L("SuspenseList");
			case 0:
			case 15: return je(e.type, !1);
			case 11: return je(e.type.render, !1);
			case 1: return je(e.type, !0);
			case 31: return L("Activity");
			case 30: return L("ViewTransition");
			default: return "";
		}
	}
	function Ne(e) {
		try {
			var t = "", n = null;
			do
				t += Me(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Pe = Object.prototype.hasOwnProperty, Fe = t.unstable_scheduleCallback, Ie = t.unstable_cancelCallback, Le = t.unstable_shouldYield, Re = t.unstable_requestPaint, ze = t.unstable_now, Be = t.unstable_getCurrentPriorityLevel, Ve = t.unstable_ImmediatePriority, He = t.unstable_UserBlockingPriority, Ue = t.unstable_NormalPriority, We = t.unstable_LowPriority, Ge = t.unstable_IdlePriority, Ke = t.log, qe = t.unstable_setDisableYieldValue, Je = null, Ye = null;
	function Xe(e) {
		if (typeof Ke == "function" && qe(e), Ye && typeof Ye.setStrictMode == "function") try {
			Ye.setStrictMode(Je, e);
		} catch {}
	}
	var Ze = Math.clz32 ? Math.clz32 : R, Qe = Math.log, $e = Math.LN2;
	function R(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Qe(e) / $e | 0) | 0;
	}
	var et = 256, tt = 262144, nt = 4194304;
	function z(e) {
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
	function rt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = z(n))) : i = z(o) : i = z(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = z(n))) : i = z(o)) : i = z(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function it(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function at(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Ze(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ot(e, t) {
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
	function st() {
		var e = nt;
		return nt <<= 1, !(nt & 62914560) && (nt = 4194304), e;
	}
	function ct(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function lt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ut(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ze(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && dt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function dt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ze(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ft(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ze(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function pt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : mt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function mt(e) {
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
	function ht(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function gt() {
		var e = I.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function _t(e, t) {
		var n = I.p;
		try {
			return I.p = e, t();
		} finally {
			I.p = n;
		}
	}
	var vt = Math.random().toString(36).slice(2), yt = "__reactFiber$" + vt, bt = "__reactProps$" + vt, xt = "__reactContainer$" + vt, St = "__reactEvents$" + vt, B = "__reactListeners$" + vt, Ct = "__reactHandles$" + vt, wt = "__reactResources$" + vt, Tt = "__reactMarker$" + vt, Et = "__reactLoad$" + vt;
	function Dt(e) {
		delete e[yt], delete e[bt], delete e[B], delete e[Ct];
	}
	function Ot(e) {
		var t;
		if (t = e[yt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[xt] || n[yt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[yt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function kt(e) {
		if (e = e[yt] || e[xt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function At(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function jt(e) {
		var t = e[wt];
		return t ||= e[wt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Mt(e) {
		e[Tt] = !0;
	}
	function Nt(e) {
		e[Et] = void 0;
	}
	var Pt = /* @__PURE__ */ new Set(), Ft = {};
	function It(e, t) {
		Lt(e, t), Lt(e + "Capture", t);
	}
	function Lt(e, t) {
		for (Ft[e] = t, e = 0; e < t.length; e++) Pt.add(t[e]);
	}
	var Rt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), zt = {}, Bt = {};
	function Vt(e) {
		return Pe.call(Bt, e) ? !0 : Pe.call(zt, e) ? !1 : Rt.test(e) ? Bt[e] = !0 : (zt[e] = !0, !1);
	}
	var Ht = !1;
	function Ut() {
		var e = Ht;
		return Ht = !1, e;
	}
	function Wt(e, t, n) {
		if (Vt(t)) {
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
	function Gt(e, t, n) {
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
	function Kt(e, t, n, r) {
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
	function qt(e) {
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
	function Jt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Yt(e, t, n) {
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
	function Xt(e) {
		if (!e._valueTracker) {
			var t = Jt(e) ? "checked" : "value";
			e._valueTracker = Yt(e, t, "" + e[t]);
		}
	}
	function Zt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Jt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var Qt = /[\n"\\]/g;
	function $t(e) {
		return e.replace(Qt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function en(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + qt(t)) : e.value !== "" + qt(t) && (e.value = "" + qt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : nn(e, qt(n)) : o === "number" && e.value == t ? nn(e, qt(e.value)) : nn(e, qt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + qt(s) : e.removeAttribute("name");
	}
	function tn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Xt(e);
				return;
			}
			n = n == null ? "" : "" + qt(n), t = t == null ? n : "" + qt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Xt(e);
	}
	function nn(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function rn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + qt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function an(e, t, n) {
		t != null && (t = "" + qt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + qt(n);
	}
	function on(e, t, n, r) {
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
		n = qt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Xt(e);
	}
	function sn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var cn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function ln(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || cn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function un(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", Ht = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (ln(e, a, r), Ht = !0);
		} else for (var o in t) t.hasOwnProperty(o) && ln(e, o, t[o]);
	}
	function dn(e) {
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
	var fn = /* @__PURE__ */ new Map([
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
	]), V = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function pn(e) {
		return V.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function mn() {}
	var hn = null;
	function gn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var _n = null, vn = null;
	function yn(e) {
		var t = kt(e);
		if (t && (e = t.stateNode)) {
			var n = e[bt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (en(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + $t("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[bt] || null;
								if (!a) throw Error(i(90));
								en(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Zt(r);
					}
					break a;
				case "textarea":
					an(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && rn(e, !!n.multiple, t, !1);
			}
		}
	}
	var bn = !1;
	function xn(e, t, n) {
		if (bn) return e(t, n);
		bn = !0;
		try {
			return e(t);
		} finally {
			if (bn = !1, (_n !== null || vn !== null) && (Ld(), _n && (t = _n, e = vn, vn = _n = null, yn(t), e))) for (t = 0; t < e.length; t++) yn(e[t]);
		}
	}
	function Sn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[bt] || null;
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
	var H = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, U = !1;
	if (H) try {
		var W = {};
		Object.defineProperty(W, "passive", { get: function() {
			U = !0;
		} }), window.addEventListener("test", W, W), window.removeEventListener("test", W, W);
	} catch {
		U = !1;
	}
	var Cn = null, wn = null, Tn = null;
	function En() {
		if (Tn) return Tn;
		var e, t = wn, n = t.length, r, i = "value" in Cn ? Cn.value : Cn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Tn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Dn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function On() {
		return !0;
	}
	function kn() {
		return !1;
	}
	function An(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? On : kn, this.isPropagationStopped = kn, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = On);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = On);
			},
			persist: function() {},
			isPersistent: On
		}), t;
	}
	var jn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Mn = An(jn), Nn = w({}, jn, {
		view: 0,
		detail: 0
	}), Pn = An(Nn), Fn, In, Ln, Rn = w({}, Nn, {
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
		getModifierState: Yn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Ln && (Ln && e.type === "mousemove" ? (Fn = e.screenX - Ln.screenX, In = e.screenY - Ln.screenY) : In = Fn = 0, Ln = e), Fn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : In;
		}
	}), zn = An(Rn), Bn = An(w({}, Rn, { dataTransfer: 0 })), Vn = An(w({}, Nn, { relatedTarget: 0 })), Hn = An(w({}, jn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Un = An(w({}, jn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Wn = An(w({}, jn, { data: 0 })), Gn = {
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
	}, Kn = {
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
	}, qn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Jn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = qn[e]) ? !!t[e] : !1;
	}
	function Yn() {
		return Jn;
	}
	var Xn = An(w({}, Nn, {
		key: function(e) {
			if (e.key) {
				var t = Gn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Dn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Kn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Yn,
		charCode: function(e) {
			return e.type === "keypress" ? Dn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Dn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Zn = An(w({}, Rn, {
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
	})), Qn = An(w({}, jn, { submitter: 0 })), $n = An(w({}, Nn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Yn
	})), er = An(w({}, jn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), tr = An(w({}, Rn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), nr = An(w({}, jn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), rr = [
		9,
		13,
		27,
		32
	], ir = H && "CompositionEvent" in window, ar = null;
	H && "documentMode" in document && (ar = document.documentMode);
	var or = H && "TextEvent" in window && !ar, sr = H && (!ir || ar && 8 < ar && 11 >= ar), cr = " ", lr = !1;
	function ur(e, t) {
		switch (e) {
			case "keyup": return rr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function dr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var fr = !1;
	function pr(e, t) {
		switch (e) {
			case "compositionend": return dr(t);
			case "keypress": return t.which === 32 ? (lr = !0, cr) : null;
			case "textInput": return e = t.data, e === cr && lr ? null : e;
			default: return null;
		}
	}
	function mr(e, t) {
		if (fr) return e === "compositionend" || !ir && ur(e, t) ? (e = En(), Tn = wn = Cn = null, fr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return sr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var hr = {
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
	function gr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!hr[e.type] : t === "textarea";
	}
	function _r(e, t, n, r) {
		_n ? vn ? vn.push(r) : vn = [r] : _n = r, t = qf(t, "onChange"), 0 < t.length && (n = new Mn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var vr = null, yr = null;
	function br(e) {
		Bf(e, 0);
	}
	function xr(e) {
		if (Zt(At(e))) return e;
	}
	function Sr(e, t) {
		if (e === "change") return t;
	}
	var Cr = !1;
	if (H) {
		var wr;
		if (H) {
			var Tr = "oninput" in document;
			if (!Tr) {
				var Er = document.createElement("div");
				Er.setAttribute("oninput", "return;"), Tr = typeof Er.oninput == "function";
			}
			wr = Tr;
		} else wr = !1;
		Cr = wr && (!document.documentMode || 9 < document.documentMode);
	}
	function Dr() {
		vr && (vr.detachEvent("onpropertychange", Or), yr = vr = null);
	}
	function Or(e) {
		if (e.propertyName === "value" && xr(yr)) {
			var t = [];
			_r(t, yr, e, gn(e)), xn(br, t);
		}
	}
	function kr(e, t, n) {
		e === "focusin" ? (Dr(), vr = t, yr = n, vr.attachEvent("onpropertychange", Or)) : e === "focusout" && Dr();
	}
	function Ar(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return xr(yr);
	}
	function jr(e, t) {
		if (e === "click") return xr(t);
	}
	function Mr(e, t) {
		if (e === "input" || e === "change") return xr(t);
	}
	function Nr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Pr = typeof Object.is == "function" ? Object.is : Nr;
	function Fr(e, t) {
		if (Pr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Pe.call(t, i) || !Pr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Ir(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Lr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Rr(e, t) {
		var n = Lr(e);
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
			n = Lr(n);
		}
	}
	function zr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? zr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Br(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Ir(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Ir(e.document);
		}
		return t;
	}
	function Vr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Hr = H && "documentMode" in document && 11 >= document.documentMode, Ur = null, Wr = null, Gr = null, Kr = !1;
	function qr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Kr || Ur == null || Ur !== Ir(r) || (r = Ur, "selectionStart" in r && Vr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Gr && Fr(Gr, r) || (Gr = r, r = qf(Wr, "onSelect"), 0 < r.length && (t = new Mn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Ur)));
	}
	function Jr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Yr = {
		animationend: Jr("Animation", "AnimationEnd"),
		animationiteration: Jr("Animation", "AnimationIteration"),
		animationstart: Jr("Animation", "AnimationStart"),
		transitionrun: Jr("Transition", "TransitionRun"),
		transitionstart: Jr("Transition", "TransitionStart"),
		transitioncancel: Jr("Transition", "TransitionCancel"),
		transitionend: Jr("Transition", "TransitionEnd")
	}, Xr = {}, Zr = {};
	H && (Zr = document.createElement("div").style, "AnimationEvent" in window || (delete Yr.animationend.animation, delete Yr.animationiteration.animation, delete Yr.animationstart.animation), "TransitionEvent" in window || delete Yr.transitionend.transition);
	function Qr(e) {
		if (Xr[e]) return Xr[e];
		if (!Yr[e]) return e;
		var t = Yr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Zr) return Xr[e] = t[n];
		return e;
	}
	var $r = Qr("animationend"), ei = Qr("animationiteration"), ti = Qr("animationstart"), ni = Qr("transitionrun"), ri = Qr("transitionstart"), ii = Qr("transitioncancel"), ai = Qr("transitionend"), oi = /* @__PURE__ */ new Map(), si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	si.push("scrollEnd");
	function ci(e, t) {
		oi.set(e, t), It(t, [e]);
	}
	var li = 0;
	function ui(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = vd.identifierPrefix;
		var n = li++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function di(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Ed;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function fi(e, t) {
		return e = di(e), t = di(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var pi = typeof reportError == "function" ? reportError : function(e) {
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
	}, mi = [], hi = 0, gi = 0;
	function _i() {
		for (var e = hi, t = gi = hi = 0; t < e;) {
			var n = mi[t];
			mi[t++] = null;
			var r = mi[t];
			mi[t++] = null;
			var i = mi[t];
			mi[t++] = null;
			var a = mi[t];
			if (mi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Si(n, i, a);
		}
	}
	function yi(e, t, n, r) {
		mi[hi++] = e, mi[hi++] = t, mi[hi++] = n, mi[hi++] = r, gi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function bi(e, t, n, r) {
		return yi(e, t, n, r), Ci(e);
	}
	function xi(e, t) {
		return yi(e, null, null, t), Ci(e);
	}
	function Si(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ze(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Ci(e) {
		if (50 < Dd) throw Dd = 0, Od = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var wi = {};
	function Ti(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ei(e, t, n, r) {
		return new Ti(e, t, n, r);
	}
	function Di(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Oi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ei(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ki(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ai(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Di(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, be.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case re: return e = Ei(31, n, t, a), e.elementType = re, e.lanes = o, e;
			case O: return ji(n.children, a, o, t);
			case k:
				s = 8, a |= 24;
				break;
			case A: return e = Ei(12, n, t, a | 2), e.elementType = A, e.lanes = o, e;
			case N: return e = Ei(13, n, t, a), e.elementType = N, e.lanes = o, e;
			case te: return e = Ei(19, n, t, a), e.elementType = te, e.lanes = o, e;
			case ie:
			case oe: return e = a | 32, e = Ei(30, n, t, e), e.elementType = oe, e.lanes = o, e.stateNode = {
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
					case ee:
						s = 11;
						break a;
					case ne:
						s = 14;
						break a;
					case P:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ei(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ji(e, t, n, r) {
		return e = Ei(7, e, r, t), e.lanes = n, e;
	}
	function Mi(e, t, n) {
		return e = Ei(6, e, null, t), e.lanes = n, e;
	}
	function Ni(e) {
		var t = Ei(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Pi(e, t, n) {
		return t = Ei(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Fi = /* @__PURE__ */ new WeakMap();
	function Ii(e, t) {
		if (typeof e == "object" && e) {
			var n = Fi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ne(t)
			}, Fi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ne(t)
		};
	}
	var Li = [], Ri = 0, zi = null, Bi = 0, Vi = [], Hi = 0, Ui = null, Wi = 1, Gi = "";
	function Ki(e, t) {
		Li[Ri++] = Bi, Li[Ri++] = zi, zi = e, Bi = t;
	}
	function qi(e, t, n) {
		Vi[Hi++] = Wi, Vi[Hi++] = Gi, Vi[Hi++] = Ui, Ui = e;
		var r = Wi;
		e = Gi;
		var i = 32 - Ze(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ze(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Wi = 1 << 32 - Ze(t) + i | n << i | r, Gi = a + e;
		} else Wi = 1 << a | n << i | r, Gi = e;
	}
	function Ji(e) {
		e.return !== null && (Ki(e, 1), qi(e, 1, 0));
	}
	function Yi(e) {
		for (; e === zi;) zi = Li[--Ri], Li[Ri] = null, Bi = Li[--Ri], Li[Ri] = null;
		for (; e === Ui;) Ui = Vi[--Hi], Vi[Hi] = null, Gi = Vi[--Hi], Vi[Hi] = null, Wi = Vi[--Hi], Vi[Hi] = null;
	}
	function Xi(e, t) {
		Vi[Hi++] = Wi, Vi[Hi++] = Gi, Vi[Hi++] = Ui, Wi = t.id, Gi = t.overflow, Ui = e;
	}
	var Zi = null, Qi = null, G = !1, $i = null, ea = !1, ta = Error(i(519));
	function na(e) {
		throw ca(Ii(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ta;
	}
	function ra(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[yt] = e, t[bt] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Rf.length; n++) Q(Rf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), tn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), on(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = mn), t = !0) : t = !1, t || na(e, !0);
	}
	function ia(e) {
		for (Zi = e.return; Zi;) switch (Zi.tag) {
			case 5:
			case 31:
			case 13:
				ea = !1;
				return;
			case 27:
			case 3:
				ea = !0;
				return;
			default: Zi = Zi.return;
		}
	}
	function aa(e) {
		if (e !== Zi) return !1;
		if (!G) return ia(e), G = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && Qi && na(e), ia(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Qi = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Qi = dm(e);
		} else t === 27 ? (t = Qi, Sp(e.type) ? (e = um, um = null, Qi = e) : Qi = t) : Qi = Zi ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function oa() {
		Qi = Zi = null, G = !1;
	}
	function sa() {
		var e = $i;
		return e !== null && (ud === null ? ud = e : ud.push.apply(ud, e), $i = null), e;
	}
	function ca(e) {
		$i === null ? $i = [e] : $i.push(e);
	}
	var la = _e(null), ua = null, da = null;
	function fa(e, t, n) {
		ye(la, t._currentValue), t._currentValue = n;
	}
	function pa(e) {
		e._currentValue = la.current, ve(la);
	}
	function ma(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ha(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ma(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ma(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ma(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function ga(e, t, n, r) {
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
					Pr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ce.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && ha(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function _a(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Pr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function va(e) {
		ua = e, da = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ya(e) {
		return xa(ua, e);
	}
	function ba(e, t) {
		return ua === null && va(e), xa(e, t);
	}
	function xa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, da === null) {
			if (e === null) throw Error(i(308));
			da = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else da = da.next = t;
		return n;
	}
	var Sa = typeof AbortController < "u" ? AbortController : function() {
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
	}, Ca = t.unstable_scheduleCallback, wa = t.unstable_NormalPriority, Ta = {
		$$typeof: M,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Ea() {
		return {
			controller: new Sa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Da(e) {
		e.refCount--, e.refCount === 0 && Ca(wa, function() {
			e.controller.abort();
		});
	}
	function Oa(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var ka = null;
	function Aa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var ja = null, Ma = 0, Na = 0, Pa = null;
	function Fa(e, t) {
		if (ja === null) {
			var n = ja = [];
			Ma = 0, Na = Nf(), Pa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ma++, t.then(Ia, Ia), t;
	}
	function Ia() {
		if (--Ma === 0 && (ka = null, ja !== null)) {
			Pa !== null && (Pa.status = "fulfilled");
			var e = ja;
			ja = null, Na = 0, Pa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function La(e, t) {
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
	var Ra = F.S;
	F.S = function(e, t) {
		if (pd = ze(), typeof t == "object" && t && typeof t.then == "function" && Fa(e, t), ka !== null) for (var n = yf; n !== null;) Oa(n, ka), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) Oa(r, n), r = r.next;
			if (Na !== 0) {
				r = ka, r === null && (r = ka = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ra !== null && Ra(e, t);
	};
	var za = _e(null);
	function Ba() {
		var e = za.current;
		return e === null ? Xu.pooledCache : e;
	}
	function Va(e, t) {
		t === null ? ye(za, za.current) : ye(za, t.pool);
	}
	function Ha() {
		var e = Ba();
		return e === null ? null : {
			parent: Ta._currentValue,
			pool: e
		};
	}
	var Ua = Error(i(460)), Wa = Error(i(474)), Ga = Error(i(542)), Ka = { then: function() {} };
	function qa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ja(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(mn, mn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Qa(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(mn, mn);
				else {
					if (e = Xu, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Qa(e), e;
				}
				throw Xa = t, Ua;
		}
	}
	function Ya(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Xa = e, Ua) : e;
		}
	}
	var Xa = null;
	function Za() {
		if (Xa === null) throw Error(i(459));
		var e = Xa;
		return Xa = null, e;
	}
	function Qa(e) {
		if (e === Ua || e === Ga) throw Error(i(483));
	}
	var $a = null, eo = 0;
	function to(e) {
		var t = eo;
		return eo += 1, $a === null && ($a = []), Ja($a, e, t);
	}
	function no(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ro(e, t) {
		throw t.$$typeof === T ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function io(e) {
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
			return e = Oi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Mi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === O ? (e = d(e, t, n.props.children, r, n.key), no(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === P && Ya(i) === t.type) ? (t = a(t, n.props), no(t, n), t.return = e, t) : (t = Ai(n.type, n.key, n.props, null, e.mode, r), no(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Pi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ji(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Mi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case E: return n = Ai(t.type, t.key, t.props, null, e.mode, n), no(n, t), n.return = e, n;
					case D: return t = Pi(t, e.mode, n), t.return = e, t;
					case P: return t = Ya(t), f(e, t, n);
				}
				if (pe(t) || le(t)) return t = ji(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, to(t), n);
				if (t.$$typeof === M) return f(e, ba(e, t), n);
				ro(e, t);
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
					case P: return n = Ya(n), p(e, t, n, r);
				}
				if (pe(n) || le(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, to(n), r);
				if (n.$$typeof === M) return p(e, t, ba(e, n), r);
				ro(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case E: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case D: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case P: return r = Ya(r), m(e, t, n, r, i);
				}
				if (pe(r) || le(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, to(r), i);
				if (r.$$typeof === M) return m(e, t, n, ba(t, r), i);
				ro(t, r);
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
			if (h === s.length) return n(i, d), G && Ki(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return G && Ki(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), G && Ki(i, h), l;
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
			if (v.done) return n(a, h), G && Ki(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return G && Ki(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), G && Ki(a, g), u;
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
											n(e, r.sibling), c = a(r, o.props.children), no(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === P && Ya(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), no(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === O ? (c = ji(o.props.children, e.mode, c, o.key), no(c, o), c.return = e, e = c) : (c = Ai(o.type, o.key, o.props, null, e.mode, c), no(c, o), c.return = e, e = c);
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
							c = Pi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case P: return o = Ya(o), _(e, r, o, c);
				}
				if (pe(o)) return h(e, r, o, c);
				if (le(o)) {
					if (l = le(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, to(o), c);
				if (o.$$typeof === M) return _(e, r, ba(e, o), c);
				ro(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Mi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				eo = 0;
				var i = _(e, t, n, r);
				return $a = null, i;
			} catch (t) {
				if (t === Ua || t === Ga) throw t;
				var a = Ei(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var ao = io(!0), oo = io(!1), so = !1;
	function co(e) {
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
	function lo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function uo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function fo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Yu & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Ci(e), Si(e, null, n), t;
		}
		return yi(e, r, t, n), Ci(e);
	}
	function po(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ft(e, n);
		}
	}
	function mo(e, t) {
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
	var ho = !1;
	function go() {
		if (ho) {
			var e = Pa;
			if (e !== null) throw e;
		}
	}
	function _o(e, t, n, r) {
		ho = !1;
		var i = e.updateQueue;
		so = !1;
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
				if (p ? (Z & f) === f : (r & f) === f) {
					f !== 0 && f === Na && (ho = !0), u !== null && (u = u.next = {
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
							case 2: so = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), id |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function vo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function yo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) vo(n[e], t);
	}
	var bo = _e(null), xo = _e(0);
	function So(e, t) {
		e = nd, ye(xo, e), ye(bo, t), nd = e | t.baseLanes;
	}
	function Co() {
		ye(xo, nd), ye(bo, bo.current);
	}
	function wo() {
		nd = xo.current, ve(bo), ve(xo);
	}
	var To = _e(null), Eo = null;
	function Do(e) {
		var t = e.alternate;
		ye(Mo, Mo.current & 1), ye(To, e), Eo === null && (t === null || bo.current !== null || t.memoizedState !== null) && (Eo = e);
	}
	function Oo(e) {
		ye(Mo, Mo.current), ye(To, e), Eo === null && (Eo = e);
	}
	function ko(e) {
		e.tag === 22 ? (ye(Mo, Mo.current), ye(To, e), Eo === null && (Eo = e)) : Ao();
	}
	function Ao() {
		ye(Mo, Mo.current), ye(To, To.current);
	}
	function jo(e) {
		ve(To), Eo === e && (Eo = null), ve(Mo);
	}
	var Mo = _e(0);
	function No(e, t) {
		ye(To, To.current), ye(Mo, t);
	}
	function Po(e) {
		ve(Mo), ve(To), Eo === e && (Eo = null);
	}
	function Fo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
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
	var Io = 0, K = null, Lo = null, Ro = null, zo = !1, Bo = !1, Vo = !1, Ho = 0, Uo = 0, Wo = null, q = 0;
	function Go() {
		throw Error(i(321));
	}
	function Ko(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Pr(e[n], t[n])) return !1;
		return !0;
	}
	function qo(e, t, n, r, i, a) {
		return Io = a, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, F.H = e === null || e.memoizedState === null ? uc : dc, Vo = !1, a = n(r, i), Vo = !1, Bo && (a = Yo(t, n, r, i)), Jo(e), a;
	}
	function Jo(e) {
		F.H = lc;
		var t = Lo !== null && Lo.next !== null;
		if (Io = 0, Ro = Lo = K = null, zo = !1, Uo = 0, Wo = null, t) throw Error(i(300));
		e === null || Dc || (e = e.dependencies, e !== null && _a(e) && (Dc = !0));
	}
	function Yo(e, t, n, r) {
		K = e;
		var a = 0;
		do {
			if (Bo && (Wo = null), Uo = 0, Bo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Ro = Lo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			F.H = fc, o = t(n, r);
		} while (Bo);
		return o;
	}
	function Xo() {
		var e = F.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? rs(t) : t, e = e.useState()[0], (Lo === null ? null : Lo.memoizedState) !== e && (K.flags |= 1024), t;
	}
	function Zo() {
		var e = Ho !== 0;
		return Ho = 0, e;
	}
	function Qo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function $o(e) {
		if (zo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			zo = !1;
		}
		Io = 0, Ro = Lo = K = null, Bo = !1, Uo = Ho = 0, Wo = null;
	}
	function es() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Ro === null ? K.memoizedState = Ro = e : Ro = Ro.next = e, Ro;
	}
	function ts() {
		if (Lo === null) {
			var e = K.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Lo.next;
		var t = Ro === null ? K.memoizedState : Ro.next;
		if (t !== null) Ro = t, Lo = e;
		else {
			if (e === null) throw K.alternate === null ? Error(i(467)) : Error(i(310));
			Lo = e, e = {
				memoizedState: Lo.memoizedState,
				baseState: Lo.baseState,
				baseQueue: Lo.baseQueue,
				queue: Lo.queue,
				next: null
			}, Ro === null ? K.memoizedState = Ro = e : Ro = Ro.next = e;
		}
		return Ro;
	}
	function ns() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function rs(e) {
		var t = Uo;
		return Uo += 1, Wo === null && (Wo = []), e = Ja(Wo, e, t), t = K, (Ro === null ? t.memoizedState : Ro.next) === null && (t = t.alternate, F.H = t === null || t.memoizedState === null ? uc : dc), e;
	}
	function is(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return rs(e);
			if (e.$$typeof === se) return;
			if (e.$$typeof === M) return ya(e);
		}
		throw Error(i(438, String(e)));
	}
	function as(e) {
		var t = null, n = K.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = K.alternate;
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
		}, n === null && (n = ns(), K.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ae;
		return t.index++, n;
	}
	function os(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ss(e) {
		return cs(ts(), Lo, e);
	}
	function cs(e, t, n) {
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
				if (f === u.lane ? (Io & f) === f : (Z & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Na && (d = !0);
					else if ((Io & p) === p) {
						u = u.next, p === Na && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, K.lanes |= p, id |= p;
					f = u.action, Vo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, K.lanes |= f, id |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Pr(o, e.memoizedState) && (Dc = !0, d && (n = Pa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ls(e) {
		var t = ts(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Pr(o, t.memoizedState) || (Dc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function us(e, t, n) {
		var r = K, a = ts(), o = G;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Pr((Lo || a).memoizedState, n);
		if (s && (a.memoizedState = n, Dc = !0), a = a.queue, Fs(ps.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Ro !== null && !!(Ro.memoizedState.tag & 1), As(e ? 9 : 8, { destroy: void 0 }, fs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, Xu === null) throw Error(i(349));
			o || Io & 127 || ds(r, t, n);
		}
		return n;
	}
	function ds(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = K.updateQueue, t === null ? (t = ns(), K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function fs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ms(t) && hs(e);
	}
	function ps(e, t, n) {
		return n(function() {
			ms(t) && hs(e);
		});
	}
	function ms(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Pr(e, n);
		} catch {
			return !0;
		}
	}
	function hs(e) {
		var t = xi(e, 2);
		t !== null && Md(t, e, 2);
	}
	function gs(e) {
		var t = es();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Vo) {
				Xe(!0);
				try {
					n();
				} finally {
					Xe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: os,
			lastRenderedState: e
		}, t;
	}
	function _s(e, t, n, r) {
		return e.baseState = n, cs(e, Lo, typeof r == "function" ? r : os);
	}
	function vs(e, t, n, r, a) {
		if (oc(e)) throw Error(i(485));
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
			F.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, ys(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function ys(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = F.T, o = {};
			o.types = a === null ? null : a.types, F.T = o;
			try {
				var s = n(i, r), c = F.S;
				c !== null && c(o, s), bs(e, t, s);
			} catch (n) {
				Ss(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), F.T = a;
			}
		} else try {
			a = n(i, r), bs(e, t, a);
		} catch (n) {
			Ss(e, t, n);
		}
	}
	function bs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			xs(e, t, n);
		}, function(n) {
			return Ss(e, t, n);
		}) : xs(e, t, n);
	}
	function xs(e, t, n) {
		t.status = "fulfilled", t.value = n, Cs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ys(e, n)));
	}
	function Ss(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Cs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Cs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ws(e, t) {
		return t;
	}
	function Ts(e, t) {
		if (G) {
			var n = Xu.formState;
			if (n !== null) {
				a: {
					var r = K;
					if (G) {
						if (Qi) {
							b: {
								for (var i = Qi, a = ea; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Qi = lm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						na(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = es(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ws,
			lastRenderedState: t
		}, n.queue = r, n = rc.bind(null, K, r), r.dispatch = n, r = gs(!1), a = ac.bind(null, K, !1, r.queue), r = es(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = vs.bind(null, K, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Es(e) {
		return Ds(ts(), Lo, e);
	}
	function Ds(e, t, n) {
		if (t = cs(e, t, ws)[0], e = ss(os)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = rs(t);
		} catch (e) {
			throw e === Ua ? Ga : e;
		}
		else r = t;
		t = ts();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (K.flags |= 2048, As(9, { destroy: void 0 }, Os.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Os(e, t) {
		e.action = t;
	}
	function ks(e) {
		var t = ts(), n = Lo;
		if (n !== null) return Ds(t, n, e);
		ts(), t = t.memoizedState, n = ts();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function As(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = K.updateQueue, t === null && (t = ns(), K.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function js() {
		return ts().memoizedState;
	}
	function Ms(e, t, n, r) {
		var i = es();
		K.flags |= e, i.memoizedState = As(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ns(e, t, n, r) {
		var i = ts();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Lo !== null && r !== null && Ko(r, Lo.memoizedState.deps) ? i.memoizedState = As(t, a, n, r) : (K.flags |= e, i.memoizedState = As(1 | t, a, n, r));
	}
	function Ps(e, t) {
		Ms(8390656, 8, e, t);
	}
	function Fs(e, t) {
		Ns(2048, 8, e, t);
	}
	function Is(e) {
		K.flags |= 4;
		var t = K.updateQueue;
		if (t === null) t = ns(), K.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Ls(e) {
		var t = ts().memoizedState;
		return Is({
			ref: t,
			nextImpl: e
		}), function() {
			if (Yu & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Rs(e, t) {
		return Ns(4, 2, e, t);
	}
	function zs(e, t) {
		return Ns(4, 4, e, t);
	}
	function Bs(e, t) {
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
	function Vs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ns(4, 4, Bs.bind(null, t, e), n);
	}
	function Hs() {}
	function Us(e, t) {
		var n = ts();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Ko(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ws(e, t) {
		var n = ts();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Ko(t, r[1])) return r[0];
		if (r = e(), Vo) {
			Xe(!0);
			try {
				e();
			} finally {
				Xe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Gs(e, t, n) {
		return n === void 0 || Io & 1073741824 && !(Z & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ad(), K.lanes |= e, id |= e, n);
	}
	function Ks(e, t, n, r) {
		return Pr(n, t) ? n : bo.current === null ? !(Io & 106) || Io & 1073741824 && !(Z & 261930) ? (Dc = !0, e.memoizedState = n) : (e = Ad(), K.lanes |= e, id |= e, t) : (e = Gs(e, n, r), Pr(e, t) || (Dc = !0), e);
	}
	function qs(e, t, n, r, i) {
		var a = I.p;
		I.p = a !== 0 && 8 > a ? a : 8;
		var o = F.T, s = {};
		s.types = o === null ? null : o.types, F.T = s, ac(e, !1, t, n);
		try {
			var c = i(), l = F.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? ic(e, t, La(c, r), kd(e)) : ic(e, t, r, kd(e));
		} catch (n) {
			ic(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, kd());
		} finally {
			I.p = a, o !== null && s.types !== null && (o.types = s.types), F.T = o;
		}
	}
	function Js() {}
	function Ys(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Xs(e).queue;
		qs(e, a, t, me, n === null ? Js : function() {
			return Zs(e), n(r);
		});
	}
	function Xs(e) {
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
				lastRenderedReducer: os,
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
				lastRenderedReducer: os,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Zs(e) {
		var t = Xs(e);
		t.next === null && (t = e.alternate.memoizedState), ic(e, t.next.queue, {}, kd());
	}
	function Qs() {
		return ya(sh);
	}
	function $s() {
		return ts().memoizedState;
	}
	function ec() {
		return ts().memoizedState;
	}
	function tc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = kd();
					e = uo(n);
					var r = fo(t, e, n);
					r !== null && (Md(r, t, n), po(r, t, n)), t = { cache: Ea() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function nc(e, t, n) {
		var r = kd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, oc(e) ? sc(t, n) : (n = bi(e, t, n, r), n !== null && (Md(n, e, r), cc(n, t, r)));
	}
	function rc(e, t, n) {
		ic(e, t, n, kd());
	}
	function ic(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (oc(e)) sc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Pr(s, o)) return yi(e, t, i, 0), Xu === null && _i(), !1;
			} catch {}
			if (n = bi(e, t, i, r), n !== null) return Md(n, e, r), cc(n, t, r), !0;
		}
		return !1;
	}
	function ac(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Nf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, oc(e)) {
			if (t) throw Error(i(479));
		} else t = bi(e, n, r, 2), t !== null && Md(t, e, 2);
	}
	function oc(e) {
		var t = e.alternate;
		return e === K || t !== null && t === K;
	}
	function sc(e, t) {
		Bo = zo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function cc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ft(e, n);
		}
	}
	var lc = {
		readContext: ya,
		use: is,
		useCallback: Go,
		useContext: Go,
		useEffect: Go,
		useImperativeHandle: Go,
		useLayoutEffect: Go,
		useInsertionEffect: Go,
		useMemo: Go,
		useReducer: Go,
		useRef: Go,
		useState: Go,
		useDebugValue: Go,
		useDeferredValue: Go,
		useTransition: Go,
		useSyncExternalStore: Go,
		useId: Go,
		useHostTransitionStatus: Go,
		useFormState: Go,
		useActionState: Go,
		useOptimistic: Go,
		useMemoCache: Go,
		useCacheRefresh: Go,
		useEffectEvent: Go
	}, uc = {
		readContext: ya,
		use: is,
		useCallback: function(e, t) {
			return es().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ya,
		useEffect: Ps,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ms(4194308, 4, Bs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ms(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ms(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = es();
			t = t === void 0 ? null : t;
			var r = e();
			if (Vo) {
				Xe(!0);
				try {
					e();
				} finally {
					Xe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = es();
			if (n !== void 0) {
				var i = n(t);
				if (Vo) {
					Xe(!0);
					try {
						n(t);
					} finally {
						Xe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = nc.bind(null, K, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = es();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = gs(e);
			var t = e.queue, n = rc.bind(null, K, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Hs,
		useDeferredValue: function(e, t) {
			return Gs(es(), e, t);
		},
		useTransition: function() {
			var e = gs(!1);
			return e = qs.bind(null, K, e.queue, !0, !1), es().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = K, a = es();
			if (G) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Xu === null) throw Error(i(349));
				Z & 127 || ds(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ps(ps.bind(null, r, o, e), [e]), r.flags |= 2048, As(9, { destroy: void 0 }, fs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = es(), t = Xu.identifierPrefix;
			if (G) {
				var n = Gi, r = Wi;
				n = (r & ~(1 << 32 - Ze(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ho++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = q++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Qs,
		useFormState: Ts,
		useActionState: Ts,
		useOptimistic: function(e) {
			var t = es();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = ac.bind(null, K, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: as,
		useCacheRefresh: function() {
			return es().memoizedState = tc.bind(null, K);
		},
		useEffectEvent: function(e) {
			var t = es(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Yu & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, dc = {
		readContext: ya,
		use: is,
		useCallback: Us,
		useContext: ya,
		useEffect: Fs,
		useImperativeHandle: Vs,
		useInsertionEffect: Rs,
		useLayoutEffect: zs,
		useMemo: Ws,
		useReducer: ss,
		useRef: js,
		useState: function() {
			return ss(os);
		},
		useDebugValue: Hs,
		useDeferredValue: function(e, t) {
			return Ks(ts(), Lo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ss(os)[0], t = ts().memoizedState;
			return [typeof e == "boolean" ? e : rs(e), t];
		},
		useSyncExternalStore: us,
		useId: $s,
		useHostTransitionStatus: Qs,
		useFormState: Es,
		useActionState: Es,
		useOptimistic: function(e, t) {
			return _s(ts(), Lo, e, t);
		},
		useMemoCache: as,
		useCacheRefresh: ec,
		useEffectEvent: Ls
	}, fc = {
		readContext: ya,
		use: is,
		useCallback: Us,
		useContext: ya,
		useEffect: Fs,
		useImperativeHandle: Vs,
		useInsertionEffect: Rs,
		useLayoutEffect: zs,
		useMemo: Ws,
		useReducer: ls,
		useRef: js,
		useState: function() {
			return ls(os);
		},
		useDebugValue: Hs,
		useDeferredValue: function(e, t) {
			var n = ts();
			return Lo === null ? Gs(n, e, t) : Ks(n, Lo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ls(os)[0], t = ts().memoizedState;
			return [typeof e == "boolean" ? e : rs(e), t];
		},
		useSyncExternalStore: us,
		useId: $s,
		useHostTransitionStatus: Qs,
		useFormState: ks,
		useActionState: ks,
		useOptimistic: function(e, t) {
			var n = ts();
			return Lo === null ? (n.baseState = e, [e, n.queue.dispatch]) : _s(n, Lo, e, t);
		},
		useMemoCache: as,
		useCacheRefresh: ec,
		useEffectEvent: Ls
	};
	function pc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var mc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = uo(r);
			i.payload = t, n != null && (i.callback = n), t = fo(e, i, r), t !== null && (Md(t, e, r), po(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = uo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = fo(e, i, r), t !== null && (Md(t, e, r), po(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = kd(), r = uo(n);
			r.tag = 2, t != null && (r.callback = t), t = fo(e, r, n), t !== null && (Md(t, e, n), po(t, e, n));
		}
	};
	function hc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Fr(n, r) || !Fr(i, a) : !0;
	}
	function J(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && mc.enqueueReplaceState(t, t.state, null);
	}
	function gc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = w({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function _c(e) {
		pi(e);
	}
	function vc(e) {
		console.error(e);
	}
	function yc(e) {
		pi(e);
	}
	function bc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function xc(e, t, n) {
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
	function Sc(e, t, n) {
		return n = uo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			bc(e, t);
		}, n;
	}
	function Cc(e) {
		return e = uo(e), e.tag = 3, e;
	}
	function wc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				xc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			xc(t, n, r), typeof i != "function" && (gd === null ? gd = /* @__PURE__ */ new Set([this]) : gd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Tc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ga(t, n, a, !0), n = To.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Eo === null ? Wd() : n.alternate === null && rd === 0 && (rd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ka ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ka ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return pf(e, r, a), Wd(), !1;
		}
		if (G) return t = To.current, t === null ? (r !== ta && (t = Error(i(423), { cause: r }), ca(Ii(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Ii(r, n), a = Sc(e.stateNode, r, a), mo(e, a), rd !== 4 && (rd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== ta && (e = Error(i(422), { cause: r }), ca(Ii(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Ii(o, n), ld === null ? ld = [o] : ld.push(o), rd !== 4 && (rd = 2), t === null) return !0;
		r = Ii(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Sc(n.stateNode, r, e), mo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (gd === null || !gd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Cc(a), wc(a, e, n, r), mo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Ec = Error(i(461)), Dc = !1;
	function Oc(e, t, n, r) {
		t.child = e === null ? oo(t, null, n, r) : ao(t, e.child, n, r);
	}
	function kc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return va(t), r = qo(e, t, n, o, a, i), s = Zo(), e !== null && !Dc ? (Qo(e, t, i), rl(e, t, i)) : (G && s && Ji(t), t.flags |= 1, Oc(e, t, r, i), t.child);
	}
	function Ac(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Di(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, jc(e, t, a, r, i)) : (e = Ai(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !il(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Fr : n, n(o, r) && e.ref === t.ref) return rl(e, t, i);
		}
		return t.flags |= 1, e = Oi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function jc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Fr(a, r) && e.ref === t.ref) {
				if (Dc = !1, t.pendingProps = r = a, il(e, i)) e.flags & 131072 && (Dc = !0);
				else return t.lanes = e.lanes, rl(e, t, i);
			}
		}
		return zc(e, t, n, r, i);
	}
	function Mc(e, t, n, r) {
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
				return Pc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Va(t, a === null ? null : a.cachePool), a === null ? Co() : So(t, a), ko(t);
			else return r = t.lanes = 536870912, Pc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Va(t, null), Co(), Ao()) : (Va(t, a.cachePool), So(t, a), Ao(), t.memoizedState = null);
		return Oc(e, t, i, n), t.child;
	}
	function Nc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Pc(e, t, n, r, i) {
		var a = Ba();
		return a = a === null ? null : {
			parent: Ta._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Va(t, null), Co(), ko(t), e !== null && ga(e, t, r, !0), t.childLanes = i, null;
	}
	function Fc(e, t) {
		return t = Jc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Ic(e, t, n) {
		return ao(t, e.child, null, n), e = Fc(t, t.pendingProps), e.flags |= 2, jo(t), t.memoizedState = null, e;
	}
	function Lc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (G) {
				if (r.mode === "hidden") return e = Fc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Nc(null, e);
				if (Oo(t), (e = Qi) ? (e = am(e, ea), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ui === null ? null : {
						id: Wi,
						overflow: Gi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ni(e), n.return = t, t.child = n, Zi = t, Qi = null)) : e = null, e === null) throw na(t);
				return t.lanes = 536870912, null;
			}
			return Fc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Oo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Ic(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Dc || ga(e, t, n, !1), a = (n & e.childLanes) !== 0, Dc || a) {
				if (bo.current === null) {
					if (r = Xu, r !== null && (s = pt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, xi(e, s), Md(r, e, s), Ec;
					Wd();
				}
				t = Ic(e, t, n);
			} else e = o.treeContext, Qi = lm(s.nextSibling), Zi = t, G = !0, $i = null, ea = !1, e !== null && Xi(t, e), t = Fc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = Oi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Rc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function zc(e, t, n, r, i) {
		return va(t), n = qo(e, t, n, r, void 0, i), r = Zo(), e !== null && !Dc ? (Qo(e, t, i), rl(e, t, i)) : (G && r && Ji(t), t.flags |= 1, Oc(e, t, n, i), t.child);
	}
	function Bc(e, t, n, r, i, a) {
		return va(t), t.updateQueue = null, n = Yo(t, r, n, i), Jo(e), r = Zo(), e !== null && !Dc ? (Qo(e, t, a), rl(e, t, a)) : (G && r && Ji(t), t.flags |= 1, Oc(e, t, n, a), t.child);
	}
	function Vc(e, t, n, r, i) {
		if (va(t), t.stateNode === null) {
			var a = wi, o = n.contextType;
			typeof o == "object" && o && (a = ya(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = mc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, co(t), o = n.contextType, a.context = typeof o == "object" && o ? ya(o) : wi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (pc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && mc.enqueueReplaceState(a, a.state, null), _o(t, r, a, i), go(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = gc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = wi, typeof u == "object" && u && (o = ya(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && J(t, a, r, o), so = !1;
			var f = t.memoizedState;
			a.state = f, _o(t, r, a, i), go(), l = t.memoizedState, s || f !== l || so ? (typeof d == "function" && (pc(t, n, d, r), l = t.memoizedState), (c = so || hc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, lo(e, t), o = t.memoizedProps, u = gc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = wi, typeof l == "object" && l && (c = ya(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && J(t, a, r, c), so = !1, f = t.memoizedState, a.state = f, _o(t, r, a, i), go();
			var p = t.memoizedState;
			o !== d || f !== p || so || e !== null && e.dependencies !== null && _a(e.dependencies) ? (typeof s == "function" && (pc(t, n, s, r), p = t.memoizedState), (u = so || hc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && _a(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Rc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = ao(t, e.child, null, i), t.child = ao(t, null, n, i)) : Oc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = rl(e, t, i), e;
	}
	function Hc(e, t, n, r) {
		return oa(), t.flags |= 256, Oc(e, t, n, r), t.child;
	}
	var Uc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Wc(e) {
		return {
			baseLanes: e,
			cachePool: Ha()
		};
	}
	function Gc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= sd), e;
	}
	function Kc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Mo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (G) {
				if (i ? Do(t) : Ao(), (e = Qi) ? (e = am(e, ea), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ui === null ? null : {
						id: Wi,
						overflow: Gi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ni(e), n.return = t, t.child = n, Zi = t, Qi = null)) : e = null, e === null) throw na(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Ao(), i = t.mode, a = Jc({
				mode: "hidden",
				children: a
			}, i), r = ji(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Wc(n), r.childLanes = Gc(e, o, n), t.memoizedState = Uc, Nc(null, r)) : (Do(t), qc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return Xc(e, t, a, o, r, c, s, n);
		}
		return i ? (Ao(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Oi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = ji(i, a, n, null), i.flags |= 2) : i = Oi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Nc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Wc(n) : (a = i.cachePool, a === null ? a = Ha() : (s = Ta._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Gc(e, o, n), t.memoizedState = Uc, Nc(e.child, r)) : (Do(t), n = e.child, e = n.sibling, n = Oi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function qc(e, t) {
		return t = Jc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Jc(e, t) {
		return e = Ei(22, e, null, t), e.lanes = 0, e;
	}
	function Yc(e, t, n) {
		return ao(t, e.child, null, n), e = qc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Xc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Do(t), t.flags &= -257, Yc(e, t, c)) : t.memoizedState === null ? (Ao(), o = a.fallback, s = t.mode, a = Jc({
			mode: "visible",
			children: a.children
		}, s), o = ji(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, ao(t, e.child, null, c), a = t.child, a.memoizedState = Wc(c), a.childLanes = Gc(e, r, c), t.memoizedState = Uc, Nc(null, a)) : (Ao(), t.child = e.child, t.flags |= 128, null);
		if (Do(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, ca({
				value: a,
				source: null,
				stack: null
			})), Yc(e, t, c);
		}
		if (Dc || ga(e, t, c, !1), r = (c & e.childLanes) !== 0, Dc || r) {
			if (bo.current !== null) return Yc(e, t, c);
			if (r = Xu, r !== null && (a = pt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, xi(e, a), Md(r, e, a), Ec;
			return om(o) || Wd(), Yc(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Qi = lm(o.nextSibling), Zi = t, G = !0, $i = null, ea = !1, e !== null && Xi(t, e), t = qc(t, a.children), t.flags |= 134221824, t);
	}
	function Zc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ma(e.return, t, n);
	}
	function Qc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Fo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function $c(e, t, n, r, i, a) {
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
	function el(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function tl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Mo.current;
		if (t.flags & 128) return No(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, No(t, o), i === "backwards" && e !== null ? (el(e), Oc(e, t, r, n), el(e)) : Oc(e, t, r, n), r = G ? Bi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Zc(e, n, t);
			else if (e.tag === 19) Zc(e, n, t);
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
				n = Qc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, el(t)), $c(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Fo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				$c(t, !0, n, null, a, r);
				break;
			case "together":
				$c(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Qc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), $c(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function nl(e, t, n) {
		var r = t.pendingProps;
		return fa(t, t.type, r.value), Oc(e, t, r.children, n), t.child;
	}
	function rl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), id |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ga(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Oi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Oi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function il(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && _a(e)));
	}
	function al(e, t, n) {
		switch (t.tag) {
			case 3:
				we(t, t.stateNode.containerInfo), fa(t, Ta, e.memoizedState.cache), oa();
				break;
			case 27:
			case 5:
				Ee(t);
				break;
			case 4:
				we(t, t.stateNode.containerInfo);
				break;
			case 10:
				fa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Oo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Do(t), t.flags |= 128, null;
					r = ga(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Kc(e, t, n) : (Do(t), e = rl(e, t, n), e === null ? null : e.sibling);
				}
				Do(t);
				break;
			case 19:
				if (t.flags & 128) return tl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ga(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return tl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), No(t, Mo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Mc(e, t, n, t.pendingProps);
			case 24: fa(t, Ta, e.memoizedState.cache);
		}
		return rl(e, t, n);
	}
	function ol(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Dc = !0;
			else {
				if (!il(e, n) && !(t.flags & 128)) return Dc = !1, al(e, t, n);
				Dc = !!(e.flags & 131072);
			}
		} else Dc = !1, G && t.flags & 1048576 && qi(t, Bi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ya(t.elementType), t.type = e, typeof e == "function") Di(e) ? (r = gc(e, r), t.tag = 1, t = Vc(null, t, e, r, n)) : (t.tag = 0, t = zc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ee) {
								t.tag = 11, t = kc(null, t, e, r, n);
								break a;
							}
							if (a === ne) {
								t.tag = 14, t = Ac(null, t, e, r, n);
								break a;
							}
							if (a === M) {
								t.tag = 10, t.type = e, t = nl(null, t, n);
								break a;
							}
						}
						throw t = fe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return zc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = gc(r, t.pendingProps), Vc(e, t, r, a, n);
			case 3:
				a: {
					if (we(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, lo(e, t), _o(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, fa(t, Ta, r), r !== o.cache && ha(t, [Ta], n, !0), go(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Hc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Ii(Error(i(424)), t), ca(a), t = Hc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Qi = lm(e.firstChild), Zi = t, G = !0, $i = null, ea = !0, n = oo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (oa(), r === a) {
							t = rl(e, t, n);
							break a;
						}
						Oc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Rc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : G || (t.stateNode = fp(t.type, t.pendingProps, Se.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ee(t), e === null && G && (r = t.stateNode = hm(t.type, t.pendingProps, Se.current), Zi = t, ea = !0, a = Qi, Sp(t.type) ? (um = a, Qi = lm(r.firstChild)) : Qi = a), Oc(e, t, t.pendingProps.children, n), Rc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && G && ((a = r = Qi) && (r = rm(r, t.type, t.pendingProps, ea), r === null ? a = !1 : (t.stateNode = r, Zi = t, Qi = lm(r.firstChild), ea = !1, a = !0)), a || na(t)), Ee(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = qo(e, t, Xo, null, null, n), sh._currentValue = a), Rc(e, t), Oc(e, t, r, n), t.child;
			case 6: return e === null && G && ((e = n = Qi) && (n = im(n, t.pendingProps, ea), n === null ? e = !1 : (t.stateNode = n, Zi = t, Qi = null, e = !0)), e || na(t)), null;
			case 13: return Kc(e, t, n);
			case 4: return we(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ao(t, null, r, n) : Oc(e, t, r, n), t.child;
			case 11: return kc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Rc(e, t), Oc(e, t, r, n), t.child;
			case 8: return Oc(e, t, t.pendingProps.children, n), t.child;
			case 12: return Oc(e, t, t.pendingProps.children, n), t.child;
			case 10: return nl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, va(t), a = ya(a), r = r(a), t.flags |= 1, Oc(e, t, r, n), t.child;
			case 14: return Ac(e, t, t.type, t.pendingProps, n);
			case 15: return jc(e, t, t.type, t.pendingProps, n);
			case 19: return tl(e, t, n);
			case 31: return Lc(e, t, n);
			case 22: return Mc(e, t, n, t.pendingProps);
			case 24: return va(t), r = ya(Ta), e === null ? (a = Ba(), a === null && (a = Xu, o = Ea(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, co(t), fa(t, Ta, a)) : ((e.lanes & n) !== 0 && (lo(e, t), _o(t, null, null, n), go()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, fa(t, Ta, r), r !== a.cache && ha(t, [Ta], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), fa(t, Ta, r))), Oc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : G && Ji(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Rc(e, t), Oc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function sl(e) {
		e.flags |= 4;
	}
	function cl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Vd()) e.flags |= 8192;
				else throw Xa = Ka, Wa;
			}
		} else e.flags &= -16777217;
	}
	function ll(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Vd()) e.flags |= 8192;
			else throw Xa = Ka, Wa;
		}
	}
	function ul(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : st(), e.lanes |= t, cd |= t);
	}
	function dl(e, t) {
		if (!G) switch (e.tailMode) {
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
	function fl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function pl(e, t, n) {
		var r = t.pendingProps;
		switch (Yi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return fl(t), null;
			case 1: return fl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), pa(Ta), Te(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (aa(t) ? sl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, sa())), fl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (sl(t), o === null ? (fl(t), cl(t, a, null, r, n)) : (fl(t), ll(t, o))) : o ? o === e.memoizedState ? (fl(t), t.flags &= -16777217) : (sl(t), fl(t), ll(t, o)) : (e = e.memoizedProps, e !== r && sl(t), fl(t), cl(t, a, e, r, n)), null;
			case 27:
				if (De(t), n = Se.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && sl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return fl(t), t.subtreeFlags &= -33554433, null;
					}
					e = be.current, aa(t) ? ra(t, e) : (e = hm(a, r, n), t.stateNode = e, sl(t));
				}
				return fl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (De(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && sl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return fl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = be.current, aa(t)) ra(t, o);
					else {
						var s = lp(Se.current);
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
						o[yt] = t, o[bt] = r;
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
						a: switch (np(o, a, r), a) {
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
						r && sl(t);
					}
				}
				return fl(t), t.subtreeFlags &= -33554433, cl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && sl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Se.current, aa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Zi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[yt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || na(t, !0);
					} else e = lp(e).createTextNode(r), e[yt] = t, t.stateNode = e;
				}
				return fl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = aa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[yt] = t;
						} else oa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						fl(t), e = !1;
					} else n = sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (jo(t), t) : (jo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return fl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = aa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[yt] = t;
						} else oa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						fl(t), a = !1;
					} else a = sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (jo(t), t) : (jo(t), null);
				}
				return jo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ul(t, t.updateQueue), fl(t), null);
			case 4: return Te(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, fl(t), null;
			case 10: return pa(t.type), fl(t), null;
			case 19:
				if (Po(t), r = t.memoizedState, r === null) return fl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) dl(r, !1);
					else {
						if (rd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Fo(e), o !== null) {
								for (t.flags |= 128, dl(r, !1), e = o.updateQueue, t.updateQueue = e, ul(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ki(n, e), n = n.sibling;
								return No(t, Mo.current & 1 | 2), G && Ki(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && ze() > md && (t.flags |= 128, a = !0, dl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Fo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, ul(t, e), dl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !G) return fl(t), null;
						} else 2 * ze() - r.renderingStartTime > md && n !== 536870912 && (t.flags |= 128, a = !0, dl(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = ze(), e.sibling = null, o = Mo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || G ? No(t, o) : (n = o, ye(To, t), ye(Mo, n), Eo === null && (Eo = t)), G && Ki(t, r.treeForkCount), e;
				}
				return fl(t), null;
			case 22:
			case 23: return jo(t), wo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (fl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : fl(t), n = t.updateQueue, n !== null && ul(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ve(za), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), pa(Ta), fl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, fl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function ml(e, t) {
		switch (Yi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return pa(Ta), Te(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return De(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (jo(t), t.alternate === null) throw Error(i(340));
					oa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (jo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					oa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Po(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Te(), null;
			case 10: return pa(t.type), null;
			case 22:
			case 23: return jo(t), wo(), e !== null && ve(za), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return pa(Ta), null;
			case 25: return null;
			default: return null;
		}
	}
	function hl(e, t) {
		switch (Yi(t), t.tag) {
			case 3:
				pa(Ta), Te();
				break;
			case 26:
			case 27:
			case 5:
				De(t);
				break;
			case 4:
				Te();
				break;
			case 31:
				t.memoizedState !== null && jo(t);
				break;
			case 13:
				jo(t);
				break;
			case 19:
				Po(t);
				break;
			case 10:
				pa(t.type);
				break;
			case 22:
			case 23:
				jo(t), wo(), e !== null && ve(za);
				break;
			case 24: pa(Ta);
		}
	}
	function gl(e, t) {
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
			ff(t, t.return, e);
		}
	}
	function _l(e, t, n) {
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
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function vl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				yo(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function yl(e, t, n) {
		n.props = gc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function bl(e, t) {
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
						var i = e.stateNode, a = ui(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							f(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function xl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function Sl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Cl(e) {
		for (var t = e.return; t !== null && (El(t) && em(e.stateNode, t.stateNode), !Tl(t));) t = t.return;
	}
	function wl(e) {
		for (var t = e.return; t !== null && (El(t) && tm(e.stateNode, t.stateNode), !Tl(t));) t = t.return;
	}
	function Tl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function El(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Dl(e) {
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
			ff(e, e.return, t);
		}
	}
	function Ol(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[bt] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function kl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Al(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || kl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function jl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = mn)), Sl(e, r), Ht = !0;
		else if (i !== 4 && (i === 27 && (Sl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (jl(e, t, n, r), e = e.sibling; e !== null;) jl(e, t, n, r), e = e.sibling;
	}
	function Ml(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Sl(e, r), Ht = !0;
		else if (i !== 4 && (i === 27 && (Sl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ml(e, t, n, r), e = e.sibling; e !== null;) Ml(e, t, n, r), e = e.sibling;
	}
	function Nl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[yt] = e, t[bt] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var Pl = !1, Fl = null;
	function Il(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Pl = !0);
	}
	var Ll = null;
	function Rl() {
		var e = Ll;
		return Ll = null, e;
	}
	var zl = 0;
	function Bl(e, t, n, r, i) {
		return zl = 0, Vl(e.child, t, n, r, i);
	}
	function Vl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Pl = !0, Tp(o, zl === 0 ? t : t + "_" + zl, n), zl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Vl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Hl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Hl(e.child, t), e = e.sibling;
	}
	function Ul(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Ul(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = fi(t.default, t.share), t !== "none" && (Bl(e, n, t, null, !1) || Hl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Wl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = ui(r, n), a = fi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Ul(e) : Bl(e, i, a, null, !1) ? (Ul(e), n.paired || t || jd(e, r.onEnter)) : Hl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Wl(e, t), e = e.sibling;
		else Ul(e);
	}
	function Gl(e) {
		if (Fl !== null && Fl.size !== 0) {
			var t = Fl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = fi(n.default, n.share);
								if (a !== "none" && (Bl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, jd(e, n.onShare)) : Hl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Gl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Kl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = ui(t, e.stateNode), r = Fl === null ? void 0 : Fl.get(n), i = fi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Bl(e, n, i, null, !1) ? r === void 0 ? jd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Fl.delete(n), jd(e, t.onShare)) : Hl(e.child, !1)), Fl !== null && Gl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Kl(e), e = e.sibling;
		else Fl !== null && Gl(e);
	}
	function ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = ui(t, e.stateNode);
				t = fi(t.default, t.update), e.flags &= -5, t !== "none" && Bl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && ql(e);
			e = e.sibling;
		}
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Hl(e.child, !1));
				}
				Jl(e);
			}
			e = e.sibling;
		}
	}
	function Yl(e) {
		if (e.tag === 30) e.stateNode.paired = null, Hl(e.child, !1), Jl(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Hl(e.child, !1) : e.subtreeFlags & 33554432 && Xl(e), e = e.sibling;
	}
	function Zl(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && zl < a.length) {
					var l = a[zl], u = Op(c);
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
				e.flags & 4 && Tp(c, zl === 0 ? n : n + "_" + zl, i), s && e.flags & 4 || (Ll === null && (Ll = []), Ll.push(c, zl === 0 ? r : r + "_" + zl, t.memoizedProps)), zl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Zl(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Ql(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = ui(n, r), a = fi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				zl = 0, i = Zl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || jd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Ql(e, t);
			e = e.sibling;
		}
	}
	var $l = !1, Y = !1, eu = !1, tu = !1, nu = typeof WeakSet == "function" ? WeakSet : Set, ru = null, iu = !1, au = !1, ou = !1, su = !1;
	function cu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Br(e), Vr(e)) {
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
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, ru = t, t = n ? 9270 : 1024; ru !== null;) {
			if (e = ru, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Kl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Il(e), lu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Kl(r), lu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Il(e), lu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, ru = r) : (n && ql(e), lu(n));
			}
		}
		Fl = null;
	}
	function lu(e) {
		for (; ru !== null;) {
			var t = ru, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = gc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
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
					n && r !== null && (n = ui(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = fi(a.default, a.update), a !== "none" && Bl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, ru = r;
				break;
			}
			ru = t.return;
		}
	}
	function uu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Au(e, n), r & 4 && gl(5, n);
				break;
			case 1:
				if (Au(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = gc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && vl(n), r & 512 && bl(n, n.return);
				break;
			case 3:
				if (Au(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						yo(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Nl(n);
			case 26:
			case 5:
				Au(e, n), t === null && r & 4 && Dl(n), r & 512 && bl(n, n.return);
				break;
			case 12:
				Au(e, n);
				break;
			case 31:
				Au(e, n), r & 4 && yu(e, n);
				break;
			case 13:
				Au(e, n), r & 4 && bu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || $l, !r) {
					var a = t !== null && t.memoizedState !== null || Y;
					t = $l, i = Y, $l = r, (Y = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Mu(e, n, r)) : Au(e, n), $l = t, Y = i;
				}
				break;
			case 30:
				Au(e, n), r & 512 && bl(n, n.return);
				break;
			case 7: r & 512 && bl(n, n.return);
			default: Au(e, n);
		}
	}
	function du(e, t) {
		for (e = e.child; e !== null;) fu(e, t), e = e.sibling;
	}
	function fu(e, t) {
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
					ff(e, e.return, t);
				}
				pu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ht = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && du(e, t);
				break;
			default: du(e, t);
		}
	}
	function pu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						fu(n, r);
						break a;
					case 22:
						n.memoizedState === null && pu(n, r);
						break a;
					default: pu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function mu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, mu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Dt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var hu = null, gu = !1;
	function _u(e, t, n) {
		for (n = n.child; n !== null;) vu(e, t, n), n = n.sibling;
	}
	function vu(e, t, n) {
		if (Ye && typeof Ye.onCommitFiberUnmount == "function") try {
			Ye.onCommitFiberUnmount(Je, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Y || xl(n, t), _u(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Y && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Y || xl(n, t), wl(n);
				var r = hu, i = gu;
				Sp(n.type) && (hu = n.stateNode, gu = !1), _u(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), hu = r, gu = i;
				break;
			case 5: Y || xl(n, t), wl(n);
			case 6:
				if (n.tag === 6 && wl(n), r = hu, i = gu, hu = null, _u(e, t, n), hu = r, gu = i, hu !== null) {
					if (gu) try {
						(hu.nodeType === 9 ? hu.body : hu.nodeName === "HTML" ? hu.ownerDocument.body : hu).removeChild(n.stateNode), Ht = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						hu.removeChild(n.stateNode), Ht = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				hu !== null && (gu ? (e = hu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(hu, n.stateNode));
				break;
			case 4:
				r = hu, i = gu, hu = n.stateNode.containerInfo, gu = !0, _u(e, t, n), hu = r, gu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				_l(2, n, t), Y || _l(4, n, t), _u(e, t, n);
				break;
			case 1:
				Y || (xl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && yl(n, t, r)), _u(e, t, n);
				break;
			case 21:
				_u(e, t, n);
				break;
			case 22:
				Y = (r = Y) || n.memoizedState !== null, _u(e, t, n), Y = r;
				break;
			case 30:
				xl(n, t), _u(e, t, n);
				break;
			case 7:
				Y || xl(n, t), _u(e, t, n);
				break;
			default: _u(e, t, n);
		}
	}
	function yu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function bu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function xu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new nu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Su(e, t) {
		var n = xu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Cu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							hu = l.stateNode, gu = !1;
							break a;
						}
						break;
					case 5:
						hu = l.stateNode, gu = !1;
						break a;
					case 3:
					case 4:
						hu = l.stateNode.containerInfo, gu = !0;
						break a;
				}
				l = l.return;
			}
			if (hu === null) throw Error(i(160));
			vu(s, c, o), hu = null, gu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Tu(t, e, n), t = t.sibling;
	}
	var wu = null;
	function Tu(e, t, n) {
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
				Cu(t, e, n), Eu(e), a & 4 && (_l(3, e, e.return), gl(3, e), _l(5, e, e.return));
				break;
			case 1:
				Cu(t, e, n), Eu(e), a & 512 && (Y || r === null || xl(r, r.return)), a & 64 && $l && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = wu, Cu(t, e, n), Eu(e), a & 512 && (Y || r === null || xl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if ($l) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Tt] || r[yt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[yt] = e, Mt(r), t = r;
												break a;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[yt] = e, Mt(r), t = r;
									}
									e.stateNode = t;
								}
							} else $l || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Ol(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || Y || t.parentNode.removeChild(t)) : a.count--, n === null ? $l || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Cu(t, e, n), Eu(e), a & 512 && (Y || r === null || xl(r, r.return)), r !== null && a & 4 && Ol(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = eu, eu = !1, Cu(t, e, n), eu = o, Eu(e), a & 512 && (Y || r === null || xl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						sn(t, ""), Ht = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Ol(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (tu = !0);
				break;
			case 6:
				if (Cu(t, e, n), Eu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, Ht = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Ht = !1, Wm = null, o = wu, wu = bm(t.containerInfo), Cu(t, e, n), wu = o, Eu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				tu && (tu = !1, Du(e)), Ht = !1;
				break;
			case 4:
				a = eu, eu = $l, r = Ut(), o = wu, wu = bm(e.stateNode.containerInfo), Cu(t, e, n), Eu(e), wu = o, Ht && au && (ou = !0), Ht = r, eu = a;
				break;
			case 12:
				Cu(t, e, n), Eu(e);
				break;
			case 31:
				Cu(t, e, n), Eu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Su(e, t)));
				break;
			case 13:
				Cu(t, e, n), Eu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (fd = ze()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Su(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = $l, l = Y, u = eu;
				$l = c || o, eu = u || o, Y = l || s, Cu(t, e, n), Y = l, eu = u, $l = c, Eu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || $l || Y || (t = s || Y, n = $l, r = Y, $l = o || $l, Y = t, ju(e, 2), $l = n, Y = r), !o && eu || du(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Su(e, n))));
				break;
			case 19:
				Cu(t, e, n), Eu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Su(e, t)));
				break;
			case 30:
				a & 512 && (Y || r === null || xl(r, r.return)), a = Ut(), o = au, s = (n & 335544064) === n, c = e.memoizedProps, au = s && fi(c.default, c.update) !== "none", Cu(t, e, n), Eu(e), s && r !== null && Ht && (e.flags |= 4), au = o, Ht = a;
				break;
			case 21: break;
			case 7: a & 512 && (Y || r === null || xl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Cu(t, e, n), Eu(e);
		}
	}
	function Eu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (kl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (El(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Tl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ml(e, Al(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (sn(l, ""), n.flags &= -33), Ml(e, Al(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						jl(e, Al(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Du(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Du(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Ou(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) ku(t, e), t = t.sibling;
		else Ql(t, !1);
	}
	function ku(e, t) {
		var n = e.alternate;
		if (n === null) Wl(e, !1);
		else switch (e.tag) {
			case 3:
				if (su = iu = !1, Rl(), Ou(t, e), !iu && !ou) {
					if (e = Ll, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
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
					})), su = !0;
				}
				Ll = null;
				break;
			case 5:
				Ou(t, e);
				break;
			case 4:
				r = iu, iu = !1, Ou(t, e), iu && (ou = !0), iu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Ou(t, e) : Wl(e, !1));
				break;
			case 30:
				r = iu, i = Rl(), iu = !1, Ou(t, e), iu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = ui(a, o), o = ui(n.memoizedProps, o);
				var s = fi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, zl = 0, t = Zl(e, n, t, o, s, a, !0), zl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (jd(e, e.memoizedProps.onUpdate), Ll = i) : i !== null && (i.push.apply(i, Ll), Ll = i), iu = e.flags & 32 ? !0 : r;
				break;
			default: Ou(t, e);
		}
	}
	function Au(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) uu(e, t.alternate, t), t = t.sibling;
	}
	function ju(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					_l(4, n, n.return), ju(n, r);
					break;
				case 1:
					xl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && yl(n, n.return, i), ju(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					xl(n, n.return), n.tag !== 5 && n.tag !== 27 || wl(n), ju(n, r);
					break;
				case 6:
					wl(n);
					break;
				case 26:
					xl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Y || i.parentNode.removeChild(i), ju(n, r);
					break;
				case 22:
					n.memoizedState === null && ju(n, r);
					break;
				case 30:
					xl(n, n.return), ju(n, r);
					break;
				case 7: xl(n, n.return);
				default: ju(n, r);
			}
			e = e.sibling;
		}
	}
	function Mu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Mu(i, a, n), gl(4, a);
					break;
				case 1:
					if (Mu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) vo(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && vl(a), bl(a, a.return);
					break;
				case 27: n & 2 && Nl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Cl(a), Mu(i, a, n), s && r === null && o & 4 && Dl(a), bl(a, a.return);
					break;
				case 6:
					Cl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || $l || Km(bm(c.ownerDocument), a.type, c), Mu(i, a, n), s && r === null && o & 4 && Dl(a), bl(a, a.return);
					break;
				case 12:
					Mu(i, a, n);
					break;
				case 31:
					Mu(i, a, n), s && o & 4 && yu(i, a);
					break;
				case 13:
					Mu(i, a, n), s && o & 4 && bu(i, a);
					break;
				case 22:
					a.memoizedState === null && Mu(i, a, n), bl(a, a.return);
					break;
				case 30:
					Mu(i, a, n), bl(a, a.return);
					break;
				case 7: bl(a, a.return);
				default: Mu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Nu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Da(n));
	}
	function Pu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Da(e));
	}
	function Fu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Iu(e, t, n, r), t = t.sibling;
		else i && Xl(t);
	}
	function Iu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && Yl(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, t, n, r), a & 2048 && gl(9, t);
				break;
			case 1:
				Fu(e, t, n, r);
				break;
			case 3:
				Fu(e, t, n, r), i && su && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Da(a)));
				break;
			case 12:
				if (a & 2048) {
					Fu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Fu(e, t, n, r);
				break;
			case 31:
				Fu(e, t, n, r);
				break;
			case 13:
				Fu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Yl(t), o._visibility & 2 ? Fu(e, t, n, r) : (o._visibility |= 2, Lu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Yl(s), o._visibility & 2 ? Fu(e, t, n, r) : Ru(e, t)), a & 2048 && Nu(s, t);
				break;
			case 24:
				Fu(e, t, n, r), a & 2048 && Pu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Hl(a.child, !0), Hl(t.child, !0))), Fu(e, t, n, r);
				break;
			default: Fu(e, t, n, r);
		}
	}
	function Lu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Lu(a, o, s, c, i), gl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Lu(a, o, s, c, i)) : u._visibility & 2 ? Lu(a, o, s, c, i) : Ru(a, o), i && l & 2048 && Nu(o.alternate, o);
					break;
				case 24:
					Lu(a, o, s, c, i), i && l & 2048 && Pu(o.alternate, o);
					break;
				default: Lu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ru(n, r), i & 2048 && Nu(r.alternate, r);
					break;
				case 24:
					Ru(n, r), i & 2048 && Pu(r.alternate, r);
					break;
				default: Ru(n, r);
			}
			t = t.sibling;
		}
	}
	var zu = 8192;
	function Bu(e, t, n) {
		if (e.subtreeFlags & zu) for (e = e.child; e !== null;) Vu(e, t, n), e = e.sibling;
	}
	function Vu(e, t, n) {
		switch (e.tag) {
			case 26:
				Bu(e, t, n), e.flags & zu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, wu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Bu(e, t, n), e.flags & zu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = wu;
				wu = bm(e.stateNode.containerInfo), Bu(e, t, n), wu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = zu, zu = 16777216, Bu(e, t, n), zu = r) : Bu(e, t, n));
				break;
			case 30:
				if ((e.flags & zu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Fl === null && (Fl = /* @__PURE__ */ new Map()), Fl.set(r, i);
				}
				Bu(e, t, n);
				break;
			default: Bu(e, t, n);
		}
	}
	function Hu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Uu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ru = r, Ku(r, e);
			}
			Hu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Wu(e), e = e.sibling;
	}
	function Wu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Uu(e), e.flags & 2048 && _l(9, e, e.return);
				break;
			case 3:
				Uu(e);
				break;
			case 12:
				Uu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Gu(e)) : Uu(e);
				break;
			default: Uu(e);
		}
	}
	function Gu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ru = r, Ku(r, e);
			}
			Hu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					_l(8, t, t.return), Gu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Gu(t));
					break;
				default: Gu(t);
			}
			e = e.sibling;
		}
	}
	function Ku(e, t) {
		for (; ru !== null;) {
			var n = ru;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					_l(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Da(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, ru = r;
			else a: for (n = e; ru !== null;) {
				r = ru;
				var i = r.sibling, a = r.return;
				if (mu(r), r === n) {
					ru = null;
					break a;
				}
				if (i !== null) {
					i.return = a, ru = i;
					break a;
				}
				ru = a;
			}
		}
	}
	var qu = {
		getCacheForType: function(e) {
			var t = ya(Ta), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ya(Ta).controller.signal;
		}
	}, Ju = typeof WeakMap == "function" ? WeakMap : Map, Yu = 0, Xu = null, X = null, Z = 0, Zu = 0, Qu = null, $u = !1, ed = !1, td = !1, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = null, ud = null, dd = !1, fd = 0, pd = 0, md = Infinity, hd = null, gd = null, _d = 0, vd = null, yd = null, bd = 0, xd = 0, Sd = null, Cd = null, wd = null, Td = null, Ed = null, Dd = 0, Od = null;
	function kd() {
		return Yu & 2 && Z !== 0 ? Z & -Z : F.T === null ? gt() : Nf();
	}
	function Ad() {
		if (sd === 0) {
			if (!(Z & 536870912) || G) {
				var e = tt;
				tt <<= 1, !(tt & 3932160) && (tt = 262144), sd = e;
			} else sd = 536870912;
		}
		return e = To.current, e !== null && (e.flags |= 32), sd;
	}
	function jd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(ui(e.memoizedProps, n))), Td === null && (Td = []), Td.push(t.bind(null, r));
		}
	}
	function Md(e, t, n) {
		(e === Xu && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) && (zd(e, 0), Id(e, Z, sd, !1)), lt(e, n), Yu & 2 && e === Xu || (e === Xu && (!(Yu & 2) && (ad |= n), rd === 4 && Id(e, Z, sd, !1)), Tf(e));
	}
	function Nd(e, t, n) {
		if (Yu & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || it(e, t), a = r ? qd(e, t) : Gd(e, t, !0), o = r;
		do {
			if (a === 0) {
				ed && !r && Id(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Fd(n)) a = Gd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = ld;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (zd(c, s).flags |= 256), s = Gd(c, s, !1), s !== 2 && s !== 6) {
								if (td && !l) {
									c.errorRecoveryDisabledLanes |= o, ad |= o, a = 4;
									break a;
								}
								o = ud, ud = a, o !== null && (ud === null ? ud = o : ud.push.apply(ud, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					zd(e, 0), Id(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Id(r, t, sd, !$u);
							break a;
						case 2:
							ud = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = fd + 300 - ze(), 10 < a)) {
						if (Id(r, t, sd, !$u), rt(r, 0, !0) !== 0) break a;
						bd = t, r.timeoutHandle = gp(Pd.bind(null, r, n, ud, hd, dd, t, sd, ad, cd, $u, o, "Throttled", -0, 0), a);
						break a;
					}
					Pd(r, n, ud, hd, dd, t, sd, ad, cd, $u, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Tf(e);
	}
	function Pd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: mn
		}, Fl = null, Vu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? fd - ze() : (a & 4194048) === a ? pd - ze() : 0, m = eh(d, m), m !== null) ? (bd = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Id(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Fd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Pr(a(), i)) return !1;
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
	function Id(e, t, n, r) {
		t = at(e, t), t &= ~od, t &= ~ad, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ze(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && dt(e, n, t);
	}
	function Ld() {
		return Yu & 6 ? !0 : (Ef(0, !1), !1);
	}
	function Rd() {
		if (X !== null) {
			if (Zu === 0) var e = X.return;
			else e = X, da = ua = null, $o(e), $a = null, eo = 0, e = X;
			for (; e !== null;) hl(e.alternate, e), e = e.return;
			X = null;
		}
	}
	function zd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), bd = 0, Rd(), Xu = e, X = n = Oi(e.current, null), Z = t, Zu = 0, Qu = null, $u = !1, ed = it(e, t), td = !1, cd = sd = od = ad = id = rd = 0, ud = ld = null, dd = !1, nd = at(e, t), _i(), n;
	}
	function Bd(e, t) {
		K = null, F.H = lc, t === Ua || t === Ga ? (t = Za(), Zu = 3) : t === Wa ? (t = Za(), Zu = 4) : Zu = t === Ec ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Qu = t, X === null && (rd = 1, bc(e, Ii(t, e.current)));
	}
	function Vd() {
		var e = To.current;
		return e === null ? !0 : (Z & 4194048) === Z ? Eo === null : (Z & 62914560) === Z || Z & 536870912 ? e === Eo : !1;
	}
	function Hd() {
		var e = F.H;
		return F.H = lc, e === null ? lc : e;
	}
	function Ud() {
		var e = F.A;
		return F.A = qu, e;
	}
	function Wd() {
		rd = 4, $u || (Z & 4194048) !== Z && To.current !== null || (ed = !0), !(id & 134217727) && !(ad & 134217727) || Xu === null || Id(Xu, Z, sd, !1);
	}
	function Gd(e, t, n) {
		var r = Yu;
		Yu |= 2;
		var i = Hd(), a = Ud();
		(Xu !== e || Z !== t) && (hd = null, zd(e, t)), t = !1;
		var o = rd;
		a: do
			try {
				if (Zu !== 0 && X !== null) {
					var s = X, c = Qu;
					switch (Zu) {
						case 8:
							Rd(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							To.current === null && (t = !0);
							var l = Zu;
							if (Zu = 0, Qu = null, Zd(e, s, c, l), n && ed) {
								o = 0;
								break a;
							}
							break;
						default: l = Zu, Zu = 0, Qu = null, Zd(e, s, c, l);
					}
				}
				Kd(), o = rd;
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, da = ua = null, Yu = r, F.H = i, F.A = a, X === null && (Xu = null, Z = 0, _i()), o;
	}
	function Kd() {
		for (; X !== null;) Yd(X);
	}
	function qd(e, t) {
		var n = Yu;
		Yu |= 2;
		var r = Hd(), a = Ud();
		Xu !== e || Z !== t ? (hd = null, md = ze() + 500, zd(e, t)) : ed = it(e, t);
		a: do
			try {
				if (Zu !== 0 && X !== null) {
					t = X;
					var o = Qu;
					b: switch (Zu) {
						case 1:
							Zu = 0, Qu = null, Zd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (qa(o)) {
								Zu = 0, Qu = null, Xd(t);
								break;
							}
							t = function() {
								Zu !== 2 && Zu !== 9 || Xu !== e || (Zu = 7), Tf(e);
							}, o.then(t, t);
							break a;
						case 3:
							Zu = 7;
							break a;
						case 4:
							Zu = 5;
							break a;
						case 7:
							qa(o) ? (Zu = 0, Qu = null, Xd(t)) : (Zu = 0, Qu = null, Zd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (X.tag) {
								case 26: s = X.memoizedState;
								case 5:
								case 27:
									var c = X;
									if (s ? Ym(s) : c.stateNode.complete) {
										Zu = 0, Qu = null;
										var l = c.sibling;
										if (l !== null) X = l;
										else {
											var u = c.return;
											u === null ? X = null : (X = u, Qd(u));
										}
										break b;
									}
							}
							Zu = 0, Qu = null, Zd(e, t, o, 5);
							break;
						case 6:
							Zu = 0, Qu = null, Zd(e, t, o, 6);
							break;
						case 8:
							Rd(), rd = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Jd();
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return da = ua = null, F.H = r, F.A = a, Yu = n, X === null ? (Xu = null, Z = 0, _i(), rd) : 0;
	}
	function Jd() {
		for (; X !== null && !Le();) Yd(X);
	}
	function Yd(e) {
		var t = ol(e.alternate, e, nd);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : X = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Bc(n, t, t.pendingProps, t.type, void 0, Z);
				break;
			case 11:
				t = Bc(n, t, t.pendingProps, t.type.render, t.ref, Z);
				break;
			case 5:
				$o(t);
				var r = t;
				r === Zi && (G ? (ia(r), r.tag === 5 && r.stateNode != null && (Qi = r.stateNode)) : (ia(r), G = !0));
			default: hl(n, t), t = X = ki(t, nd), t = ol(n, t, nd);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : X = t;
	}
	function Zd(e, t, n, r) {
		da = ua = null, $o(t), $a = null, eo = 0;
		var i = t.return;
		try {
			if (Tc(e, i, t, n, Z)) {
				rd = 1, bc(e, Ii(n, e.current)), X = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw X = i, t;
			rd = 1, bc(e, Ii(n, e.current)), X = null;
			return;
		}
		t.flags & 32768 ? (G || r === 1 ? e = !0 : ed || Z & 536870912 ? e = !1 : ($u = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = To.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, $u);
				return;
			}
			e = t.return;
			var n = pl(t.alternate, t, nd);
			if (n !== null) {
				X = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				X = t;
				return;
			}
			X = t = e;
		} while (t !== null);
		rd === 0 && (rd = 5);
	}
	function $d(e, t) {
		do {
			var n = ml(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, X = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				X = e;
				return;
			}
			X = e = n;
		} while (e !== null);
		rd = 6, X = null;
	}
	function ef(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (_d !== 0);
		if (Yu & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === Xu && (X = Xu = null, Z = 0), yd = t, vd = e, bd = n, Sd = a, Cd = r, tf(e, t, n, s, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (xd = s, s |= gi, ut(e, n, s, r, i, a), Td = null, (n & 335544064) === n ? (Ed = Aa(e), r = 10262) : (Ed = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(Ue, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Pl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = F.T, F.T = null, i = I.p, I.p = 2, a = Yu, Yu |= 4;
			try {
				cu(e, t, n);
			} finally {
				Yu = a, I.p = i, F.T = r;
			}
		}
		_d = 1, Pl ? wd = Mp(o, e.containerInfo, Ed, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		if (_d !== 0) {
			var t = vd.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function rf() {
		_d === 3 && (_d = 0, ku(yd, vd), _d = 4);
	}
	function af() {
		if (_d === 1) {
			_d = 0;
			var e = vd, t = yd, n = bd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = F.T, F.T = null;
				var i = I.p;
				I.p = 2;
				var a = Yu;
				Yu |= 4;
				try {
					au = ou = !1, Tu(t, e, n), n = cp;
					var o = Br(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && zr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Vr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Rr(s, h), v = Rr(s, g);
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
					gh = !!sp, cp = sp = null;
				} finally {
					Yu = a, I.p = i, F.T = r;
				}
			}
			e.current = t, _d = 2;
		}
	}
	function of() {
		if (_d === 2) {
			_d = 0;
			var e = vd, t = yd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = F.T, F.T = null;
				var r = I.p;
				I.p = 2;
				var i = Yu;
				Yu |= 4;
				try {
					uu(e, t.alternate, t);
				} finally {
					Yu = i, I.p = r, F.T = n;
				}
			}
			_d = 3;
		}
	}
	function sf() {
		if (_d === 4 || _d === 3) {
			_d = 0;
			var e = wd;
			wd = null, Re();
			var t = vd, n = yd, r = bd, i = Cd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? _d = 5 : (_d = 0, yd = vd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (gd = null), ht(r), n = n.stateNode, Ye && typeof Ye.onCommitFiberRoot == "function") try {
				Ye.onCommitFiberRoot(Je, n, void 0, (n.current.flags & 128) == 128);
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
			if (i = Td, o = Ed, Ed = null, i !== null && (Td = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			bd & 3 && lf(), Tf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Od ? Dd++ : (Dd = 0, Od = t) : (Dd = 0, Od = null), Ef(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Da(t)));
	}
	function lf() {
		return wd !== null && (wd.skipTransition(), wd = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (_d !== 5) return !1;
		var e = vd, t = xd;
		xd = 0;
		var n = ht(bd), r = F.T, a = I.p;
		try {
			I.p = 32 > n ? 32 : n, F.T = null, n = Sd, Sd = null;
			var o = vd, s = bd;
			if (_d = 0, yd = vd = null, bd = 0, Yu & 6) throw Error(i(331));
			var c = Yu;
			if (Yu |= 4, Wu(o.current), Iu(o, o.current, s, n), Yu = c, Ef(0, !1), Ye && typeof Ye.onPostCommitFiberRoot == "function") try {
				Ye.onPostCommitFiberRoot(Je, o);
			} catch {}
			return !0;
		} finally {
			I.p = a, F.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = Ii(n, t), t = Sc(e.stateNode, t, 2), e = fo(e, t, 2), e !== null && (lt(e, 2), Tf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gd === null || !gd.has(r))) {
					e = Ii(n, e), n = Cc(2), r = fo(t, n, 2), r !== null && (wc(n, r, t, e), lt(r, 2), Tf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ju();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (td = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Xu === e && (Z & n) === n && (rd === 4 || rd === 3 && (Z & 62914560) === Z && 300 > ze() - fd ? Yu & 2 ? od |= n : zd(e, 0) : od |= n, cd === Z && (cd = 0)), Tf(e);
	}
	function hf(e, t) {
		t === 0 && (t = st()), e = xi(e, t), e !== null && (lt(e, t), Tf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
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
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return Fe(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, Cf = !1, wf = 0;
	function Tf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, Mf());
	}
	function Ef(e, t) {
		if (!Cf && Sf) {
			Cf = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ze(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, jf(r, a));
						} else a = Z, a = rt(r, r === Xu ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || it(r, a) || (n = !0, jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Cf = !1;
		}
	}
	function Df() {
		Of();
	}
	function Of() {
		Sf = xf = !1;
		var e = 0;
		wf !== 0 && hp() && (e = wf);
		for (var t = ze(), n = null, r = yf; r !== null;) {
			var i = r.next, a = kf(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		_d !== 0 && _d !== 5 || Ef(e, !1), wf !== 0 && (wf = 0);
	}
	function kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ze(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ot(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Xu, n = Z, n = rt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ie(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || it(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ie(r), ht(n)) {
				case 2:
				case 8:
					n = He;
					break;
				case 32:
					n = Ue;
					break;
				case 268435456:
					n = Ge;
					break;
				default: n = Ue;
			}
			return r = Af.bind(null, e), n = Fe(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ie(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Af(e, t) {
		if (_d !== 0 && _d !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = Z;
		return r = rt(e, e === Xu ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Nd(e, r, t), kf(e, ze()), e.callbackNode != null && e.callbackNode === n ? Af.bind(null, e) : null);
	}
	function jf(e, t) {
		if (lf()) return null;
		Nd(e, t, !0);
	}
	function Mf() {
		bp(function() {
			Yu & 6 ? Fe(Ve, Df) : Of();
		});
	}
	function Nf() {
		if (wf === 0) {
			var e = Na;
			e === 0 && (e = et, et <<= 1, !(et & 261888) && (et = 256)), wf = e;
		}
		return wf;
	}
	function Pf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : pn(e);
	}
	function Ff(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Pf((i[bt] || null).action), o = r.submitter;
			o && (t = (t = o[bt] || null) ? Pf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Mn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (wf !== 0) {
								var e = new FormData(i, o);
								Ys(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), Ys(n, {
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
	for (var If = 0; If < si.length; If++) {
		var Lf = si[If];
		ci(Lf.toLowerCase(), "on" + (Lf[0].toUpperCase() + Lf.slice(1)));
	}
	ci($r, "onAnimationEnd"), ci(ei, "onAnimationIteration"), ci(ti, "onAnimationStart"), ci("dblclick", "onDoubleClick"), ci("focusin", "onFocus"), ci("focusout", "onBlur"), ci(ni, "onTransitionRun"), ci(ri, "onTransitionStart"), ci(ii, "onTransitionCancel"), ci(ai, "onTransitionEnd"), Lt("onMouseEnter", ["mouseout", "mouseover"]), Lt("onMouseLeave", ["mouseout", "mouseover"]), Lt("onPointerEnter", ["pointerout", "pointerover"]), Lt("onPointerLeave", ["pointerout", "pointerover"]), It("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), It("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), It("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), It("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), It("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), It("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Rf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), zf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rf));
	function Bf(e, t) {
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
						pi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						pi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[St];
		n === void 0 && (n = t[St] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = "_reactListening" + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, Pt.forEach(function(t) {
				t !== "selectionchange" && (zf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf("selectionchange", !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !U || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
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
					if (s = Ot(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		xn(function() {
			var r = a, i = gn(n), s = [];
			a: {
				var c = oi.get(e);
				if (c !== void 0) {
					var l = Mn, u = e;
					switch (e) {
						case "keypress": if (Dn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Xn;
							break;
						case "focusin":
							u = "focus", l = Vn;
							break;
						case "focusout":
							u = "blur", l = Vn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Vn;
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
							l = zn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Bn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = $n;
							break;
						case $r:
						case ei:
						case ti:
							l = Hn;
							break;
						case ai:
							l = er;
							break;
						case "scroll":
						case "scrollend":
							l = Pn;
							break;
						case "wheel":
							l = tr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Un;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Zn;
							break;
						case "submit":
							l = Qn;
							break;
						case "toggle":
						case "beforetoggle": l = nr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Sn(m, p), g != null && d.push(Kf(m, g, h))), f) break;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== hn && (u = n.relatedTarget || n.fromElement) && (Ot(u) || u[xt])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ot(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = zn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Zn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : At(c), h = l == null ? u : At(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ot(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? C(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? At(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Sr;
					else if (gr(c)) {
						if (Cr) _ = Mr;
						else {
							_ = Ar;
							var v = kr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && dn(r.elementType) && (_ = Sr) : _ = jr;
					if (_ &&= _(e, r)) {
						_r(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? At(r) : window, e) {
					case "focusin":
						(gr(v) || v.contentEditable === "true") && (Ur = v, Wr = r, Gr = null);
						break;
					case "focusout":
						Gr = Wr = Ur = null;
						break;
					case "mousedown":
						Kr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Kr = !1, qr(s, n, i);
						break;
					case "selectionchange": if (Hr) break;
					case "keydown":
					case "keyup": qr(s, n, i);
				}
				var y;
				if (ir) b: {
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
				else fr ? ur(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (sr && n.locale !== "ko" && (fr || b !== "onCompositionStart" ? b === "onCompositionEnd" && fr && (y = En()) : (Cn = i, wn = "value" in Cn ? Cn.value : Cn.textContent, fr = !0)), v = qf(r, b), 0 < v.length && (b = new Wn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = dr(n), y !== null && (b.data = y)))), (y = or ? pr(e, n) : mr(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new Wn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Ff(s, e, r, n, i);
			}
			Bf(s, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Sn(e, n), i != null && r.unshift(Kf(e, i, a)), i = Sn(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Sn(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = Sn(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Xf, "\n").replace(Zf, "");
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || sn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && sn(e, "" + r);
				else return;
				break;
			case "className":
				Gt(e, "class", r);
				break;
			case "tabIndex":
				Gt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Gt(e, n, r);
				break;
			case "style":
				un(e, r, o);
				return;
			case "data": if (t !== "object") {
				Gt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = pn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ep(e, t, "name", a.name, a, null), ep(e, t, "formEncType", a.formEncType, a, null), ep(e, t, "formMethod", a.formMethod, a, null), ep(e, t, "formTarget", a.formTarget, a, null)) : (ep(e, t, "encType", a.encType, a, null), ep(e, t, "method", a.method, a, null), ep(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = pn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = mn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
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
				n = pn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), Wt(e, "popover", r);
				break;
			case "xlinkActuate":
				Kt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Kt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Kt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Kt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Kt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Kt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Kt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Kt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Kt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Wt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = fn.get(n) || n, Wt(e, n, r);
			else return;
		}
		Ht = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				un(e, r, o);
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
				if (typeof r == "string") sn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") sn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = mn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!Ft.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[bt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					Ht = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Wt(e, n, r);
				}
				return;
		}
		Ht = !0;
	}
	function np(e, t, n) {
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
				Q("error", e), Q("load", e);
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
						default: ep(e, t, o, s, n, null);
					}
				}
				a && ep(e, t, "srcSet", n.srcSet, n, null), r && ep(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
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
						default: ep(e, t, r, d, n, null);
					}
				}
				tn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ep(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && rn(e, !!r, n, !0) : rn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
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
					default: ep(e, t, s, c, n, null);
				}
				on(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: ep(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Rf.length; r++) Q(Rf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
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
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (dn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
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
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (Ht = !0), o = m;
							break;
						case "name":
							m !== f && (Ht = !0), a = m;
							break;
						case "checked":
							m !== f && (Ht = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (Ht = !0), d = m;
							break;
						case "value":
							m !== f && (Ht = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (Ht = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				en(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ep(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (Ht = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (Ht = !0), c = o;
						break;
					case "multiple": o !== l && (Ht = !0), s = o;
					default: o !== l && ep(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? rn(e, !!n, n ? [] : "", !1) : rn(e, !!n, t, !0)) : rn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: ep(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (Ht = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (Ht = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ep(e, t, s, a, r, o);
				}
				an(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: ep(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (Ht = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: ep(e, t, l, p, r, m);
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (dn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
	}
	function ap(e) {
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
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[yt] = r, n[bt] = t, np(n, e, t), Mt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Tt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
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
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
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
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = _(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = _(e), e = lp(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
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
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Ot(i);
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
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = _(r), Zp(e, n);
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
			a.tag === 6 ? (a = _(a), Zp(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = _(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Dt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Tt]) switch (t) {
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
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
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
	function lm(e) {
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
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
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
	function pm(e, t) {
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
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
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
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === mn && (e.onclick = null), Dt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Dt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = I.d;
	I.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = Ld();
		return e || t;
	}
	function Cm(e) {
		var t = kt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Zs(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = $t(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), Mt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + $t(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + $t(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + $t(n.imageSizes) + "\"]")) : i += "[href=\"" + $t(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = w({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[Et] = !0, o.onload = o.onerror = function() {
					Nt(o);
				}), Mt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + $t(r) + "\"][href=\"" + $t(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = w({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), Mt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = jt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = w({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					Mt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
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
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = jt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = w({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Mt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = jt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = w({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Mt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = Se.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = jt(a).hoistableStyles, r = t.get(n), r || (r = {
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
					e = Pm(n.href);
					var o = jt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = jt(a).hoistableScripts, r = t.get(n), r || (r = {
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
	function Pm(e) {
		return "href=\"" + $t(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return w({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Et]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Et] = !0, t.onload = t.onerror = Nt.bind(null, t), np(t, "link", n), Mt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + $t(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + $t(n.href) + "\"]");
				if (r) return t.instance = r, Mt(r), r;
				var a = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Mt(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Mt(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), Mt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, Mt(a), a) : (r = n, (a = vm.get(o)) && (r = w({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Mt(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Tt] || a[yt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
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
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Mt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), Mt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: M,
		Provider: null,
		Consumer: null,
		_currentValue: me,
		_currentValue2: me,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ct(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ct(0), this.hiddenUpdates = ct(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ei(3, null, null, t), e.current = a, a.stateNode = e, t = Ea(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, co(a), e;
	}
	function uh(e) {
		return e ? (e = wi, e) : wi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = uo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = fo(e, r, t), n !== null && (Md(n, e, t), po(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = xi(e, 67108864);
			t !== null && Md(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = kd();
			t = mt(t);
			var n = xi(e, t);
			n !== null && Md(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 2, yh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 8, yh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = kt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = z(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ze(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Tf(a), !(Yu & 6) && (md = ze() + 500, Ef(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = xi(a, 2), s !== null && Md(s, a, 2), Ld(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = gn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Ot(e), e !== null) {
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
		return xh = e, null;
	}
	function Ch(e) {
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
			case "message": switch (Be()) {
				case Ve: return 2;
				case He: return 8;
				case Ue:
				case We: return 32;
				case Ge: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = kt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Ot(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, _t(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, _t(e.priority, function() {
							hh(n);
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
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				hn = r, n.target.dispatchEvent(r), hn = null;
			} else return t = kt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = kt(n);
				a !== null && (e.splice(t, 3), t -= 3, Ys(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[bt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[bt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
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
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		dh(n, kd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Ld(), t[xt] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = gt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	I.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: F,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Je = Jh.inject(qh), Ye = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = _c, s = vc, c = yc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[xt] = t.current, Uf(e), new Wh(t);
	};
})), Pv = (/* @__PURE__ */ d(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = Nv();
})))();
xn();
var Fv = "grid-template-columns", Iv = "grid-template-rows", Lv = [
	"stretch",
	"flex-start",
	"center",
	"flex-end",
	"baseline"
], Rv = [
	"flex-start",
	"center",
	"flex-end",
	"space-between",
	"space-around",
	"space-evenly"
], zv = [
	"stretch",
	"start",
	"center",
	"end"
], Bv = (e) => /* @__PURE__ */ (0, q.jsx)(Uv, { ...e }, e.value), Vv = {
	"arrow-left-and-right": ge,
	"arrow-left-arrow-right": _e,
	"arrow-up-and-down": ye,
	"line-3-horizontal": Se,
	"rectangle-split-3x1": we,
	ruler: Te
}, Hv = (e) => {
	let t = Vv[e];
	return /* @__PURE__ */ (0, q.jsx)(t, {});
};
function Uv({ label: e, icon: t, value: n, placeholder: r, onCommit: i }) {
	let [a, o] = (0, I.useState)(n), [s, c] = (0, I.useState)(!1), l = () => a !== n && c(i(a) === !1);
	return /* @__PURE__ */ (0, q.jsx)(Dg, {
		variant: "filled",
		size: "small",
		className: "min-w-0 flex-1",
		"aria-label": e,
		start: Hv(t),
		placeholder: r,
		value: a,
		isInvalid: s,
		onChange: o,
		onBlur: l,
		onKeyDown: (e) => e.key === "Enter" && l()
	});
}
function Wv({ label: e, options: t, value: n, onChange: r }) {
	return /* @__PURE__ */ (0, q.jsx)(kv, {
		"aria-label": e,
		size: "small",
		width: "fill",
		selectionMode: "single",
		disallowEmptySelection: !0,
		selectedKeys: [n],
		onSelectionChange: (e) => r([...e][0]),
		children: t.map(([e, t]) => /* @__PURE__ */ (0, q.jsx)(Av, {
			id: e,
			children: t
		}, e))
	});
}
function Gv({ label: e, icon: t, options: n, value: r, onChange: i }) {
	let a = n.map((e) => ({
		id: e,
		name: e.replace("flex-", "").replace("-", " ")
	}));
	return /* @__PURE__ */ (0, q.jsx)(T_, {
		variant: "filled",
		size: "small",
		className: "min-w-0 flex-1",
		"aria-label": e,
		start: Hv(t),
		items: a,
		value: r,
		onChange: (e) => e !== null && i(String(e)),
		children: (e) => /* @__PURE__ */ (0, q.jsx)(tm, { children: e.name })
	});
}
var Kv = ({ children: e }) => /* @__PURE__ */ (0, q.jsx)("div", {
	className: "flex gap-1.5",
	children: e
}), qv = ({ children: e }) => /* @__PURE__ */ (0, q.jsx)("div", {
	className: "flex flex-col gap-2 px-1 pt-1",
	children: e
});
function Jv({ api: e, element: t }) {
	let n = getComputedStyle(t), r = e.written(t, "display").endsWith("grid-lanes"), i = r || /grid(-lanes)?$/.test(n.display) ? "grid" : n.display.endsWith("flex") ? "flex" : "block", a = t !== document.body && /grid(-lanes)?$/.test(getComputedStyle(t.parentElement).display), o = i === "grid" && e.geometry(t), s = t !== document.body && e.holdsText(t), c = n.flexDirection.startsWith("row"), l = /* @__PURE__ */ (0, q.jsx)(Bv, {
		label: "Gap",
		icon: "arrow-left-arrow-right",
		placeholder: "Gap",
		value: e.gapOf(t),
		onCommit: (n) => e.setGap(t, n)
	}), u = (n) => e.written(t, n).startsWith("subgrid"), d = (n) => e.written(t, n) === "none" ? "" : e.written(t, n), f = e.state.touch && t.children.length > 0;
	return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
		/* @__PURE__ */ (0, q.jsx)(Wv, {
			label: "Layout",
			options: [
				["block", "Block"],
				["grid", "Grid"],
				["flex", "Flex"]
			],
			value: i,
			onChange: (n) => e.setLayout(t, n)
		}),
		i === "grid" && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [!u(Fv) && /* @__PURE__ */ (0, q.jsxs)(Kv, { children: [/* @__PURE__ */ (0, q.jsx)(Cg, {
			variant: "filled",
			size: "small",
			className: "w-24 shrink-0",
			start: Hv("rectangle-split-3x1"),
			"aria-label": "How many columns",
			minValue: 1,
			formatOptions: { maximumFractionDigits: 0 },
			value: o.columns.tracks.length,
			onChange: (n) => !Number.isNaN(n) && e.setCount(t, Fv, n)
		}), /* @__PURE__ */ (0, q.jsx)(Bv, {
			label: "Column sizes",
			icon: "ruler",
			placeholder: "Columns",
			value: d(Fv),
			onCommit: (n) => e.setValue(t, Fv, n)
		})] }), /* @__PURE__ */ (0, q.jsxs)(Kv, { children: [!u(Iv) && !r && /* @__PURE__ */ (0, q.jsx)(Bv, {
			label: "Row sizes",
			icon: "line-3-horizontal",
			placeholder: "Rows, auto",
			value: d(Iv),
			onCommit: (n) => e.setValue(t, Iv, n)
		}), l] })] }),
		i === "flex" && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
			/* @__PURE__ */ (0, q.jsx)(Wv, {
				label: "Direction",
				options: [["row", "Row"], ["column", "Column"]],
				value: n.flexDirection.split("-")[0],
				onChange: (n) => e.assign(t, "flex-direction", n)
			}),
			/* @__PURE__ */ (0, q.jsxs)(Kv, { children: [/* @__PURE__ */ (0, q.jsx)(Gv, {
				label: "Align",
				icon: c ? "arrow-up-and-down" : "arrow-left-and-right",
				options: Lv,
				value: n.alignItems === "normal" ? "stretch" : n.alignItems,
				onChange: (n) => e.assign(t, "align-items", n)
			}), /* @__PURE__ */ (0, q.jsx)(Gv, {
				label: "Justify",
				icon: c ? "arrow-left-and-right" : "arrow-up-and-down",
				options: Rv,
				value: n.justifyContent === "normal" ? "flex-start" : n.justifyContent,
				onChange: (n) => e.assign(t, "justify-content", n)
			})] }),
			/* @__PURE__ */ (0, q.jsx)(Kv, { children: l })
		] }),
		a && /* @__PURE__ */ (0, q.jsxs)(Kv, { children: [/* @__PURE__ */ (0, q.jsx)(Gv, {
			label: "Across its columns",
			icon: "arrow-left-and-right",
			options: zv,
			value: zv.includes(n.justifySelf) ? n.justifySelf : "stretch",
			onChange: (n) => e.assign(t, "justify-self", n)
		}), /* @__PURE__ */ (0, q.jsx)(Gv, {
			label: "Down its rows",
			icon: "arrow-up-and-down",
			options: zv,
			value: zv.includes(n.alignSelf) ? n.alignSelf : "stretch",
			onChange: (n) => e.assign(t, "align-self", n)
		})] }),
		(s || f || i === "flex" || i === "grid") && /* @__PURE__ */ (0, q.jsxs)(qv, { children: [
			i === "flex" && /* @__PURE__ */ (0, q.jsx)(gv, {
				isSelected: n.flexWrap === "wrap",
				onChange: (n) => e.assign(t, "flex-wrap", n ? "wrap" : "nowrap"),
				children: "Wrap"
			}),
			i === "grid" && /* @__PURE__ */ (0, q.jsx)(gv, {
				isSelected: r,
				onChange: (n) => e.setLanes(t, n),
				children: "Masonry"
			}),
			i === "grid" && a && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(gv, {
				isSelected: u(Fv),
				onChange: (n) => e.setSubgrid(t, Fv, n),
				children: "Subgrid columns"
			}), !r && /* @__PURE__ */ (0, q.jsx)(gv, {
				isSelected: u(Iv),
				onChange: (n) => e.setSubgrid(t, Iv, n),
				children: "Subgrid rows"
			})] }),
			f && /* @__PURE__ */ (0, q.jsx)(gv, {
				isSelected: e.state.spacing,
				onChange: (t) => e.setSpacing(t),
				children: "Padding and gaps"
			}),
			s && /* @__PURE__ */ (0, q.jsx)(gv, {
				isSelected: e.fitted(t),
				onChange: (n) => e.setFit(t, n),
				children: "Fill width"
			})
		] })
	] });
}
function Yv({ api: e }) {
	let { selected: t, touch: n, several: r, paused: i, from: a, copied: o } = e.state, s = t.at(-1), c = e.isMac ? "⌘" : "Ctrl ", l = e.count(), u = e.message(), d = [];
	for (let e = s?.parentElement; e && e !== document.documentElement; e = e.parentElement) d.unshift(e);
	let f = Object.entries(e.breakpoints()).filter(([, e]) => e <= innerWidth).map(([e, t]) => ({
		id: e,
		name: e === "base" ? "Every width" : `From ${e}, ${t}px`
	})), p = s && s !== document.body && e.geometry(s.parentElement), m = (e) => n ? null : /* @__PURE__ */ (0, q.jsx)(ev, { children: e });
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: "relative flex max-h-full w-72 flex-col [--text-body:0.6875rem] [--text-control:0.6875rem] [--text-label:0.6875rem] [--button-small-text:0.6875rem] rounded-xl bg-overlay text-control text-ink shadow-overlay [--bleed:var(--overlay-bleed)]",
		children: [
			/* @__PURE__ */ (0, q.jsxs)("header", {
				className: "flex cursor-grab touch-none items-center gap-1 p-2 active:cursor-grabbing",
				children: [
					/* @__PURE__ */ (0, q.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center overflow-hidden pl-1",
						children: [
							!s && /* @__PURE__ */ (0, q.jsx)("span", {
								className: "px-1 font-medium",
								children: "Compose"
							}),
							!n && d.slice(-1).map((t, n) => /* @__PURE__ */ (0, q.jsxs)("span", {
								className: "flex min-w-0 shrink-[4] items-center text-muted",
								children: [/* @__PURE__ */ (0, q.jsx)(ss, {
									variant: "ghost",
									size: "small",
									className: "min-w-0 shrink! overflow-hidden [--button-ghost-text:var(--color-muted)] [&>span]:min-w-0 [&>span]:max-w-full",
									onPress: () => e.select([t]),
									children: /* @__PURE__ */ (0, q.jsx)("span", {
										className: "truncate",
										children: e.label(t)
									})
								}), "›"]
							}, n)),
							s && /* @__PURE__ */ (0, q.jsx)("span", {
								className: "min-w-0 truncate px-2 font-medium",
								children: e.label(s)
							})
						]
					}),
					/* @__PURE__ */ (0, q.jsxs)(W_, { children: [/* @__PURE__ */ (0, q.jsx)(ss, {
						variant: "ghost",
						size: "small",
						"aria-label": i ? "Back to composing" : "Use the page",
						onPress: () => e.setPaused(!i),
						children: i ? /* @__PURE__ */ (0, q.jsx)(Ce, {}) : /* @__PURE__ */ (0, q.jsx)(be, {})
					}), /* @__PURE__ */ (0, q.jsx)(nv, { children: i ? "Back to composing" : "Use the page" })] }),
					s && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsxs)(W_, { children: [/* @__PURE__ */ (0, q.jsx)(ss, {
						variant: "ghost",
						size: "small",
						"aria-label": "Select its parent",
						isDisabled: !e.parentOf(s),
						onPress: () => e.select([e.parentOf(s)]),
						children: /* @__PURE__ */ (0, q.jsx)(ve, {})
					}), /* @__PURE__ */ (0, q.jsxs)(nv, { children: ["Parent ", m("⇧↵")] })] }), /* @__PURE__ */ (0, q.jsxs)(W_, { children: [/* @__PURE__ */ (0, q.jsx)(ss, {
						variant: "ghost",
						size: "small",
						"aria-label": "Select its first child",
						isDisabled: !e.childOf(s),
						onPress: () => e.select([e.childOf(s)]),
						children: /* @__PURE__ */ (0, q.jsx)(he, {})
					}), /* @__PURE__ */ (0, q.jsxs)(nv, { children: ["First child ", m("↵")] })] })] }),
					/* @__PURE__ */ (0, q.jsxs)(vp, { children: [/* @__PURE__ */ (0, q.jsx)(ss, {
						variant: "ghost",
						size: "small",
						"aria-label": "More",
						children: /* @__PURE__ */ (0, q.jsx)(xe, {})
					}), /* @__PURE__ */ (0, q.jsxs)(am, { children: [
						/* @__PURE__ */ (0, q.jsxs)(sm, {
							onAction: e.group,
							children: ["Group ", m(`${c}G`)]
						}),
						/* @__PURE__ */ (0, q.jsxs)(sm, {
							onAction: e.ungroup,
							children: ["Ungroup ", m(`⇧${c}G`)]
						}),
						/* @__PURE__ */ (0, q.jsx)(sm, {
							onAction: e.explode,
							children: "Explode"
						}),
						/* @__PURE__ */ (0, q.jsxs)(sm, {
							onAction: e.duplicate,
							children: ["Duplicate ", m(`${c}D`)]
						}),
						p && /* @__PURE__ */ (0, q.jsx)(sm, {
							onAction: () => e.clearPlace(s),
							children: "Let the grid place it"
						}),
						n && /* @__PURE__ */ (0, q.jsx)(sm, {
							onAction: e.draw,
							children: "Draw a box"
						}),
						n && /* @__PURE__ */ (0, q.jsx)(sm, {
							onAction: () => e.setSeveral(!r),
							children: r ? "Select one at a time" : "Select several"
						}),
						/* @__PURE__ */ (0, q.jsx)(cm, {}),
						/* @__PURE__ */ (0, q.jsxs)(sm, {
							onAction: e.undo,
							children: ["Undo ", m(`${c}Z`)]
						}),
						/* @__PURE__ */ (0, q.jsxs)(sm, {
							onAction: e.redo,
							children: ["Redo ", m(`⇧${c}Z`)]
						}),
						/* @__PURE__ */ (0, q.jsx)(sm, {
							onAction: e.reset,
							children: "Reset every change"
						}),
						/* @__PURE__ */ (0, q.jsx)(cm, {}),
						/* @__PURE__ */ (0, q.jsxs)(sm, {
							variant: "danger",
							onAction: e.remove,
							children: ["Delete ", m("⌫")]
						})
					] })] }),
					/* @__PURE__ */ (0, q.jsxs)(W_, { children: [/* @__PURE__ */ (0, q.jsx)(ss, {
						variant: "ghost",
						size: "small",
						"aria-label": "Close",
						onPress: () => e.toggle(!1),
						children: /* @__PURE__ */ (0, q.jsx)(Ee, {})
					}), /* @__PURE__ */ (0, q.jsx)(nv, { children: "Close" })] })
				]
			}),
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex min-h-0 flex-col gap-3 overflow-y-auto px-3 pb-3",
				children: [
					!s && /* @__PURE__ */ (0, q.jsx)("p", {
						className: "text-body text-muted",
						children: n ? "Tap an element to select it." : `Click an element to select it, ${c.trim()}-click to add more, or shift-drag around several.`
					}),
					t.length > 1 && /* @__PURE__ */ (0, q.jsx)("p", {
						className: "text-body text-muted",
						children: `${t.length} selected. ${n ? "Group them from the menu." : `${c}G groups them.`}`
					}),
					t.length === 1 && /* @__PURE__ */ (0, q.jsx)(Jv, {
						api: e,
						element: s
					})
				]
			}),
			/* @__PURE__ */ (0, q.jsxs)("footer", {
				className: "flex shrink-0 items-center gap-2 border-t border-bleed/8 p-2",
				children: [f.length > 1 && /* @__PURE__ */ (0, q.jsx)(T_, {
					variant: "filled",
					size: "small",
					className: "min-w-0 flex-1",
					"aria-label": "The width changes apply from",
					items: f,
					value: f.some(({ id: e }) => e === a) ? a : "base",
					onChange: (t) => t !== null && e.setFrom(String(t)),
					children: (e) => /* @__PURE__ */ (0, q.jsx)(tm, { children: e.name })
				}), /* @__PURE__ */ (0, q.jsx)(ss, {
					variant: l ? "primary" : "secondary",
					size: "small",
					className: `${f.length > 1 ? "w-32 shrink-0" : "flex-1"} tabular-nums`,
					onPress: e.copy,
					children: o ? "Copied" : l ? `Copy ${l} ${l === 1 ? "change" : "changes"}` : "Copy changes"
				})]
			}),
			u && /* @__PURE__ */ (0, q.jsx)("output", {
				className: `absolute right-0 rounded-lg bg-inverse px-3 py-1.5 text-label text-paper shadow-floating ${e.messageAbove() ? "bottom-full mb-2" : "top-full mt-2"}`,
				children: u
			})
		]
	});
}
function Xv({ panel: e, opener: t, floats: n }) {
	let r = [(0, Pv.createRoot)(e), (0, Pv.createRoot)(t)];
	return (e) => {
		r[0].render(/* @__PURE__ */ (0, q.jsx)(cd, {
			getContainer: () => n,
			children: /* @__PURE__ */ (0, q.jsx)(Yv, { api: e })
		})), r[1].render(/* @__PURE__ */ (0, q.jsx)(ss, {
			variant: "secondary",
			shape: "full",
			onPress: () => e.toggle(!0),
			children: "Compose"
		}));
	};
}
// src/styles.js
var Zv = "\n@layer reset {\n  :host { all: initial; }\n}\n:host {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483646;\n  pointer-events: none;\n  color-scheme: light dark;\n  --select: oklch(0.55 0.2 255);\n  --grid: oklch(0.62 0.22 350);\n  --space: oklch(0.6 0.14 165);\n  font-family: var(--font-sans);\n  color: var(--color-ink);\n}\n[hidden] { display: none !important; }\n\n.layer > * { position: fixed; pointer-events: none; }\n.hover { border: 1px solid var(--select); opacity: 0.6; }\n.selected { border: 1.5px solid var(--select); }\n.strip { background: color-mix(in oklab, var(--grid) 5%, transparent); box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 55%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 55%, transparent); }\n.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 55%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 55%, transparent); }\n.quiet.strip { background: none; box-shadow: inset 1px 0 color-mix(in oklab, var(--grid) 30%, transparent), inset -1px 0 color-mix(in oklab, var(--grid) 30%, transparent); }\n.quiet.rule { box-shadow: inset 0 1px color-mix(in oklab, var(--grid) 30%, transparent), inset 0 -1px color-mix(in oklab, var(--grid) 30%, transparent); }\n.badge {\n  pointer-events: auto;\n  translate: -50% -50%;\n  min-width: 16px;\n  padding: 0 4px;\n  border-radius: 4px;\n  background: var(--grid);\n  color: white;\n  font: 500 10px/16px ui-monospace, Menlo, monospace;\n  text-align: center;\n  white-space: nowrap;\n  cursor: text;\n  user-select: none;\n}\n.handle {\n  pointer-events: auto;\n  translate: -50% -50%;\n  width: 9px;\n  height: 9px;\n  border: 1.5px solid var(--select);\n  border-radius: 2px;\n  background: white;\n}\n.drop { background: var(--select); border-radius: 1px; }\n.marquee { border: 1px dashed var(--select); background: color-mix(in oklab, var(--select) 6%, transparent); }\n.landing { border: 1.5px dashed var(--select); border-radius: 3px; background: color-mix(in oklab, var(--select) 8%, transparent); }\n.badge.add { cursor: pointer; background: var(--color-raised); color: var(--color-ink); box-shadow: var(--shadow-raised); }\n.badge[data-axis='columns'] { cursor: ew-resize; }\n.grip {\n  pointer-events: auto;\n  translate: -50% -50%;\n  width: 12px;\n  height: 24px;\n  padding: 4px;\n  border-radius: 6px;\n  background: var(--space) content-box;\n  cursor: ew-resize;\n  touch-action: none;\n  opacity: 0.75;\n}\n.grip.wide { width: 24px; height: 12px; cursor: ns-resize; }\n.grip:hover { opacity: 1; }\n.band { background: color-mix(in oklab, var(--space) 22%, transparent); }\n.note { padding: 0 6px; border-radius: 4px; background: var(--space); color: white; font: 500 11px/18px ui-monospace, Menlo, monospace; }\n.tag {\n  translate: 0 -100%;\n  padding: 0 5px;\n  border-radius: 4px 4px 0 0;\n  background: var(--select);\n  color: white;\n  font: 500 10px/16px ui-monospace, Menlo, monospace;\n  white-space: nowrap;\n}\n\n.naming {\n  position: fixed;\n  translate: -50% -50%;\n  width: 120px;\n  padding: 4px 8px;\n  border-radius: var(--radius-lg);\n  background: var(--color-raised);\n  box-shadow: var(--shadow-raised);\n  font: 12px/20px var(--font-mono);\n  color: var(--color-ink);\n  pointer-events: auto;\n}\n\n.panel, .launcher, .floats > * { pointer-events: auto; }\n.panel, .launcher { position: fixed; }\n/* From the top, so the panel grows downwards as rows come and go and what's in it stays where it was */\n.panel { top: max(16px, env(safe-area-inset-top)); right: max(16px, env(safe-area-inset-right)); display: flex; max-height: calc(100dvh - 32px); user-select: none; }\n/* In a corner at the foot, from the bottom instead, so it grows upwards and stays in its corner */\n.panel[data-corner^='bottom'] { top: auto; bottom: max(16px, env(safe-area-inset-bottom)); }\n.panel[data-corner$='left'] { right: auto; left: max(16px, env(safe-area-inset-left)); }\n.launcher { left: 16px; bottom: 16px; }\n.handle, .badge, .grip { touch-action: none; }\n/* On a touch screen each takes a finger: 44px to press, whatever its size to look at */\n@media (pointer: coarse) {\n  .handle { width: 18px; height: 18px; border-radius: 5px; }\n  .badge { min-width: 22px; padding: 0 6px; font-size: 12px; line-height: 22px; border-radius: 6px; }\n  .badge.still { pointer-events: none; min-width: 16px; padding: 0 4px; font-size: 10px; line-height: 16px; border-radius: 4px; opacity: 0.6; }\n  .badge.still::after { content: none; }\n  .handle::after, .grip::after, .badge::after { content: ''; position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; translate: -50% -50%; }\n}\n", Qv = "grid-template-columns", $v = "grid-template-rows", ey = "minmax(0, 1fr)", ty = /^(img|svg|video|canvas|picture|iframe|input|button|select|textarea|object|embed)$/, $ = (e) => parseFloat(e) || 0, ny = "parchment-compose-corner", ry = (e, t, n) => Math.min(Math.max(e, t), n), iy = (e) => JSON.stringify(e.map(([, , e]) => [...e])), ay = (e) => /^-?\d+$/.test(e), oy = (e) => [...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()), sy = (e) => [...e.childNodes].some((e) => e.nodeType === 3 && e.data.trim()), cy = (e) => e.clientWidth - $(getComputedStyle(e).paddingLeft) - $(getComputedStyle(e).paddingRight), ly = (e) => ({
	x: e.left + e.width / 2,
	y: e.top + e.height / 2
}), uy = (e) => /^(?:minmax\(0(?:px)?,\s*)?(\d*\.?\d+)fr\)?$/.exec(e ?? "")?.[1], dy = (e) => e.getBoundingClientRect(), fy = (e) => Math.max(e / 2, 7), py = (e, t) => (e[t - 1].end + e[t].start) / 2, my = (e) => typeof e == "number" ? `${e}px` : e, hy = () => window.parchmentCompose && dispatchEvent(new CustomEvent("compose:change")), gy = (e, t) => {
	for (; t.parentElement !== e;) t = t.parentElement;
	return t;
}, _y = () => {
	let e = getComputedStyle(document.documentElement), t = { base: 0 };
	for (let [n, r] of [
		["sm", 40],
		["md", 48],
		["lg", 64],
		["xl", 80],
		["2xl", 96]
	]) {
		let i = e.getPropertyValue(`--breakpoint-${n}`).trim();
		t[n] = Math.round(i.endsWith("px") ? $(i) : ($(i) || r) * $(e.fontSize));
	}
	return t;
};
function vy(e, t) {
	let n = getComputedStyle(e), r = e.getBoundingClientRect();
	return {
		columns: oe(t.columns.tracks, {
			start: n.gridColumnStart,
			end: n.gridColumnEnd,
			from: r.left - $(n.marginLeft),
			to: r.right + $(n.marginRight)
		}),
		rows: oe(t.rows.tracks, {
			start: n.gridRowStart,
			end: n.gridRowEnd,
			from: r.top - $(n.marginTop),
			to: r.bottom + $(n.marginBottom)
		})
	};
}
function yy(e, t, n) {
	let r = e.getBoundingClientRect();
	return r.width > 0 && r.height > 0 && t >= r.left && t <= r.right && n >= r.top && n <= r.bottom;
}
function by(e) {
	let t = getComputedStyle(e);
	if (!/grid(-lanes)?$/.test(t.display)) return null;
	let n = e.getBoundingClientRect(), r = n.left + $(t.borderLeftWidth) + $(t.paddingLeft), i = n.top + $(t.borderTopWidth) + $(t.paddingTop), a = e.clientWidth - $(t.paddingLeft) - $(t.paddingRight), o = e.clientHeight - $(t.paddingTop) - $(t.paddingBottom), s = (t, n, r, i, a, o) => {
		if (n.startsWith("subgrid")) {
			let n = e.parentElement && by(e.parentElement);
			if (n?.[t].tracks.length) {
				let r = vy(e, n)[t];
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
		}, c = r.endsWith("%") ? a * $(r) / 100 : $(r);
		return {
			tracks: ne(s.sizes.map($), {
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
		rows: s("rows", t.gridTemplateRows, t.rowGap, i, o, t.alignContent),
		lanes: t.display.endsWith("grid-lanes")
	};
}
function xy(e, t) {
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
function Sy(e) {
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
function Cy(e) {
	let t = 5381;
	for (let n = 0; n < e.length; n++) t = (t * 33 ^ e.charCodeAt(n)) >>> 0;
	return `${e.length.toString(36)}-${t.toString(36)}`;
}
function wy(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n === !0 ? r.setAttribute(e, "") : n !== !1 && n != null && r.setAttribute(e, n);
	return r.append(...n.flat().filter((e) => e != null && e !== !1)), r;
}
function Ty({ launcher: a = !0, shortcut: o = "alt+g", onToggle: s } = {}) {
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
		spacing: !1,
		paused: !1,
		drawing: !1,
		box: null,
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
	}, f = wy("div", { "data-compose": !0 }), p = f.attachShadow({ mode: "open" }), m = wy("div", { class: "layer" }), h = wy("div", {
		class: "panel",
		hidden: !0
	}), v = wy("input", {
		class: "naming",
		hidden: !0,
		"aria-label": "Line name",
		placeholder: "Line name"
	}), y = wy("div", {
		class: "launcher",
		hidden: !a
	}), b = wy("div", { class: "floats" });
	p.append(wy("style", {}, le), wy("style", {}, Zv), m, v, h, y, b);
	let x = Xv({
		panel: h,
		opener: y,
		floats: b
	}), S = (e) => e.composedPath().some((e) => e === f || /^(astro-dev-toolbar|vite-error-overlay)$/.test(e.localName ?? "")), C = () => _y()[l.from] <= innerWidth ? l.from : "base";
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
		if (n) for (let [e, i] of Object.entries(_y())) i <= innerWidth && n.get(e)?.get(t) && (r = n.get(e).get(t));
		return r;
	}
	function k(e, t) {
		let { original: n } = w(e);
		n.has(t) || n.set(t, e.style.getPropertyValue(t));
		let r = D(e, t) || n.get(t);
		e.style.removeProperty(t), r && e.style.setProperty(t, r), r && !e.style.getPropertyValue(t) && r.endsWith("grid-lanes") ? e.style.setProperty(t, r.replace("-lanes", "")) : e.getAttribute("style") || e.removeAttribute("style");
	}
	function A(e, t, n, r = C()) {
		let { original: i } = w(e);
		i.has(t) || i.set(t, e.style.getPropertyValue(t));
		let a = E(e, r);
		n ? a.set(t, n) : a.delete(t), k(e, t);
	}
	function M(e, t, n) {
		if (A(e, t, n), !n) return;
		let r = getComputedStyle(e).getPropertyValue(t);
		A(e, t, ""), getComputedStyle(e).getPropertyValue(t) !== r && A(e, t, n);
	}
	let ne = (e) => e.map((e) => [
		e,
		C(),
		new Map(E(e, C()))
	]), ae = (e) => {
		for (let [t, n, r] of e) for (let e of /* @__PURE__ */ new Set([...E(t, n).keys(), ...r.keys()])) A(t, e, r.get(e) ?? "", n);
	};
	addEventListener("resize", () => {
		for (let [e, { layers: t }] of u.styles) for (let n of new Set([...t.values()].flatMap((e) => [...e.keys()]))) k(e, n);
		ft();
	});
	let oe = () => O(u, {
		path: r(),
		width: innerWidth,
		breakpoints: _y()
	});
	function ue(e) {
		if (d.batch) return d.batch.push(e);
		d.done.push(e), d.undone = [], De();
	}
	function de(e) {
		if (d.batch) return e();
		let t = d.batch = [];
		try {
			e();
		} finally {
			d.batch = null;
		}
		t.length && ue({
			undo: () => t.toReversed().forEach((e) => e.undo()),
			redo: () => t.forEach((e) => e.redo())
		});
	}
	function fe(e) {
		let t = ne(e.map(([e]) => e));
		iy(e) !== iy(t) && ue({
			undo: () => ae(e),
			redo: () => ae(t)
		});
	}
	function pe(e, t) {
		let n = ne(e);
		t(), Ke(e), fe(n), ft();
	}
	function F(e, t, n) {
		let r = e.pop();
		r && (r[n](), t.push(r), De(), xe(l.selected.filter((e) => e.isConnected)));
	}
	let I = () => F(d.done, d.undone, "undo"), me = () => F(d.undone, d.done, "redo");
	function he(e, t, n) {
		n.columns && A(e, "grid-column", se(t.columns.names, n.columns.start, n.columns.end)), n.rows && !t.lanes && A(e, "grid-row", se(t.rows.names, n.rows.start, n.rows.end));
	}
	function ge(e) {
		let t = [...e.element.children].filter((e) => {
			let t = getComputedStyle(e);
			return t.display !== "none" && !/^(absolute|fixed)$/.test(t.position) && !(ay(t.gridColumnStart) && ay(t.gridRowStart));
		}), n = t.map((t) => vy(t, e));
		t.forEach((t, r) => he(t, e, n[r]));
	}
	function _e(e, t) {
		let n = ee(D(e, t) || xy(e, t));
		if (n?.sizes.length) return n;
		let r = ee(getComputedStyle(e).getPropertyValue(t)) ?? {
			sizes: [],
			names: [[]]
		}, i = r.sizes.length > 1 && r.sizes.every((e) => Math.abs($(e) - $(r.sizes[0])) < .5);
		return {
			sizes: r.sizes.map((e) => t === $v ? "auto" : i ? ey : e),
			names: r.names
		};
	}
	function ve(e) {
		if (!(e instanceof Element) || e === f || e.closest("astro-dev-toolbar, vite-error-overlay")) return null;
		let t = e;
		for (; t.ownerSVGElement;) t = t.ownerSVGElement;
		for (; t.parentElement && getComputedStyle(t).display === "inline" && !ty.test(t.localName);) t = t.parentElement;
		return t === document.documentElement ? document.body : t;
	}
	function ye(e, t, n) {
		let r = ve(e);
		if (!r || r === document.body || yy(r, t, n)) return r;
		let i = r.parentElement;
		for (; i && i !== document.body && !yy(i, t, n);) i = i.parentElement;
		if (!i) return r;
		for (;;) {
			let e = [...i.children].findLast((e) => e !== f && yy(e, t, n));
			if (!e) break;
			i = e;
		}
		return ve(i);
	}
	function be(e) {
		let t = l.selected.find((t) => t.contains(e));
		if (t) return t === e ? t : gy(t, e);
		let n = l.selected.at(-1)?.parentElement;
		return n && n !== e && n.contains(e) ? gy(n, e) : e;
	}
	function xe(e) {
		e.at(-1) !== l.selected.at(-1) && (l.spacing = !1), l.selected = e, ft();
	}
	let Se = (e) => u.groups.has(e) ? "group" : u.copies.has(e) ? `${e.localName} copy` : e.localName + (e.classList[0] ? `.${e.classList[0]}` : ""), Ce = /* @__PURE__ */ new Map();
	function we() {
		if (Ce.size) return;
		let e = (t, n) => {
			let r = [...t.children].filter((e) => e !== f);
			r.forEach((i, a) => {
				Ce.set(i, {
					id: `${n}/${a}`,
					parent: t,
					next: r[a + 1] ?? null,
					previous: r[a - 1] ?? null
				}), Te += i.localName + i.className, e(i, `${n}/${a}`);
			});
		};
		Ce.set(document.body, { id: "" }), e(document.body, "");
	}
	let Te = "", Ee = (e, t) => Ce.get(e)?.id ?? (t.has(e) ? `n${[...t.keys()].indexOf(e)}` : null);
	function De() {
		let { count: t, text: n } = oe();
		try {
			if (!d.done.length || !t) sessionStorage.removeItem(e());
			else {
				we();
				let t = new Map([...[...u.groups].map((e) => [e, { kind: "div" }]), ...[...u.copies].map(([e, t]) => [e, {
					kind: "copy",
					source: t,
					html: e.outerHTML
				}])].filter(([e]) => e.isConnected)), n = (e) => [...e.children].filter((e) => e !== f), r = new Map([...Ce].filter(([, e]) => e.parent).map(([, e]) => [e.parent, null]));
				for (let e of t.keys()) r.set(e, null);
				let i = [];
				for (let e of r.keys()) {
					let r = n(e).map((e) => Ee(e, t)), a = [...Ce].filter(([, t]) => t.parent === e).map(([, e]) => e.id);
					r.join() !== a.join() && !r.includes(null) && i.push([Ee(e, t), r]);
				}
				let a = (e) => e.filter(({ element: e }) => !e.isConnected && Ce.has(e)).map(({ element: e, described: t }) => ({
					id: Ce.get(e).id,
					described: t
				}));
				sessionStorage.setItem(e(), JSON.stringify({
					signature: Cy(Te),
					made: [...t.values()],
					layouts: i,
					removed: a(u.removed),
					deleted: a(u.deleted),
					moved: [...u.moved.keys()].map((e) => Ce.get(e)?.id).filter(Boolean),
					styles: [...u.styles].map(([e, { layers: n }]) => [Ee(e, t), [...n].map(([e, t]) => [e, [...t]])]).filter(([e]) => e !== null)
				}));
			}
		} catch {}
		hy(), l.file && fetch("/__compose", {
			method: "POST",
			body: t ? n : ""
		}).catch(() => {});
	}
	function Oe() {
		let t;
		try {
			t = JSON.parse(sessionStorage.getItem(e()));
		} catch {}
		if (!t) return;
		if (we(), t.signature !== Cy(Te)) return sessionStorage.removeItem(e()), lt("The page has changed, so the earlier changes were let go");
		let n = new Map([...Ce].map(([e, t]) => [t.id, e])), r = t.made.map(({ kind: e, html: t, source: r }, i) => {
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
			parent: Ce.get(n.get(e)).parent,
			described: t
		})), [o, s] = [a(t.removed), a(t.deleted)], c = () => {
			for (let [e, t, n] of r) t === "copy" ? u.copies.set(e, n) : u.groups.add(e);
			for (let [e, r] of t.layouts) n.get(e).append(...r.map((e) => n.get(e)));
			for (let { element: e } of [...o, ...s]) e.remove();
			u.removed.push(...o), u.deleted.push(...s);
			for (let e of t.moved) u.moved.set(n.get(e), Ce.get(n.get(e)));
			for (let [e, r] of t.styles) for (let [t, i] of r) for (let [r, a] of i) A(n.get(e), r, a, t);
		};
		c(), d.done.push({
			undo: () => {
				for (let [e, r] of t.styles) for (let [t, i] of r) for (let [r] of i) A(n.get(e), r, "", t);
				for (let [e, t] of i) Ce.has(e) && e.append(...t);
				for (let [e, t] of r) e.remove(), t === "copy" ? u.copies.delete(e) : u.groups.delete(e);
				for (let e of [u.removed, u.deleted]) e.length = 0;
				for (let e of t.moved) u.moved.delete(n.get(e));
			},
			redo: c
		});
	}
	function ke() {
		let e = l.selected.toSorted((e, t) => e.compareDocumentPosition(t) & 4 ? -1 : 1), t = e[0]?.parentElement;
		if (!t || e.includes(document.body) || e.some((e) => e.parentElement !== t)) return lt("Elements need the same parent to be grouped");
		we();
		let n = document.createElement("div"), r = e.map((e) => e.nextSibling), i = by(t), a = i && e.map((e) => vy(e, i)), o = () => {
			t.insertBefore(n, e[0]), n.append(...e), u.groups.add(n);
		};
		de(() => {
			let s = ne([n, ...e]);
			o();
			let c = !1;
			if (i) {
				let r = (e) => ({
					start: Math.min(...a.map((t) => t[e].start)),
					end: Math.max(...a.map((t) => t[e].end))
				}), o = r("columns"), s = e.some((e) => D(e, "grid-row")) ? r("rows") : null;
				he(n, i, {
					columns: o,
					rows: s
				});
				for (let t of e) A(t, "grid-column", ""), A(t, "grid-row", "");
				if (c = o.end - o.start > 1, c) {
					let r = s && s.end - s.start > 1;
					A(n, "display", "grid"), A(n, Qv, "subgrid"), r ? A(n, $v, "subgrid") : $(getComputedStyle(t).rowGap) && A(n, "row-gap", getComputedStyle(t).rowGap);
					let i = by(n);
					e.forEach((e, t) => {
						he(e, i, {
							columns: ce(a[t].columns, o.start),
							rows: r ? ce(a[t].rows, s.start) : null
						});
					});
				}
			}
			c || (A(n, "display", "grid"), A(n, Qv, ey)), ue({
				undo: () => {
					for (let n = e.length - 1; n >= 0; n--) t.insertBefore(e[n], r[n]);
					n.remove(), u.groups.delete(n);
				},
				redo: o
			}), fe(s);
		}), xe([n]);
	}
	function L() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement && e.children.length);
		if (!e.length) return lt("Nothing here to ungroup");
		if (e.some(oy)) return lt("Text of its own would be left loose");
		let t = [];
		we(), de(() => {
			for (let n of e) {
				let e = n.parentElement, r = n.nextSibling, i = [...n.childNodes], a = [...n.children], o = u.groups.has(n), s = {
					element: n,
					parent: e,
					described: T(n, Me)
				}, c = by(e), l = by(n), d = c && vy(n, c), f = a.map((e) => {
					if (!c) return null;
					let t = l && vy(e, l), n = (e) => ({
						start: t[e].start + d[e].start - 1,
						end: t[e].end + d[e].start - 1
					});
					return {
						columns: l?.columns.subgrid ? n("columns") : d.columns,
						rows: l?.rows.subgrid ? n("rows") : null
					};
				}), p = ne(a), m = () => {
					for (let t of i) e.insertBefore(t, n);
					n.remove(), o ? u.groups.delete(n) : u.removed.push(s);
				};
				m(), a.forEach((e, t) => {
					for (let t of ["grid-column", "grid-row"]) A(e, t, "");
					f[t] && he(e, c, f[t]);
				}), ue({
					undo: () => {
						e.insertBefore(n, r), n.append(...i), o ? u.groups.add(n) : u.removed.splice(u.removed.indexOf(s), 1);
					},
					redo: m
				}), fe(p), t.push(...a);
			}
		}), xe(t);
	}
	function Ae() {
		let e = l.selected.length === 1 ? l.selected[0] : document.body, t = [...e.querySelectorAll("div")].filter((e) => e.children.length && !oy(e) && !e.contains(f)).toReversed();
		if (!t.length) return lt("Nothing in it to explode");
		de(() => {
			l.selected = t, L();
		}), xe(e === document.body ? [] : [e]);
	}
	function je(e, t, n = e.parentElement) {
		let r = e.parentElement, i = e.nextSibling;
		if (n === r && (t === e || t === e.nextElementSibling)) return;
		we(), u.moved.has(e) || u.moved.set(e, Ce.get(e) ?? {
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let a = () => n.insertBefore(e, t);
		de(() => {
			let t = ne([e]);
			if (a(), n !== r) {
				for (let t of ["grid-column", "grid-row"]) A(e, t, "");
				by(n) && A(e, "grid-column", "1 / -1");
			}
			ue({
				undo: () => r.insertBefore(e, i),
				redo: a
			}), fe(t);
		});
	}
	let Me = (e) => u.groups.has(e) || u.copies.has(e);
	function Ne() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement);
		if (!e.length) return lt("Select something to duplicate");
		let t = [];
		we(), de(() => {
			for (let n of e) {
				let e = n.cloneNode(!0), r = () => {
					n.after(e), u.copies.set(e, T(n, Me));
				};
				r(), ue({
					undo: () => {
						e.remove(), u.copies.delete(e);
					},
					redo: r
				}), t.push(e);
			}
		}), xe(t);
	}
	function Pe() {
		let e = l.selected.filter((e) => e !== document.body && e.parentElement);
		if (!e.length) return lt("Select something to delete");
		if (e.some((e) => u.groups.has(e))) return lt("Ungroup it first, or what it holds goes too");
		we(), de(() => {
			for (let t of e) {
				let e = t.parentElement, n = t.nextSibling, r = u.copies.get(t), i = {
					element: t,
					parent: e,
					described: T(t, Me)
				}, a = () => {
					t.remove(), r ? u.copies.delete(t) : u.deleted.push(i);
				};
				a(), ue({
					undo: () => {
						e.insertBefore(t, n), r ? u.copies.set(t, r) : u.deleted.splice(u.deleted.indexOf(i), 1);
					},
					redo: a
				});
			}
		}), xe([]);
	}
	function Fe(e, t) {
		let n = [...e.children];
		pe([e, ...n], () => {
			if (M(e, "display", t), t === "grid") {
				if (xy(e, Qv) && xy(e, Qv) !== "none") return;
				A(e, Qv, Ie(e) ? "subgrid" : `repeat(12, ${ey})`), ze(e);
			} else {
				for (let t of [Qv, $v]) A(e, t, "");
				for (let e of n) for (let t of ["grid-column", "grid-row"]) A(e, t, "");
				if (t !== "flex") for (let t of [
					"flex-direction",
					"flex-wrap",
					"align-items",
					"justify-content",
					"gap"
				]) A(e, t, "");
			}
		});
	}
	function Ie(e) {
		let t = e !== document.body && by(e.parentElement);
		if (!t) return !1;
		let n = vy(e, t).columns;
		return n.end - n.start > 1;
	}
	function Le(e, t, n) {
		pe([e], () => {
			if (n) return A(e, t, "subgrid");
			let { tracks: r, names: i } = by(e)[t === Qv ? "columns" : "rows"];
			A(e, t, "");
			let a = xy(e, t);
			(!a || a === "none" || a.startsWith("subgrid")) && A(e, t, r.length ? N({
				sizes: r.map(() => t === $v ? "auto" : ey),
				names: i
			}) : "none");
		});
	}
	function Re(e, t) {
		pe([e], () => t ? A(e, "display", "grid-lanes") : M(e, "display", "grid")), t && !CSS.supports("display", "grid-lanes") && lt("This browser shows masonry as a grid");
	}
	function ze(e) {
		for (let t of e.children) {
			let e = getComputedStyle(t);
			e.display !== "none" && e.position !== "absolute" && e.position !== "fixed" && e.gridColumnStart === "auto" && e.gridColumnEnd === "auto" && A(t, "grid-column", "1 / -1");
		}
	}
	function Be(e, t, n) {
		let r = t === Qv && by(e), i = r && !r.lanes && r.columns.tracks.length <= 1;
		pe([e, ...e.children], () => {
			n();
			let t = i && by(e);
			t && t.columns.tracks.length > 1 && ze(e);
		});
	}
	function Ve(e, t, n) {
		Be(e, t, () => M(e, t, N(te(_e(e, t), n, t === $v ? "auto" : ey))));
	}
	function He(e, t, n) {
		let r = n.trim();
		if (r && !CSS.supports(t, r)) return !1;
		Be(e, t, () => M(e, t, r));
	}
	let Ue = (e) => /c(qi|qw)$|vw$/.test(D(e, "font-size"));
	function We(e) {
		let t = e.parentElement, n = t;
		for (; n && getComputedStyle(n).containerType === "normal";) n = n.parentElement;
		if (!n) {
			let e = t.getBoundingClientRect().width;
			A(t, "container-type", "inline-size"), Math.abs(t.getBoundingClientRect().width - e) > 1 ? A(t, "container-type", "") : n = t;
		}
		let r = n ? cy(n) : innerWidth, i = document.createRange();
		i.selectNodeContents(e);
		for (let t = 0; t < 2; t++) {
			let t = $(getComputedStyle(e).fontSize) * cy(e) / i.getBoundingClientRect().width;
			A(e, "font-size", `${Math.floor(t / r * 1e4) / 100}${n ? "cqi" : "vw"}`);
		}
	}
	function Ge(e, t) {
		let n = e.parentElement;
		pe([e, n], () => {
			if (t) return A(e, "white-space", "nowrap"), We(e);
			for (let t of ["font-size", "white-space"]) A(e, t, "");
			[...n.children].some(Ue) || A(n, "container-type", "");
		});
	}
	function Ke(e) {
		for (let t of e) t.isConnected && Ue(t) && We(t);
	}
	function qe(e, { space: t, side: n, axis: r }, i) {
		let a = getComputedStyle(document.documentElement), o = a.getPropertyValue("--spacing").trim(), s = o.endsWith("px") ? $(o) : ($(o) || .25) * $(a.fontSize), c = {
			left: "right",
			right: "left",
			top: "bottom",
			bottom: "top"
		}, u = t === "padding" ? `padding-${n}` : r === "columns" ? "column-gap" : "row-gap", d = t === "padding" ? `padding-${c[n]}` : r === "columns" ? "row-gap" : "column-gap", f = t === "padding" ? n === "left" || n === "right" : r === "columns", p = $(getComputedStyle(e).getPropertyValue(u)), m = ne([e]), h = {
			spacing: !0,
			sides: [],
			move(r) {
				let a = (f ? r.clientX - i.x : r.clientY - i.y) * (n === "right" || n === "bottom" ? -1 : 1), _ = Math.max(0, Math.round((p + a) / s)), v = g(`${_}`, !!o);
				ae(m), A(e, u, v), r.altKey && A(e, d, v), t === "gap" && Je(e), h.sides = t === "padding" ? r.altKey ? [n, c[n]] : [n] : [], l.note = {
					left: r.clientX + 14,
					top: r.clientY - 14,
					text: `${_}`
				};
			},
			end() {
				l.note = null, fe(m);
			}
		};
		return h;
	}
	function Je(e) {
		let t = getComputedStyle(e), [n, r] = ["row-gap", "column-gap"].map((n) => D(e, n) || (t.getPropertyValue(n) === "normal" ? "0px" : t.getPropertyValue(n)));
		for (let t of ["row-gap", "column-gap"]) A(e, t, "");
		A(e, "gap", n === r ? n : `${n} ${r}`);
	}
	function Ye(e, t, n, r) {
		let i = t === "columns" ? Qv : $v, a = _e(e, i);
		a.names[n - 1] = r.trim().split(/\s+/).filter(Boolean);
		let o = N(a);
		if (!CSS.supports(i, o)) return lt("A line can’t take that name");
		pe([e], () => M(e, i, o));
	}
	function Xe(e) {
		let t = l.selected.at(-1);
		if (!t?.parentElement || t === document.body) return;
		let [n, r] = {
			arrowleft: [-1, 0],
			arrowright: [1, 0],
			arrowup: [0, -1],
			arrowdown: [0, 1]
		}[e], i = ly(t.getBoundingClientRect()), a = null, o = Infinity;
		for (let e of t.parentElement.children) {
			if (e === t || e === f || !e.getClientRects().length) continue;
			let s = ly(e.getBoundingClientRect()), c = (s.x - i.x) * n + (s.y - i.y) * r, l = Math.abs((s.x - i.x) * r) + Math.abs((s.y - i.y) * n);
			c > 1 && c + l * 2 < o && ([a, o] = [e, c + l * 2]);
		}
		a && (a.scrollIntoView({ block: "nearest" }), xe([a]));
	}
	function Ze(e, t) {
		let n = l.selected.at(-1), r = n?.parentElement;
		if (!r || n === document.body) return;
		let i = by(r), a = e === "arrowright" || e === "arrowdown";
		if (!i) {
			if (t) return;
			let e = a ? n.nextElementSibling?.nextElementSibling ?? null : n.previousElementSibling;
			return (e || a) && je(n, e), ft();
		}
		let o = e === "arrowleft" || e === "arrowright" ? "columns" : "rows", s = vy(n, i), { start: c, end: u } = s[o], d = i[o].tracks.length + (o === "rows" ? 2 : 1), f = a ? 1 : -1;
		t ? s[o] = {
			start: c,
			end: ry(u + f, c + 1, d)
		} : c + f >= 1 && u + f <= d && (s[o] = {
			start: c + f,
			end: u + f
		}), (s[o].start !== c || s[o].end !== u) && pe([...r.children], () => {
			ge(i), he(n, i, s);
		});
	}
	function Qe(e, t, n) {
		let r = by(e.parentElement), i = vy(e, r), a = [...e.parentElement.children], o = ne(a), s = !1, c = r.columns.tracks, u = r.rows.tracks, d = {
			columns: i.columns.end - i.columns.start,
			rows: i.rows.end - i.rows.start
		}, f = {
			column: ie(c, t.x) - i.columns.start,
			row: ie(u, t.y) - i.rows.start
		}, p = e.getBoundingClientRect(), m = n ? null : Sy(e), h = null, g = a.filter((t) => t !== e && t.getClientRects().length && !/^(absolute|fixed)$/.test(getComputedStyle(t).position)).map((e) => ({
			element: e,
			rect: e.getBoundingClientRect(),
			lines: vy(e, r)
		}));
		return {
			move(a) {
				let { clientX: _, clientY: v, altKey: y } = a, b = Math.max(r.left - _, _ - r.left - r.width, r.top - v, v - r.top - r.height) > 24;
				if (m && b) {
					ae(o), s = !1, m.hold(p.left + _ - t.x, p.top + v - t.y), h = et(e, a);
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
				} else if (n) n.x < 0 && (x.columns.start = Math.min(re(c, _), i.columns.end - 1)), n.x > 0 && (x.columns.end = Math.max(re(c, _), i.columns.start + 1)), n.y < 0 && (x.rows.start = Math.min(re(u, v), i.rows.end - 1)), n.y > 0 && (x.rows.end = Math.max(re(u, v, 24), i.rows.start + 1));
				else {
					let e = ry(ie(c, _) - f.column, 1, Math.max(1, c.length + 1 - d.columns)), t = Math.max(1, ie(u, v, 24) - f.row);
					x.columns = {
						start: e,
						end: e + d.columns
					}, x.rows = {
						start: t,
						end: t + d.rows
					};
				}
				if (s || JSON.stringify(x) !== JSON.stringify(i)) {
					s = !0, ae(o), ge(r);
					for (let [e, t] of S) he(e, r, t);
					he(e, r, x);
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
				if (l.landing = null, h) return tt(e, h, m);
				m?.settle(), Ke([e]), fe(o);
			}
		};
	}
	function $e(e, t, n) {
		let r = e.element, i = _e(r, Qv), [a, o] = [uy(i.sizes[t - 2]), uy(i.sizes[t - 1])].map(Number);
		if (!a || !o) return null;
		let s = i.sizes[t - 2].startsWith("minmax"), c = [e.columns.tracks[t - 2], e.columns.tracks[t - 1]].map((e) => e.end - e.start), u = ne([r]), d = !1;
		return {
			line: !0,
			move({ clientX: e }) {
				if (!d && Math.abs(e - n.x) < 4) return;
				d = !0;
				let f = a + o, p = ry((c[0] + e - n.x) / (c[0] + c[1]), 0, 1), m = ry(Math.round(p * f * 4) / 4, .25, f - .25), h = [...i.sizes];
				for (let [e, n] of [[t - 2, m], [t - 1, f - m]]) h[e] = s ? `minmax(0, ${n}fr)` : `${n}fr`;
				ae(u), A(r, Qv, N({
					sizes: h,
					names: i.names
				})), l.note = {
					left: e + 14,
					top: n.touch ? n.y - 56 : n.y + 18,
					text: `${m}fr ${f - m}fr`
				};
			},
			end() {
				l.note = null, fe(u);
			}
		};
	}
	let R = (e) => e === document.body || u.groups.has(e) || e.children.length > 0 && !sy(e);
	function et(e, { clientX: t, clientY: n, altKey: r }) {
		l.indicator = l.landing = null;
		let i = document.elementsFromPoint(t, n).find((t) => t !== f && t !== document.documentElement && !e.contains(t)), a = i && ve(i);
		if (!a || e.contains(a)) return null;
		let o = (r) => {
			let i = dy(r);
			return !r.contains(e) && Math.min(t - i.left, i.right - t, n - i.top, i.bottom - n) < 10;
		}, s = R(a) && !(a !== document.body && o(a)) ? null : a, c = s ? s.parentElement : a;
		for (; c !== document.body && c.parentElement && o(c);) [s, c] = [c, c.parentElement];
		if (s === e) return null;
		if (by(c)) {
			let e = dy(c);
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
		let u = getComputedStyle(c), d = u.display.endsWith("flex") && u.flexDirection.startsWith("row"), p = [...c.children].filter((t) => t !== e && t !== f && t.getClientRects().length), m = s && !d && !r ? (t - dy(s).left) / dy(s).width : .5;
		if (m < 1 / 3 || m > 2 / 3) {
			let e = dy(s);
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
		let h = (e) => d ? e.left + e.width / 2 : e.top + e.height / 2, g = p.find((e) => (d ? t : n) < h(dy(e))) ?? null, _ = g ?? p.at(-1);
		if (!_) {
			let e = dy(c);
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
		let v = dy(_);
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
	function tt(e, t, n) {
		l.indicator = l.landing = null;
		let r = e.getBoundingClientRect();
		t?.pair ? z(t.pair, e, t.after) : t && je(e, t.before, t.parent), n.hold(r.left, r.top), n.settle();
	}
	function nt(e, t) {
		let n = e.getBoundingClientRect(), r = Sy(e), i;
		return {
			move(a) {
				r.hold(n.left + a.clientX - t.x, n.top + a.clientY - t.y), i = et(e, a);
			},
			end: () => tt(e, i, r)
		};
	}
	function z(e, t, n) {
		we();
		let r = e.parentElement, i = document.createElement("div"), a = n ? [e, t] : [t, e], o = [e, t].toSorted((e, t) => e.compareDocumentPosition(t) & 4 ? 1 : -1).map((e) => [
			e,
			e.parentElement,
			e.nextSibling
		]), s = () => {
			r.insertBefore(i, e), i.append(...a), u.groups.add(i);
		};
		de(() => {
			let e = ne([i, ...a]);
			s(), A(i, "display", "grid"), A(i, Qv, `repeat(12, ${ey})`), A(a[0], "grid-column", "1 / span 6"), A(a[1], "grid-column", "7 / span 6");
			for (let e of a) A(e, "grid-row", "");
			ue({
				undo: () => {
					for (let [e, t, n] of o) t.insertBefore(e, n);
					i.remove(), u.groups.delete(i);
				},
				redo: s
			}), fe(e);
		}), xe([t]);
	}
	function rt(e, t) {
		let n = e.element;
		return n === document.body || !n.parentElement ? null : by(n.parentElement) ? Qe(n, e, t) : t ? null : nt(n, e);
	}
	let it = "", at = !1;
	function ot() {
		if (at = l.on, !l.on) return;
		if (requestAnimationFrame(ot), l.paused) {
			it && m.replaceChildren(), it = "";
			return;
		}
		l.selected.some((e) => !e.isConnected) && xe(l.selected.filter((e) => e.isConnected));
		let e = [], t = (t, n, r) => e.push({
			kind: t,
			left: n.left,
			top: n.top,
			width: n.width,
			height: n.height,
			...r
		}), n = l.selected.at(-1), r = n?.parentElement && n !== document.body ? by(n.parentElement) : null, i = n ? by(n) : null, a = l.drag?.grid ? r : i ?? r, o = !l.touch || l.spacing, s = !l.touch || !l.spacing;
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
			}, { text: Se(n) }), r && !l.drag?.flow && s) for (let t of [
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
		if (a && s && (!l.drag || l.drag.line)) {
			let t = l.touch && a === r, n = (n, r, i, o) => e.push({
				kind: t ? "badge still" : "badge",
				left: i,
				top: o,
				axis: n,
				line: r,
				text: a[n].names[r - 1]?.join(" ") || `${r}`
			}), i = a.top > 28 ? a.top - 12 : a.top + 12, o = h.getBoundingClientRect(), s = !h.hidden && i > o.top - 12 && i < o.bottom + 12, c = h.dataset.corner?.startsWith("top") !== !1, u = i >= 16 && !s ? i : c ? Math.max(Math.min(innerHeight - 28, a.top + a.height - 12), a.top + 12) : Math.min(Math.max(16, a.top + 12), a.top + a.height - 12), d = a.left > 28 ? a.left - 14 : a.left + 14;
			for (let e = 1; e <= a.columns.tracks.length + 1 && a.columns.tracks.length; e++) n("columns", e, P(a.columns.tracks, e), u);
			for (let e = 1; e <= a.rows.tracks.length + 1 && a.rows.tracks.length; e++) n("rows", e, d, P(a.rows.tracks, e));
			a.columns.tracks.length && !a.columns.subgrid && !l.drag && !t && e.push({
				kind: "badge add",
				left: a.columns.tracks.at(-1).end + 22,
				top: u,
				add: "columns",
				text: "+"
			});
		}
		if (n?.children.length && o && (!l.drag || l.drag.spacing)) {
			let r = n.getBoundingClientRect(), a = getComputedStyle(n), o = {
				left: r.left + $(a.borderLeftWidth),
				right: r.right - $(a.borderRightWidth),
				top: r.top + $(a.borderTopWidth),
				bottom: r.bottom - $(a.borderBottomWidth)
			}, s = {
				left: $(a.paddingLeft),
				right: $(a.paddingRight),
				top: $(a.paddingTop),
				bottom: $(a.paddingBottom)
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
			if (r.width > 64 && r.height > 64 && (u(o.left + fy(s.left), c.y, !0, {
				space: "padding",
				side: "left"
			}), u(o.right - fy(s.right), c.y, !0, {
				space: "padding",
				side: "right"
			}), u(c.x, o.top + fy(s.top), !1, {
				space: "padding",
				side: "top"
			}), u(c.x, o.bottom - fy(s.bottom), !1, {
				space: "padding",
				side: "bottom"
			})), i) {
				for (let e = 1; e < i.columns.tracks.length; e++) u(py(i.columns.tracks, e), c.y, !0, {
					space: "gap",
					axis: "columns"
				});
				for (let e = 1; e < i.rows.tracks.length; e++) u(c.x, py(i.rows.tracks, e), !1, {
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
		}), l.indicator && t("drop", l.indicator), l.box && t("marquee", l.box);
		let c = JSON.stringify(e);
		c !== it && (it = c, m.replaceChildren(...e.map(({ kind: e, left: t, top: n, width: r, height: i, text: a, ...o }) => {
			let s = wy("div", {
				class: e,
				style: `left:${t}px;top:${n}px;${r === void 0 ? "" : `width:${my(r)};height:${my(i)}`}`
			}, a ?? "");
			return e === "handle" && (s.style.cursor = `${o.y < 0 ? "n" : o.y > 0 ? "s" : ""}${o.x < 0 ? "w" : o.x > 0 ? "e" : ""}-resize`), Object.assign(s.dataset, o), s;
		})), m.grid = a);
	}
	m.addEventListener("pointerdown", (e) => {
		let { x: t, y: n } = e.target.dataset, r = l.selected.at(-1);
		if (e.target.matches(".grip") && r) e.preventDefault(), l.drag = qe(r, e.target.dataset, {
			x: e.clientX,
			y: e.clientY
		});
		else if (e.target.matches(".badge") && m.grid) {
			let { axis: t, line: n, add: r } = e.target.dataset;
			if (e.preventDefault(), r) return Ve(m.grid.element, Qv, m.grid.columns.tracks.length + 1);
			let i = e.pointerType === "touch", a = m.grid.columns.tracks, o = i && t === "columns" ? ry(re(a, e.clientX), 2, a.length) : Number(n);
			t === "columns" && !m.grid.columns.subgrid && (l.drag = $e(m.grid, o, {
				x: e.clientX,
				y: e.clientY,
				touch: i
			}));
		} else e.target.matches(".handle") && r && (e.preventDefault(), l.drag = rt({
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
			if (r[t].subgrid) return lt("Name this line on the grid it comes from");
			Object.assign(v.style, {
				left: e.target.style.left,
				top: e.target.style.top
			}), v.value = r[t].names[n - 1]?.join(" ") ?? "", v.hidden = !1, v.focus(), v.select(), v.commit = () => Ye(r.element, t, Number(n), v.value);
		}
	}), v.addEventListener("change", () => v.commit()), v.addEventListener("blur", () => v.hidden = !0), v.addEventListener("keydown", (e) => e.key === "Enter" && v.blur());
	let st = "", ct;
	function lt(e) {
		st = e, clearTimeout(ct), ct = setTimeout(() => {
			st = "", ft();
		}, 2400), ft();
	}
	let ut = {
		state: l,
		isMac: n,
		message: () => st,
		messageAbove: () => h.getBoundingClientRect().bottom + 56 > innerHeight,
		count: () => oe().count,
		breakpoints: _y,
		setFrom(e) {
			l.from = e, ft();
		},
		label: Se,
		geometry: by,
		select: xe,
		parentOf: (e) => e && e !== document.body ? e.parentElement : null,
		childOf: (e) => e?.firstElementChild ?? null,
		toggle: wt,
		group: ke,
		ungroup: L,
		explode: Ae,
		duplicate: Ne,
		remove: Pe,
		reset: pt,
		copy: mt,
		undo: () => d.done.length ? I() : lt("Nothing to undo"),
		redo: () => d.undone.length ? me() : lt("Nothing to redo"),
		setLayout: Fe,
		setCount: Ve,
		setValue: He,
		setFit: Ge,
		fitted: Ue,
		holdsText: sy,
		written: (e, t) => D(e, t) || xy(e, t),
		assign: (e, t, n) => pe([e], () => M(e, t, n)),
		gapOf(e) {
			let t = getComputedStyle(e).gap;
			return _(D(e, "gap")) ?? (D(e, "gap") || (t === "normal" ? "" : t));
		},
		setGap: (e, t) => He(e, "gap", g(t, !!getComputedStyle(document.documentElement).getPropertyValue("--spacing"))),
		setSubgrid: Le,
		setPaused: (e) => {
			l.paused = e, l.hover = l.press = l.drag = l.box = null, l.drawing = !1, ft();
		},
		draw: () => {
			l.drawing = !0, lt("Drag around what to select");
		},
		setLanes: Re,
		placeOf(e, t) {
			let { columns: n, rows: r } = vy(e, t);
			return `Column ${n.start} / ${n.end}, row ${r.start} / ${r.end}`;
		},
		clearPlace(e) {
			if (!D(e, "grid-column") && !D(e, "grid-row")) return lt("The grid already places it");
			pe([e], () => ["grid-column", "grid-row"].forEach((t) => A(e, t, "")));
		},
		setSpacing(e) {
			l.spacing = e, ft();
		},
		setSeveral(e) {
			l.several = e, ft();
		}
	}, dt = !1;
	function ft() {
		dt || (dt = !0, setTimeout(() => {
			dt = !1, x(ut);
		}));
	}
	function pt() {
		if (!d.done.length) return lt("Nothing to put back");
		for (; d.done.length;) {
			let e = d.done.pop();
			e.undo(), d.undone.push(e);
		}
		De(), xe(l.selected.filter((e) => e.isConnected));
	}
	async function mt() {
		let { count: e, text: t } = oe();
		if (!e) return lt("No changes to copy yet");
		try {
			await navigator.clipboard.writeText(t);
		} catch {
			let e = wy("textarea", { style: "position:fixed;opacity:0" });
			e.value = t, p.append(e), e.select(), document.execCommand("copy"), e.remove();
		}
		l.copied = !0, setTimeout(() => {
			l.copied = !1, ft();
		}, 1600), ft();
	}
	try {
		h.dataset.corner = localStorage.getItem(ny) || "top-right";
	} catch {
		h.dataset.corner = "top-right";
	}
	function ht() {
		let e = h.getBoundingClientRect(), t = `${e.top + e.height / 2 < innerHeight / 2 ? "top" : "bottom"}-${e.left + e.width / 2 < innerWidth / 2 ? "left" : "right"}`;
		for (let e of [
			"left",
			"top",
			"right",
			"bottom"
		]) h.style.removeProperty(e);
		h.dataset.corner = t;
		try {
			localStorage.setItem(ny, t);
		} catch {}
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let n = h.getBoundingClientRect();
		h.style.transition = "none", h.style.translate = `${e.left - n.left}px ${e.top - n.top}px`, h.getBoundingClientRect(), h.style.transition = "translate 0.24s cubic-bezier(0.2, 0.8, 0.2, 1)", h.style.translate = "0 0";
	}
	h.addEventListener("pointerdown", (e) => {
		let t = e.composedPath();
		if (!t.some((e) => e.localName === "header") || t.some((e) => e.localName === "button" && e.hasAttribute("aria-label"))) return;
		let n = h.getBoundingClientRect(), r = {
			x: e.clientX - n.left,
			y: e.clientY - n.top
		}, i = !1, a = (e) => {
			i = !0, Object.assign(h.style, {
				left: `${ry(e.clientX - r.x, 0, innerWidth - n.width)}px`,
				top: `${ry(e.clientY - r.y, 0, innerHeight - 40)}px`,
				right: "auto",
				bottom: "auto",
				translate: "",
				transition: ""
			});
		}, o = () => {
			removeEventListener("pointermove", a), removeEventListener("pointerup", o), removeEventListener("pointercancel", o), i && ht();
		};
		addEventListener("pointermove", a), addEventListener("pointerup", o), addEventListener("pointercancel", o);
	});
	let gt = () => l.on && !l.paused, _t = (e) => {
		gt() && !S(e) && (e.preventDefault(), e.stopPropagation());
	};
	function vt(e) {
		let t = null;
		return {
			move(n) {
				t = {
					left: Math.min(e.x, n.clientX),
					top: Math.min(e.y, n.clientY),
					right: Math.max(e.x, n.clientX),
					bottom: Math.max(e.y, n.clientY)
				}, l.box = {
					left: t.left,
					top: t.top,
					width: t.right - t.left,
					height: t.bottom - t.top
				};
			},
			end(e) {
				l.box = null, l.drawing = !1;
				let n = t ? [...new Set(j(document.body, t, { skip: (e) => e === f }).map(ve).filter(Boolean))] : [];
				if (!n.length) return lt("Draw around whole elements");
				xe(n), n.length > 1 && (e?.metaKey || e?.ctrlKey) && ke();
			}
		};
	}
	function yt(e) {
		if (!gt() || S(e) || e.button !== 0) return;
		if (e.pointerType === "touch") return bt(e);
		_t(e), p.activeElement?.blur();
		let t = ye(e.target, e.clientX, e.clientY);
		if (!t) return;
		let n = l.selected.find((e) => e.contains(t));
		e.metaKey || e.ctrlKey || e.shiftKey ? l.press = {
			box: !0,
			x: e.clientX,
			y: e.clientY,
			toggle: () => xe(n ? l.selected.filter((e) => e !== n) : [...l.selected, be(t)])
		} : (n || xe([be(t)]), l.press = {
			element: n ?? l.selected[0],
			inside: n && n !== t ? gy(n, t) : null,
			x: e.clientX,
			y: e.clientY
		});
	}
	function bt(e) {
		if (l.touch || (l.touch = !0, ft()), l.drawing) {
			l.press = {
				box: !0,
				touch: !0,
				x: e.clientX,
				y: e.clientY
			};
			return;
		}
		let t = ye(e.target, e.clientX, e.clientY);
		if (!t) return;
		let n = l.selected.find((e) => e.contains(t));
		l.tap = {
			x: e.clientX,
			y: e.clientY,
			target: t,
			held: n
		}, n && (l.press = {
			element: n,
			inside: null,
			touch: !0,
			x: e.clientX,
			y: e.clientY
		});
	}
	function xt({ target: e, held: t }) {
		l.zoom = !0, p.activeElement?.blur(), l.several ? xe(t ? l.selected.filter((e) => e !== t) : [...l.selected, be(e)]) : xe(t ? [t === e ? t : gy(t, e)] : [be(e)]);
	}
	function St(e) {
		if (!gt()) return;
		if (l.drag) return l.drag.move(e);
		if (l.press) return Math.hypot(e.clientX - l.press.x, e.clientY - l.press.y) < 4 ? void 0 : l.press.box ? (l.drag = vt(l.press), l.press = null, l.drag.move(e)) : (xe([l.press.element]), l.drag = rt(l.press), l.drag && (l.drag[by(l.press.element.parentElement) ? "grid" : "flow"] = !0), l.press = l.drag ? l.press : null, l.drag?.move(e));
		let t = S(e) || e.pointerType === "touch" ? null : ye(document.elementFromPoint(e.clientX, e.clientY), e.clientX, e.clientY);
		l.hover = t && be(t);
	}
	function B(e) {
		let { tap: t } = l;
		l.tap = null, l.drag ? (l.drag.end(e), l.drag = null, ft()) : l.press?.box ? l.press.toggle?.() : t && e.type === "pointerup" && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 10 ? xt(t) : l.press?.inside ? xe([l.press.inside]) : l.press && !l.press.touch && l.selected.length > 1 && xe([l.press.element]), l.press = null;
	}
	function Ct(e) {
		let t = e.metaKey || e.ctrlKey;
		if (c?.matches(e)) return e.preventDefault(), wt();
		if (!gt()) return;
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
		if (t && r === "g") (e.shiftKey ? L : ke)();
		else if (t && r === "z") (e.shiftKey ? me : I)();
		else if (t && r === "d") Ne();
		else if (t || e.altKey && !r.startsWith("arrow")) return;
		else if ((r === "delete" || r === "backspace") && i) Pe();
		else if (r === "escape" && l.selected.length) xe([]);
		else if (r === "escape") wt(!1);
		else if (r === "enter" && i) {
			let t = e.shiftKey ? i === document.body ? null : i.parentElement : i.firstElementChild;
			t && xe([t]);
		} else if (r === "tab" && i) {
			let t = e.shiftKey ? i.previousElementSibling : i.nextElementSibling;
			t && t !== f && xe([t]);
		} else if (r.startsWith("arrow") && i) e.altKey ? Ze(r, !0) : e.shiftKey ? Ze(r, !1) : Xe(r);
		else return;
		e.preventDefault(), e.stopPropagation();
	}
	function wt(e = !l.on) {
		if (e !== l.on) {
			l.on = e, h.hidden = !e, y.hidden = e || !a, l.hover = l.press = l.drag = null, it = "", m.replaceChildren(), e && (f.isConnected || document.documentElement.append(f), ft(), at || requestAnimationFrame(ot));
			try {
				sessionStorage.setItem(i, e ? "1" : "");
			} catch {}
			s?.(e), hy();
		}
	}
	addEventListener("pointerdown", yt, !0), addEventListener("pointermove", St, !0), addEventListener("pointerup", B, !0), addEventListener("pointercancel", B, !0), addEventListener("touchmove", (e) => l.on && (l.press || l.drag) && e.cancelable && e.preventDefault(), {
		capture: !0,
		passive: !1
	}), addEventListener("touchend", (e) => {
		l.zoom && e.cancelable && e.preventDefault(), l.zoom = !1;
	}, {
		capture: !0,
		passive: !1
	}), addEventListener("keydown", Ct, !0);
	for (let e of [
		"click",
		"dblclick",
		"auxclick",
		"mousedown",
		"mouseup",
		"dragstart",
		"submit"
	]) addEventListener(e, _t, !0);
	document.documentElement.append(f), ft(), fetch("/__compose").then((e) => e.ok && e.headers.get("content-type") === null ? e.text() : "").then((e) => {
		l.file = /^[\w./-]+\.md$/.test(e) ? e : "", ft();
	}).catch(() => {}), Oe();
	try {
		sessionStorage.getItem("compose:on") && wt(!0);
	} catch {}
	let Tt = {
		toggle: wt,
		get active() {
			return l.on;
		},
		changes: () => oe(),
		commands() {
			let { count: e } = oe();
			return [{
				id: "compose",
				name: l.on ? "Close Compose" : "Compose this page",
				keys: c?.shown,
				run: () => wt()
			}, ...e ? [{
				id: "compose-copy",
				name: `Copy ${e} layout ${e === 1 ? "change" : "changes"}`,
				run: mt
			}, {
				id: "compose-reset",
				name: "Reset layout changes",
				run: pt
			}] : []];
		}
	};
	return hy(), Tt;
}
export { Ty as start };
