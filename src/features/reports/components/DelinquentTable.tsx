import { useState, useMemo } from 'react'
import { Card, CardContent, Box, Typography } from '@mui/material'
import {
  DataGrid,
  GridColDef,
  GridRenderCellParams,
  GridToolbarContainer,
  GridToolbarDensitySelector,
  GridToolbarQuickFilter,
} from '@mui/x-data-grid'
import { esES } from '@mui/x-data-grid/locales'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import {
  Visibility,
  Person,
  Phone as PhoneIcon,
  WhatsApp,
  Email as EmailIcon,
} from '@mui/icons-material'
import { useResponsiveGrid } from '@/hooks/useResponsiveGrid'
import type { HideBelowRules } from '@/hooks/useResponsiveGrid'
import { RowActions } from '@/components/common/RowActions'
import type { RowAction } from '@/components/common/RowActions'
import { MobileCardList, MobileSearchField, PhoneLink } from '@/components/common/MobileCardList'
import { DebtorType } from '../types'
import type { Debtor } from '../types'
import { DebtorTypeChip } from './DebtorTypeChip'
import { formatCurrency } from '../utils/delinquentFormatters'
import { getDebtorId } from '../utils/debtorId'
import { buildMailtoUrl, buildWhatsAppUrl, getDebtorContactMember } from '../utils/debtReminder'

// Debtor, debt and actions always stay visible
const HIDE_BELOW: HideBelowRules = {
  memberNumber: 'sm',
  contact: 'md',
  type: 'lg',
}

interface DelinquentTableProps {
  debtors: Debtor[]
  loading: boolean
  onViewDetails: (debtor: Debtor) => void
}

/**
 * Obtiene el nombre del deudor
 */
function getDebtorName(debtor: Debtor): string {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return `${debtor.member.firstName} ${debtor.member.lastName}`
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    // Remove "Familia " prefix if it exists
    return debtor.family.familyName.replace(/^Familia\s+/i, '')
  }
  return '-'
}

/**
 * Obtiene el número de socio del deudor
 */
function getDebtorMemberNumber(debtor: Debtor): string {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return debtor.member.memberNumber
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    return debtor.family.primaryMember.memberNumber
  }
  return '-'
}

/**
 * Obtiene la información de contacto del deudor (teléfono prioritario)
 */
function getDebtorContact(debtor: Debtor): string {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return debtor.member.phone || debtor.member.email || '-'
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    return (
      debtor.family.primaryMember.phone ||
      debtor.family.primaryMember.email ||
      '-'
    )
  }
  return '-'
}

/**
 * Obtiene el ID del socio para navegar a sus detalles
 */
function getMemberId(debtor: Debtor): string | null {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return debtor.member.id
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    return debtor.family.primaryMember.id
  }
  return null
}

/**
 * Tabla principal del informe de morosos usando DataGrid
 */
