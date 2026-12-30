import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import TimelapseOutlinedIcon from '@mui/icons-material/TimelapseOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined'

const AttendanceSummaryCards = ({ summary }) => {
  /*
   * Always use API/Redux values.
   * If data has not loaded yet, show 0 instead of dummy numbers.
   */
  const safeSummary = {
    present: Number(summary?.present) || 0,
    absent: Number(summary?.absent) || 0,
    late: Number(summary?.late) || 0,
    halfDay: Number(summary?.halfDay) || 0,
    leave: Number(summary?.leave) || 0,
    wfh: Number(summary?.wfh) || 0,
  }

  const cards = [
    {
      title: 'Present',
      value: safeSummary.present,
      description: 'Currently present',
      icon: (
        <CheckCircleOutlineIcon
          sx={{ fontSize: 22 }}
        />
      ),
      color: '#2f7e5d',
      background: '#ebf9f0',
    },
    {
      title: 'Absent',
      value: safeSummary.absent,
      description: 'Not present today',
      icon: (
        <CancelOutlinedIcon
          sx={{ fontSize: 22 }}
        />
      ),
      color: '#d45e52',
      background: '#fff0ee',
    },
    {
      title: 'Late',
      value: safeSummary.late,
      description: 'Late arrivals',
      icon: (
        <AccessTimeOutlinedIcon
          sx={{ fontSize: 22 }}
        />
      ),
      color: '#c98417',
      background: '#fff7e8',
    },
    {
      title: 'Half Day',
      value: safeSummary.halfDay,
      description: 'Half-day attendance',
      icon: (
        <TimelapseOutlinedIcon
          sx={{ fontSize: 22 }}
        />
      ),
      color: '#8057bc',
      background: '#f4ecff',
    },
    {
      title: 'Leave',
      value: safeSummary.leave,
      description: 'On approved leave',
      icon: (
        <EventAvailableOutlinedIcon
          sx={{ fontSize: 22 }}
        />
      ),
      color: '#467aa7',
      background: '#edf5ff',
    },
    {
      title: 'WFH',
      value: safeSummary.wfh,
      description: 'Working from home',
      icon: (
        <HomeWorkOutlinedIcon
          sx={{ fontSize: 22 }}
        />
      ),
      color: '#5666a6',
      background: '#eef2ff',
    },
  ]

  return (
    <Grid
      container
      spacing={1.75}
      sx={{ mb: 2.5 }}
    >
      {cards.map((card) => (
        <Grid
          item
          xs={12}
          sm={4}
          md={2}
          key={card.title}
        >
          <Card
            sx={{
              height: '100%',
              p: 2,
              borderRadius: 3,
              border: '1px solid #e3ebe6',
              boxShadow:
                '0 10px 24px rgba(27, 52, 39, 0.05)',
              transition:
                'transform 0.2s ease, box-shadow 0.2s ease',
              background:
                'linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)',

              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow:
                  '0 14px 28px rgba(27, 52, 39, 0.08)',
              },
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="flex-start"
              gap={1}
            >
              {/* CONTENT */}
              <Box>
                <Typography
                  sx={{
                    color: '#819088',
                    fontSize: 10.5,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  {card.title}
                </Typography>

                <Typography
                  sx={{
                    color: card.color,
                    fontSize: 28,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    mt: 0.7,
                  }}
                >
                  {card.value}
                </Typography>

                <Typography
                  sx={{
                    color: '#8ea09a',
                    fontSize: 10,
                    mt: 0.5,
                  }}
                >
                  {card.description}
                </Typography>
              </Box>

              {/* ICON */}
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: card.background,
                  color: card.color,
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </Box>
            </Stack>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default AttendanceSummaryCards