import { useErrorMessage } from '@/hooks/useErrorMessage'
import React, { useState, useMemo, useCallback } from 'react'
import {
  Box,
  Paper,
  Chip,
  Tab,
  Tabs,
  Typography,
  Button,
  Alert,
  Fab,
  ToggleButton,
  useTheme,
} from '@mui/material'
import {
  DataGrid,
  GridColDef,
  GridRenderCellParams,
  GridToolbarContainer,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarDensitySelector,
  GridToolbarQuickFilter,
} from '@mui/x-data-grid'
import { esES } from '@mui/x-data-grid/locales'
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  PersonAdd as PersonAddIcon,
  AdminPanelSettings as AdminIcon,
  Person as UserIcon,
  PersonOff as PersonOffIcon,
  PersonAddAlt as PersonAddAltIcon,
  History as HistoryIcon,
} from '@mui/icons-material'
import type { TypedDocumentNode } from '@apollo/client'
import { useQuery, useMutation } from '@apollo/client/react'
import { LIST_USERS, DELETE_USER, UPDATE_USER } from '../api/userQueries'
import { useAuthStore } from '@/stores/authStore'
import { useSettingsStore } from '@/stores/settingsStore'
import type { User, UserRole } from '@/graphql/generated/operations'
import { useTranslation } from 'react-i18next'
import { useSnackbar } from 'notistack'
import { useResponsiveGrid } from '@/hooks/useResponsiveGrid'
import type { HideBelowRules } from '@/hooks/useResponsiveGrid'
import { RowActions } from '@/components/common/RowActions'
import type { RowAction } from '@/components/common/RowActions'
import { MobileCardList, MobileSearchField } from '@/components/common/MobileCardList'

// The widest list: role is already implied by the selected tab
const HIDE_BELOW: HideBelowRules = {
  email: 'sm',
  role: 'lg',
  member: 'lg',
  emailVerified: 'xl',
  lastLogin: 'xl',
}

const formatLastLogin = (lastLogin: string): string =>
  new Date(lastLogin).toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

interface UsersTableProps {
  onEditUser: (user: User) => void
  onAddUser: () => void
  onRefetchReady?: (refetch: () => void) => void
}

interface ListUsersResponse {
  listUsers: {
    nodes: User[]
    pageInfo: {
      totalCount: number
      hasNextPage: boolean
      hasPreviousPage: boolean
    }
  }
}

interface DeleteUserResponse {
  deleteUser: {
    success: boolean
    message?: string | null
    error?: string | null
  }
}

const listUsersQuery: TypedDocumentNode<ListUsersResponse> = LIST_USERS
const deleteUserMutation: TypedDocumentNode<DeleteUserResponse, { id: string }> = DELETE_USER
const updateUserMutation: TypedDocumentNode<
  { updateUser: { isActive: boolean } },
  { input: { id: string; isActive: boolean } }
> = UPDATE_USER

interface CustomToolbarProps {
  onAddUser?: () => void
}

declare module '@mui/x-data-grid' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface ToolbarPropsOverrides extends CustomToolbarProps {}
}

// Custom Toolbar component
function CustomToolbar({ onAddUser }: CustomToolbarProps) {
  const { t } = useTranslation('users')

  return (
    <GridToolbarContainer sx={{ justifyContent: 'space-between' }}>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        <GridToolbarDensitySelector />
      </Box>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <GridToolbarQuickFilter debounceMs={500} />
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={onAddUser}
          size="small"
        >
          {t('table.addButton')}
        </Button>
      </Box>
    </GridToolbarContainer>
  )
}

