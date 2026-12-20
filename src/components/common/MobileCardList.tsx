import { useState } from 'react'
import type { ChangeEvent, MouseEvent, ReactNode } from 'react'
import {
  Box,
  Card,
  CardActionArea,
  InputAdornment,
  LinearProgress,
  Link,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from '@mui/material'
import { Phone as PhoneIcon, Search as SearchIcon } from '@mui/icons-material'

import { RowActions } from './RowActions'
import type { RowAction } from './RowActions'

const CLIENT_PAGE_SIZE = 25

interface ServerPagination {
  count: number
  /** 1-based, as the list hooks use it. */
  page: number
  pageSize: number
  onPageChange: (page: number) => void
}

interface MobileCardListProps<T> {
  items: T[]
  getKey: (item: T) => string
  /** Body of the card: keep it to two or three short lines. */
  renderContent: (item: T) => ReactNode
  getActions?: (item: T) => RowAction[]
  /** Actions shown as buttons on the card itself, for the ones worth a single tap. */
  getDirectActions?: (item: T) => RowAction[]
  /** Accessible name of each card's actions menu. */
  actionsLabel: string
  onItemClick?: (item: T) => void
  isDimmed?: (item: T) => boolean
  loading: boolean
  emptyText: string
  /** Translated "1-25 of 94" text of the pager. */
  formatDisplayedRows: (range: { from: number; to: number; count: number }) => string
  /** Search field and buttons shown above the cards. */
  toolbar?: ReactNode
  /** Omit when `items` holds every row: the list then pages them itself. */
  pagination?: ServerPagination
  /** Leave room to scroll the last card clear of a floating button. */
  reserveFabSpace?: boolean
}

/**
 * Phone replacement for a DataGrid: one card per row, readable without
 * horizontal scroll. Wide screens keep using the grid.
 */
export function MobileCardList<T>({
  items,
  getKey,
  renderContent,
  getActions,
  getDirectActions,
  actionsLabel,
  onItemClick,
  isDimmed,
  loading,
  emptyText,
  formatDisplayedRows,
  toolbar,
  pagination,
  reserveFabSpace = false,
}: MobileCardListProps<T>) {
  const [clientPage, setClientPage] = useState(1)

  const lastClientPage = Math.max(1, Math.ceil(items.length / CLIENT_PAGE_SIZE))
  // Filtering can leave the current page past the end
  const safeClientPage = Math.min(clientPage, lastClientPage)

  const paging: ServerPagination = pagination ?? {
    count: items.length,
    page: safeClientPage,
    pageSize: CLIENT_PAGE_SIZE,
    onPageChange: setClientPage,
  }
  const visibleItems = pagination
    ? items
    : items.slice((safeClientPage - 1) * CLIENT_PAGE_SIZE, safeClientPage * CLIENT_PAGE_SIZE)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', minHeight: 0 }}>
      {toolbar && <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 1 }}>{toolbar}</Box>}

      <Box sx={{ height: 4 }}>{loading && <LinearProgress />}</Box>

      <Stack
        component="ul"
        spacing={1}
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          listStyle: 'none',
          m: 0,
          px: 1,
          pt: toolbar ? 0 : 1,
          pb: reserveFabSpace ? 9 : 1,
        }}
      >
        {!loading && visibleItems.length === 0 && (
          <Typography component="li" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
            {emptyText}
          </Typography>
        )}

        {visibleItems.map((item) => {
          const content = <Box sx={{ px: 1.5, py: 1 }}>{renderContent(item)}</Box>

          return (
            <Card
              key={getKey(item)}
              component="li"
              variant="outlined"
              sx={{
                display: 'flex',
                alignItems: 'stretch',
                // Cards keep their height; the list scrolls instead
                flexShrink: 0,
                opacity: isDimmed?.(item) ? 0.7 : 1,
              }}
            >
              {onItemClick ? (
                <CardActionArea onClick={() => onItemClick(item)} sx={{ flex: 1, minWidth: 0 }}>
                  {content}
                </CardActionArea>
              ) : (
                <Box sx={{ flex: 1, minWidth: 0 }}>{content}</Box>
              )}
              {(getActions || getDirectActions) && (
                <Box sx={{ display: 'flex', alignItems: 'center', pr: 0.5 }}>
                  {getDirectActions && (
                    <RowActions
                      actions={getDirectActions(item)}
                      collapsed={false}
                      menuLabel={actionsLabel}
                    />
                  )}
                  {getActions && (
                    <RowActions actions={getActions(item)} collapsed menuLabel={actionsLabel} />
                  )}
                </Box>
              )}
            </Card>
          )
        })}
      </Stack>

      <TablePagination
        component="div"
        count={paging.count}
        page={paging.page - 1}
        rowsPerPage={paging.pageSize}
        rowsPerPageOptions={[]}
        onPageChange={(_event, newPage) => paging.onPageChange(newPage + 1)}
        labelDisplayedRows={({ from, to, count }) =>
          formatDisplayedRows({ from, to, count: count !== -1 ? count : to })
        }
        sx={{ borderTop: 1, borderColor: 'divider', flexShrink: 0 }}
      />
    </Box>
  )
}

interface MobileSearchFieldProps {
  initialValue?: string
  placeholder: string
  onChange: (value: string) => void
}

/** Full-width search box for the toolbar of a card list. */
export function MobileSearchField({
  initialValue = '',
  placeholder,
  onChange,
}: MobileSearchFieldProps) {
  const [value, setValue] = useState(initialValue)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
    onChange(event.target.value)
  }

  return (
    <TextField
      fullWidth
      size="small"
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        },
        htmlInput: { 'aria-label': placeholder },
      }}
    />
  )
}

// A tap on the number calls; it must not also open the card
const stopCardClick = (event: MouseEvent) => event.stopPropagation()

/** Phone number that starts a call when tapped. */
export function PhoneLink({ phone }: { phone: string }) {
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center' }}>
      <PhoneIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
      <Link
        href={`tel:${phone.replace(/\s+/g, '')}`}
        variant="body2"
        underline="hover"
        onClick={stopCardClick}
      >
        {phone}
      </Link>
    </Box>
  )
}
