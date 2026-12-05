// Drawing a box to select: what lies inside it, taken as whole children of one parent, so what's already in a wrapper
// stays with its wrapper until it's ungrouped. A box around every child of a parent is the parent. A box drawn by hand
// falls a little short of an edge, so what it covers nine-tenths of each way counts as inside. Nothing here asks the
// page where things are, so it can be tested on its own

const SKIP = /^(script|style|template|link|meta|noscript)$/
const COVERED = 0.9
const shows = (rect) => rect.width > 0 || rect.height > 0
// How much of a span, from start to end, lies between from and to, give or take 2px
const covered = (start, end, from, to) => (end - start <= 0 ? start >= from - 2 && end <= to + 2 : (Math.min(end, to + 2) - Math.max(start, from - 2)) / (end - start) >= COVERED)

/**
 * What a box selects, from the children of `root` down. `rectOf` says where an element is, and `skip` leaves out one
 * that isn't the page's, such as Grid's own
 */
export function enclosed(root, box, { rectOf = (element) => element.getBoundingClientRect(), skip = () => false } = {}) {
  const ignored = (element) => SKIP.test(element.localName) || skip(element)
  const within = (rect) => shows(rect) && covered(rect.left, rect.right, box.left, box.right) && covered(rect.top, rect.bottom, box.top, box.bottom)
  const found = []
  const walk = (element) => {
    for (const child of element.children) {
      if (ignored(child)) continue
      if (within(rectOf(child))) found.push(child)
      else walk(child)
    }
  }
  walk(root)
  if (!found.length) return []
  let parent = found[0].parentElement
  while (parent !== root && !found.every((element) => parent.contains(element))) parent = parent.parentElement
  const children = [...parent.children].filter((child) => !ignored(child) && shows(rectOf(child)))
  const units = children.filter((child) => found.some((element) => child.contains(element)))
  if (units.length > 1 && units.length === children.length && parent !== root) return [parent]
  return units
}