export const UsersTable: React.FC<UsersTableProps> = ({ onEditUser, onAddUser, onRefetchReady }) => {
  const { t } = useTranslation('users')
  const getErrorMessage = useErrorMessage()
  const theme = useTheme()
  const { enqueueSnackbar } = useSnackbar()
  const [tabValue, setTabValue] = useState<UserRole>('admin')
  const { columnVisibilityModel, onColumnVisibilityModelChange, isBelow } =
    useResponsiveGrid(HIDE_BELOW)
  const compactActions = isBelow('xl')
  const isPhone = isBelow('sm')
  const [mobileSearch, setMobileSearch] = useState('')
  const showLastLogin = useSettingsStore((state) => state.showUserLastLogin)
  const setShowLastLogin = useSettingsStore((state) => state.setShowUserLastLogin)

  const currentUser = useAuthStore((state) => state.user)

  // Query for users with server-side pagination
  // Note: Getting all users since backend doesn't support role filtering yet
  const { data, loading, error, refetch } = useQuery(listUsersQuery, {
    variables: {
      page: 1,
      pageSize: 1000, // Get all users to filter client-side by role
    },
  })

  // Expose refetch function to parent component
  React.useEffect(() => {
    if (onRefetchReady && refetch) {
      onRefetchReady(() => void refetch())
    }
  }, [onRefetchReady, refetch])

  // Delete mutation
  const [deleteUser, { loading: deleteLoading }] = useMutation(deleteUserMutation, {
    onCompleted: (data) => {
      if (data.deleteUser.success) {
        enqueueSnackbar(
          data.deleteUser.message || t('table.actions.deleteSuccess', 'Usuario eliminado correctamente'),
          { variant: 'success' }
        )
        void refetch()
      } else {
        enqueueSnackbar(
          data.deleteUser.error || t('table.actions.deleteError', 'Error al eliminar usuario'),
          { variant: 'error' }
        )
      }
    },
    onError: (error) => {
      console.error('Error deleting user:', error)
      enqueueSnackbar(
        getErrorMessage(error, t('table.actions.deleteError', 'Error al eliminar usuario')),
        { variant: 'error' }
      )
    },
  })

  // Toggle active status mutation
  const [toggleUserStatus, { loading: toggleLoading }] = useMutation(updateUserMutation, {
    onCompleted: (data) => {
      const isActive = data.updateUser.isActive
      enqueueSnackbar(
        isActive
          ? t('table.actions.activateSuccess', 'Usuario activado correctamente')
          : t('table.actions.deactivateSuccess', 'Usuario desactivado correctamente'),
        { variant: 'success' }
      )
      void refetch()
    },
    onError: (error) => {
      console.error('Error toggling user status:', error)
      enqueueSnackbar(
        getErrorMessage(error, t('table.actions.statusError', 'Error al cambiar el estado del usuario')),
        { variant: 'error' }
      )
    },
  })

  // Get users and filter by role and exclude "javi" admin
  const users = useMemo(() => {
    if (!data?.listUsers?.nodes) return []

    return data.listUsers.nodes.filter((user) => {
      // Filter out admin user "javi"
      if (user.role === 'admin' && user.username.toLowerCase() === 'javi') {
        return false
      }

      // Filter by selected role tab
      return user.role === tabValue
    })
  }, [data, tabValue])

  // Get total count from pageInfo (will be the count for all roles)
  // Note: This shows total users, not filtered by role. Backend would need to support role filter for accurate count.


  const handleDelete = useCallback(
    (userId: string) => {
      if (window.confirm(t('table.actions.deleteConfirm'))) {
        void deleteUser({ variables: { id: userId } })
      }
    },
    [t, deleteUser]
  )

  const handleToggleStatus = useCallback(
    (user: User) => {
      const confirmMessage = user.isActive
        ? t('table.actions.deactivateConfirm', `¿Estás seguro de que deseas desactivar este usuario?`)
        : t('table.actions.activateConfirm', `¿Estás seguro de que deseas activar este usuario?`)

      if (window.confirm(confirmMessage)) {
        void toggleUserStatus({
          variables: {
            input: {
              id: user.id,
              isActive: !user.isActive,
            },
          },
        })
      }
    },
    [t, toggleUserStatus]
  )

  const canDeleteUser = useCallback(
    (user: User) => {
      // Cannot delete yourself
      if (currentUser?.id === user.id) return false
      // Cannot delete admin "javi"
      return !(user.role === 'admin' && user.username.toLowerCase() === 'javi')
    },
    [currentUser]
  )

  const canToggleStatus = useCallback(
    (user: User) => {
      // Cannot deactivate yourself
      if (currentUser?.id === user.id) return false
      // Cannot deactivate admin "javi"
      return !(user.role === 'admin' && user.username.toLowerCase() === 'javi')
    },
    [currentUser]
  )

  // Custom locale text for DataGrid
  const customLocaleText = useMemo(() => ({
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
      labelRowsPerPage: t('table.pagination.rowsPerPage'),
      labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
        t('table.pagination.displayedRows', { from, to, count: count !== -1 ? count : to }),
    },
  }), [t])

  const buildActions = useCallback(
    (user: User): RowAction[] => {
    const isSelf = user.id === currentUser?.id
    const canToggle = canToggleStatus(user)
    const canDelete = canDeleteUser(user)

    const toggleLabel = !canToggle
      ? isSelf
        ? t('table.actions.cannotToggleSelf', 'No puedes cambiar tu propio estado')
        : t('table.actions.cannotToggle', 'No se puede cambiar el estado de este usuario')
      : user.isActive
        ? t('table.actions.deactivate', 'Desactivar')
        : t('table.actions.activate', 'Activar')

    const deleteLabel = canDelete
      ? t('table.actions.delete')
      : isSelf
        ? t('table.actions.cannotDeleteSelf')
        : t('table.actions.cannotDelete')

    const actions: RowAction[] = [
      {
        key: 'edit',
        label: t('table.actions.edit'),
        icon: <EditIcon fontSize="small" />,
        color: 'primary',
        onClick: () => onEditUser(user),
      },
      {
        key: 'toggle',
        label: toggleLabel,
        icon: user.isActive ? (
          <PersonOffIcon fontSize="small" />
        ) : (
          <PersonAddAltIcon fontSize="small" />
        ),
        color: user.isActive ? 'warning' : 'success',
        disabled: !canToggle || toggleLoading,
        onClick: () => handleToggleStatus(user),
      },
      {
        key: 'delete',
        label: deleteLabel,
        icon: <DeleteIcon fontSize="small" />,
        color: 'error',
        disabled: !canDelete || deleteLoading,
        onClick: () => handleDelete(user.id),
      },
    ]

      return actions
    },
    [t, currentUser?.id, deleteLoading, toggleLoading, onEditUser, canDeleteUser, canToggleStatus, handleDelete, handleToggleStatus]
  )

  // Column definitions
  const columns: GridColDef<User>[] = useMemo(
    () => [
      {
        field: 'username',
        headerName: t('table.columns.username'),
        width: 140,
        sortable: true,
      },
      {
        field: 'email',
        headerName: t('table.columns.email'),
        flex: 1,
        minWidth: 180,
        sortable: true,
      },
      {
        field: 'role',
        headerName: t('table.columns.role'),
        width: 130,
        sortable: true,
        renderCell: (params) => (
          <Chip
            label={params.value === 'admin' ? t('table.roles.admin') : t('table.roles.user')}
            color={params.value === 'admin' ? 'warning' : 'default'}
            size="small"
            icon={params.value === 'admin' ? <AdminIcon /> : <UserIcon />}
          />
        ),
      },
      ...(tabValue === 'user'
        ? [
            {
              field: 'member',
              headerName: t('table.columns.associatedMember'),
              width: 200,
              sortable: false,
              renderCell: (params: GridRenderCellParams<User>) =>
                params.row.member ? (
                  <Box>
                    <Typography variant="body2">
                      {params.row.member.nombre} {params.row.member.apellidos}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {t('table.memberStatus.memberNumber')} {params.row.member.numero_socio}
                    </Typography>
                  </Box>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {t('table.memberStatus.notAssociated')}
                  </Typography>
                ),
            } as GridColDef<User>,
          ]
        : []),
      {
        field: 'isActive',
        headerName: t('table.columns.status'),
        width: 110,
        sortable: true,
        renderCell: (params) => (
          <Chip
            label={params.value ? t('table.status.active') : t('table.status.inactive')}
            color={params.value ? 'success' : 'default'}
            size="small"
            variant={params.value ? 'filled' : 'outlined'}
          />
        ),
      },
      {
        field: 'emailVerified',
        headerName: t('table.columns.emailVerified'),
        width: 140,
        sortable: true,
        renderCell: (params) => (
          <Chip
            label={params.value ? t('table.emailStatus.verified') : t('table.emailStatus.pending')}
            color={params.value ? 'success' : 'warning'}
            size="small"
            variant="outlined"
          />
        ),
      },
      {
        field: 'lastLogin',
        headerName: t('table.columns.lastLogin'),
        width: 170,
        sortable: true,
        renderCell: (params: GridRenderCellParams<User>) =>
          params.row.lastLogin ? (
            <Typography variant="body2">
              {formatLastLogin(params.row.lastLogin)}
            </Typography>
          ) : (
            <Typography variant="body2" color="text.secondary">
              {t('table.lastLoginStatus.never')}
            </Typography>
          ),
      },
      {
        field: 'actions',
        headerName: t('table.columns.actions'),
        // No room for the title next to a single menu button
        renderHeader: compactActions ? () => null : undefined,
        width: compactActions ? 56 : 160,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
          <RowActions
            actions={buildActions(params.row)}
            collapsed={compactActions}
            menuLabel={t('table.columns.actions')}
          />
        ),
      },
    ],
    [t, tabValue, compactActions, buildActions]
  )

  // The grid's quick filter has no phone equivalent: filter by username or email here
  const normalizedSearch = mobileSearch.trim().toLowerCase()
  const mobileUsers = normalizedSearch
    ? users.filter((user) =>
        `${user.username} ${user.email}`.toLowerCase().includes(normalizedSearch)
      )
    : users

  if (error) {
    return (
      <Alert severity="error">
        {t('table.error', { message: getErrorMessage(error) })}
      </Alert>
    )
  }

  return (
    <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Tabs para filtrar por rol */}
      <Paper sx={{ mb: 2 }}>
        <Tabs value={tabValue} onChange={(_, value) => setTabValue(value as UserRole)}>
          <Tab
            icon={<AdminIcon />}
            label={t('table.tabs.admins')}
            value={'admin'}
            iconPosition="start"
          />
          <Tab
            icon={<UserIcon />}
            label={t('table.tabs.users')}
            value={'user'}
            iconPosition="start"
          />
        </Tabs>
      </Paper>

      {isPhone ? (
        <Paper sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <MobileCardList
            items={mobileUsers}
            getKey={(user) => user.id}
            renderContent={(user) => (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="subtitle2" noWrap sx={{ flex: 1, minWidth: 0 }}>
                    {user.username}
                  </Typography>
                  <Chip
                    label={user.isActive ? t('table.status.active') : t('table.status.inactive')}
                    color={user.isActive ? 'success' : 'default'}
                    variant={user.isActive ? 'filled' : 'outlined'}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {user.email}
                </Typography>
                {tabValue === 'user' && (
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {user.member
                      ? `${user.member.nombre} ${user.member.apellidos} · ${user.member.numero_socio}`
                      : t('table.memberStatus.notAssociated')}
                  </Typography>
                )}
                {showLastLogin && (
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {t('table.columns.lastLogin')}:{' '}
                    {user.lastLogin
                      ? formatLastLogin(user.lastLogin)
                      : t('table.lastLoginStatus.never')}
                  </Typography>
                )}
              </>
            )}
            getActions={buildActions}
            actionsLabel={t('table.columns.actions')}
            isDimmed={(user) => !user.isActive}
            loading={loading}
            emptyText={t('table.empty')}
            formatDisplayedRows={(range) => t('table.pagination.displayedRows', range)}
            toolbar={
              <>
                <MobileSearchField
                  placeholder={t('table.toolbar.search')}
                  onChange={setMobileSearch}
                />
                <ToggleButton
                  value="lastLogin"
                  size="small"
                  color="primary"
                  selected={showLastLogin}
                  aria-label={t('table.columns.lastLogin')}
                  onChange={() => setShowLastLogin(!showLastLogin)}
                >
                  <HistoryIcon fontSize="small" />
                </ToggleButton>
              </>
            }
            reserveFabSpace
          />
          <Fab
            color="primary"
            aria-label={t('table.addButton')}
            onClick={onAddUser}
            sx={{ position: 'fixed', right: 16, bottom: 72 }}
          >
            <PersonAddIcon />
          </Fab>
        </Paper>
      ) : (
        <DataGrid
          disableEval
          rows={users}
          columns={columns}
          loading={loading}
          pageSizeOptions={[10, 25, 50, 100]}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 25 },
            },
          }}
          slots={{
            toolbar: CustomToolbar,
          }}
          slotProps={{
            toolbar: {
              onAddUser,
            },
          }}
          localeText={customLocaleText}
          columnVisibilityModel={columnVisibilityModel}
          onColumnVisibilityModelChange={onColumnVisibilityModelChange}
          disableRowSelectionOnClick
          sx={{
            height: '100%',
            '& .MuiDataGrid-row': {
              cursor: 'default',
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
          }}
          showToolbar
        />
      )}
    </Box>
  )
}
