import { describe, expect, it } from 'vitest'
import { blocksOf, builtIn, compoundTracks, modulesOf, spans, twelfths, valid } from '../src/presets.js'

describe('presets', () => {
  it('fits twelfths to a grid of any number of columns', () => {
    expect(spans([6, 6], 12)).toEqual([6, 6])
    expect(spans([8, 4], 6)).toEqual([4, 2])
    expect(spans([3, 3, 3, 3], 2)).toEqual([1, 1, 1, 1])
  })

  it('turns spans back into twelfths', () => {
    expect(twelfths([4, 2], 6)).toEqual([8, 4])
    expect(twelfths([1, 1, 1], 3)).toEqual([4, 4, 4])
  })

  it('reads modules as square, or across and down', () => {
    expect(modulesOf({ modules: 3 })).toEqual([3, 3])
    expect(modulesOf({ modules: [2, 4] })).toEqual([2, 4])
    expect(modulesOf({ cells: [6, 6] })).toBeNull()
    expect(blocksOf({ modules: 2 })).toEqual([[1, 1], [1, 1], [1, 1], [1, 1]])
    expect(blocksOf({ modules: 2, blocks: [[2, 1], 1, 1] })).toEqual([[2, 1], [1, 1], [1, 1]])
  })

  it('lays two grids over each other as one', () => {
    expect(compoundTracks([4, 3])).toEqual([3, 1, 2, 2, 1, 3])
    expect(compoundTracks([2, 3])).toEqual([2, 1, 1, 2])
    expect(compoundTracks([2, 4])).toEqual([1, 1, 1, 1])
  })

  it('keeps only what draws a sound grid', () => {
    const list = [{ name: 'Halves', cells: [6, 6] }, { name: 'Big', cells: [13] }, { cells: [6] }, { name: 'Modules', modules: 4 }, { name: 'Too many', modules: 20 }, { name: 'Empty', cells: [] }]
    expect(valid(list).map(({ name }) => name)).toEqual(['Halves', 'Modules'])
    expect(valid({ not: 'a list' })).toEqual([])
    // Blocks fill the modules exactly, and none is wider or taller than the grid
    expect(valid([{ name: 'Fits', modules: 2, blocks: [[2, 1], 1, 1] }, { name: 'Short', modules: 2, blocks: [1, 1] }, { name: 'Wide', modules: 2, blocks: [[3, 1], 1] }]).map(({ name }) => name)).toEqual(['Fits'])
    expect(valid(builtIn)).toHaveLength(builtIn.length)
  })
})
