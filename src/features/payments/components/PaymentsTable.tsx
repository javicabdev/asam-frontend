import { useCallback, useRef, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  DataGrid,
  GridColDef,
  GridPaginationModel,
  GridRowParams,
  GridSortModel,
  GridToolbarContainer,
  GridToolbarDensitySelector,
} from '@mui/x-data-grid'
import { esES } from '@mui/x-data-grid/locales'
import { Box, Chip, Typography, useTheme, TextField, InputAdornment } from '@mui/material'
import {
  Visibility as VisibilityIcon,
  CheckCircleOutlined as ConfirmIcon,
  Block as CancelIcon,
  Receipt as ReceiptIcon,
  Search as SearchIcon,
} from '@mui/icons-material'

import { useResponsiveGrid } from '@/hooks/useResponsiveGrid'
import type { HideBelowRules } from '@/hooks/useResponsiveGrid'
import { RowActions } from '@/components/common/RowActions'
import { MobileCardList, MobileSearchField } from '@/components/common/MobileCardList'
import type { RowAction } from '@/components/common/RowActions'
import { PaymentStatusChip } from './PaymentStatusChip'
import type { PaymentListItem } from '../types'

// On a phone only member, amount, status and actions remain
const HIDE_BELOW: HideBelowRules = {
  memberNumber: 'md',
  membershipFeeYear: 'lg',
}

interface PaymentsTableProps {
  payments: PaymentListItem[]
  totalCount: number
  loading: boolean
  page: number
  pageSize: number
  searchTerm?: string
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
  onSortChange?: (field: string, direction: 'ASC' | 'DESC' | null) => void
  onSearchChange?: (searchTerm: string) => void
  onRowClick?: (payment: PaymentListItem) => void
  onConfirmClick?: (payment: PaymentListItem) => void
  onCancelClick?: (payment: PaymentListItem) => void
  onDownloadReceipt?: (payment: PaymentListItem) => void
  isAdmin?: boolean
}

// Custom Toolbar component
interface CustomToolbarProps {
  searchTerm?: string
  onSearchChange?: (searchTerm: string) => void
}

declare module '@mui/x-data-grid' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface ToolbarPropsOverrides extends CustomToolbarProps {}
}

function CustomToolbar({ searchTerm = '', onSearchChange }: CustomToolbarProps) {
  const { t } = useTranslation('payments')
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm)

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setLocalSearchTerm(value)
    if (onSearchChange) {
      onSearchChange(value)
    }
  }

  return (
    <GridToolbarContainer sx={{ justifyContent: 'space-between' }}>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <GridToolbarDensitySelector />
      </Box>

      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder={t('table.toolbar.search')}
          value={localSearchTerm}
          onChange={handleSearchChange}
          slotProps={{ input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          } }}
          sx={{ minWidth: 200 }}
        />
      </Box>
    </GridToolbarContainer>
  )
}

/**
 * Table component to display payments with DataGrid
 */
