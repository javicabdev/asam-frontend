import { useState } from 'react'
import type { ChangeEvent, MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Card,
  CardActionArea,
  Chip,
  CircularProgress,
  Fab,
  IconButton,
  InputAdornment,
  LinearProgress,
  Link,
  Menu,
  MenuItem,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from '@mui/material'
import {
  Edit as EditIcon,
  FileDownload as FileDownloadIcon,
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
  Phone as PhoneIcon,
  Search as SearchIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material'

import { RowActions } from '@/components/common/RowActions'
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
  onAddMember?: () => void
}

// A tap on the phone number calls; it must not also open the member
const stopCardClick = (event: MouseEvent) => event.stopPropagation()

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
  onAddMember,
}: MembersMobileListProps) {
  const { t } = useTranslation('members')
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
  const [exportAnchor, setExportAnchor] = useState<HTMLElement | null>(null)

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
    onSearchChange(event.target.value)
  }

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

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      {/* Search + export */}
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 1 }}>
        <TextField
          fullWidth
          size="small"
          placeholder={t('table.toolbar.search')}
          value={searchTerm}
          onChange={handleSearchChange}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
            htmlInput: { 'aria-label': t('table.toolbar.search') },
          }}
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
        </Menu>
      </Box>

      <Box sx={{ height: 4 }}>{loading && <LinearProgress />}</Box>

      {/* Cards */}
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
          // Room to scroll the last card clear of the floating add button
          pb: showAddButton ? 9 : 1,
        }}
      >
        {!loading && members.length === 0 && (
          <Typography component="li" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
            {t('list.empty')}
          </Typography>
        )}

        {members.map((member) => {
          const isActive = member.estado === MemberStatus.ACTIVE
          const phones = member.telefonos ?? []
          const firstPhone = phones[0]?.numero_telefono

          return (
            <Card
              key={member.miembro_id}
              component="li"
              variant="outlined"
              sx={{
                display: 'flex',
                alignItems: 'stretch',
                // Cards keep their height; the list scrolls instead
                flexShrink: 0,
                opacity: isActive ? 1 : 0.7,
              }}
            >
              <CardActionArea
                onClick={() => onRowClick(member)}
                sx={{ flex: 1, minWidth: 0, px: 1.5, py: 1 }}
              >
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
                    <PhoneIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                    <Link
                      href={`tel:${firstPhone.replace(/\s+/g, '')}`}
                      variant="body2"
                      underline="hover"
                      onClick={stopCardClick}
                    >
                      {firstPhone}
                    </Link>
                    {phones.length > 1 && (
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                        (+{phones.length - 1})
                      </Typography>
                    )}
                  </Box>
                )}
              </CardActionArea>
              <Box sx={{ display: 'flex', alignItems: 'center', pr: 0.5 }}>
                <RowActions
                  actions={buildActions(member)}
                  collapsed
                  menuLabel={t('list.columns.actions')}
                />
              </Box>
            </Card>
          )
        })}
      </Stack>

      <TablePagination
        component="div"
        count={totalCount}
        page={page - 1}
        rowsPerPage={pageSize}
        rowsPerPageOptions={[]}
        onPageChange={(_event, newPage) => onPageChange(newPage + 1)}
        labelDisplayedRows={({ from, to, count }) =>
          t('table.displayedRows', { from, to, count: count !== -1 ? count : to })
        }
        sx={{ borderTop: 1, borderColor: 'divider', flexShrink: 0 }}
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
    </Box>
  )
}
