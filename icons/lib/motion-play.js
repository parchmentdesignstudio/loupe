// Pure browser playback for moving icons, with no dependency on the icon markup table (data.js),
// so client bundles that only play animations rendered on the server stay a few kilobytes.

const SHEET = 'cubic-bezier(.32, .72, 0, 1)'
const TAKE_OFF = 'cubic-bezier(.4, 0, 1, 1)'
const SET_OFF = 'cubic-bezier(.55, 0, .85, .45)'
const ROLL_IN = 'cubic-bezier(.2, .6, .35, 1)'
const GLIDE = 'cubic-bezier(.45, 0, .25, 1)'

// Off to the right and back in from the left, out of sight `at` of the way through. 18 clears the 16 grid either way
const across = (at, off = TAKE_OFF, on = SHEET) => [
  { translate: '0 0', easing: off },
  { translate: '18px 0', offset: at },
  { translate: '-18px 0', offset: at, easing: on },
  { translate: '0 0' },
]

const sway = (property, values) => values.map((value) => ({ [property]: value, easing: 'ease-in-out' }))

// A body sits back on its wheels as it sets off, and settles forward as it rolls to a stop
const ride = [
  { rotate: '0deg', easing: 'ease-in-out' },
  { rotate: '-2deg', offset: 0.2, easing: 'ease-in-out' },
  { rotate: '0deg', offset: 0.42 },
  { rotate: '0deg', offset: 0.7, easing: 'ease-in-out' },
  { rotate: '1.5deg', offset: 0.88, easing: 'ease-in-out' },
  { rotate: '0deg' },
]

// The takeoff and landing planes as a turn about the grid's middle and a shift from the level one, so a flight passes
// exactly through airplane-departure and airplane-arrival. Read from Sketch, so they need updating if one moves there
const TAKEOFF = { x: 0.2879, y: 0, turn: -15 }
const LANDING = { x: -0.2621, y: -0.0405, turn: 15 }
const pose = ({ x, y, turn }, dx = 0, dy = 0) => ({ translate: `${x + dx}px ${y + dy}px`, rotate: `${turn}deg` })

const fly = [
  { translate: '0 0', rotate: '0deg', easing: 'ease-in' },
  { translate: '1px 0', rotate: '0deg', offset: 0.1, easing: 'ease-in-out' },
  { ...pose(TAKEOFF), offset: 0.24, easing: 'ease-in-out' },
  { ...pose(TAKEOFF, 0.5, -0.25), offset: 0.3, easing: TAKE_OFF },
  { ...pose(TAKEOFF, 18, -6), offset: 0.46 },
  { ...pose(LANDING, -18, -6), offset: 0.46, easing: SHEET },
  { ...pose(LANDING), offset: 0.78, easing: 'ease-in-out' },
  { ...pose(LANDING), offset: 0.84, easing: 'ease-in-out' },
  { translate: '0 0', rotate: '0deg' },
]

// The shadow underneath, there only near the ground
const shade = [
  { opacity: 0 },
  { opacity: 0, offset: 0.1, easing: 'ease-in-out' },
  { opacity: 1, offset: 0.24 },
  { opacity: 1, offset: 0.3, easing: 'ease-in' },
  { opacity: 0, offset: 0.42 },
  { opacity: 0, offset: 0.56, easing: 'ease-in-out' },
  { opacity: 1, offset: 0.78 },
  { opacity: 1, offset: 0.86, easing: 'ease-in-out' },
  { opacity: 0 },
]

const rocking = sway('rotate', ['0deg', '-5deg', '4deg', '-3deg', '2deg', '-1deg', '0deg'])
const drifting = sway('translate', ['0 0', '-0.5px 0', '0.4px 0', '-0.3px 0', '0.2px 0', '-0.1px 0', '0 0'])

// Turns about a point on the 16 grid, rather than the part's own box
const pivot = (element, x, y) => {
  element.style.transformBox = 'view-box'
  element.style.transformOrigin = `${x}px ${y}px`
  return element
}

const playFlight = (svg) => [
  pivot(svg.querySelector('[data-part="plane"]'), 8, 8).animate(fly, { duration: 2000 }),
  svg.querySelector('[data-shadow]').animate(shade, { duration: 2000 }),
]

