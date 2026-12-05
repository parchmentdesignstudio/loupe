// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import { enclosed } from '../src/box.js'

// Each element's box from its data-rect, as left top width height
const rectOf = (element) => {
  const [left, top, width, height] = (element.dataset.rect ?? '0 0 0 0').split(' ').map(Number)
  return { left, top, width, height, right: left + width, bottom: top + height }
}
const ids = (elements) => elements.map((element) => element.id)
const draw = (left, top, right, bottom) => enclosed(document.body, { left, top, right, bottom }, { rectOf })

beforeEach(() => {
  document.body.innerHTML = `
    <main id="main" data-rect="0 0 1000 1000">
      <h1 id="title" data-rect="0 0 1000 100">Tide tables</h1>
      <div id="facts" data-rect="0 200 1000 100">
        <p id="a" data-rect="0 200 300 100"><strong id="a-figure" data-rect="0 200 300 40">4,200</strong></p>
        <p id="b" data-rect="350 200 300 100">312</p>
        <p id="c" data-rect="700 200 300 100">1934</p>
      </div>
      <p id="first" data-rect="0 400 600 100">First</p>
      <p id="second" data-rect="0 500 1000 100">Second</p>
      <script></script>
    </main>`
})

describe('enclosed', () => {
  it('takes what lies wholly inside, and not what’s inside that', () => {
    expect(ids(draw(-5, 390, 1005, 605))).toEqual(['first', 'second'])
  })

  it('leaves what only crosses its edge', () => {
    expect(ids(draw(-5, 390, 1005, 550))).toEqual(['first'])
  })

  it('takes a wrapper whole when it reaches inside it', () => {
    expect(ids(draw(-5, 190, 680, 505))).toEqual(['facts', 'first'])
  })

  it('takes a parent’s children where it only reaches some of them', () => {
    expect(ids(draw(-5, 190, 680, 310))).toEqual(['a', 'b'])
  })

  it('is the parent once it’s around all of its children', () => {
    expect(ids(draw(-5, 190, 1005, 310))).toEqual(['facts'])
  })

  it('is one element on its own', () => {
    expect(ids(draw(340, 190, 660, 310))).toEqual(['b'])
  })

  it('takes what it falls just short of, as a box drawn by hand does', () => {
    expect(ids(draw(20, 395, 960, 595))).toEqual(['first', 'second'])
  })

  it('selects nothing where nothing is wholly inside', () => {
    expect(draw(100, 220, 200, 230)).toEqual([])
  })
})
