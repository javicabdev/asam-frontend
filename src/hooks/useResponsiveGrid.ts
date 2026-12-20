import { useCallback, useMemo, useState } from 'react'
import { useMediaQuery, useTheme } from '@mui/material'
import type { GridColumnVisibilityModel, GridDensity } from '@mui/x-data-grid'

export type GridBreakpoint = 'sm' | 'md' | 'lg' | 'xl'

/** Field name -> smallest breakpoint at which the column is shown. */
export type HideBelowRules = Readonly<Record<string, GridBreakpoint>>

// Viewports shorter than this fit very few rows once header and filters are drawn
const SHORT_SCREEN_QUERY = '(max-height: 800px)'

interface ResponsiveGrid {
  /** Controlled visibility model: columns listed in the rules are hidden below their breakpoint. */
  columnVisibilityModel: GridColumnVisibilityModel
  /** Keeps the grid's own column selector working; the choice lasts until the breakpoint changes. */
  onColumnVisibilityModelChange: (model: GridColumnVisibilityModel) => void
  /** True when the viewport is narrower than the given breakpoint. */
  isBelow: (breakpoint: GridBreakpoint) => boolean
  /** Density for grids whose rows hold a single line of content. */
  singleLineDensity: GridDensity
}

/**
 * Shared responsive behaviour for the list screens (DataGrid).
 * Pass a module-level constant as `hideBelow` so the model stays memoized.
 */
export function useResponsiveGrid(hideBelow: HideBelowRules = {}): ResponsiveGrid {
  const theme = useTheme()
  const upSm = useMediaQuery(theme.breakpoints.up('sm'))
  const upMd = useMediaQuery(theme.breakpoints.up('md'))
  const upLg = useMediaQuery(theme.breakpoints.up('lg'))
  const upXl = useMediaQuery(theme.breakpoints.up('xl'))
  const isShortScreen = useMediaQuery(SHORT_SCREEN_QUERY)

  // A manual choice from the grid's column selector only applies to the layout it was made in
  const layoutKey = [upSm, upMd, upLg, upXl].join()
  const [manualChoice, setManualChoice] = useState<{
    layoutKey: string
    model: GridColumnVisibilityModel
  } | null>(null)

  const onColumnVisibilityModelChange = useCallback(
    (model: GridColumnVisibilityModel) => setManualChoice({ layoutKey, model }),
    [layoutKey]
  )

  return useMemo(() => {
    const reached: Record<GridBreakpoint, boolean> = { sm: upSm, md: upMd, lg: upLg, xl: upXl }
    const responsiveModel = Object.fromEntries(
      Object.entries(hideBelow).map(([field, breakpoint]) => [field, reached[breakpoint]])
    )

    return {
      columnVisibilityModel:
        manualChoice?.layoutKey === layoutKey ? manualChoice.model : responsiveModel,
      onColumnVisibilityModelChange,
      isBelow: (breakpoint) => !reached[breakpoint],
      singleLineDensity: isShortScreen ? 'compact' : 'standard',
    }
  }, [
    hideBelow,
    upSm,
    upMd,
    upLg,
    upXl,
    isShortScreen,
    layoutKey,
    manualChoice,
    onColumnVisibilityModelChange,
  ])
}
