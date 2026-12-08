import { Card, CardContent, Typography, Box, useTheme, Skeleton, Chip } from '@mui/material'
import { useTranslation } from 'react-i18next'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { MonthlyStats } from '../types'
import type { CustomTooltipProps } from '../types/chart-types'
import { formatMonth, formatCurrency } from '../utils/chart-utils'

interface PaymentsChartProps {
  data: MonthlyStats[]
  loading?: boolean
  height?: number
}

// Defined at module scope so React keeps its identity across chart renders
function PaymentsChartTooltip({ active, payload, label }: CustomTooltipProps) {
  const theme = useTheme()
  const { t, i18n } = useTranslation('dashboard')

  if (active && payload && payload.length && label) {
    return (
      <Box
        sx={{
          backgroundColor: 'background.paper',
          p: 1.5,
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
          boxShadow: 2,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
          {formatMonth(label, t, i18n.language)}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            color: theme.palette.primary.main,
            fontWeight: 500,
          }}
        >
          {t('charts.monthlyRevenue')}: {formatCurrency(payload[0].value, i18n.language)}
        </Typography>
        {/* TODO: Backend needs to provide paymentCount in RevenueTrendData */}
        {/* <Typography
          variant="caption"
          sx={{
            display: 'block',
            color: theme.palette.text.secondary,
            fontWeight: 400,
          }}
        >
          {t('charts.numberOfPayments')}: {(payload[0].payload[t('charts.numberOfPayments')] as number) || 0}
        </Typography> */}
      </Box>
    )
  }
  return null
}

export default function PaymentsChart({ data, loading = false, height = 300 }: PaymentsChartProps) {
  const theme = useTheme()
  const { t, i18n } = useTranslation('dashboard')

  // Transformar datos para el gráfico
  const chartData = data.map((item) => ({
    mes: item.month,
    [t('charts.monthlyRevenue')]: item.paymentAmount,
    [t('charts.numberOfPayments')]: item.totalPayments,
  }))

  const formatMonthLabel = (month: string) => formatMonth(month, t, i18n.language)
  const formatCurrencyValue = (value: number) => formatCurrency(value, i18n.language)

  // Calcular totales para mostrar en el header
  const totalIngresos = data.reduce((sum, item) => sum + item.paymentAmount, 0)
  // TODO: Backend needs to provide paymentCount in RevenueTrendData
  // const totalPagos = data.reduce((sum, item) => sum + item.totalPayments, 0)

  // Generar colores dinámicos para las barras
  const getBarColor = (value: number, max: number) => {
    const ratio = value / max
    if (ratio > 0.75) return theme.palette.success.main
    if (ratio > 0.5) return theme.palette.primary.main
    if (ratio > 0.25) return theme.palette.warning.main
    return theme.palette.grey[400]
  }

  const maxValue = Math.max(...data.map((d) => d.paymentAmount))

  if (loading) {
    return (
      <Card elevation={0} sx={{ borderRadius: 2, border: 1, borderColor: 'divider' }}>
        <CardContent>
          <Skeleton variant="text" width="40%" height={32} sx={{ mb: 2 }} />
          <Skeleton variant="rectangular" height={height} />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 2,
        border: 1,
        borderColor: 'divider',
        height: '100%',
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: 'text.primary',
            }}
          >
            {t('charts.monthlyPayments')}
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Chip
              label={`${t('charts.amount')}: ${formatCurrencyValue(totalIngresos)}`}
              size="small"
              color="primary"
              variant="outlined"
            />
            {/* TODO: Backend needs to provide paymentCount in RevenueTrendData */}
            {/* <Chip
              label={`${totalPagos} ${t('charts.numberOfPayments').toLowerCase()}`}
              size="small"
              variant="outlined"
            /> */}
          </Box>
        </Box>

        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />

            <XAxis
              dataKey="mes"
              tickFormatter={formatMonthLabel}
              stroke={theme.palette.text.secondary}
              style={{ fontSize: 12 }}
            />

            <YAxis
              stroke={theme.palette.text.secondary}
              style={{ fontSize: 12 }}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k€`}
            />

            <Tooltip content={<PaymentsChartTooltip />} />

            <Bar dataKey={t('charts.monthlyRevenue')} radius={[8, 8, 0, 0]} maxBarSize={50}>
              {chartData.map((entry, index) => {
                const value = entry[t('charts.monthlyRevenue')]
                const numValue = typeof value === 'number' ? value : 0
                return <Cell key={`cell-${index}`} fill={getBarColor(numValue, maxValue)} />
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
