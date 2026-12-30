
import React from 'react'
import {
  Box,
  Card,
  Grid,
  Typography,
} from '@mui/material'

import GroupsIcon from '@mui/icons-material/Groups'
import PendingActionsIcon from '@mui/icons-material/PendingActions'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined'
import EventAvailableIcon from '@mui/icons-material/EventAvailable'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'

const LeaveSummaryCards = ({ summary }) => {
  const cards = [
    {
      title: 'Total Employees',
      value: summary.totalEmployees,
      icon: GroupsIcon,
      bg: '#eef4ff',
    },
    {
      title: 'Pending Requests',
      value: summary.pending,
      icon: PendingActionsIcon,
      bg: '#fff7e8',
    },
    {
      title: 'Approved',
      value: summary.approved,
      icon: CheckCircleOutlineIcon,
      bg: '#edf8f1',
    },
    {
      title: 'Rejected',
      value: summary.rejected,
      icon: CancelOutlinedIcon,
      bg: '#fff0ef',
    },
    {
      title: 'On Leave Today',
      value: summary.onLeaveToday,
      icon: EventAvailableIcon,
      bg: '#f3edff',
    },
    {
      title: 'Upcoming Leaves',
      value: summary.upcoming,
      icon: CalendarMonthIcon,
      bg: '#eef8f8',
    },
  ]

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={2}
            key={card.title}
          >
            <Card
              sx={{
                borderRadius: 2,
                border: '1px solid #e5e9e7',
                boxShadow: 'none',
                height: '100%',
              }}
            >
              <Box sx={{ p: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.5,
                    backgroundColor: card.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 1.5,
                  }}
                >
                  <Icon sx={{ fontSize: 21 }} />
                </Box>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: '#7a8581',
                  }}
                >
                  {card.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 25,
                    fontWeight: 700,
                    color: '#263832',
                    mt: 0.5,
                  }}
                >
                  {card.value}
                </Typography>
              </Box>
            </Card>
          </Grid>
        )
      })}
    </Grid>
  )
}

export default LeaveSummaryCards