// Sets off and rolls back in, out of sight just before halfway, its body riding on its wheels
const playRoad = (svg) => [
  svg.querySelector('[data-vehicle]').animate(across(0.45, SET_OFF, ROLL_IN), { duration: 1600 }),
  pivot(svg.querySelector('[data-part="body"]'), 8, 11.75).animate(ride, { duration: 1600 }),
]

// Rocks about its waterline and sways with it, less and less, on still water
const playRock = (svg) => {
  const boat = pivot(svg.querySelector('[data-part="boat"]'), 8, 11)
  return [boat.animate(rocking, { duration: 1100 }), boat.animate(drifting, { duration: 1100 })]
}

const playStrip = (distance, duration) => (svg) => [svg.querySelector('[data-strip]').animate([{ translate: '0 0' }, { translate: `${distance}px 0` }], { duration, easing: GLIDE })]

const players = {
  'airplane-side': playFlight,
  'airplane-side-belly': playFlight,
  'car-side': playRoad,
  'bus-side': playRoad,
  'train-side-front-car': playStrip(104, 1600),
  'ferry-side-front': playStrip(64, 2200),
  'ferry-side': playRock,
  sailboat: playRock,
}

export const motionNames = Object.keys(players)

// The overflow attribute each svg had at rest, while its edges fade
const unclipped = new WeakMap()

// Only while a move plays, as at rest the fade would cut into what runs past the box on purpose, such as a ferry's water
// out to the edge of a circle around it. It comes in over what showed at rest as the move starts, and goes as it ends,
// so it doesn't jump
function fadeEdges(svg, animations) {
  const edge = svg.querySelector('[data-edge]')
  if (!unclipped.has(svg)) {
    // All of it, where what holds it lets it spill, or its box, where the svg clips as it does by default
    const area = getComputedStyle(svg).overflowX === 'visible' ? { x: -2, y: -8, width: 20, height: 32 } : { x: 0, y: 0, width: 16, height: 16 }
    const rest = svg.querySelector('[data-rest]')
    for (const [key, value] of Object.entries(area)) rest.setAttribute(key, value)
    unclipped.set(svg, svg.getAttribute('overflow'))
    svg.setAttribute('overflow', 'visible')
    edge.setAttribute('mask', edge.dataset.edge)
  }
  const duration = Math.max(...animations.map((animation) => animation.effect.getComputedTiming().endTime))
  // Over 150ms at either end
  const ramp = Math.min(150 / duration, 0.5)
  const fade = svg.querySelector('[data-fade]').animate(
    [{ opacity: 0, easing: 'ease-in-out' }, { opacity: 1, offset: ramp }, { opacity: 1, offset: 1 - ramp, easing: 'ease-in-out' }, { opacity: 0 }],
    { duration },
  )
  Promise.allSettled([...animations, fade].map((animation) => animation.finished)).then(() => {
    // Unless another move has started since
    if (svg.getAnimations({ subtree: true }).length > 0 || !unclipped.has(svg)) return
    const overflow = unclipped.get(svg)
    unclipped.delete(svg)
    if (overflow === null) svg.removeAttribute('overflow')
    else svg.setAttribute('overflow', overflow)
    edge.removeAttribute('mask')
  })
  return fade
}

/** Plays a moving icon's move through once, unless it's moving already. Not with reduced motion */
export function playMotion(svg) {
  const play = players[svg?.dataset?.motion]
  if (!play || svg.getAnimations({ subtree: true }).length > 0) return []
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return []
  const animations = play(svg)
  return [...animations, fadeEdges(svg, animations)]
}

/**
 * Plays moving icons as a mouse comes onto them, or onto what holds them, marked data-motion-trigger, such as a button.
 * One listener on `root`, so icons added later play too. Returns what stops it
 */
export function playMotionOnHover(root = document) {
  const listener = ({ pointerType, target, relatedTarget }) => {
    if (pointerType !== 'mouse' || !(target instanceof Element)) return
    const trigger = target.closest('[data-motion-trigger], svg[data-motion]')
    // As the pointer comes in, rather than as it moves onto something inside
    if (!trigger || (relatedTarget instanceof Node && trigger.contains(relatedTarget))) return
    const icons = trigger.matches('svg') ? [trigger] : trigger.querySelectorAll('svg[data-motion]')
    for (const icon of icons) playMotion(icon)
  }
  root.addEventListener('pointerover', listener)
  return () => root.removeEventListener('pointerover', listener)
}
