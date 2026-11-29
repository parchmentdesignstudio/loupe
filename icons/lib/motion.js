import { resolveIcon, iconAttributes } from './index.js'
export { motionNames, playMotion, playMotionOnHover } from './motion-play.js'

// Icons that move, drawn from the solid 16px icons' parts (data-part). Each move happens inside the icon's own 16 grid,
// in its units. While it moves, the svg draws past its box, and fades over the 2 units either side of it, so a plane or
// car leaves and comes back at the icon's edges softly, at any size, while the box it takes up stays 16

const bodyOf = (name) => {
  const icon = resolveIcon(name)
  if (!icon) throw new Error(`No solid 16px icon called ${name}`)
  return icon.body
}

/** An icon's part, by its data-part name, as markup */
function partOf(name, part) {
  const body = bodyOf(name)
  const at = body.indexOf(`data-part="${part}"`)
  if (at < 0) throw new Error(`${name} has no part called ${part}`)
  const start = body.lastIndexOf('<', at)
  const tag = /^<(\w+)/.exec(body.slice(start))[1]
  const open = body.indexOf('>', at)
  if (body[open - 1] === '/') return body.slice(start, open + 1)
  // Its closing tag, past any of the same name inside it
  const tags = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g')
  tags.lastIndex = open + 1
  let depth = 1
  for (let match = tags.exec(body); match; match = tags.exec(body)) {
    if (match[1]) depth--
    else if (!match[0].endsWith('/>')) depth++
    if (depth === 0) return body.slice(start, match.index + match[0].length)
  }
  throw new Error(`${name}'s ${part} doesn't close`)
}

const clipOf = (name) => /<clipPath[^>]*>([\s\S]*?)<\/clipPath>/.exec(bodyOf(name))[1]
const at = (x, markup) => `<g transform="translate(${x} 0)">${markup}</g>`

const drawFlight = (plane, shadow) => () => `<g data-shadow fill="currentColor" opacity="0">${partOf(shadow, 'shadow')}</g>${partOf(plane, 'plane')}`
const drawRoad = (name) => () => `<g data-vehicle>${bodyOf(name)}</g>`
const drawRock = (name) => () => bodyOf(name)

const drawers = {
  'airplane-side': drawFlight('airplane-side', 'airplane-departure'),
  'airplane-side-belly': drawFlight('airplane-side-belly', 'airplane-departure-belly'),
  'car-side': drawRoad('car-side'),
  'bus-side': drawRoad('bus-side'),
  // A train runs through as a strip of cars at a 17 pitch, 3 between bodies: its front car pulls away, the rest go by,
  // and the next front car, 104 back, pulls in where the first one was
  'train-side-front-car': () =>
    `<g data-strip>${[
      ['train-side-front-car', -104],
      ['train-side-rear-car', -68],
      ['train-side-middle-car', -51],
      ['train-side-middle-car', -34],
      ['train-side-middle-car', -17],
      ['train-side-front-car', 0],
    ].map(([name, x]) => at(x, bodyOf(name))).join('')}</g>`,
  // A ferry sails through in its three sections, under a waterline and over water that stay put, the next front 64 back
  // with its middle behind it, so where a holder shows past the box, the ferry ends as it began
  'ferry-side-front': (id) =>
    `<clipPath id="${id}">${clipOf('ferry-side-front')}</clipPath><g clip-path="url(#${id})"><g data-strip>${[
      ['ferry-side-middle', -80],
      ['ferry-side-front', -64],
      ['ferry-side-rear', -32],
      ['ferry-side-middle', -16],
      ['ferry-side-front', 0],
    ].map(([name, x]) => at(x, partOf(name, 'boat'))).join('')}</g></g>${partOf('ferry-side-front', 'wave')}`,
  'ferry-side': drawRock('ferry-side'),
  sailboat: drawRock('sailboat'),
}

let count = 0

/**
 * A moving icon's markup, at rest, to go in an <svg> with its viewBox and a data-motion of its name, which toMotionSvg
 * and MotionIcon give it. `id` names anything it clips by, so give each on a page its own
 */
export function resolveMotionIcon(name, { id = `motion-${++count}` } = {}) {
  const draw = drawers[name]
  if (!draw) throw new Error(`No moving icon called ${name}`)
  // Gone by 18 either way, where across() takes a move off and brings it back
  const fade = `<linearGradient id="${id}-fade" gradientUnits="userSpaceOnUse" x1="-2" x2="18"><stop offset="0" stop-color="#000"/><stop offset=".1" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`
  // The fade comes in over what showed at rest, a rect that fadeEdges sizes as a move starts
  const mask = `<mask id="${id}-edge" maskUnits="userSpaceOnUse" x="-2" y="-8" width="20" height="32"><rect width="16" height="16" fill="#fff" data-rest/><rect x="-2" y="-8" width="20" height="32" fill="url(#${id}-fade)" opacity="0" data-fade/></mask>`
  return { name, viewBox: '0 0 16 16', body: `<defs>${fade}${mask}</defs><g data-edge="url(#${id}-edge)">${draw(id)}</g>` }
}

/** A complete <svg> string of a moving icon, at rest */
export function toMotionSvg(name, { label, class: className, id } = {}) {
  const icon = resolveMotionIcon(name, { id })
  const attrs = { ...iconAttributes({ label }), viewBox: icon.viewBox, 'data-motion': name, ...(className ? { class: className } : {}) }
  const open = Object.entries(attrs).map(([k, v]) => `${k}="${String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`).join(' ')
  return `<svg ${open}>${icon.body}</svg>`
}
