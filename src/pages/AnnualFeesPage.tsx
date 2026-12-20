import { useState } from 'react'
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Stack,
} from '@mui/material'
import { Add as AddIcon } from '@mui/icons-material'
import { useTranslation } from 'react-i18next'
import { FeeGenerationDialog, AnnualFeesList } from '@/features/fees/components'

export default function AnnualFeesPage() {
  const { t } = useTranslation('fees')
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleOpenDialog = () => {
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
  }

  return (
    <Container disableGutters sx={{ maxWidth: "lg", mt: { xs: 1, md: 4 }, mb: 4 }}>
      <Stack spacing={{ xs: 2, md: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="h4" component="h1" sx={{ typography: { xs: 'h5', md: 'h4' } }}>
            {t('page.title')}
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenDialog}
            size="large"
          >
            {t('page.generateButton')}
          </Button>
        </Box>

        <Paper sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={2}>
            <Typography variant="h6">
              {t('page.about.title')}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {t('page.about.description')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('page.about.howItWorks')}
            </Typography>
          </Stack>
        </Paper>

        {/* Lista de cuotas anuales existentes */}
        <AnnualFeesList />
      </Stack>

      <FeeGenerationDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
      />
    </Container>
  )
}
