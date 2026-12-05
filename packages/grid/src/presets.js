// Grids a new section can start from. A column grid is its cells' widths in twelfths of the row, so [8, 4] is two
// thirds and a third, and cells past twelve start another row. A modular grid is square modules, `modules` across
// and down, or [across, down]. Its `blocks`, where it has them, merge modules for emphasis: one for each cell in
// order, 1 for a module or [across, down], packed in as tightly as they go. Saved ones are kept in the browser, and
// a site can hand over its own in a JSON file of the same shape, an array of { name, cells } or { name, modules }.
// A compound grid, { name, compound: [4, 3] }, lays two grids of equal columns over each other, and its tracks are
// the room between every line of either, so what's put in can sit on the lines of one or the other

const SAVED = 'grid:presets'

export const builtIn = [
  { name: 'Halves', cells: [6, 6] },
  { name: 'Thirds', cells: [4, 4, 4] },
  { name: 'Quarters', cells: [3, 3, 3, 3] },
  { name: 'Two thirds and a third', cells: [8, 4] },
  { name: 'A third and two thirds', cells: [4, 8] },
  { name: 'Six cards', cells: [4, 4, 4, 4, 4, 4] },
  ...[2, 3, 4, 5, 6].map((count) => ({ name: `${count} by ${count} modules`, modules: count })),
  { name: '3 by 2 modules', modules: [3, 2] },
  { name: '4 by 3 modules', modules: [4, 3] },
  { name: '5 by 4 modules', modules: [5, 4] },
  { name: '6 by 4 modules', modules: [6, 4] },
  { name: 'Feature in the corner', modules: 3, blocks: [[2, 2], 1, 1, 1, 1, 1] },
  { name: 'Feature and pairs', modules: [4, 3], blocks: [[2, 2], 1, 1, 1, 1, [2, 1], [2, 1]] },
  { name: 'A band through the middle', modules: 4, blocks: [1, 1, 1, 1, [4, 2], 1, 1, 1, 1] },
  { name: '2 and 3 columns compounded', compound: [2, 3] },
  { name: '4 and 3 columns compounded', compound: [4, 3] },
  { name: '3 and 5 columns compounded', compound: [3, 5] },
]

const gcd = (first, second) => (second ? gcd(second, first % second) : first)

/** A compound grid's tracks, as whole fractions: 4 and 3 columns make 3, 1, 2, 2, 1 and 3 twelfths */
export function compoundTracks([first, second]) {
  const whole = (first * second) / gcd(first, second)
  const lines = [...new Set([...Array.from({ length: first + 1 }, (_, index) => (index * whole) / first), ...Array.from({ length: second + 1 }, (_, index) => (index * whole) / second)])].toSorted((a, b) => a - b)
  return lines.slice(1).map((line, index) => line - lines[index])
}

/** Each of a modular grid's cells, across and down */
export const blocksOf = (preset) => {
  const [across, down] = modulesOf(preset)
  return (preset.blocks ?? Array(across * down).fill(1)).map((block) => (Array.isArray(block) ? block : [1, 1]))
}

/** A modular grid's modules, across and down */
export const modulesOf = (preset) => (Array.isArray(preset.modules) ? preset.modules : preset.modules ? [preset.modules, preset.modules] : null)

const isCount = (value, most) => Number.isInteger(value) && value >= 1 && value <= most

/** Only what has a name and cells of one to twelve, or one to twelve modules each way, so a mistake in a file can't draw a broken grid */
export const valid = (presets) =>
  (Array.isArray(presets) ? presets : []).filter((preset) => {
    if (typeof preset?.name !== 'string') return false
    if (preset.compound !== undefined) return Array.isArray(preset.compound) && preset.compound.length === 2 && preset.compound.every((count) => isCount(count, 12))
    if (preset.modules !== undefined) {
      if ([preset.modules].flat().length > 2 || !modulesOf(preset).every((count) => isCount(count, 12))) return false
      if (preset.blocks === undefined) return true
      const [across, down] = modulesOf(preset)
      const sound = Array.isArray(preset.blocks) && preset.blocks.every((block) => block === 1 || (Array.isArray(block) && block.length === 2 && isCount(block[0], across) && isCount(block[1], down)))
      return sound && blocksOf(preset).reduce((sum, [wide, tall]) => sum + wide * tall, 0) === across * down
    }
    return Array.isArray(preset.cells) && preset.cells.length > 0 && preset.cells.every((cell) => isCount(cell, 12))
  })

export function readSaved() {
  try {
    return valid(JSON.parse(localStorage.getItem(SAVED)))
  } catch {
    return []
  }
}

export function writeSaved(presets) {
  try {
    localStorage.setItem(SAVED, JSON.stringify(presets))
  } catch {}
}

/** The site's own presets, from `url`. None where there's no file, or it isn't a list of presets */
export async function fetchSite(url) {
  if (!url) return []
  try {
    const response = await fetch(url)
    return response.ok ? valid(await response.json()) : []
  } catch {
    return []
  }
}

/** Each cell's span on a grid of `count` columns, at least one */
export const spans = (cells, count) => cells.map((cell) => Math.max(1, Math.min(count, Math.round((cell * count) / 12))))

/** Twelfths from spans on a grid of `count` columns, the other way round, as a grid is saved as a preset */
export const twelfths = (columns, count) => columns.map((span) => Math.max(1, Math.min(12, Math.round((span * 12) / count))))