export function DelinquentTable({
  debtors,
  loading,
  onViewDetails,
}: DelinquentTableProps) {
  const { t } = useTranslation('reports')
  const navigate = useNavigate()
  const { columnVisibilityModel, onColumnVisibilityModelChange, isBelow, singleLineDensity } =
    useResponsiveGrid(HIDE_BELOW)
  const compactActions = isBelow('lg')
  const isPhone = isBelow('sm')
  const [mobileSearch, setMobileSearch] = useState('')
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  })

  // Custom Toolbar component
  function CustomToolbar() {
    return (
      <GridToolbarContainer sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <GridToolbarDensitySelector />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <GridToolbarQuickFilter debounceMs={500} />
        </Box>
      </GridToolbarContainer>
    )
  }

  // Custom locale text for DataGrid
  const customLocaleText = useMemo(
    () => ({
      ...esES.components.MuiDataGrid.defaultProps.localeText,
      toolbarColumns: t('delinquent.table.toolbar.columns'),
      toolbarFilters: t('delinquent.table.toolbar.filters'),
      toolbarDensity: t('delinquent.table.toolbar.density'),
      toolbarQuickFilterPlaceholder: t('delinquent.table.toolbar.search'),
      // Filter operators
      filterOperatorContains: t('delinquent.table.filterOperators.contains'),
      filterOperatorEquals: t('delinquent.table.filterOperators.equals'),
      filterOperatorStartsWith: t('delinquent.table.filterOperators.startsWith'),
      filterOperatorEndsWith: t('delinquent.table.filterOperators.endsWith'),
      filterOperatorIsEmpty: t('delinquent.table.filterOperators.isEmpty'),
      filterOperatorIsNotEmpty: t('delinquent.table.filterOperators.isNotEmpty'),
      filterOperatorIsAnyOf: t('delinquent.table.filterOperators.isAnyOf'),
      // Filter panel
      filterPanelColumns: t('delinquent.table.filterPanel.columns'),
      filterPanelOperator: t('delinquent.table.filterPanel.operator'),
      filterPanelInputLabel: t('delinquent.table.filterPanel.value'),
      filterPanelInputPlaceholder: t('delinquent.table.filterPanel.filterValue'),
      // Pagination
      MuiTablePagination: {
        labelRowsPerPage: t('delinquent.table.rowsPerPage'),
        labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
          t('delinquent.table.displayedRows', { from, to, count: count !== -1 ? count : to }),
      },
    }),
    [t]
  )

  const buildMenuActions = (debtor: Debtor): RowAction[] => {
    const memberId = getMemberId(debtor)
    const actions: RowAction[] = [
      {
        key: 'debt',
        label: t('delinquent.actions.viewDebtDetails'),
        icon: <Visibility />,
        onClick: () => onViewDetails(debtor),
      },
    ]

    if (memberId) {
      actions.push({
        key: 'member',
        label: t('delinquent.actions.viewMemberDetails'),
        icon: <Person />,
        onClick: () => void navigate(`/members/${memberId}`),
      })
    }

    return actions
  }

  // Both always shown, so the admin picks; each one is disabled without its contact data
  const buildReminderActions = (debtor: Debtor): RowAction[] => {
    const contactMember = getDebtorContactMember(debtor)
    const message = t('delinquent.reminder.message', {
      name: contactMember?.firstName ?? '',
      amount: formatCurrency(debtor.totalDebt),
    })
    const whatsAppUrl = buildWhatsAppUrl(contactMember?.phone, message)
    const mailtoUrl = buildMailtoUrl(
      contactMember?.email,
      t('delinquent.reminder.emailSubject'),
      message
    )

    return [
      {
        key: 'whatsapp',
        label: whatsAppUrl ? t('delinquent.actions.sendWhatsApp') : t('delinquent.reminder.noPhone'),
        icon: <WhatsApp />,
        color: 'success',
        disabled: !whatsAppUrl,
        onClick: () => {
          if (whatsAppUrl) window.open(whatsAppUrl, '_blank', 'noopener,noreferrer')
        },
      },
      {
        key: 'email',
        label: mailtoUrl ? t('delinquent.actions.sendEmail') : t('delinquent.reminder.noEmail'),
        icon: <EmailIcon />,
        color: 'primary',
        disabled: !mailtoUrl,
        onClick: () => {
          if (mailtoUrl) window.open(mailtoUrl, '_self')
        },
      },
    ]
  }

  const buildActions = (debtor: Debtor): RowAction[] => [
    ...buildMenuActions(debtor),
    ...buildReminderActions(debtor),
  ]

  const columns: GridColDef<Debtor>[] = [
    {
      field: 'memberNumber',
      headerName: t('delinquent.table.memberNumber'),
      width: 100,
      valueGetter: (_value, row) => getDebtorMemberNumber(row),
    },
    {
      field: 'name',
      headerName: t('delinquent.table.debtor'),
      flex: 1,
      minWidth: 140,
      valueGetter: (_value, row) => getDebtorName(row),
    },
    {
      field: 'type',
      headerName: t('delinquent.table.type'),
      width: 120,
      renderCell: (params: GridRenderCellParams<Debtor>) => (
        <DebtorTypeChip type={params.row.type as DebtorType} />
      ),
    },
    {
      field: 'contact',
      headerName: t('delinquent.table.contact'),
      flex: 1,
      minWidth: 150,
      valueGetter: (_value, row) => getDebtorContact(row),
      renderCell: (params: GridRenderCellParams<Debtor>) => {
        const contact = getDebtorContact(params.row)
        if (contact === '-') return '-'

        // Check if it's a phone number (prioritized now)
        const isPhone = params.row.type === 'INDIVIDUAL'
          ? !!params.row.member?.phone
          : !!params.row.family?.primaryMember.phone

        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {isPhone && <PhoneIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />}
            <Typography variant="body2" noWrap>
              {contact}
            </Typography>
          </Box>
        )
      },
    },
    {
      field: 'totalDebt',
      headerName: t('delinquent.table.totalDebt'),
      width: 110,
      align: 'right',
      headerAlign: 'right',
      valueGetter: (_value, row) => formatCurrency(row.totalDebt),
    },
    {
      field: 'actions',
      headerName: t('delinquent.table.actions'),
      // No room for the title next to a single menu button
      renderHeader: compactActions ? () => null : undefined,
      width: compactActions ? 56 : 172,
      align: 'center',
      headerAlign: 'center',
      sortable: false,
      renderCell: (params: GridRenderCellParams<Debtor>) => (
        <RowActions
          actions={buildActions(params.row)}
          collapsed={compactActions}
          menuLabel={t('delinquent.table.actions')}
        />
      ),
    },
  ]

  // The grid's quick filter has no phone equivalent: filter by name or number here
  const normalizedSearch = mobileSearch.trim().toLowerCase()
  const mobileDebtors = normalizedSearch
    ? debtors.filter((debtor) =>
        `${getDebtorName(debtor)} ${getDebtorMemberNumber(debtor)}`
          .toLowerCase()
          .includes(normalizedSearch)
      )
    : debtors

  const renderDebtorCard = (debtor: Debtor) => {
    const contact = getDebtorContact(debtor)
    const phone =
      debtor.type === 'INDIVIDUAL' ? debtor.member?.phone : debtor.family?.primaryMember.phone

    return (
      <>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          <Typography variant="subtitle2" noWrap sx={{ flex: 1, minWidth: 0 }}>
            {getDebtorName(debtor)}
          </Typography>
          <Typography variant="subtitle2" sx={{ color: 'error.main', whiteSpace: 'nowrap' }}>
            {formatCurrency(debtor.totalDebt)}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.25 }}>
          <Typography variant="body2" color="text.secondary">
            {getDebtorMemberNumber(debtor)}
          </Typography>
          <DebtorTypeChip type={debtor.type as DebtorType} />
        </Box>
        {contact !== '-' && (
          <Box sx={{ mt: 0.25 }}>
            {phone ? (
              <PhoneLink phone={phone} />
            ) : (
              <Typography variant="body2" color="text.secondary" noWrap>
                {contact}
              </Typography>
            )}
          </Box>
        )}
      </>
    )
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1, minHeight: 300, display: 'flex', flexDirection: 'column', p: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box sx={{ width: '100%', height: '100%', flex: 1, minHeight: 300 }}>
          {isPhone ? (
            <MobileCardList
              items={mobileDebtors}
              getKey={getDebtorId}
              renderContent={renderDebtorCard}
              getActions={buildMenuActions}
              // One tap on a phone: the reminders must not hide in the menu
              getDirectActions={buildReminderActions}
              actionsLabel={t('delinquent.table.actions')}
              onItemClick={onViewDetails}
              loading={loading}
              emptyText={t('delinquent.noData')}
              formatDisplayedRows={(range) => t('delinquent.table.displayedRows', range)}
              toolbar={
                <MobileSearchField
                  placeholder={t('delinquent.table.toolbar.search')}
                  onChange={setMobileSearch}
                />
              }
            />
          ) : (
            <DataGrid
              disableEval
              rows={debtors}
              columns={columns}
              loading={loading}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              pageSizeOptions={[10, 25, 50, 100]}
              disableRowSelectionOnClick
              getRowId={(row) => getDebtorId(row)}
              onRowClick={(params) => onViewDetails(params.row as Debtor)}
              columnVisibilityModel={columnVisibilityModel}
              onColumnVisibilityModelChange={onColumnVisibilityModelChange}
              initialState={{ density: singleLineDensity }}
              slots={{
                toolbar: CustomToolbar,
              }}
              localeText={customLocaleText}
              sx={{
                height: '100%',
                '& .MuiDataGrid-cell:focus': {
                  outline: 'none',
                },
                '& .MuiDataGrid-row:hover': {
                  cursor: 'pointer',
                },
              }}
              showToolbar
            />
          )}
        </Box>
      </CardContent>
    </Card>
  )
}
