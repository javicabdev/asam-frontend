import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Grid,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers'
import type { CashFlowFilters as CashFlowFiltersType, OperationType } from '../types'
import { OPERATION_TYPES } from '../utils/operationTypes'
import { MemberAutocomplete } from '@/features/users/components/MemberAutocomplete'
import type { Member } from '@/graphql/generated/operations'

interface CashFlowFiltersProps {
  filters: CashFlowFiltersType
  onChange: (filters: CashFlowFiltersType) => void
}

export const CashFlowFilters = ({ filters, onChange }: CashFlowFiltersProps) => {
  const { t } = useTranslation('cashflow')

  const [startDate, setStartDate] = useState<Date | null>(
    filters.startDate ? new Date(filters.startDate) : null
  )
  const [endDate, setEndDate] = useState<Date | null>(
    filters.endDate ? new Date(filters.endDate) : null
  )
  const [operationType, setOperationType] = useState<OperationType | ''>(
    filters.operationType || ''
  )
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)

  const handleApplyFilters = () => {
    // Ajustar endDate para incluir todo el día (hasta las 23:59:59.999)
    const adjustedEndDate = endDate ? new Date(endDate) : null
    if (adjustedEndDate) {
      adjustedEndDate.setHours(23, 59, 59, 999)
    }

    onChange({
      startDate: startDate?.toISOString() || null,
      endDate: adjustedEndDate?.toISOString() || null,
      operationType: operationType || null,
      memberId: selectedMember?.miembro_id || null,
    })
  }

  const handleClearFilters = () => {
    setStartDate(null)
    setEndDate(null)
    setOperationType('')
    setSelectedMember(null)
    onChange({})
  }

  return (
    <Box>
      <Grid sx={{ alignItems: "center" }} container spacing={1.5}>
        {/* Rango de fechas */}
        <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
          <DatePicker
            label={t('filters.dateFrom')}
            value={startDate}
            onChange={setStartDate}
            slotProps={{
              textField: { fullWidth: true, size: 'small' },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
          <DatePicker
            label={t('filters.dateTo')}
            value={endDate}
            onChange={setEndDate}
            slotProps={{
              textField: { fullWidth: true, size: 'small' },
            }}
          />
        </Grid>

        {/* Tipo de operación */}
        <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
          <TextField
            select
            fullWidth
            size="small"
            label={t('filters.operationType')}
            value={operationType}
            onChange={(e) => setOperationType(e.target.value as OperationType)}
          >
            <MenuItem value="">{t('filters.all')}</MenuItem>
            {Object.entries(OPERATION_TYPES).map(([key, config]) => (
              <MenuItem key={key} value={key}>
                {config.icon} {t(`operationTypes.${key}`)}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* Búsqueda de socio */}
        <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
          <MemberAutocomplete
            value={selectedMember}
            onChange={setSelectedMember}
            label={t('filters.member')}
            size="small"
          />
        </Grid>

        {/* Botones */}
        <Grid size={{ xs: 12, md: 2 }}>
          <Box sx={{ display: "flex", gap: 1, flexDirection: { xs: 'row', md: 'row' } }}>
            <Button
              variant="contained"
              onClick={handleApplyFilters}
              size="small"
              fullWidth
            >
              {t('filters.apply')}
            </Button>
            <Button
              variant="outlined"
              onClick={handleClearFilters}
              size="small"
              fullWidth
            >
              {t('filters.clear')}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}
