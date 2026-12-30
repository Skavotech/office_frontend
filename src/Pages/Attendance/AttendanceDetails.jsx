import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'

import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded'
import CoffeeRoundedIcon from '@mui/icons-material/CoffeeRounded'
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded'
import BeachAccessRoundedIcon from '@mui/icons-material/BeachAccessRounded'
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded'
import WorkHistoryRoundedIcon from '@mui/icons-material/WorkHistoryRounded'
const AttendanceDetails = ({
  open,
  onClose,
  employee,
}) => {
  if (!employee) return null

  /* -------------------------------------------------------------------------- */
  /* HELPERS                                                                    */
  /* -------------------------------------------------------------------------- */

  const getValue = (...values) => {
    return values.find(
      (value) =>
        value !== undefined &&
        value !== null &&
        value !== ''
    )
  }

  const getInitials = (name = '') => {
    const initials = name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0))
      .join('')

    return initials.slice(0, 2).toUpperCase() || 'NA'
  }

  const formatDate = (date) => {
    if (!date) return '-'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const formatTime = (value) => {
    if (!value) return null

    if (typeof value === 'string') {
      const trimmedValue = value.trim()

      if (!trimmedValue) return null

      // Already formatted
      if (/AM|PM/i.test(trimmedValue)) {
        return trimmedValue
      }

      // HH:mm or HH:mm:ss
      if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(trimmedValue)) {
        const [hours, minutes] = trimmedValue.split(':').map(Number)

        if (
          Number.isFinite(hours) &&
          Number.isFinite(minutes)
        ) {
          const date = new Date()

          date.setHours(hours, minutes, 0, 0)

          return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
        }
      }
    }

    const parsedDate = new Date(value)

    if (Number.isNaN(parsedDate.getTime())) {
      return String(value)
    }

    return parsedDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  }

  const getStatusStyles = (status) => {
    switch (String(status || '').toLowerCase()) {
      case 'present':
        return {
          color: '#218653',
          background: '#eaf7f0',
          border: '#cdebd9',
        }

      case 'late':
        return {
          color: '#c47a16',
          background: '#fff6e6',
          border: '#f3dfb8',
        }

      case 'absent':
        return {
          color: '#d64545',
          background: '#fff0f0',
          border: '#f2d0d0',
        }

      case 'leave':
        return {
          color: '#6574c4',
          background: '#eef0ff',
          border: '#d9ddfa',
        }

      case 'wfh':
        return {
          color: '#4778a9',
          background: '#edf5fc',
          border: '#d5e6f5',
        }

      case 'half day':
      case 'half-day':
      case 'halfday':
        return {
          color: '#9a6b16',
          background: '#fff7df',
          border: '#f0dfad',
        }

      default:
        return {
          color: '#65716c',
          background: '#f2f5f3',
          border: '#dfe6e2',
        }
    }
  }

  const getNumber = (...values) => {
    const value = values.find(
      (item) =>
        item !== undefined &&
        item !== null &&
        item !== ''
    )

    const number = Number(value)

    return Number.isFinite(number) ? number : 0
  }

  const formatHours = (value) => {
    if (
      value === undefined ||
      value === null ||
      value === ''
    ) {
      return '-'
    }

    if (typeof value === 'string') {
      return value
    }

    const hours = Number(value)

    if (!Number.isFinite(hours)) {
      return String(value)
    }

    return `${hours.toFixed(2)} hrs`
  }

  /* -------------------------------------------------------------------------- */
  /* EMPLOYEE DATA                                                              */
  /* -------------------------------------------------------------------------- */

  const employeeName =
    getValue(
      employee.name,
      employee.employeeName,
      employee.employee_name
    ) || 'Unknown Employee'

  const employeeId =
    getValue(
      employee.employeeId,
      employee.employee_id,
      employee.empId
    ) || '-'

  const department =
    getValue(
      employee.department,
      employee.departmentName,
      employee.department_name
    ) || '-'

  const status =
    getValue(
      employee.status,
      employee.attendanceStatus
    ) || 'Unknown'

  const attendanceDate =
    getValue(
      employee.date,
      employee.attendanceDate,
      employee.attendance_date
    )

  const checkIn = getValue(
    employee.checkIn,
    employee.check_in,
    employee.checkInTime,
    employee.check_in_time
  )

  const checkOut = getValue(
    employee.checkOut,
    employee.check_out,
    employee.checkOutTime,
    employee.check_out_time
  )

  const breakStart = getValue(
    employee.breakStart,
    employee.break_start,
    employee.breakStartTime,
    employee.break_start_time
  )

  const breakEnd = getValue(
    employee.breakEnd,
    employee.break_end,
    employee.breakEndTime,
    employee.break_end_time
  )

  const breakMinutes = getNumber(
    employee.breakMinutes,
    employee.break_minutes
  )

  const overtime = getValue(
    employee.overtime,
    employee.overtimeHours,
    employee.overtime_hours
  )

  const workingHours = getValue(
    employee.workingHours,
    employee.working_hours,
    employee.totalHours,
    employee.total_hours
  )

  const lateBy = getValue(
    employee.lateBy,
    employee.late_by
  )

  const statusStyles = getStatusStyles(status)

  /* -------------------------------------------------------------------------- */
  /* DYNAMIC SUMMARY CARDS                                                      */
  /* -------------------------------------------------------------------------- */

  const detailCards = [
    {
      label: 'Check In',
      value: formatTime(checkIn) || '-',
      icon: LoginRoundedIcon,
      background: '#eef8f3',
      iconColor: '#2f7e5d',
    },
    {
      label: 'Check Out',
      value: formatTime(checkOut) || '-',
      icon: LogoutRoundedIcon,
      background: '#f3f6fb',
      iconColor: '#54739a',
    },
    {
      label: 'Working Hours',
      value: formatHours(workingHours),
      icon: WorkHistoryRoundedIcon,
      background: '#f4f0fb',
      iconColor: '#7660a8',
    },
    {
      label: 'Break',
      value:
        breakMinutes > 0
          ? `${breakMinutes} min`
          : '-',
      icon: CoffeeRoundedIcon,
      background: '#fff6e7',
      iconColor: '#d39432',
    },
    {
      label: 'Overtime',
      value:
        overtime !== undefined &&
        overtime !== null &&
        overtime !== ''
          ? typeof overtime === 'number'
            ? `${overtime} hrs`
            : overtime
          : '-',
      icon: AccessTimeRoundedIcon,
      background: '#f4f0fb',
      iconColor: '#7660a8',
    },
    {
      label: 'Late By',
      value: lateBy || '-',
      icon: AccessTimeRoundedIcon,
      background: '#fff6e6',
      iconColor: '#c47a16',
    },
  ]

  /* -------------------------------------------------------------------------- */
  /* DYNAMIC TIMELINE                                                           */
  /* -------------------------------------------------------------------------- */

  const timelineEvents = []

  if (checkIn) {
    timelineEvents.push({
      time: formatTime(checkIn),
      title: 'Checked In',
      description: 'Employee started the working day',
      color: '#2f9b68',
      background: '#eaf7f0',
      icon: LoginRoundedIcon,
    })
  }

  if (breakStart) {
    timelineEvents.push({
      time: formatTime(breakStart),
      title: 'Break Started',
      description:
        breakMinutes > 0
          ? `Break duration: ${breakMinutes} minutes`
          : 'Employee started a break',
      color: '#d39432',
      background: '#fff6e7',
      icon: CoffeeRoundedIcon,
    })
  }

  if (breakEnd) {
    timelineEvents.push({
      time: formatTime(breakEnd),
      title: 'Break Ended',
      description: 'Employee resumed work',
      color: '#d39432',
      background: '#fff6e7',
      icon: CoffeeRoundedIcon,
    })
  }

  if (checkOut) {
    timelineEvents.push({
      time: formatTime(checkOut),
      title: 'Checked Out',
      description: 'Employee ended the working day',
      color: '#547ca7',
      background: '#edf4fb',
      icon: LogoutRoundedIcon,
    })
  }

  /*
   * For WFH, Leave and Absent records where there are no
   * check-in/check-out events, show a meaningful event instead
   * of fake attendance activity.
   */
  if (!timelineEvents.length) {
    const normalizedStatus = String(status).toLowerCase()

    if (normalizedStatus === 'wfh') {
      timelineEvents.push({
        time: '-',
        title: 'Work From Home',
        description: 'Employee is marked as working from home',
        color: '#4778a9',
        background: '#edf5fc',
        icon: HomeWorkRoundedIcon,
      })
    } else if (normalizedStatus === 'leave') {
      timelineEvents.push({
        time: '-',
        title: 'On Leave',
        description: 'Employee is marked on leave',
        color: '#6574c4',
        background: '#eef0ff',
        icon: BeachAccessRoundedIcon,
      })
    } else if (normalizedStatus === 'absent') {
      timelineEvents.push({
        time: '-',
        title: 'Absent',
        description: 'No attendance activity recorded',
        color: '#d64545',
        background: '#fff0f0',
        icon: EventBusyRoundedIcon,
      })
    } else {
      timelineEvents.push({
        time: '-',
        title: 'No Activity',
        description: 'No attendance events recorded',
        color: '#65716c',
        background: '#f2f5f3',
        icon: EventAvailableRoundedIcon,
      })
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
          border: '1px solid #e5ebe7',
          boxShadow:
            '0 24px 70px rgba(36, 57, 49, 0.18)',
          backgroundColor: '#ffffff',
        },
      }}
    >
      {/* HEADER */}
      <DialogTitle
        sx={{
          p: 0,
          background:
            'linear-gradient(135deg, #f3faf7 0%, #ffffff 70%)',
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2.2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 700,
                color: '#293a35',
                letterSpacing: '-0.2px',
              }}
            >
              Attendance Details
            </Typography>

            <Typography
              sx={{
                mt: 0.4,
                fontSize: 11,
                color: '#899791',
              }}
            >
              Employee attendance information
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              width: 34,
              height: 34,
              color: '#718079',
              border: '1px solid #e0e7e3',
              backgroundColor: '#ffffff',
              '&:hover': {
                backgroundColor: '#f3f6f4',
                borderColor: '#ccd7d1',
              },
            }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent
        sx={{
          p: 0,
          backgroundColor: '#ffffff',
        }}
      >
        {/* EMPLOYEE PROFILE */}
        <Box
          sx={{
            mx: 3,
            mt: 2.5,
            p: 2,
            borderRadius: 2.5,
            border: '1px solid #e6ece8',
            backgroundColor: '#fbfdfc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              minWidth: 0,
            }}
          >
            <Avatar
              sx={{
                width: 48,
                height: 48,
                backgroundColor: '#dcefe7',
                color: '#2f7e5d',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {getInitials(employeeName)}
            </Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#293a35',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {employeeName}
              </Typography>

              <Typography
                sx={{
                  mt: 0.35,
                  fontSize: 10.5,
                  color: '#899791',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {employeeId} • {department}
              </Typography>
            </Box>
          </Box>

          <Chip
            label={status}
            size="small"
            sx={{
              height: 27,
              flexShrink: 0,
              fontSize: 10,
              fontWeight: 700,
              color: statusStyles.color,
              backgroundColor: statusStyles.background,
              border: `1px solid ${statusStyles.border}`,
              '& .MuiChip-label': {
                px: 1.2,
              },
            }}
          />
        </Box>

        {/* DATE */}
        <Box
          sx={{
            mx: 3,
            mt: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#eef7f3',
              color: '#2f7e5d',
            }}
          >
            <EventAvailableRoundedIcon sx={{ fontSize: 17 }} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: 9.5,
                color: '#899791',
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontWeight: 600,
              }}
            >
              Attendance Date
            </Typography>

            <Typography
              sx={{
                mt: 0.2,
                fontSize: 12,
                color: '#35463f',
                fontWeight: 600,
              }}
            >
              {formatDate(attendanceDate)}
            </Typography>
          </Box>
        </Box>

        {/* ATTENDANCE STATS */}
        <Box sx={{ px: 3, mt: 2.5 }}>
  <Typography
    sx={{
      mb: 1.2,
      fontSize: 12,
      fontWeight: 700,
      color: '#293a35',
    }}
  >
    Attendance Summary
  </Typography>

  <Grid container spacing={1.3}>
    {detailCards.map((item) => {
      const Icon = item.icon

      return (
        <Grid
          item
          xs={12}
          sm={6}
          key={item.label}
        >
          <Box
            sx={{
              minHeight: 76,
              p: 1.4,
              borderRadius: 2,
              border: '1px solid #e7ece9',
              backgroundColor: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: '#d5e0da',
                transform: 'translateY(-1px)',
                boxShadow:
                  '0 6px 18px rgba(43, 67, 57, 0.07)',
              },
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                flexShrink: 0,
                borderRadius: 1.8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: item.background,
                color: item.iconColor,
              }}
            >
              <Icon sx={{ fontSize: 19 }} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 9,
                  color: '#899791',
                  textTransform: 'uppercase',
                  letterSpacing: 0.4,
                  fontWeight: 600,
                }}
              >
                {item.label}
              </Typography>

              <Typography
                sx={{
                  mt: 0.35,
                  fontSize: 13,
                  color: '#293a35',
                  fontWeight: 700,
                }}
              >
                {item.value}
              </Typography>
            </Box>
          </Box>
        </Grid>
      )
    })}
  </Grid>