export function PaymentsTable({
  payments,
  totalCount,
  loading,
  page,
  pageSize,
  searchTerm = '',
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onSearchChange,
  onRowClick,
  onConfirmClick,
  onCancelClick,
  onDownloadReceipt,
  isAdmin = false,
}: PaymentsTableProps) {
  const { t, i18n } = useTranslation('payments')
  const theme = useTheme()
  const { columnVisibilityModel, onColumnVisibilityModelChange, isBelow } =
    useResponsiveGrid(HIDE_BELOW)
  const compactActions = isBelow('lg')
  const isPhone = isBelow('sm')

  // Track if we initiated the change (to ignore reflection events)
  const changingRef = useRef(false)

  // Debounce timer for search
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null)

  // Format currency to EUR
  const formatCurrency = (amount: number): string => {
    const locale = i18n.language === 'wo' ? 'fr-SN' : i18n.language === 'fr' ? 'fr-FR' : 'es-ES'
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
    }).format(amount)
  }

  // Handle search change with debouncing
  const handleSearchChange = useCallback((searchValue: string) => {
    // Clear existing debounce timer
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current)
    }

    // Set new debounce timer
    searchDebounceRef.current = setTimeout(() => {
      if (onSearchChange) {
        onSearchChange(searchValue)
      }
    }, 500) // 500ms debounce
  }, [onSearchChange])

  // Filter payments locally by search term
  const filteredPayments = useMemo(() => {
    if (!searchTerm || searchTerm.trim() === '') {
      return payments
    }

    const lowerSearchTerm = searchTerm.toLowerCase().trim()
    return payments.filter((payment) => {
      const memberName = payment.memberName.toLowerCase()
      const memberNumber = payment.memberNumber.toLowerCase()

      return (
        memberName.includes(lowerSearchTerm) ||
        memberNumber.includes(lowerSearchTerm)
      )
    })
  }, [payments, searchTerm])

  const buildActions = (payment: PaymentListItem): RowAction[] => {
    const status = payment.status.toUpperCase()
    const actions: RowAction[] = [
      {
        key: 'view',
        label: t('table.viewDetails'),
        icon: <VisibilityIcon fontSize="small" />,
        onClick: () => onRowClick?.(payment),
      },
    ]

    if (status === 'PAID') {
      actions.push({
        key: 'receipt',
        label: t('table.downloadReceipt'),
        icon: <ReceiptIcon fontSize="small" />,
        color: 'primary',
        onClick: () => onDownloadReceipt?.(payment),
      })
    }

    if (isAdmin && status === 'PENDING') {
      actions.push({
        key: 'confirm',
        label: t('table.confirmPayment'),
        icon: <ConfirmIcon fontSize="small" />,
        color: 'success',
        onClick: () => onConfirmClick?.(payment),
      })

      if (onCancelClick) {
        actions.push({
          key: 'cancel',
          label: t('table.cancelPayment'),
          icon: <CancelIcon fontSize="small" />,
          color: 'error',
          onClick: () => onCancelClick(payment),
        })
      }
    }

    return actions
  }

  // Column definitions
  const columns: GridColDef<PaymentListItem>[] = [
    {
      field: 'memberNumber',
      headerName: t('table.memberNumber'),
      width: 100,
      sortable: true,
    },
    {
      field: 'memberName',
      headerName: t('table.member'),
      flex: 1,
      minWidth: isPhone ? 110 : 160,
      sortable: true,
      renderCell: (params) => (
        <Box>
          <Box sx={{ fontWeight: 500 }}>{params.value}</Box>
          {params.row.familyName && (
            <Chip
              label={t('table.family')}
              size="small"
              sx={{
                height: 18,
                fontSize: '0.65rem',
                mt: 0.5,
                backgroundColor: theme.palette.info.light,
                color: theme.palette.info.contrastText,
              }}
            />
          )}
        </Box>
      ),
    },
    {
      field: 'amount',
      headerName: t('table.amount'),
      width: isPhone ? 96 : 110,
      sortable: true,
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Box sx={{ fontWeight: 600, color: theme.palette.success.main }}>
          {formatCurrency(params.row.amount)}
        </Box>
      ),
    },
    {
      field: 'membershipFeeYear',
      headerName: t('table.annualFee'),
      width: 130,
      sortable: true,
      renderCell: (params) => {
        if (!params.value) return t('table.otherPayment')
        return t('table.annualFeeYear', { year: params.value })
      },
    },
    {
      field: 'status',
      headerName: t('table.status'),
      width: isPhone ? 110 : 130,
      sortable: true,
      renderCell: (params) => <PaymentStatusChip status={params.row.status} />,
    },
    {
      field: 'actions',
      headerName: t('table.actions'),
      // No room for the title next to a single menu button
      renderHeader: compactActions ? () => null : undefined,
      width: compactActions ? 56 : isAdmin ? 240 : 150,
      sortable: false,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <RowActions
          actions={buildActions(params.row)}
          collapsed={compactActions}
          menuLabel={t('table.actions')}
        />
      ),
    },
  ]

  // Handle pagination changes
  const handlePaginationChange = useCallback(
    (model: GridPaginationModel) => {
      // Ignore events while we're changing props (reflection from our own updates)
      if (changingRef.current) {
        return
      }

      const targetPage = model.page + 1 // Convert from 0-based to 1-based

      // Check what changed
      const sizeChanged = model.pageSize !== pageSize
      const pageChanged = targetPage !== page

      // Set flag before calling handlers
      changingRef.current = true

      try {
        // Priority 1: Handle pageSize change (resets to page 1)
        if (sizeChanged) {
          onPageSizeChange(model.pageSize)
          return
        }

        // Priority 2: Handle page change (only if size didn't change)
        if (pageChanged) {
          onPageChange(targetPage)
        }
      } finally {
        // Reset flag after a tick (allow React to update)
        setTimeout(() => {
          changingRef.current = false
        }, 0)
      }
    },
    [page, pageSize, onPageChange, onPageSizeChange]
  )

  // Handle sort changes
  const handleSortChange = (model: GridSortModel) => {
    if (!onSortChange) return

    if (model.length === 0) {
      onSortChange('', null)
    } else {
      const { field, sort } = model[0]
      onSortChange(field, sort?.toUpperCase() as 'ASC' | 'DESC')
    }
  }

  // Handle row click
  const handleRowClick = (params: GridRowParams<PaymentListItem>) => {
    onRowClick?.(params.row)
  }

  // Custom locale text for DataGrid
  const customLocaleText = useMemo(
    () => ({
      ...esES.components.MuiDataGrid.defaultProps.localeText,
      toolbarColumns: t('table.toolbar.columns'),
      toolbarFilters: t('table.toolbar.filters'),
      toolbarDensity: t('table.toolbar.density'),
      toolbarQuickFilterPlaceholder: t('table.toolbar.search'),
      // Filter operators
      filterOperatorContains: t('table.filterOperators.contains'),
      filterOperatorEquals: t('table.filterOperators.equals'),
      filterOperatorStartsWith: t('table.filterOperators.startsWith'),
      filterOperatorEndsWith: t('table.filterOperators.endsWith'),
      filterOperatorIsEmpty: t('table.filterOperators.isEmpty'),
      filterOperatorIsNotEmpty: t('table.filterOperators.isNotEmpty'),
      filterOperatorIsAnyOf: t('table.filterOperators.isAnyOf'),
      // Filter panel
      filterPanelColumns: t('table.filterPanel.columns'),
      filterPanelOperator: t('table.filterPanel.operator'),
      filterPanelInputLabel: t('table.filterPanel.value'),
      filterPanelInputPlaceholder: t('table.filterPanel.filterValue'),
      MuiTablePagination: {
        labelRowsPerPage: t('table.rowsPerPage'),
        labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
          t('table.displayedRows', { from, to, count: count !== -1 ? count : to }),
      },
    }),
    [t]
  )

  // A grid cannot show enough on a phone: one card per payment instead
  if (isPhone) {
    return (
      <Box sx={{ width: '100%', height: '100%' }}>
        <MobileCardList
          items={filteredPayments}
          getKey={(payment) => payment.id}
          renderContent={(payment) => (
            <>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle2" noWrap sx={{ flex: 1, minWidth: 0 }}>
                  {payment.memberName}
                </Typography>
                <PaymentStatusChip status={payment.status} />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.25 }}>
                <Typography variant="body2" color="text.secondary" noWrap sx={{ flex: 1, minWidth: 0 }}>
                  {payment.memberNumber} ·{' '}
                  {payment.membershipFeeYear
                    ? t('table.annualFeeYear', { year: payment.membershipFeeYear })
                    : t('table.otherPayment')}
                </Typography>
                <Typography variant="subtitle2" sx={{ color: 'success.main', whiteSpace: 'nowrap' }}>
                  {formatCurrency(payment.amount)}
                </Typography>
              </Box>
            </>
          )}
          getActions={buildActions}
          actionsLabel={t('table.actions')}
          onItemClick={onRowClick}
          loading={loading}
          emptyText={t('table.empty')}
          formatDisplayedRows={(range) => t('table.displayedRows', range)}
          toolbar={
            <MobileSearchField
              initialValue={searchTerm}
              placeholder={t('table.toolbar.search')}
              onChange={handleSearchChange}
            />
          }
          pagination={{ count: totalCount, page, pageSize, onPageChange }}
        />
      </Box>
    )
  }

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <DataGrid
        disableEval
        rows={filteredPayments}
        columns={columns}
        loading={loading}
        pageSizeOptions={[10, 25, 50, 100]}
        paginationMode="server"
        sortingMode="server"
        rowCount={totalCount}
        paginationModel={{
          page: page - 1, // DataGrid uses 0-based indexing
          pageSize,
        }}
        onPaginationModelChange={handlePaginationChange}
        onSortModelChange={handleSortChange}
        onRowClick={handleRowClick}
        columnVisibilityModel={columnVisibilityModel}
        onColumnVisibilityModelChange={onColumnVisibilityModelChange}
        disableRowSelectionOnClick
        slots={{
          toolbar: CustomToolbar,
        }}
        slotProps={{
          toolbar: {
            searchTerm,
            onSearchChange: handleSearchChange,
          },
        }}
        localeText={customLocaleText}
        sx={{
          cursor: 'pointer',
          '& .MuiDataGrid-row': {
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          },
          // Header styling
          '& .MuiDataGrid-columnHeader': {
            backgroundColor:
              theme.palette.mode === 'light' ? theme.palette.grey[100] : theme.palette.grey[900],
            fontWeight: 'bold',
            borderBottom: `1px solid ${theme.palette.divider}`,
          },
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 600,
          },
          // Cell styling
          '& .MuiDataGrid-cell': {
            borderBottom: `1px solid ${theme.palette.divider}`,
          },
          // Footer styling
          '& .MuiDataGrid-footerContainer': {
            backgroundColor:
              theme.palette.mode === 'light' ? theme.palette.grey[50] : theme.palette.grey[900],
            borderTop: `1px solid ${theme.palette.divider}`,
          },
          // Empty overlay
          '& .MuiDataGrid-overlay': {
            backgroundColor:
              theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.9)',
          },
        }}
        showToolbar
      />
    </Box>
  )
}
