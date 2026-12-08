import React from 'react'
import { Card, CardContent, Typography, Box, Button, useTheme, alpha } from '@mui/material'
import { useTranslation } from 'react-i18next'
import {
  PersonAdd,
  Payment,
  People,
  ArrowForward,
  PointOfSale,
} from '@mui/icons-material'
import { useNavigate } from 'react-router'

interface QuickAction {
  title: string
  description: string
  icon: React.ReactNode
  path: string
  state?: unknown // Optional navigation state
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'info'
}

export default function QuickActions() {
  const navigate = useNavigate()
  const theme = useTheme()
  const { t } = useTranslation('dashboard')

  const actions: QuickAction[] = [
    {
      title: t('quickActions.newMember'),
      description: t('recentActivity.newMember'),
      icon: <PersonAdd />,
      path: '/members/new',
      color: 'success',
    },
    {
      title: t('quickActions.collectFee'),
      description: t('quickActions.collectFeeDescription'),
      icon: <Payment />,
      path: '/payments',
      color: 'primary',
    },
    {
      title: t('quickActions.cashEntry'),
      description: t('quickActions.cashEntryDescription'),
      icon: <PointOfSale />,
      path: '/cash-flow',
      state: { openTransactionForm: true },
      color: 'secondary',
    },
    {
      title: t('quickActions.viewMembers'),
      description: t('quickActions.membersDescription'),
      icon: <People />,
      path: '/members',
      color: 'info',
    },
  ]

  const getColorValue = (color: QuickAction['color']) => {
    const colorMap: Record<string, string> = {
      primary: theme.palette.primary.main,
      secondary: theme.palette.secondary.main,
      success: theme.palette.success.main,
      warning: theme.palette.warning.main,
      info: theme.palette.info.main,
    }
    return Object.prototype.hasOwnProperty.call(colorMap, color) ? colorMap[color] : theme.palette.primary.main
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
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Typography
          variant="h6"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            mb: 1.5,
          }}
        >
          {t('quickActions.title')}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: 1.5,
          }}
        >
          {actions.map((action, index) => (
            <Button
              key={index}
              fullWidth
              variant="outlined"
              onClick={() => void navigate(action.path, { state: action.state })}
              sx={{
                p: 1.5,
                justifyContent: 'flex-start',
                textAlign: 'left',
                borderColor: 'divider',
                borderRadius: 1.5,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: getColorValue(action.color),
                  backgroundColor: alpha(getColorValue(action.color), 0.05),
                  transform: 'translateY(-2px)',
                  boxShadow: `0 4px 12px ${alpha(getColorValue(action.color), 0.2)}`,
                },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: alpha(getColorValue(action.color), 0.1),
                    color: getColorValue(action.color),
                    mr: 1.5,
                    flexShrink: 0,
                  }}
                >
                  {action.icon}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      color: 'text.primary',
                      fontSize: '0.875rem',
                    }}
                  >
                    {action.title}
                  </Typography>
                </Box>
                <ArrowForward
                  fontSize="small"
                  sx={{
                    color: 'text.disabled',
                    ml: 1,
                  }}
                />
              </Box>
            </Button>
          ))}
        </Box>
      </CardContent>
    </Card>
  )
}