</Box>

        {/* TIMELINE */}
        <Box
          sx={{
            mx: 3,
            mt: 2.8,
            mb: 2.5,
            pt: 2.3,
            borderTop: '1px solid #e7ece9',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#eef7f3',
                color: '#2f7e5d',
              }}
            >
              <AccessTimeRoundedIcon sx={{ fontSize: 17 }} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#293a35',
                }}
              >
                Attendance Timeline
              </Typography>

              <Typography
                sx={{
                  fontSize: 9.5,
                  color: '#899791',
                  mt: 0.2,
                }}
              >
                Daily activity and attendance events
              </Typography>
            </Box>
          </Box>

          <Box sx={{ position: 'relative', ml: 1.2 }}>
            {/* Vertical Line */}
            {timelineEvents.length > 1 && (
              <Box
                sx={{
                  position: 'absolute',
                  left: 7,
                  top: 9,
                  bottom: 9,
                  width: 1,
                  backgroundColor: '#dfe7e2',
                }}
              />
            )}

            {timelineEvents.map((event, index) => {
              const Icon = event.icon

              return (
                <Box
                  key={`${event.title}-${index}`}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    gap: 1.5,
                    pb:
                      index === timelineEvents.length - 1
                        ? 0
                        : 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 16,
                      height: 16,
                      flexShrink: 0,
                      mt: 0.25,
                      borderRadius: '50%',
                      backgroundColor:
                        event.background,
                      border: '3px solid #ffffff',
                      boxShadow:
                        `0 0 0 1px ${event.color}`,
                      zIndex: 1,
                    }}
                  />

                  <Box
                    sx={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                      p: 1.2,
                      borderRadius: 1.8,
                      backgroundColor: '#fafcfb',
                      border: '1px solid #edf1ee',
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: '#35463f',
                        }}
                      >
                        {event.title}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.25,
                          fontSize: 9.5,
                          color: '#899791',
                        }}
                      >
                        {event.description}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        flexShrink: 0,
                      }}
                    >
                      <Icon
                        sx={{
                          fontSize: 14,
                          color: event.color,
                        }}
                      />

                      <Typography
                        sx={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          color: '#56685f',
                        }}
                      >
                        {event.time || '-'}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              )
            })}
          </Box>
        </Box>
      </DialogContent>

      {/* FOOTER */}
      <DialogActions
        sx={{
          px: 3,
          py: 1.8,
          borderTop: '1px solid #e9eeeb',
          backgroundColor: '#fafcfb',
        }}
      >
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            minWidth: 88,
            height: 36,
            borderRadius: 1.5,
            borderColor: '#d8e1dc',
            color: '#56685f',
            textTransform: 'none',
            fontSize: 11.5,
            fontWeight: 600,
            '&:hover': {
              borderColor: '#bdcac3',
              backgroundColor: '#f3f6f4',
            },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AttendanceDetails