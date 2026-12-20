import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import {
  Box,
  Typography,
  Button,
  Paper,
  Stack,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import { useAuth } from '@/hooks/useAuth'
import { useCashFlows, useBalance } from '@/features/cashflow/hooks'
import {
  BalanceCard,
  CashFlowFilters,
  CashFlowTable,
  TransactionFormDialog,
  RepatriationFormDialog,
} from '@/features/cashflow/components'
import { exportToCSV } from '@/features/cashflow/utils/exportCSV'
import type { CashFlowFilters as CashFlowFiltersType, CashFlowTransaction } from '@/features/cashflow/types'

export default function CashFlowPage() {
  const { t } = useTranslation('cashflow')
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const location = useLocation()

  // Estados para filtros y diálogos
  const [filters, setFilters] = useState<CashFlowFiltersType>({})
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  // Abrir diálogo automáticamente si viene desde quick actions
  const [openTransactionForm, setOpenTransactionForm] = useState(
    () => (location.state as { openTransactionForm?: boolean } | null)?.openTransactionForm === true
  )
  const [openRepatriationForm, setOpenRepatriationForm] = useState(false)
  const [transactionToEdit, setTransactionToEdit] = useState<CashFlowTransaction | null>(null)

  // Resetear página cuando cambien los filtros
  const handleFiltersChange = (newFilters: CashFlowFiltersType) => {
    setFilters(newFilters)
    setPage(1)
  }

  // Queries
  const { balance, loading: balanceLoading } = useBalance()
  const { cashFlows, totalCount, loading: cashFlowsLoading } = useCashFlows(
    filters,
    { page, pageSize }
  )

  // Exportar CSV
  const handleExportCSV = () => {
    exportToCSV(cashFlows, 'flujo_caja')
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <Box
        sx={{
          mb: { xs: 1.5, md: 2 },
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4" component="h1" sx={{ typography: { xs: 'h5', md: 'h4' } }}>
          💰 {t('title')}
        </Typography>

        {isAdmin && (
          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: { xs: 1, md: 2 } }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenTransactionForm(true)}
            >
              {t('actions.new')}
            </Button>
            <Button
              variant="contained"
              color="error"
              startIcon={<FlightTakeoffIcon />}
              onClick={() => setOpenRepatriationForm(true)}
            >
              {t('actions.newRepatriation')}
            </Button>
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={handleExportCSV}
              disabled={cashFlows.length === 0}
            >
              {t('actions.export')}
            </Button>
          </Stack>
        )}
      </Box>

      {/* Balance Card */}
      <BalanceCard balance={balance} loading={balanceLoading} />

      {/* Filtros */}
      <Paper sx={{ mt: { xs: 1, md: 2 }, p: { xs: 0.5, md: 1.5 } }}>
        <CashFlowFilters filters={filters} onChange={handleFiltersChange} />
      </Paper>

      {/* Tabla de Transacciones */}
      <Paper
        sx={{
          mt: { xs: 1, md: 2 },
          p: { xs: 1, sm: 2 },
          mb: { xs: 1, sm: 2 },
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          // Never shrink below the list: on short screens the page scrolls instead
          minHeight: 480,
        }}
      >
        <Typography variant="h6" gutterBottom>
          📊 {t('table.title')} ({totalCount})
        </Typography>
        <Box sx={{ flex: 1, minHeight: 400, width: '100%' }}>
          <CashFlowTable
            cashFlows={cashFlows}
            loading={cashFlowsLoading}
            totalCount={totalCount}
            page={page}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            onEditClick={(transaction) => {
              setTransactionToEdit(transaction)
              setOpenTransactionForm(true)
            }}
          />
        </Box>
      </Paper>

      {/* Diálogos */}
      <TransactionFormDialog
        open={openTransactionForm}
        onClose={() => {
          setOpenTransactionForm(false)
          setTransactionToEdit(null)
        }}
        transaction={transactionToEdit}
      />

      <RepatriationFormDialog
        open={openRepatriationForm}
        onClose={() => setOpenRepatriationForm(false)}
      />
    </Box>
  )
}
