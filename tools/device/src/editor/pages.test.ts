import { describe, expect, it } from 'vitest'
import { createDevice, defaultArtboard, defaultLibrary, duplicateImage, nextPageName, nextProjectName, renameProject, scrollRange, type Doc } from './document'

// mcknny’s desktop: a 1440 × 868 screen, and a page captured at 2x, 1440 by 3000 points
const page: Doc = {
  version: 1,
  artboard: defaultArtboard,
  theme: 'light',
  guides: [],
  devices: [createDevice('desktop', { width: 1200, screen: 'shot' })],
}
const sizes = new Map([['shot', { width: 2880, height: 6000 }]])

describe('names', () => {
  it('numbers projects and pages on from the highest', () => {
    const library = defaultLibrary()
    expect(library.projects[0].name).toBe('project-01')
    expect(library.projects[0].pages[0].name).toBe('project-01-01')
    expect(nextProjectName(library)).toBe('project-02')
    expect(nextPageName({ ...library.projects[0], pages: [{ ...library.projects[0].pages[0], name: 'project-01-07' }] })).toBe('project-01-08')
  })

  it('takes pages named for a project along when it’s renamed, and leaves the rest', () => {
    const project = defaultLibrary().projects[0]
    const renamed = renameProject({ ...project, pages: [...project.pages, { ...project.pages[0], id: 'b', name: 'hero' }] }, 'acme')
    expect(renamed.pages.map((each) => each.name)).toEqual(['acme-01', 'hero'])
  })
})

describe('crops', () => {
  it('scrolls as far as the screenshot covers the screen, less the screen', () => {
    expect(scrollRange(page.devices[0], sizes.get('shot')!)).toBe(3000 - 868)
  })

  it('moves each screenshot on by a screen, less the overlap, to its bottom', () => {
    const second = duplicateImage(page, sizes, 0)
    expect(second.devices[0].offset).toBe(-868)
    expect(second.devices[0].id).not.toBe(page.devices[0].id)
    expect(duplicateImage(page, sizes, 100).devices[0].offset).toBe(-768)
    const third = duplicateImage(duplicateImage(second, sizes, 0), sizes, 0)
    expect(third.devices[0].offset).toBe(-(3000 - 868))
  })

  it('copies a page as it is once nothing can scroll further', () => {
    const bottom = { ...page, devices: [{ ...page.devices[0], offset: -(3000 - 868) }] }
    const blank = { ...page, devices: [createDevice('phone')] }
    expect(duplicateImage(bottom, sizes, 0).devices[0].offset).toBe(-(3000 - 868))
    expect(duplicateImage(blank, sizes, 0).devices).toHaveLength(1)
  })
})
