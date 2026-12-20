import React, { Suspense, lazy } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Grid,
  Box,
  Typography,
  Paper,
  Container,
  Alert,
  AlertTitle,
  Button,
  CircularProgress,
  Skeleton,
} from '@mui/material'
import {
  People,
  AccountBalance,
  Warning,
  CheckCircle,
  Refresh,
} from '@mui/icons-material'
import {
  StatsCard,
  RecentActivity,
  QuickActions,
  useDashboardStats,
} from '../features/dashboard'

// recharts is about 500 kB: load the charts after the page shell, not with it
const MembersChart = lazy(() => import('../features/dashboard/components/MembersChart'))
const PaymentsChart = lazy(() => import('../features/dashboard/components/PaymentsChart'))

const ChartFallback = () => <Skeleton variant="rounded" height={300} />

export default function DashboardPage() {
  const { t } = useTranslation('dashboard')

  // Hook para datos reales con estructura del backend
  const {
    stats: backendStats,
    recentActivity,
    monthlyStats: monthlyData,
    loading,
    error,
    refetch,
  } = useDashboardStats()

  const [isRefreshing, setIsRefreshing] = React.useState(false)

  const handleRefresh = async (): Promise<void> => {
    setIsRefreshing(true)
    await refetch()
    setIsRefreshing(false)
  }

  if (loading && !backendStats) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Container sx={{ maxWidth: "lg", mt: 4 }}>
        <Alert severity="error">
          <AlertTitle>{t('error.title')}</AlertTitle>
          {error?.message || 'Unknown error'}
          <Box sx={{ mt: 2 }}>
            <Button variant="outlined" size="small" onClick={() => void refetch()}>
              {t('error.retry')}
            </Button>
          </Box>
        </Alert>
      </Container>
    )
  }

  return (
    <Container sx={{ maxWidth: "xl", py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h4" component="h1">
            {t('title')}
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={() => void handleRefresh()}
            disabled={isRefreshing}
          >
            {isRefreshing ? <CircularProgress size={20} /> : t('header.refresh')}
          </Button>
        </Box>

        {/* Mensaje de última actualización */}
        {backendStats && (
          <Typography variant="body2" color="textSecondary">
            {t('header.lastUpdate')}: {new Date().toLocaleString()}
          </Typography>
        )}
      </Box>

      {/* Acciones rápidas - Priorizadas en la parte superior */}
      <Grid sx={{ mb: 4 }} container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <Paper elevation={0} sx={{ p: 3 }}>
            <QuickActions />
          </Paper>
        </Grid>
      </Grid>

      {/* Actividad reciente */}
      <Grid sx={{ mb: 4 }} container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <Paper elevation={0} sx={{ p: 3, height: '400px' }}>
            <RecentActivity activities={recentActivity ?? []} loading={loading} />
          </Paper>
        </Grid>
      </Grid>

      {/* Stats Cards - Grid mejorado para la estructura del backend */}
      <Grid sx={{ mb: 4 }} container spacing={3}>
        {/* Primera fila - 4 cards principales */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard
            title={t('stats.totalMembers')}
            value={backendStats?.totalMembers ?? 0}
            icon={<People />}
            trend={backendStats?.memberGrowthPercentage ?? 0}
            loading={loading}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard
            title={t('stats.activeMembers')}
            value={backendStats?.activeMembers ?? 0}
            icon={<CheckCircle />}
            trend={backendStats?.memberGrowthPercentage ?? 0}
            loading={loading}
            color="success"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard
            title={t('stats.totalRevenue')}
            value={backendStats?.totalRevenue ?? 0}
            icon={<AccountBalance />}
            trend={backendStats?.revenueGrowthPercentage ?? 0}
            loading={loading}
            color="primary"
            isCurrency
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard
            title={t('stats.pendingPayments')}
            value={backendStats?.pendingPayments ?? 0}
            icon={<Warning />}
            loading={loading}
            color="warning"
          />
        </Grid>

      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        {/* Gráfico de miembros */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, height: '100%' }}>
            <Suspense fallback={<ChartFallback />}>
              <MembersChart data={monthlyData ?? []} loading={loading} />
            </Suspense>
          </Paper>
        </Grid>

        {/* Gráfico de pagos */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, height: '100%' }}>
            <Suspense fallback={<ChartFallback />}>
              <PaymentsChart data={monthlyData ?? []} loading={loading} />
            </Suspense>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
