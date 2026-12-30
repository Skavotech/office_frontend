import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  Stack,
  Typography,
  Select,
  MenuItem,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import ChevronLeftOutlinedIcon from '@mui/icons-material/ChevronLeftOutlined'
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined'
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'

import StatCard from '../CommonUI/StatCard'
import { PageHeader } from '../../../UILibrary'

const calendarData = {
  15: [
    {
      title: 'Product Post',
      platform: 'Instagram',
      type: 'Social',
    },
  ],
  16: [
    {
      title: 'Industry Blog',
      platform: 'Website',
      type: 'Blog',
    },
    {
      title: 'LinkedIn Post',
      platform: 'LinkedIn',
      type: 'Social',
    },
  ],
  18: [
    {
      title: 'Google Ads Copy',
      platform: 'Google',
      type: 'Ads',
    },
  ],
  20: [
    {
      title: 'Customer Story',
      platform: 'Instagram',
      type: 'Social',
    },
  ],
  23: [
    {
      title: 'SEO Article',
      platform: 'Website',
      type: 'Blog',
    },
  ],
}

const weekDays = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
]

const calendarDays = [
  31, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 1, 2, 3, 4,
]

const ContentCalendar = () => {
  const [platform, setPlatform] = useState('All')

  const [currentMonth, setCurrentMonth] = useState(8)
  const [currentYear, setCurrentYear] = useState(2026)

  const monthName = new Date(
    currentYear,
    currentMonth,
    1,
  ).toLocaleString('default', {
    month: 'long',
  })

  const isCurrentMonth = (index) => {
    return !(index === 0 || index >= 31)
  }

  const getItemsForDay = (day, index) => {
    if (!isCurrentMonth(index)) {
      return []
    }

    return (calendarData[day] || []).filter(
      (item) =>
        platform === 'All' ||
        item.platform === platform,
    )
  }

  const totalContent = Object.values(calendarData).reduce(
    (total, items) => total + items.length,
    0,
  )

  const socialContent = Object.values(calendarData)
    .flat()
    .filter((item) => item.type === 'Social').length

  const blogContent = Object.values(calendarData)
    .flat()
    .filter((item) => item.type === 'Blog').length

  const adsContent = Object.values(calendarData)
    .flat()
    .filter((item) => item.type === 'Ads').length

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear((year) => year - 1)
    } else {
      setCurrentMonth((month) => month - 1)
    }
  }

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear((year) => year + 1)
    } else {
      setCurrentMonth((month) => month + 1)
    }
  }

  const goToToday = () => {
    const today = new Date()

    setCurrentMonth(today.getMonth())
    setCurrentYear(today.getFullYear())
  }

  return (
    <Box>
      {/* PAGE HEADER */}
      <PageHeader
        icon={CalendarMonthOutlinedIcon}
        title="Content Calendar"
        subtitle="Plan and schedule your marketing content"
        rightContent={
          <Stack direction="row" spacing={1.2}>
            <Select
              size="small"
              value={platform}
              onChange={(event) =>
                setPlatform(event.target.value)
              }
              sx={{
                minWidth: 145,
                height: 40,
                backgroundColor: '#fff',
                borderRadius: 2,
                fontSize: 12,
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#dce6df',
                },
              }}
            >
              <MenuItem value="All">
                All Platforms
              </MenuItem>

              <MenuItem value="Instagram">
                Instagram
              </MenuItem>

              <MenuItem value="LinkedIn">
                LinkedIn
              </MenuItem>

              <MenuItem value="Website">
                Website
              </MenuItem>

              <MenuItem value="Google">
                Google
              </MenuItem>
            </Select>

            <Button
              variant="contained"
              startIcon={<AddOutlinedIcon />}
              onClick={() => {}}
              sx={{
                minHeight: 40,
                px: 2,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: 12,
                fontWeight: 700,
                backgroundColor: '#2f7e5d',
                boxShadow:
                  '0 6px 16px rgba(47, 126, 93, 0.18)',
                '&:hover': {
                  backgroundColor: '#26694d',
                  boxShadow:
                    '0 8px 20px rgba(47, 126, 93, 0.22)',
                },
              }}
            >
              Add Content
            </Button>
          </Stack>
        }
      />

      {/* SUMMARY CARDS */}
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
          title="Total Content"
          value={totalContent}
          subtitle="Scheduled this month"
          icon={ArticleOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="Social Content"
          value={socialContent}
          subtitle="Social media posts"
          icon={ShareOutlinedIcon}
          iconColor="#3d6f9f"
          iconBackground="#edf5ff"
        />

        <StatCard
          title="Blog Content"
          value={blogContent}
          subtitle="Blogs and articles"
          icon={ArticleOutlinedIcon}
          iconColor="#a36d18"
          iconBackground="#fff7e8"
        />

        <StatCard
          title="Ad Content"
          value={adsContent}
          subtitle="Paid campaign content"
          icon={CampaignOutlinedIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />
      </Box>

      {/* CALENDAR */}
      <Card
        sx={{
          border: '1px solid #e3ebe6',
          borderRadius: 3,
          boxShadow: 'none',
          overflow: 'hidden',
          backgroundColor: '#fff',
        }}
      >
        {/* CALENDAR HEADER */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
            borderBottom: '1px solid #edf1ee',
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 800,
                color: '#26352f',
              }}
            >
              {monthName} {currentYear}
            </Typography>

            <Typography
              sx={{
                mt: 0.3,
                fontSize: 12,
                color: '#819088',
              }}
            >
              Plan and schedule your marketing content
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              onClick={goToPreviousMonth}
              sx={{
                minWidth: 36,
                width: 36,
                height: 34,
                p: 0,
                borderRadius: 1.5,
                color: '#53665d',
                borderColor: '#dce6df',
              }}
            >
              <ChevronLeftOutlinedIcon fontSize="small" />
            </Button>

            <Button
              size="small"
              variant="outlined"
              onClick={goToToday}
              sx={{
                height: 34,
                px: 1.8,
                borderRadius: 1.5,
                textTransform: 'none',
                fontSize: 11,
                fontWeight: 700,
                color: '#2f7e5d',
                borderColor: '#cfe1d7',
                '&:hover': {
                  backgroundColor: '#edf5f1',
                  borderColor: '#b9d6c5',
                },
              }}
            >
              Today
            </Button>

            <Button
              size="small"
              variant="outlined"
              onClick={goToNextMonth}
              sx={{
                minWidth: 36,
                width: 36,
                height: 34,
                p: 0,
                borderRadius: 1.5,
                color: '#53665d',
                borderColor: '#dce6df',
              }}
            >
              <ChevronRightOutlinedIcon fontSize="small" />
            </Button>
          </Stack>
        </Box>

        {/* CALENDAR LEGEND */}
        <Box
          sx={{
            px: 2.5,
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            borderBottom: '1px solid #edf1ee',
            backgroundColor: '#fbfdfb',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.7,
            }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                backgroundColor: '#5b8fc4',
              }}
            />

            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: '#71837a',
              }}
            >
              Social
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.7,
            }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                backgroundColor: '#3b9b70',
              }}
            />

            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: '#71837a',
              }}
            >
              Blog
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.7,
            }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                backgroundColor: '#d29a35',
              }}
            />

            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: '#71837a',
              }}
            >
              Ads
            </Typography>
          </Box>

          <Typography
            sx={{
              ml: 'auto',
              fontSize: 11,
              color: '#91a097',
            }}
          >
            Scheduled content
          </Typography>
        </Box>

        {/* CALENDAR BODY */}
        <Box sx={{ p: 2.5 }}>
          {/* WEEK DAYS */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(7, minmax(0, 1fr))',
              gap: 1,
              mb: 1,
            }}
          >
            {weekDays.map((day) => (
              <Typography
                key={day}
                sx={{
                  textAlign: 'center',
                  py: 0.8,
                  color: '#819088',
                  fontSize: 11,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.4px',
                }}
              >
                {day}
              </Typography>
            ))}
          </Box>

          {/* DAYS */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(7, minmax(0, 1fr))',
              gap: 1,
            }}
          >
            {calendarDays.map((day, index) => {
              const currentDay =
                isCurrentMonth(index)

              const items = getItemsForDay(
                day,
                index,
              )

              const isToday =
                currentDay &&
                currentYear === 2026 &&
                currentMonth === 8 &&
                day === 21

              return (
                <Box
                  key={`${day}-${index}`}
                  sx={{
                    minHeight: {
                      xs: 95,
                      sm: 120,
                      md: 135,
                    },
                    p: 1,
                    border: isToday
                      ? '1.5px solid #2f7e5d'
                      : '1px solid #e8efea',
                    borderRadius: 2,
                    backgroundColor: currentDay
                      ? '#fff'
                      : '#fafcfb',
                    position: 'relative',
                    transition:
                      'all 0.2s ease',

                    '&:hover': currentDay
                      ? {
                          borderColor: '#b9d6c5',
                          backgroundColor:
                            '#fbfefc',
                        }
                      : {},
                  }}
                >
                  {currentDay && (
                    <>
                      {/* DATE */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent:
                            'space-between',
                          mb: 0.8,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: isToday
                              ? '#2f7e5d'
                              : '#53665d',
                          }}
                        >
                          {day}
                        </Typography>

                        {isToday && (
                          <Box
                            sx={{
                              px: 0.7,
                              py: 0.2,
                              borderRadius: 1,
                              backgroundColor:
                                '#eaf8f0',
                              color: '#25805a',
                              fontSize: 8,
                              fontWeight: 800,
                            }}
                          >
                            TODAY
                          </Box>
                        )}
                      </Box>

                      {/* CONTENT ITEMS */}
                      <Stack spacing={0.6}>
                        {items.map(
                          (item, itemIndex) => {
                            const isSocial =
                              item.type ===
                              'Social'

                            const isBlog =
                              item.type ===
                              'Blog'

                            return (
                              <Box
                                key={`${item.title}-${itemIndex}`}
                                sx={{
                                  p: 0.8,
                                  borderRadius: 1.2,
                                  border:
                                    '1px solid',
                                  backgroundColor:
                                    isSocial
                                      ? '#edf5ff'
                                      : isBlog
                                        ? '#eaf8f0'
                                        : '#fff7e8',
                                  borderColor:
                                    isSocial
                                      ? '#d5e5f7'
                                      : isBlog
                                        ? '#ccebd9'
                                        : '#f0dfba',
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: {
                                      xs: 9,
                                      sm: 10,
                                    },
                                    fontWeight: 800,
                                    lineHeight: 1.35,
                                    color:
                                      isSocial
                                        ? '#3d6f9f'
                                        : isBlog
                                          ? '#25805a'
                                          : '#a36d18',
                                    overflow:
                                      'hidden',
                                    textOverflow:
                                      'ellipsis',
                                    display:
                                      '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient:
                                      'vertical',
                                  }}
                                >
                                  {item.title}
                                </Typography>

                                <Typography
                                  sx={{
                                    mt: 0.35,
                                    fontSize: 9,
                                    color:
                                      isSocial
                                        ? '#6f8faf'
                                        : isBlog
                                          ? '#6d9380'
                                          : '#9d8048',
                                    fontWeight: 600,
                                  }}
                                >
                                  {item.platform}
                                </Typography>
                              </Box>
                            )
                          },
                        )}
                      </Stack>
                    </>
                  )}

                  {!currentDay && (
                    <Typography
                      sx={{
                        fontSize: 11,
                        color: '#c5ccc8',
                        fontWeight: 600,
                      }}
                    >
                      {day}
                    </Typography>
                  )}
                </Box>
              )
            })}
          </Box>
        </Box>
      </Card>
    </Box>
  )
}

export default ContentCalendar
