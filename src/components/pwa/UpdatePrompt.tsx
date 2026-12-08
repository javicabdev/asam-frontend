import React, { useEffect, useState } from 'react'
import { Alert, Button, IconButton, Snackbar } from '@mui/material'
import { Close as CloseIcon, SystemUpdateAlt as UpdateIcon } from '@mui/icons-material'
import { useTranslation } from 'react-i18next'
import { useServiceWorkerUpdate } from '@/hooks/useServiceWorkerUpdate'
import { fetchNewReleaseNotes, type ReleaseNote } from './releaseNotes'
import { ReleaseNotesDialog } from './ReleaseNotesDialog'

/**
 * Persistent notice shown when a new version of the app has been deployed.
 * "Update" activates the waiting service worker and reloads the page.
 * "What's new" only appears when the deployed version publishes release notes
 * newer than the ones this bundle was built with.
 */
export const UpdatePrompt: React.FC = () => {
  const { t } = useTranslation('common')
  const { needRefresh, update, dismiss } = useServiceWorkerUpdate()
  const [isUpdating, setIsUpdating] = useState(false)
  const [notes, setNotes] = useState<ReleaseNote[]>([])
  const [isNotesOpen, setIsNotesOpen] = useState(false)

  useEffect(() => {
    if (!needRefresh) return

    let isCurrent = true
    void fetchNewReleaseNotes(__RELEASE_NOTES_ID__).then((newNotes) => {
      if (isCurrent) setNotes(newNotes)
    })
    return () => {
      isCurrent = false
    }
  }, [needRefresh])

  const handleUpdate = () => {
    setIsUpdating(true)
    void update()
  }

  return (
    <>
      <Snackbar
        open={needRefresh && !isNotesOpen}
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
              {notes.length > 0 && (
                <Button color="inherit" size="small" onClick={() => setIsNotesOpen(true)}>
                  {t('pwa.update.whatsNew')}
                </Button>
              )}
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
      <ReleaseNotesDialog
        open={needRefresh && isNotesOpen}
        notes={notes}
        isUpdating={isUpdating}
        onClose={() => setIsNotesOpen(false)}
        onUpdate={handleUpdate}
      />
    </>
  )
}
