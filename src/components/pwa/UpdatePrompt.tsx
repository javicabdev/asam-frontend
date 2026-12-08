import React, { useState } from 'react'
import { Alert, Button, IconButton, Snackbar } from '@mui/material'
import { Close as CloseIcon, SystemUpdateAlt as UpdateIcon } from '@mui/icons-material'
import { useTranslation } from 'react-i18next'
import { useServiceWorkerUpdate } from '@/hooks/useServiceWorkerUpdate'

/**
 * Persistent notice shown when a new version of the app has been deployed.
 * "Update" activates the waiting service worker and reloads the page.
 */
export const UpdatePrompt: React.FC = () => {
  const { t } = useTranslation('common')
  const { needRefresh, update, dismiss } = useServiceWorkerUpdate()
  const [isUpdating, setIsUpdating] = useState(false)

  const handleUpdate = () => {
    setIsUpdating(true)
    void update()
  }

  return (
    <Snackbar
      open={needRefresh}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      // Keep clear of the iPhone notch / status bar in standalone mode.
      sx={{ mt: 'env(safe-area-inset-top)' }}
    >
      <Alert
        severity="info"
        icon={<UpdateIcon fontSize="inherit" />}
        variant="filled"
        sx={{ width: '100%', alignItems: 'center' }}
        action={
          <>
            <Button color="inherit" size="small" onClick={handleUpdate} disabled={isUpdating}>
              {t('pwa.update.action')}
            </Button>
            <IconButton
              color="inherit"
              size="small"
              aria-label={t('pwa.update.dismiss')}
              onClick={dismiss}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </>
        }
      >
        {t('pwa.update.message')}
      </Alert>
    </Snackbar>
  )
}
