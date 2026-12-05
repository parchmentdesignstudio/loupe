import { defineToolbarApp } from 'astro/toolbar'
import { mount } from './lib/grid.js'

export default defineToolbarApp({
  init(_canvas, app) {
    // Closing Grid from its own panel turns its button in the toolbar off as well
    const grid = mount({ ...window.parchmentGridOptions, launcher: false, onToggle: (on) => app.toggleState({ state: on }) })
    app.onToggled(({ state }) => grid.toggle(state))
  },
})
