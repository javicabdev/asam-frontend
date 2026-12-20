import { useState } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import {
  Box,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
} from '@mui/material'
import type { IconButtonProps } from '@mui/material'
import { MoreVert as MoreVertIcon } from '@mui/icons-material'

export interface RowAction {
  key: string
  /** Tooltip when inline, item text when collapsed. Explain here why an action is disabled. */
  label: string
  icon: ReactElement
  onClick: () => void
  disabled?: boolean
  color?: IconButtonProps['color']
}

interface RowActionsProps {
  actions: RowAction[]
  /** Group the actions under a single "more" button (narrow screens). */
  collapsed: boolean
  /** Accessible name of the "more" button. */
  menuLabel: string
}

// Rows are clickable: an action must never trigger the row's own click
const stopRowClick = (event: MouseEvent) => event.stopPropagation()

/**
 * Per-row actions of a list. Inline icon buttons on wide screens,
 * a single menu on narrow ones so they stay reachable without horizontal scroll.
 */
export function RowActions({ actions, collapsed, menuLabel }: RowActionsProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  if (!collapsed) {
    return (
      <Box sx={{ display: 'flex', gap: 0.5 }}>
        {actions.map((action) => (
          <Tooltip key={action.key} title={action.label}>
            <span>
              <IconButton
                size="small"
                aria-label={action.label}
                color={action.color}
                disabled={action.disabled}
                onClick={(event) => {
                  stopRowClick(event)
                  action.onClick()
                }}
              >
                {action.icon}
              </IconButton>
            </span>
          </Tooltip>
        ))}
      </Box>
    )
  }

  return (
    <>
      <IconButton
        size="small"
        aria-label={menuLabel}
        aria-haspopup="menu"
        onClick={(event) => {
          stopRowClick(event)
          setAnchorEl(event.currentTarget)
        }}
      >
        <MoreVertIcon fontSize="small" />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        onClick={stopRowClick}
      >
        {actions.map((action) => (
          <MenuItem
            key={action.key}
            disabled={action.disabled}
            onClick={() => {
              setAnchorEl(null)
              action.onClick()
            }}
          >
            <ListItemIcon>{action.icon}</ListItemIcon>
            <ListItemText>{action.label}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
