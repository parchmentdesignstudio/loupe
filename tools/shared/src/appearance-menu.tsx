import { Icon } from '@parchment/icons/react'
import { type Appearance, Button, Menu, MenuItem, MenuTrigger, Tooltip, TooltipTrigger, type TooltipProps, useAppearance } from '@parchment/ui'

/** Light, dark, or as the system has it, for the whole tool. The devices’ own light or dark is something else */
export function AppearanceMenu({ placement = 'bottom' }: { placement?: TooltipProps['placement'] }) {
  const [appearance, setAppearance] = useAppearance()
  return (
    <MenuTrigger>
      <TooltipTrigger delay={500}>
        <Button variant="ghost" shape="full" aria-label="Appearance">
          <Icon name={appearance === 'dark' ? 'moon' : appearance === 'light' ? 'sun-max' : 'sun-horizon'} />
        </Button>
        <Tooltip placement={placement}>Appearance</Tooltip>
      </TooltipTrigger>
      <Menu
        placement="bottom end"
        selectionMode="single"
        selectedKeys={[appearance]}
        onSelectionChange={(keys) => {
          const [next] = keys as Set<Appearance>
          if (next) setAppearance(next)
        }}
      >
        <MenuItem id="light">Light</MenuItem>
        <MenuItem id="auto">Auto</MenuItem>
        <MenuItem id="dark">Dark</MenuItem>
      </Menu>
    </MenuTrigger>
  )
}
