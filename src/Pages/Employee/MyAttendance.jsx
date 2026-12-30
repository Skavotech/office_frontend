import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import EventBusyOutlinedIcon from '@mui/icons-material/EventBusyOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import StopCircleOutlinedIcon from '@mui/icons-material/StopCircleOutlined'
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined'
import RequestCorrectionDialog from './RequestCorrectionDialog'
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getCompanyWorkCalendar,
  getMyAttendance,
  checkIn,
  checkOut,
  startBreak,
  endBreak,
  markWorkFromHome,
  clearAttendanceError,
  clearAttendanceMessage,
} from '../../redux/slices/attendanceSlice'

const attendanceStatus = {
  present: {
    label: 'Present',
    short: '',
  },

  late: {
    label: 'Late',
    short: '',
  },

  wfh: {
    label: 'WFH',
    short: 'Remote',
  },

  leave: {
    label: 'Leave',
    short: 'Approved',
  },

  absent: {
    label: 'Absent',
    short: 'No check-in',
  },

  weekend: {
    label: 'Weekend',
    short: '',
  },

  today: {
    label: 'Today',
    short: '',
  },
}

export default function MyAttendance() {
  const dispatch = useDispatch()
  const {
    records = [],
    loading,
    actionLoading,
    error,
    successMessage,
    workCalendar = { saturdayOff: false },
  } = useSelector((state) => state.attendance)
  const saturdayOff = Boolean(workCalendar.saturdayOff)

  const [correctionDialogOpen, setCorrectionDialogOpen] = useState(false)
  const [correctionSent, setCorrectionSent] = useState(false)
  const [gettingCheckInLocation, setGettingCheckInLocation] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [currentTime, setCurrentTime] = useState(() => new Date())

  /* Current month */
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const currentDate = currentTime
  const currentYear = currentDate.getFullYear()
  const currentMonthIndex =  currentDate.getMonth()
  const isCurrentMonth = year === currentYear &&  month === currentMonthIndex
  const monthString =`${year}-${String(month + 1).padStart(2, '0')}`

  /* Current date  */
  const getLocalDateString = (date = new Date()) => {
    const localYear = date.getFullYear()
    const localMonth = String(date.getMonth() + 1) .padStart(2, '0')
    const localDay = String(date.getDate()).padStart(2, '0')
    return `${localYear}-${localMonth}-${localDay}`
  }
  const todayString = getLocalDateString()
  const isAttendanceActionCutoffPassed =
    currentDate.getHours() * 60 + currentDate.getMinutes() >= 10 * 60 + 45

  const todayDayOfWeek = new Date().getDay()
  const isTodayNonWorkingDay =
    todayDayOfWeek === 0 ||
    (todayDayOfWeek === 6 && saturdayOff)
    
  /*  Load attendance   */

  useEffect(() => {
    dispatch(getMyAttendance(monthString))
    dispatch(getCompanyWorkCalendar())
  }, [dispatch,monthString])

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(new Date())
    }, 1_000)

    return () => window.clearInterval(intervalId)
  }, [])
   
  /* Today's attendance record */
  
 
  const todayRecord = useMemo(() => { return records.find((record) =>record.date === todayString)}, [
    records,
    todayString,
  ])

  /* Today's states */

  const isWFH = todayRecord?.status === 'WFH'
  const hasCheckedIn = Boolean(todayRecord?.checkIn)
  const hasCheckedOut = Boolean(todayRecord?.checkOut)
  const checkedIn = hasCheckedIn && !hasCheckedOut
  const onBreak = Boolean(todayRecord?.onBreak)

  /*  Current check-in display  */

  const checkInTime =  todayRecord?.checkIn || ''
  const checkOutTime = todayRecord?.checkOut || ''
  const checkInStatus = todayRecord?.status === 'Late'  ? 'late'  : 'present'

  /* Calendar */

  const firstDay =(new Date(year,month,1).getDay() + 6) % 7

  const daysInMonth =new Date(year,month + 1,0).getDate()

  const calendarDays = [...Array(firstDay).fill(null),...Array.from({length: daysInMonth, },
      (_, index) => index + 1),]

  while (
    calendarDays.length % 7 !== 0
  ) {
    calendarDays.push(null)
  }

  /*
  |--------------------------------------------------------------------------
  | Find attendance record
  |--------------------------------------------------------------------------
  */

  const getRecordForDay = (
    day
  ) => {
    if (!day) {
      return null
    }

    const dateString =
      `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    return records.find(
      (record) =>
        record.date === dateString
    )
  }

  /*
  |--------------------------------------------------------------------------
  | Weekend
  |--------------------------------------------------------------------------
  */

  const isWeekendDay = (
    day
  ) => {
    const date =
      new Date(
        year,
        month,
        day
      )

    const dayOfWeek =
      date.getDay()

    return (
      dayOfWeek === 0 ||
      (dayOfWeek === 6 && saturdayOff)
    )
  }

  /*
  |--------------------------------------------------------------------------
  | Future date
  |--------------------------------------------------------------------------
  */

  const isFutureDay = (
    day
  ) => {
    const date =
      new Date(
        year,
        month,
        day
      )

    const today =
      new Date()

    date.setHours(
      0,
      0,
      0,
      0
    )

    today.setHours(
      0,
      0,
      0,
      0
    )

    return date > today
  }

  /*
  |--------------------------------------------------------------------------
  | Calendar status
  |--------------------------------------------------------------------------
  */

  const statusFor = (
    day
  ) => {
    if (day === null) {
      return null
    }

    if (isFutureDay(day)) {
      return null
    }

    if (isWeekendDay(day)) {
      return 'weekend'
    }

    const record =
      getRecordForDay(day)

    if (record) {
      return (
        record.status
          ?.toLowerCase()
          .replace(/\s+/g, '-') ||
        'absent'
      )
    }

    const today = new Date()
    if (
      year === today.getFullYear() &&
      month === today.getMonth() &&
      day === today.getDate() &&
      currentDate.getHours() * 60 + currentDate.getMinutes() < 10 * 60 + 45
    ) {
      return 'today'
    }

    return 'absent'
  }

  /*
  |--------------------------------------------------------------------------
  | Check In
  |--------------------------------------------------------------------------
  */

  const handleCheckIn =
    async () => {
      if (isAttendanceActionCutoffPassed) {
        return
      }

      setGettingCheckInLocation(true)
      try {
        const location = await new Promise((resolve) => {
          if (!navigator.geolocation) {
            resolve({})
            return
          }

          navigator.geolocation.getCurrentPosition(
            ({ coords }) => resolve({
              latitude: coords.latitude,
              longitude: coords.longitude,
              accuracy: coords.accuracy,
            }),
            () => resolve({}),
            {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0,
            }
          )
        })

        await dispatch(
          checkIn(location)
        ).unwrap()

        await dispatch(
          getMyAttendance(
            monthString
          )
        )
      } catch {
        // Redux stores the error.
      } finally {
        setGettingCheckInLocation(false)
      }
    }

  /*
  |--------------------------------------------------------------------------
  | Check Out
  |--------------------------------------------------------------------------
  */

  const handleCheckOut =
    async () => {
      if (isTodayNonWorkingDay) {
        return
      }

      try {
        await dispatch(
          checkOut()
        ).unwrap()

        await dispatch(
          getMyAttendance(
            monthString
          )
        )
      } catch {
        // Redux stores the error.
      }
    }

  /*
  |--------------------------------------------------------------------------
  | Start Break
  |--------------------------------------------------------------------------
  */

  const handleStartBreak =
    async () => {
      try {
        await dispatch(
          startBreak()
        ).unwrap()

        await dispatch(
          getMyAttendance(
            monthString
          )
        )
      } catch {
        // Redux stores the error.
      }
    }

  /*
  |--------------------------------------------------------------------------
  | End Break
  |--------------------------------------------------------------------------
  */

  const handleEndBreak =
    async () => {
      try {
        await dispatch(
          endBreak()
        ).unwrap()

        await dispatch(
          getMyAttendance(
            monthString
          )
        )
      } catch {
        // Redux stores the error.
      }
    }

  /*
  |--------------------------------------------------------------------------
  | Work From Home
  |--------------------------------------------------------------------------
  */

  const handleWorkFromHome =
    async () => {
      if (isAttendanceActionCutoffPassed) {
        return
      }

      try {
        await dispatch(
          markWorkFromHome()
        ).unwrap()

        await dispatch(
          getMyAttendance(
            monthString
          )
        )
      } catch {
        // Redux stores the error.
      }
    }

  /*
  |--------------------------------------------------------------------------
  | Month navigation
  |--------------------------------------------------------------------------
  */

  const goPreviousMonth =
    () => {
      setCurrentMonth(
        (current) =>
          new Date(
            current.getFullYear(),
            current.getMonth() - 1,
            1
          )
      )
    }

  const goToday =
    () => {
      setCurrentMonth(
        new Date()
      )
    }

  const goNextMonth =
    () => {
      if (isCurrentMonth) {
        return
      }

      setCurrentMonth(
        (current) =>
          new Date(
            current.getFullYear(),
            current.getMonth() + 1,
            1
          )
      )
    }

  /*
  |--------------------------------------------------------------------------
  | Dynamic Summary
  |--------------------------------------------------------------------------
  */

  const onTimeDays =
    useMemo(() => {
      return records.filter(
        (record) =>
          record.status === 'Present'
      ).length
    }, [records])

  const leaveDays =
    useMemo(() => {
      return records.filter(
        (record) =>
          record.status === 'Leave'
      ).length
    }, [records])

  /*
  |--------------------------------------------------------------------------
  | Working days for selected month
  |--------------------------------------------------------------------------
  */

  const workingDays = (() => {
      const today =
        new Date()

      const selectedCurrentMonth =
        year ===
          today.getFullYear() &&
        month ===
          today.getMonth()

      const lastDay =
        selectedCurrentMonth
          ? today.getDate()
          : daysInMonth

      let count = 0

      for (
        let day = 1;
        day <= lastDay;
        day += 1
      ) {
        const date =
          new Date(
            year,
            month,
            day
          )

        const dayOfWeek =
          date.getDay()

        if (
          dayOfWeek !== 0 &&
          !(dayOfWeek === 6 && saturdayOff)
        ) {
          count += 1
        }
      }

      return count
    })()

  /*
  |--------------------------------------------------------------------------
  | Today's working hours
  |--------------------------------------------------------------------------
  */

  const todayHours =
    todayRecord?.workingHours ||
    '00h 00m'

  /*
  |--------------------------------------------------------------------------
  | Dynamic break status
  |--------------------------------------------------------------------------
  */

  const breakStatus =
    useMemo(() => {
      if (!todayRecord) {
        return 'Not started'
      }

      if (todayRecord.onBreak) {
        return 'On break'
      }

      if (
        Number(
          todayRecord.breakMinutes || 0
        ) > 0
      ) {
        return 'Completed'
      }

      return 'Not started'
    }, [todayRecord])

  /*
  |--------------------------------------------------------------------------
  | Clear Redux messages
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (
      !successMessage &&
      !error
    ) {
      return undefined
    }

    const timer =
      setTimeout(() => {
        dispatch(
          clearAttendanceMessage()
        )

        dispatch(
          clearAttendanceError()
        )
      }, 4000)

    return () =>
      clearTimeout(timer)
  }, [
    successMessage,
    error,
    dispatch,
  ])

  return (
    <Box className="employee-attendance-page">

      <Box className="attendance-hero">

        {/* PAGE HEADER */}

        <Card
          sx={{
            width: '100%',
            boxSizing: 'border-box',
            mb: 2.5,
            p: {
              xs: 2,
              sm: 2.5,
            },
            borderRadius: 3,
            border:
              '1px solid #e3ebe6',
            background:
              'linear-gradient(135deg, #ffffff 0%, #f7fbf9 100%)',
            boxShadow:
              '0 8px 30px rgba(42, 67, 56, 0.05)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: {
                xs: 'flex-start',
                sm: 'center',
              },
              justifyContent:
                'space-between',
              gap: 2,
              flexWrap: 'wrap',
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent:
                    'center',
                  backgroundColor:
                    '#e9f5ef',
                  color: '#2f7e5d',
                  flexShrink: 0,
                }}
              >
                <GroupsOutlinedIcon
                  sx={{
                    fontSize: 25,
                  }}
                />
              </Box>

              <Box>
                <Typography
                  component="h3"
                  sx={{
                    color: '#1d2f2a',
                    fontSize: {
                      xs: 21,
                      sm: 25,
                    },
                    fontWeight: 800,
                    letterSpacing:
                      '-0.03em',
                    lineHeight: 1.2,
                  }}
                >
                  My attendance
                </Typography>

                <Typography
                  sx={{
                    color: '#7f8e89',
                    fontSize: 12.5,
                    mt: 0.5,
                    lineHeight: 1.5,
                  }}
                >
                  Keep your attendance accurate with daily check-ins. Your history is visible here but cannot be edited.
                  Standard hours are 10:30 AM–7:00 PM. The 15-minute grace period ends at 10:45 AM; check-in and work-from-home are closed after that.
                </Typography>
              </Box>
            </Stack>
            <Box className="attendance-actions">
              <Card className="checkin-card">
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                >
                  <Box
                    className={`live-dot ${
                      checkedIn
                        ? 'is-live'
                        : ''
                    }`}
                  />

                  <Box>
                    <Typography className="checkin-label">
                      {isWFH
                        ? 'Working from home'
                        : hasCheckedOut
                          ? 'Checked out'
                          : checkedIn
                            ? (
                              checkInStatus ===
                              'late'
                                ? 'Late check-in'
                                : 'Checked in'
                            )
                            : todayRecord?.status === 'Absent'
                              ? 'Absent'
                              : 'Not checked in yet'}
                    </Typography>

                    <Typography className="checkin-time">
                      {isWFH
                        ? 'Remote today'
                        : hasCheckedOut
                          ? checkOutTime
                          : checkedIn
                            ? checkInTime
                            : 'No check-in recorded'}
                    </Typography>

                    {todayRecord?.checkInLocationStatus && (
                      <Typography
                        sx={{
                          mt: 0.5,
                          color:
                            todayRecord.checkInLocationStatus === 'verified'
                              ? '#28784f'
                              : '#a36a16',
                          fontSize: 10.5,
                          fontWeight: 600,
                        }}
                      >
                        {todayRecord.checkInLocationStatus === 'verified'
                          ? 'Office location verified'
                          : 'Location flagged for review'}
                      </Typography>
                    )}

                  </Box>
                </Stack>

                {!isWFH && (
                  <Button
                    variant="contained"
                    disabled={
                      actionLoading ||
                      gettingCheckInLocation ||
                      hasCheckedOut ||
                      isTodayNonWorkingDay ||
                      (!checkedIn && isAttendanceActionCutoffPassed)
                    }
                    startIcon={
                      checkedIn
                        ? (
                          <StopCircleOutlinedIcon />
                        )
                        : (
                          <PlayArrowIcon />
                        )
                    }
                    onClick={
                      checkedIn
                        ? handleCheckOut
                        : handleCheckIn
                    }
                  >
                    {isTodayNonWorkingDay
                      ? todayDayOfWeek === 0 ? 'Sunday' : 'Saturday off'
                      : checkedIn
                        ? 'Check out'
                        : hasCheckedOut
                          ? 'Checked out'
                          : isAttendanceActionCutoffPassed
                            ? 'Check-in closed'
                            : gettingCheckInLocation
                              ? 'Getting location...'
                              : 'Check in'}
                  </Button>
                )}

                {!isWFH &&
                  !checkedIn &&
                  !hasCheckedOut &&
                  isAttendanceActionCutoffPassed &&
                  !isTodayNonWorkingDay && (
                    <Typography
                      sx={{
                        color: '#a36a16',
                        fontSize: 12,
                        fontWeight: 600,
                        mt: 1,
                      }}
                    >
                      Check-in and work-from-home are closed at 10:45 AM. Today is marked absent.
                    </Typography>
                  )}

                {isTodayNonWorkingDay &&
                  checkedIn && (
                    <Typography
                      sx={{
                        color:
                          '#d32f2f',
                        fontSize: 12,
                        fontWeight: 600,
                        mt: 1,
                      }}
                    >
                      Today is a non-working day. Checkout is not available.
                    </Typography>
                  )}

              </Card>

              <Box className="break-actions">

                <Button
                  variant="outlined"
                  startIcon={
                    <AccessTimeOutlinedIcon />
                  }
                  disabled={
                    !checkedIn ||
                    hasCheckedOut ||
                    actionLoading
                  }
                  onClick={
                    onBreak
                      ? handleEndBreak
                      : handleStartBreak
                  }
                >
                  {onBreak
                    ? 'End break'
                    : 'Start break'}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={
                    <HomeWorkOutlinedIcon />
                  }
                  disabled={
                    checkedIn ||
                    hasCheckedOut ||
                    isWFH ||
                    isAttendanceActionCutoffPassed ||
                    actionLoading
                  }
                  onClick={
                    handleWorkFromHome
                  }
                >
                  {isWFH
                    ? 'WFH marked'
                    : isAttendanceActionCutoffPassed
                      ? 'WFH closed'
                      : 'Work from home'}
                </Button>

                <Typography color="text.secondary">
                  {isWFH
                    ? 'You are working remotely today'
                    : onBreak
                      ? 'Break started just now'
                      : checkedIn
                        ? 'Breaks are tracked after check-in'
                        : 'Check in to start a break'}
                </Typography>

              </Box>
            </Box>
          </Box>
        </Card>
      </Box>

      {/* SUMMARY */}

      <Box className="attendance-summary-grid">
        <Card>
          <CheckCircleOutlineIcon />

          <Box>
            <small>
              On-time days
            </small>

            <strong>
              {onTimeDays} / {workingDays}
            </strong>
          </Box>
        </Card>

        <Card>
          <EventBusyOutlinedIcon />

          <Box>
            <small>
              Leave used
            </small>

            <strong>
              {leaveDays} days
            </strong>
          </Box>
        </Card>

        <Card>
          <AccessTimeOutlinedIcon />

          <Box>
            <small>
              Break status
            </small>

            <strong>
              {breakStatus}
            </strong>
          </Box>
        </Card>

      </Box>

      {/* CALENDAR */}

      <Card className="attendance-calendar-card">

        <Box className="calendar-card-header">

          <Box>
            <Typography variant="h5">
              {currentMonth.toLocaleDateString(
                'en-US',
                {
                  month: 'long',
                  year: 'numeric',
                }
              )}
            </Typography>

            <Typography color="text.secondary">
              Monthly attendance history
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1}
          >
            <Button
              size="small"
              onClick={
                goPreviousMonth
              }
            >
              ‹
            </Button>

            <Button
              size="small"
              onClick={goToday}
            >
              Today
            </Button>

            <Button
              size="small"
              onClick={
                goNextMonth
              }
              disabled={
                isCurrentMonth
              }
            >
              ›
            </Button>
          </Stack>

        </Box>

        <Box className="calendar-legend">

          <span>
            <i className="legend-present" />
            Present
          </span>

          <span>
            <i className="legend-late" />
            Late
          </span>

          <span>
            <i className="legend-wfh" />
            WFH
          </span>

          <span>
            <i className="legend-leave" />
            Leave
          </span>

          <span>
            <i className="legend-today" />
            Today
          </span>

          <span>
            <i className="legend-absent" />
            Absent
          </span>

          <span className="calendar-readonly">
            <LockOutlinedIcon />
            History is read only
          </span>

        </Box>

        <Box className="attendance-calendar">

          <Box className="calendar-weekdays">
            {[
              'Mon',
              'Tue',
              'Wed',
              'Thu',
              'Fri',
              'Sat',
              'Sun',
            ].map((day) => (
              <Typography key={day}>
                {day}
              </Typography>
            ))}
          </Box>

          <Box className="calendar-grid">

            {loading ? (
              <Box
                sx={{
                  gridColumn:
                    '1 / -1',
                  py: 5,
                  textAlign: 'center',
                }}
              >
                <Typography
                  color="text.secondary"
                >
                  Loading attendance...
                </Typography>
              </Box>
            ) : (
              calendarDays.map(
                (
                  day,
                  index
                ) => {
                  const status =
                    statusFor(day)

                  const details =
                    status &&
                    attendanceStatus[
                      status
                    ]

                  return (
                    <Box
                      className={`calendar-day ${
                        status
                          ? `day-${status}`
                          : 'day-empty'
                      }`}
                      key={`${day}-${index}`}
                    >
                      {day && (
                        <>
                          <Typography className="calendar-date">
                            {day}
                          </Typography>

                          {details && (
                            <>
                              <Typography className="calendar-status">
                                {details.label}
                              </Typography>

                              <small>
                                {details.short ||
                                  getRecordForDay(
                                    day
                                  )?.checkIn ||
                                  ''}
                              </small>
                            </>
                          )}
                        </>
                      )}
                    </Box>
                  )
                }
              )
            )}

          </Box>
        </Box>
      </Card>

      {/* POLICY */}

      <Card className="attendance-policy">

        <LockOutlinedIcon />

        <Box>
          <Typography variant="subtitle1">
            Attendance records are protected
          </Typography>

          <Typography color="text.secondary">
            You can check in, check out, and request a correction. Past attendance cannot be edited directly. Contact HR if a record is incorrect.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          onClick={() =>
            setCorrectionDialogOpen(
              true
            )
          }
        >
          Request correction
        </Button>

      </Card>

      {/* SUCCESS MESSAGE */}

      {(correctionSent ||
        successMessage) && (
        <Typography
          color="success.main"
          sx={{
            mt: 1.5,
            fontSize: 12,
          }}
        >
          {correctionSent
            ? 'Your correction request was sent to HR.'
            : successMessage}
        </Typography>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <Typography
          color="error.main"
          sx={{
            mt: 1.5,
            fontSize: 12,
          }}
        >
          {error}
        </Typography>
      )}

      <RequestCorrectionDialog
        open={
          correctionDialogOpen
        }
        onClose={() =>
          setCorrectionDialogOpen(
            false
          )
        }
        onSubmitted={() =>
          setCorrectionSent(
            true
          )
        }
      />

    </Box>
  )
}