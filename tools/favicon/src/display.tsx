import { Icon } from '@parchment/icons/react'
import { Button, Header, Menu, MenuItem, MenuSection, MenuTrigger, Tooltip, TooltipTrigger } from '@parchment/ui'

/** How the canvas shows the outputs, rather than anything about the files */
export interface Display {
  view: 'row' | 'stack'
  masks: boolean
  /** A 4× copy beside each output of 64px or less, so its pixels show */
  scaled: boolean
  /** Each output at its own size in points, rather than fitted for comparing */
  actual: boolean
}

export const defaultDisplay: Display = { view: 'row', masks: true, scaled: true, actual: false }

const toggles = ['masks', 'scaled', 'actual'] as const

/** The display options, by the title */
export function DisplayMenu({ display, onChange }: { display: Display; onChange: (display: Display) => void }) {
  return (
    <MenuTrigger>
      <TooltipTrigger delay={500}>
        <Button variant="ghost" shape="full" aria-label="Display">
          <Icon name="gearshape" />
        </Button>
        <Tooltip>Display</Tooltip>
      </TooltipTrigger>
      <Menu placement="bottom end">
        <MenuSection
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[display.view]}
          onSelectionChange={(keys) => {
            const [view] = keys as Set<Display['view']>
            if (view) onChange({ ...display, view })
          }}
        >
          <Header>View</Header>
          <MenuItem id="row">Row</MenuItem>
          <MenuItem id="stack">Stack</MenuItem>
        </MenuSection>
        <MenuSection
          selectionMode="multiple"
          selectedKeys={toggles.filter((key) => display[key])}
          onSelectionChange={(keys) => {
            const on = keys === 'all' ? new Set(toggles) : keys
            onChange({ ...display, masks: on.has('masks'), scaled: on.has('scaled'), actual: on.has('actual') })
          }}
        >
          <Header>Show</Header>
          <MenuItem id="masks">Masks</MenuItem>
          <MenuItem id="scaled">Scaled copies of small icons</MenuItem>
          <MenuItem id="actual">At actual size</MenuItem>
        </MenuSection>
      </Menu>
    </MenuTrigger>
  )
}
