import {
  Box,
  Card,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'

import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined'
import GroupAddOutlinedIcon from '@mui/icons-material/GroupAddOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'

import StatCard from '../CommonUI/StatCard'
import { PageHeader } from '../../../UILibrary'

const targets = [
  {
    id: 1,
    title: 'Monthly Sales Target',
    target: '₹6,00,000',
    achieved: '₹4,25,000',
    progress: 71,
    period: 'September 2026',
    icon: TrendingUpOutlinedIcon,
  },
  {
    id: 2,
    title: 'New Customers',
    target: '10',
    achieved: '7',
    progress: 70,
    period: 'September 2026',
    icon: PeopleOutlineIcon,
  },
  {
    id: 3,
    title: 'New Leads',
    target: '40',
    achieved: '32',
    progress: 80,
    period: 'September 2026',
    icon: GroupAddOutlinedIcon,
  },
  {
    id: 4,
    title: 'Customer Meetings',
    target: '25',
    achieved: '18',
    progress: 72,
    period: 'September 2026',
    icon: CalendarMonthOutlinedIcon,
  },
]

const getProgressColor = (progress) => {
  if (progress >= 80) {
    return {
      bar: '#2f7e5d',
      background: '#eaf6ef',
      text: '#287653',
    }
  }

  if (progress >= 60) {
    return {
      bar: '#c58a24',
      background: '#fff7e8',
      text: '#9a6a17',
    }
  }

  return {
    bar: '#c34d4d',
    background: '#fff1f1',
    text: '#b34242',
  }
}

const Targets = () => {
  const salesTarget = targets[0]

  const overallProgress = Math.round(
    targets.reduce((sum, item) => sum + item.progress, 0) / targets.length,
  )

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      <PageHeader
        icon={FlagOutlinedIcon}
        title="Targets"
        subtitle="Track your sales targets and achievements"
      />

      {/* Summary Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Overall Achievement"
          value={`${overallProgress}%`}
          subtitle="Across all targets"
          icon={FlagOutlinedIcon}
        />

        <StatCard
          title="Sales Achieved"
          value="₹4.25L"
          subtitle="September 2026"
          icon={TrendingUpOutlinedIcon}
        />

        <StatCard
          title="Customers Achieved"
          value="7 / 10"
          subtitle="New customers"
          icon={PeopleOutlineIcon}
        />

        <StatCard
          title="Target Status"
          value="On Track"
          subtitle="Current performance"
          icon={CheckCircleOutlineIcon}
          valueColor="#2f7e5d"
        />
      </Box>

      {/* Target Overview */}
      <Card
        sx={{
          borderRadius: 3,
          border: '1px solid #e3ebe6',
          boxShadow: '0 10px 24px rgba(27, 52, 39, 0.05)',
          background: 'linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Section Header */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: '1px solid #e8efeb',
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            gap={2}
          >
            <Stack direction="row" alignItems="center" spacing={1.25}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf5f1',
                  color: '#2f7e5d',
                }}
              >
                <FlagOutlinedIcon sx={{ fontSize: 20 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    color: '#293b34',
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  Target Overview
                </Typography>

                <Typography
                  sx={{
                    color: '#8b9993',
                    fontSize: 10.5,
                    mt: 0.25,
                  }}
                >
                  September 2026 performance
                </Typography>
              </Box>
            </Stack>

            <Chip
              label={`${overallProgress}% Overall`}
              size="small"
              sx={{
                height: 26,
                backgroundColor: '#edf5f1',
                color: '#2f7e5d',
                border: '1px solid #d5e8de',
                fontSize: 10,
                fontWeight: 800,
              }}
            />
          </Stack>
        </Box>

        {/* Target List */}
        <Stack divider={<Box sx={{ borderBottom: '1px solid #edf1ef' }} />}>
          {targets.map((item) => {
            const Icon = item.icon
            const progressColor = getProgressColor(item.progress)

            return (
              <Box
                key={item.id}
                sx={{
                  px: 2.5,
                  py: 2.25,
                  transition: 'background-color 0.2s ease',
                  '&:hover': {
                    backgroundColor: '#fbfdfc',
                  },
                }}
              >
                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  spacing={{ xs: 2, md: 3 }}
                  alignItems={{ xs: 'stretch', md: 'center' }}
                >
                  {/* Target Information */}
                  <Stack
                    direction="row"
                    spacing={1.5}
                    alignItems="center"
                    sx={{
                      width: {
                        xs: '100%',
                        md: 260,
                      },
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#edf5f1',
                        color: '#2f7e5d',
                        flexShrink: 0,
                      }}
                    >
                      <Icon sx={{ fontSize: 21 }} />
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          color: '#293b34',
                          fontSize: 13,
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#929f99',
                          fontSize: 10.5,
                          mt: 0.35,
                        }}
                      >
                        {item.period}
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Progress Section */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={2}
                      mb={1}
                    >
                      <Typography
                        sx={{
                          color: '#53645d',
                          fontSize: 11,
                        }}
                      >
                        Achieved:{' '}
                        <Box
                          component="span"
                          sx={{
                            color: '#293b34',
                            fontWeight: 800,
                          }}
                        >
                          {item.achieved}
                        </Box>
                      </Typography>

                      <Typography
                        sx={{
                          color: progressColor.text,
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        {item.progress}%
                      </Typography>

                      <Typography
                        sx={{
                          color: '#8b9993',
                          fontSize: 11,
                        }}
                      >
                        Target:{' '}
                        <Box
                          component="span"
                          sx={{
                            color: '#53645d',
                            fontWeight: 700,
                          }}
                        >
                          {item.target}
                        </Box>
                      </Typography>
                    </Stack>

                    <LinearProgress
                      variant="determinate"
                      value={item.progress}
                      sx={{
                        height: 8,
                        borderRadius: 5,
                        backgroundColor: '#e8efeb',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: progressColor.bar,
                          borderRadius: 5,
                        },
                      }}
                    />
                  </Box>

                  {/* Status */}
                  <Box
                    sx={{
                      width: {
                        xs: '100%',
                        md: 95,
                      },
                      flexShrink: 0,
                      display: 'flex',
                      justifyContent: {
                        xs: 'flex-start',
                        md: 'flex-end',
                      },
                    }}
                  >
                    <Chip
                      label={
                        item.progress >= 75
                          ? 'On Track'
                          : item.progress >= 60
                            ? 'In Progress'
                            : 'Needs Attention'
                      }
                      size="small"
                      sx={{
                        height: 25,
                        backgroundColor: progressColor.background,
                        color: progressColor.text,
                        border: `1px solid ${
                          item.progress >= 80
                            ? '#cce7d8'
                            : item.progress >= 60
                              ? '#f0dfba'
                              : '#f1d0d0'
                        }`,
                        fontSize: 9.5,
                        fontWeight: 800,
                      }}
                    />
                  </Box>
                </Stack>
              </Box>
            )
          })}
        </Stack>
      </Card>

      {/* Sales Target Highlight */}
      <Card
        sx={{
          mt: 2,
          p: 2.25,
          borderRadius: 3,
          border: '1px solid #dce9e2',
          boxShadow: '0 8px 20px rgba(27, 52, 39, 0.04)',
          background: '#f7fbf8',
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#e5f2eb',
                color: '#2f7e5d',
              }}
            >
              <TrendingUpOutlinedIcon sx={{ fontSize: 21 }} />
            </Box>

            <Box>
              <Typography
                sx={{
                  color: '#293b34',
                  fontSize: 12.5,
                  fontWeight: 800,
                }}
              >
                Monthly Sales Target
              </Typography>

              <Typography
                sx={{
                  color: '#87968f',
                  fontSize: 10.5,
                  mt: 0.25,
                }}
              >
                {salesTarget.achieved} achieved out of {salesTarget.target}
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              minWidth: {
                xs: '100%',
                sm: 220,
              },
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              mb={0.75}
            >
              <Typography
                sx={{
                  color: '#53645d',
                  fontSize: 10.5,
                }}
              >
                Progress
              </Typography>

              <Typography
                sx={{
                  color: '#2f7e5d',
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                {salesTarget.progress}%
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={salesTarget.progress}
              sx={{
                height: 7,
                borderRadius: 5,
                backgroundColor: '#dfece4',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#2f7e5d',
                  borderRadius: 5,
                },
              }}
            />
          </Box>
        </Stack>
      </Card>
    </Box>
  )
}

export default Targets
