import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { reducesMotion } from './media.js';
import { tv } from './tv.js';
// A pen writing loops, for while something's on its way. It writes as a hand does: a pen slows round tight curves and
// speeds along straighter strokes, its speed following the curve's radius to the power of a third (the two-thirds
// power law of drawing movements), and it eases in as it touches down and out as it lifts. Each pass erases the loops
// before, then writes the next, taking turns between a few so no two passes are quite the same
// Each is the same three loops, drawn a little differently
const LOOPS = [
    'M2 13c3 0 6-9 3.5-9s-2 9 1.5 9c4 0 6-6 3.5-6s-2.5 6 2 6c3 0 5.5-8 3-8s-1.5 8 2.5 7.5c1.5 0 2.5-1 3.5-2',
    'M2 13c3 0 5.5-7 3.5-7s-2 7 1.5 7c4 0 6.5-9.5 3.5-9.5s-2.5 9.5 2 9.5c3 0 5-6 3-6s-1.5 6 2.5 5.5c1.5 0 2.5-1 3.5-2',
    'M2 13c3 0 6-8 3.5-8s-2 8 1.5 8c4 0 5.5-6.5 3.5-6.5s-2.5 6.5 2 6.5c3 0 6-9 3-9s-1.5 9 2.5 8.5c1.5 0 2.5-1 3.5-2',
];
// A pass, in milliseconds, and the share of it spent writing, after erasing the one before
const PASS = 1600;
const WRITING = 0.55;
// Radii beyond these, in the path's units, change the pen's speed no further
const TIGHTEST = 0.5;
const LOOSEST = 12;
// The share of the path to ease in and out over
const TOUCH = 0.06;
// The ink's width, in the path's units
const NIB = 1.5;
const SAMPLES = 400;
const along = ([a, b, c, d], t) => {
    const u = 1 - t;
    return { x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x, y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y };
};
// The loops' curves, read from their path: where it starts, then relative curves, c with both its handles and s with
// its first mirrored from the curve before
function curves(d) {
    const found = [];
    let at = { x: 0, y: 0 };
    let handle = at;
    for (const [, command, values] of d.matchAll(/([Mcs])([^Mcs]*)/g)) {
        const numbers = (values.match(/-?\d*\.?\d+/g) ?? []).map(Number);
        if (command === 'M') {
            at = handle = { x: numbers[0], y: numbers[1] };
            continue;
        }
        const each = command === 'c' ? 6 : 4;
        for (let index = 0; index + each <= numbers.length; index += each) {
            const [x1, y1, x2, y2, x, y] = command === 'c' ? numbers.slice(index, index + 6) : [handle.x - at.x, handle.y - at.y, ...numbers.slice(index, index + 4)];
            const end = { x: at.x + x, y: at.y + y };
            found.push([at, { x: at.x + x1, y: at.y + y1 }, { x: at.x + x2, y: at.y + y2 }, end]);
            // The next s starts with this handle, turned about the point between them
            handle = { x: 2 * end.x - (at.x + x2), y: 2 * end.y - (at.y + y2) };
            at = end;
        }
    }
    return found;
}
// Points the same distance apart along the loops, worked out from their curves. Asking the browser for each, with
// getPointAtLength, took 80ms the first time a scribble was drawn, and needed a page with layout to ask
const STEPS = 48;
function pointsAlong(d) {
    const fine = curves(d).flatMap((curve, index) => Array.from({ length: index === 0 ? STEPS + 1 : STEPS }, (_, step) => along(curve, (index === 0 ? step : step + 1) / STEPS)));
    if (fine.length < 2)
        return [];
    const lengths = [0];
    for (let index = 1; index < fine.length; index++)
        lengths.push(lengths[index - 1] + Math.hypot(fine[index].x - fine[index - 1].x, fine[index].y - fine[index - 1].y));
    const total = lengths[lengths.length - 1];
    let from = 1;
    return Array.from({ length: SAMPLES + 1 }, (_, sample) => {
        const length = (sample / SAMPLES) * total;
        while (from < fine.length - 1 && lengths[from] < length)
            from++;
        const share = (length - lengths[from - 1]) / (lengths[from] - lengths[from - 1] || 1);
        return { x: fine[from - 1].x + (fine[from].x - fine[from - 1].x) * share, y: fine[from - 1].y + (fine[from].y - fine[from - 1].y) * share };
    });
}
// Measured once a path, the first time a scribble is drawn
const inks = new Map();
function measure(d) {
    if (inks.has(d))
        return inks.get(d) ?? null;
    const points = pointsAlong(d);
    if (points.length === 0) {
        inks.set(d, null);
        return null;
    }
    // How long the pen takes over each step: slower where the curve is tight
    const times = [0];
    for (let index = 1; index <= SAMPLES; index++) {
        const [a, b, c] = [points[Math.max(0, index - 2)], points[index - 1], points[index]];
        const turn = Math.abs((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x));
        const sides = Math.hypot(b.x - a.x, b.y - a.y) * Math.hypot(c.x - b.x, c.y - b.y) * Math.hypot(c.x - a.x, c.y - a.y);
        const radius = Math.min(LOOSEST, Math.max(TIGHTEST, turn > 0 ? sides / (2 * turn) : LOOSEST));
        const progress = index / SAMPLES;
        const ease = Math.min(1, progress / TOUCH, (1 - progress) / TOUCH);
        const speed = Math.cbrt(radius) * (0.35 + 0.65 * ease * ease * (3 - 2 * ease));
        times.push(times[index - 1] + 1 / speed);
    }
    // Filled rather than stroked, so only ink the pen has reached shows, even where the loops cross
    const half = NIB / 2;
    const left = [];
    const right = [];
    points.forEach((point, index) => {
        const before = points[Math.max(0, index - 1)];
        const after = points[Math.min(SAMPLES, index + 1)];
        const length = Math.hypot(after.x - before.x, after.y - before.y) || 1;
        const [x, y] = [(after.x - before.x) / length, (after.y - before.y) / length];
        left.push(`${(point.x - y * half).toFixed(2)} ${(point.y + x * half).toFixed(2)}`);
        right.push(`${(point.x + y * half).toFixed(2)} ${(point.y - x * half).toFixed(2)}`);
    });
    // A round end, as a pen leaves, from one edge of the ink to the other
    const cap = `A${half} ${half} 0 0 0 `;
    const ink = {
        at(moment) {
            const time = moment * times[SAMPLES];
            let index = 1;
            while (index < SAMPLES && times[index] < time)
                index++;
            const before = times[index - 1];
            return (index - 1 + (time - before) / (times[index] - before || 1)) / SAMPLES;
        },
        between(from, to) {
            const [first, last] = [Math.floor(from * SAMPLES), Math.ceil(to * SAMPLES)];
            if (last - first < 1)
                return '';
            return `M${left.slice(first, last + 1).join('L')}${cap}${right[last]}L${right.slice(first, last).toReversed().join('L')}${cap}${left[first]}Z`;
        },
    };
    inks.set(d, ink);
    return ink;
}
export const scribble = tv({ base: 'h-(--scribble-height) w-(--scribble-width) shrink-0' });
/**
 * A pen writing loops, for while something's on its way, such as an answer. Its colour is the text's. It's hidden from
 * screen readers, so put words beside it that say what's happening. With reduced motion, the loops are written and
 * stay still
 */
