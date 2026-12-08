import React from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { localize, type ReleaseNote } from './releaseNotes'

interface ReleaseNotesDialogProps {
  open: boolean
  notes: ReleaseNote[]
  isUpdating: boolean
  onClose: () => void
  onUpdate: () => void
}

export const ReleaseNotesDialog: React.FC<ReleaseNotesDialogProps> = ({
  open,
  notes,
  isUpdating,
  onClose,
  onUpdate,
}) => {
  const { t, i18n } = useTranslation('common')
  const language = i18n.resolvedLanguage ?? i18n.language

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{t('pwa.update.whatsNewTitle')}</DialogTitle>
      <DialogContent dividers>
        {notes.map((note) => (
          <React.Fragment key={note.id}>
            <Typography variant="overline" color="text.secondary">
              {note.date}
            </Typography>
            <List dense disablePadding>
              {note.items.map((item, index) => (
                <ListItem key={index} disableGutters>
                  <ListItemText primary={`• ${localize(item, language)}`} />
                </ListItem>
              ))}
            </List>
          </React.Fragment>
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('pwa.close')}</Button>
        <Button variant="contained" onClick={onUpdate} disabled={isUpdating}>
          {t('pwa.update.action')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
