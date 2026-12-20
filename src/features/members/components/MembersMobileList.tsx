import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Chip, CircularProgress, Fab, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import {
  Edit as EditIcon,
  FileDownload as FileDownloadIcon,
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material'

import { MobileCardList, MobileSearchField, PhoneLink } from '@/components/common/MobileCardList'
import type { RowAction } from '@/components/common/RowActions'
import { Member, MemberStatus, MembershipType } from '../types'

interface MembersMobileListProps {
  members: Member[]
  totalCount: number
  loading: boolean
  page: number
  pageSize: number
  initialSearchTerm?: string
  isAdmin: boolean
  isOnline: boolean
  isExporting: boolean
  onPageChange: (page: number) => void
  onSearchChange: (searchTerm: string) => void
  onRowClick: (member: Member) => void
  onEditClick: (member: Member) => void
  onDeactivateClick: (member: Member) => void
  onExportAll: () => void
  onExportFiltered?: () => void
  onExportExcel: () => void
  onAddMember?: () => void
}

/**
 * Members list for phones: one card per member instead of a grid,
 * so name, number, status and phone are readable without horizontal scroll.
 */
export function MembersMobileList({
  members,
  totalCount,
  loading,
  page,
  pageSize,
  initialSearchTerm = '',
  isAdmin,
  isOnline,
  isExporting,
  onPageChange,
  onSearchChange,
  onRowClick,
  onEditClick,
  onDeactivateClick,
  onExportAll,
  onExportFiltered,
  onExportExcel,
  onAddMember,
}: MembersMobileListProps) {
  const { t } = useTranslation('members')
  const [exportAnchor, setExportAnchor] = useState<HTMLElement | null>(null)

  const closeExportMenu = () => setExportAnchor(null)
  const showAddButton = Boolean(onAddMember) && isAdmin

  const buildActions = (member: Member): RowAction[] => {
    const offlineLabel = t('offlineDisabled', 'Función no disponible sin conexión')
    const actions: RowAction[] = [
      {
        key: 'view',
        label: t('list.actions.view'),
        icon: <VisibilityIcon fontSize="small" />,
        onClick: () => onRowClick(member),
      },
    ]

    if (isAdmin) {
      actions.push(
        {
          key: 'edit',
          label: isOnline ? t('list.actions.edit') : offlineLabel,
          icon: <EditIcon fontSize="small" />,
          disabled: !isOnline,
          onClick: () => onEditClick(member),
        },
        {
          key: 'deactivate',
          label: isOnline ? t('table.deactivate') : offlineLabel,
          icon: <PersonRemoveIcon fontSize="small" />,
          disabled: member.estado === MemberStatus.INACTIVE || !isOnline,
          onClick: () => onDeactivateClick(member),
        }
      )
    }

    return actions
  }

  const toolbar = (
    <>
      <MobileSearchField
        initialValue={initialSearchTerm}
        placeholder={t('table.toolbar.search')}
        onChange={onSearchChange}
      />
      <IconButton
        aria-label={t('table.export')}
        disabled={isExporting}
        onClick={(event) => setExportAnchor(event.currentTarget)}
      >
        {isExporting ? <CircularProgress size={20} /> : <FileDownloadIcon />}
      </IconButton>
      <Menu anchorEl={exportAnchor} open={Boolean(exportAnchor)} onClose={closeExportMenu}>
        <MenuItem
          onClick={() => {
            closeExportMenu()
            onExportAll()
          }}
        >
          {t('table.exportAll')}
        </MenuItem>
        {onExportFiltered && (
          <MenuItem
            onClick={() => {
              closeExportMenu()
              onExportFiltered()
            }}
          >
            {t('table.exportFiltered')}
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            closeExportMenu()
            onExportExcel()
          }}
        >
          {t('table.exportExcel')}
        </MenuItem>
      </Menu>
    </>
  )

  const renderMember = (member: Member) => {
    const isActive = member.estado === MemberStatus.ACTIVE
    const phones = member.telefonos ?? []
    const firstPhone = phones[0]?.numero_telefono

    return (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" noWrap sx={{ flex: 1, minWidth: 0 }}>
            {member.nombre} {member.apellidos}
          </Typography>
          <Chip
            label={isActive ? t('details.status.active') : t('details.status.inactive')}
            color={isActive ? 'success' : 'default'}
            variant={isActive ? 'filled' : 'outlined'}
            size="small"
          />
        </Box>
        <Typography variant="body2" color="text.secondary" noWrap>
          {member.numero_socio} ·{' '}
          {member.tipo_membresia === MembershipType.INDIVIDUAL
            ? t('form.membershipType.individual')
            : t('form.membershipType.family')}
        </Typography>
        {firstPhone && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.25 }}>
            <PhoneLink phone={firstPhone} />
            {phones.length > 1 && (
              <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                (+{phones.length - 1})
              </Typography>
            )}
          </Box>
        )}
      </>
    )
  }

  return (
    <>
      <MobileCardList
        items={members}
        getKey={(member) => member.miembro_id}
        renderContent={renderMember}
        getActions={buildActions}
        actionsLabel={t('list.columns.actions')}
        onItemClick={onRowClick}
        isDimmed={(member) => member.estado !== MemberStatus.ACTIVE}
        loading={loading}
        emptyText={t('list.empty')}
        formatDisplayedRows={(range) => t('table.displayedRows', range)}
        toolbar={toolbar}
        pagination={{ count: totalCount, page, pageSize, onPageChange }}
        reserveFabSpace={showAddButton}
      />

      {showAddButton && (
        <Fab
          color="primary"
          aria-label={t('newMember', 'Nuevo Socio')}
          disabled={!isOnline}
          onClick={onAddMember}
          sx={{ position: 'fixed', right: 16, bottom: 72 }}
        >
          <PersonAddIcon />
        </Fab>
      )}
    </>
  )
}