export function Scribble({ onPass, className }) {
    const ink = useRef(null);
    const passed = useRef(onPass);
    useEffect(() => {
        passed.current = onPass;
    });
    useEffect(() => {
        const path = ink.current;
        const loops = LOOPS.map(measure).filter((loop) => loop !== null);
        if (!path || loops.length === 0)
            return;
        // From here it's ink, filled rather than stroked
        path.setAttribute('fill', 'currentColor');
        path.setAttribute('stroke', 'none');
        if (reducesMotion()) {
            path.setAttribute('d', loops[0].between(0, 1));
            return;
        }
        let frame = 0;
        let start = 0;
        let current = 0;
        const step = (now) => {
            start ||= now;
            const time = now - start;
            const pass = Math.floor(time / PASS);
            if (pass > current) {
                current = pass;
                passed.current?.();
            }
            const phase = (time % PASS) / PASS;
            const erasing = 1 - WRITING;
            const writing = loops[pass % loops.length];
            const written = loops[(pass + loops.length - 1) % loops.length];
            // The first pass writes across all of it, with nothing to erase
            let d;
            if (pass === 0)
                d = writing.between(0, writing.at(phase));
            else if (phase < erasing)
                d = written.between(written.at(phase / erasing), 1);
            else
                d = writing.between(0, writing.at((phase - erasing) / WRITING));
            path.setAttribute('d', d);
            frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, []);
    return (_jsx("svg", { viewBox: "0 0 23 16", "aria-hidden": "true", className: scribble({ className }), children: _jsx("path", { ref: ink, d: LOOPS[0], fill: "none", stroke: "currentColor", strokeWidth: NIB, strokeLinecap: "round", strokeLinejoin: "round" }) }));
}
