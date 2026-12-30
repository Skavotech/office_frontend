
import { useCallback, useMemo, useState } from 'react'

import {
  Avatar,
  Box,
  Card,
  Checkbox,
  Chip,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  InputAdornment,
  MenuItem,
  Select,
  Skeleton,
  TextField,
  Typography,
} from '@mui/material'

import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import CancelRoundedIcon from '@mui/icons-material/CancelRounded'
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded'
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'


const COLORS = {
  primary: '#2f7e5d',
  primaryDark: '#246749',
  primaryLight: '#edf8f2',

  text: '#293a35',
  secondaryText: '#718078',
  mutedText: '#899791',

  border: '#e4ebe7',
  softBorder: '#edf1ee',
  background: '#f8faf9',
  white: '#ffffff',

  danger: '#d64545',
  dangerBg: '#fff1f1',

  warning: '#c78327',
  warningBg: '#fff7e9',

  purple: '#7660a8',
  purpleBg: '#f4f0fb',

  blue: '#547aa2',
  blueBg: '#eef5fb',

  cyan: '#36889a',
  cyanBg: '#edf8fa',
}


/* -------------------------------------------------------------------------- */
/* HELPERS                                                                    */
/* -------------------------------------------------------------------------- */

const getCurrentMonth = () => {
  const date = new Date()

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, '0')}`
}


const calculateAttendanceRate = ({
  present = 0,
  late = 0,
  halfDay = 0,
  wfh = 0,
  totalDays,
}) => {
  const presentDays = Number(present) || 0
  const lateDays = Number(late) || 0
  const halfDayCount = Number(halfDay) || 0
  const wfhDays = Number(wfh) || 0

  /*
   * Present, Late and WFH = 1 full attendance day.
   * Half Day = 0.5 attendance day.
   */
  const attendedDays =
    presentDays +
    lateDays +
    wfhDays +
    halfDayCount * 0.5

  const daysInMonth = Number(totalDays) || 0

  if (daysInMonth <= 0) {
    return 0
  }

  return Math.min(
    100,
    Math.max(
      0,
      Math.round((attendedDays / daysInMonth) * 100)
    )
  )
}


const MonthlyAttendance = ({
  employees = [],
  employeeRoster = [],
  loading = false,
  selectedMonth,
  onMonthChange,
  approvedLeaves = [],
  saturdayOff = false,
  workCalendarSaving = false,
  canEditWorkCalendar = false,
  onSaturdayOffChange,
}) => {
  const [localMonth, setLocalMonth] = useState(
    selectedMonth || getCurrentMonth()
  )

  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [attendanceFilter, setAttendanceFilter] = useState('all')

  const activeMonth = selectedMonth || localMonth


  /* -------------------------------------------------------------------------- */
  /* BASIC HELPERS                                                              */
  /* -------------------------------------------------------------------------- */

  const getValue = (...values) => {
    return values.find(
      (value) =>
        value !== undefined &&
        value !== null &&
        value !== ''
    )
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


  const getInitials = (name = '') => {
    const initials = name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0))
      .join('')

    return initials.slice(0, 2).toUpperCase() || 'NA'
  }


  const getEmployeeId = useCallback(
    (employee) =>
      [
        employee.userId,
        employee.user_id,
        employee.employeeId,
        employee.employee_id,
        employee.id,
      ].find(
        (value) =>
          value !== undefined &&
          value !== null &&
          value !== ''
      ),
    []
  )


  const getDateKey = (value) => {
    if (!value) return null

    if (
      typeof value === 'string' &&
      /^\d{4}-\d{2}-\d{2}/.test(value)
    ) {
      return value.slice(0, 10)
    }

    const parsed = new Date(value)

    if (Number.isNaN(parsed.getTime())) {
      return null
    }

    return `${parsed.getFullYear()}-${String(
      parsed.getMonth() + 1
    ).padStart(2, '0')}-${String(
      parsed.getDate()
    ).padStart(2, '0')}`
  }


  const isWorkday = useCallback(
    (date) => {
      const dayOfWeek = new Date(
        `${date}T00:00:00`
      ).getDay()

      return (
        dayOfWeek !== 0 &&
        !(dayOfWeek === 6 && saturdayOff)
      )
    },
    [saturdayOff]
  )


  const getEmployeeName = useCallback(
    (employee) =>
      [
        employee.name,
        employee.employeeName,
        employee.employee_name,
        employee.fullName,
        employee.full_name,
      ].find(
        (value) =>
          value !== undefined &&
          value !== null &&
          value !== ''
      ) || 'Unknown Employee',
    []
  )


  const getDepartment = useCallback(
    (employee) =>
      [
        employee.department,
        employee.departmentName,
        employee.department_name,
      ].find(
        (value) =>
          value !== undefined &&
          value !== null &&
          value !== ''
      ) || '-',
    []
  )


  const normalizeStatus = (status) => {
    const value = String(status || '')
      .trim()
      .toLowerCase()

    if (value === 'present') return 'Present'
    if (value === 'absent') return 'Absent'
    if (value === 'late') return 'Late'

    if (
      value === 'half day' ||
      value === 'half-day' ||
      value === 'halfday'
    ) {
      return 'Half Day'
    }

    if (value === 'leave') return 'Leave'

    if (
      value === 'wfh' ||
      value === 'work from home' ||
      value === 'work-from-home'
    ) {
      return 'WFH'
    }

    return value
      ? value.charAt(0).toUpperCase() + value.slice(1)
      : 'Unknown'
  }


  /* -------------------------------------------------------------------------- */
  /* MONTH                                                                      */
  /* -------------------------------------------------------------------------- */

  const [selectedYear, selectedMonthNumber] =
    activeMonth.split('-').map(Number)

  const daysInSelectedMonth =
    selectedYear && selectedMonthNumber
      ? new Date(
          selectedYear,
          selectedMonthNumber,
          0
        ).getDate()
      : 0


  const selectedMonthLabel =
    selectedYear && selectedMonthNumber
      ? new Date(
          selectedYear,
          selectedMonthNumber - 1,
          1
        ).toLocaleDateString('en-IN', {
          month: 'long',
          year: 'numeric',
        })
      : activeMonth


  const handleMonthChange = (event) => {
    const value = event.target.value

    setLocalMonth(value)

    if (onMonthChange) {
      onMonthChange(value)
    }
  }


  /* -------------------------------------------------------------------------- */
  /* RECORDS                                                                    */
  /* -------------------------------------------------------------------------- */

  const recordsForSelectedMonth = useMemo(
    () =>
      (Array.isArray(employees) ? employees : []).filter(
        (record) => {
          const date = getValue(
            record.date,
            record.attendanceDate,
            record.attendance_date
          )

          return (
            typeof date === 'string' &&
            date.slice(0, 7) === activeMonth
          )
        }
      ),
    [employees, activeMonth]
  )


  /* -------------------------------------------------------------------------- */
  /* EMPLOYEE SUMMARIES                                                         */
  /* -------------------------------------------------------------------------- */

  const employeeSummaries = useMemo(() => {
    if (
      !Array.isArray(employees) ||
      !Array.isArray(employeeRoster)
    ) {
      return []
    }

    const looksLikeSummary =
      recordsForSelectedMonth.some(
        (employee) =>
          employee?.present !== undefined ||
          employee?.presentDays !== undefined ||
          employee?.attendanceRate !== undefined ||
          employee?.attendance_rate !== undefined
      )


    /* ---------------------------------------------------------------------- */
    /* BACKEND SUMMARY FORMAT                                                 */
    /* ---------------------------------------------------------------------- */

    if (looksLikeSummary) {
      return recordsForSelectedMonth.map(
        (employee) => {
          const present = getNumber(
            employee.present,
            employee.presentDays,
            employee.present_days
          )

          const absent = getNumber(
            employee.absent,
            employee.absentDays,
            employee.absent_days
          )

          const late = getNumber(
            employee.late,
            employee.lateDays,
            employee.late_days
          )

          const halfDay = getNumber(
            employee.halfDay,
            employee.half_day,
            employee.halfDays,
            employee.half_days
          )

          const leave = getNumber(
            employee.leave,
            employee.leaveDays,
            employee.leave_days
          )

          const wfh = getNumber(
            employee.wfh,
            employee.wfhDays,
            employee.wfh_days
          )

          const attendedDays =
            present +
            late +
            wfh +
            halfDay * 0.5


          return {
            ...employee,
            employeeId: getEmployeeId(employee),
            name: getEmployeeName(employee),
            department: getDepartment(employee),
            present,
            absent,
            late,
            halfDay,
            leave,
            wfh,
            attendedDays,
            daysInMonth: daysInSelectedMonth,
            attendanceRate: calculateAttendanceRate({
              present,
              late,
              halfDay,
              wfh,
              totalDays: daysInSelectedMonth,
            }),
          }
        }
      )
    }


    /* ---------------------------------------------------------------------- */
    /* BUILD SUMMARY FROM DAILY RECORDS                                       */
    /* ---------------------------------------------------------------------- */

    const grouped = new Map()


    employeeRoster.forEach((employee) => {
      const employeeId = getEmployeeId(employee)

      if (!employeeId) {
        return
      }

      grouped.set(employeeId, {
        employeeId,
        name: getEmployeeName(employee),
        department: getDepartment(employee),
        joiningDate: getDateKey(
          employee.joiningDate ||
            employee.joining_date
        ),
        eligibleForInference: true,
        records: [],
      })
    })


    recordsForSelectedMonth.forEach((record) => {
      const employeeId = getEmployeeId(record)

      if (!employeeId) {
        return
      }

      if (!grouped.has(employeeId)) {
        grouped.set(employeeId, {
          employeeId,
          name: getEmployeeName(record),
          department: getDepartment(record),
          joiningDate: getDateKey(
            record.joiningDate ||
              record.joining_date
          ),
          eligibleForInference: false,
          records: [],
        })
      } else {
        const employee = grouped.get(employeeId)

        employee.name =
          getValue(
            record.name,
            record.employeeName,
            record.employee_name,
            record.fullName,
            record.full_name
          ) || employee.name

        employee.department =
          getValue(
            record.department,
            record.departmentName,
            record.department_name
          ) || employee.department

        employee.joiningDate =
          getDateKey(
            record.joiningDate ||
              record.joining_date
          ) || employee.joiningDate
      }

      grouped.get(employeeId).records.push(record)
    })


    return Array.from(grouped.values()).map(
      (employee) => {
        const stats = {
          present: 0,
          absent: 0,
          late: 0,
          halfDay: 0,
          leave: 0,
          wfh: 0,
        }


        const recordsByDate = new Map()


        employee.records.forEach((record) => {
          const date = getDateKey(
            record.date ||
              record.attendanceDate ||
              record.attendance_date
          )

          if (date) {
            recordsByDate.set(date, record)
          }
        })


        const approvedLeaveDates = new Set()


        approvedLeaves.forEach(
          (leaveRequest) => {
            if (
              String(
                getEmployeeId(leaveRequest)
              ) !==
              String(employee.employeeId)
            ) {
              return
            }

            const fromDate = getDateKey(
              leaveRequest.fromDateKey ||
                leaveRequest.fromDate ||
                leaveRequest.from_date
            )

            const toDate = getDateKey(
              leaveRequest.toDateKey ||
                leaveRequest.toDate ||
                leaveRequest.to_date
            )

            if (!fromDate || !toDate) {
              return
            }

            for (
              let date = new Date(
                `${fromDate}T00:00:00`
              );
              date <=
              new Date(`${toDate}T00:00:00`);
              date.setDate(date.getDate() + 1)
            ) {
              approvedLeaveDates.add(
                getDateKey(date)
              )
            }
          }
        )


        const today = new Date()

        const todayKey = getDateKey(today)

        const cutoffDay =
          selectedYear === today.getFullYear() &&
          selectedMonthNumber ===
            today.getMonth() + 1
            ? today.getDate()
            : daysInSelectedMonth


        for (
          let day = 1;
          day <= cutoffDay;
          day += 1
        ) {
          const date = `${selectedYear}-${String(
            selectedMonthNumber
          ).padStart(2, '0')}-${String(
            day
          ).padStart(2, '0')}`


          if (!isWorkday(date)) {
            continue
          }


          if (
            employee.joiningDate &&
            date < employee.joiningDate
          ) {
            continue
          }


          const record = recordsByDate.get(date)


          if (
            !employee.eligibleForInference &&
            !record
          ) {
            continue
          }


          const status = record
            ? normalizeStatus(
                record.status ||
                  record.attendanceStatus ||
                  record.attendance_status
              )
            : null


          const isToday = date === todayKey


          const isAfterAbsenceCutoff =
            today.getHours() > 13 ||
            (today.getHours() === 13 &&
              today.getMinutes() >= 0)


          if (
            isToday &&
            !isAfterAbsenceCutoff &&
            !record
          ) {
            continue
          }


          const onApprovedLeave =
            approvedLeaveDates.has(date)


          if (
            onApprovedLeave &&
            (!status ||
              status === 'Absent' ||
              status === 'Unknown' ||
              status === 'Not Marked')
          ) {
            stats.leave += 1
            continue
          }


          switch (status) {
            case 'Present':
              stats.present += 1
              break

            case 'Absent':
              stats.absent += 1
              break

            case 'Late':
              stats.late += 1
              break

            case 'Half Day':
              stats.halfDay += 1
              break

            case 'Leave':
              stats.leave += 1
              break

            case 'WFH':
              stats.wfh += 1
              break

            default:
              stats.absent += 1
              break
          }
        }


        const attendedDays =
          stats.present +
          stats.late +
          stats.wfh +
          stats.halfDay * 0.5


        return {
          employeeId: employee.employeeId,
          name: employee.name,
          department: employee.department,
          ...stats,
          attendedDays,
          daysInMonth: daysInSelectedMonth,
          attendanceRate:
            calculateAttendanceRate({
              ...stats,
              totalDays: daysInSelectedMonth,
            }),
        }
      }
    )
  }, [
    employees,
    employeeRoster,
    recordsForSelectedMonth,
    daysInSelectedMonth,
    approvedLeaves,
    selectedYear,
    selectedMonthNumber,
    getDepartment,
    getEmployeeId,
    getEmployeeName,
    isWorkday,
  ])


  /* -------------------------------------------------------------------------- */
  /* FILTER OPTIONS                                                             */
  /* -------------------------------------------------------------------------- */

  const departments = useMemo(() => {
    return [
      ...new Set(
        employeeSummaries
          .map((employee) => employee.department)
          .filter(
            (department) =>
              department && department !== '-'
          )
      ),
    ].sort()
  }, [employeeSummaries])


  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase()


    return employeeSummaries.filter(
      (employee) => {
        const matchesSearch =
          !query ||
          employee.name
            .toLowerCase()
            .includes(query) ||
          String(employee.employeeId)
            .toLowerCase()
            .includes(query) ||
          employee.department
            .toLowerCase()
            .includes(query)


        const matchesDepartment =
          departmentFilter === 'all' ||
          employee.department ===
            departmentFilter


        const rate = Number(
          employee.attendanceRate
        ) || 0


        let matchesAttendance = true


        if (attendanceFilter === 'excellent') {
          matchesAttendance = rate >= 90
        }

        if (attendanceFilter === 'good') {
          matchesAttendance =
            rate >= 75 && rate < 90
        }

        if (attendanceFilter === 'low') {
          matchesAttendance = rate < 75
        }


        return (
          matchesSearch &&
          matchesDepartment &&
          matchesAttendance
        )
      }
    )
  }, [
    employeeSummaries,
    search,
    departmentFilter,
    attendanceFilter,
  ])


  /* -------------------------------------------------------------------------- */
  /* OVERALL SUMMARY                                                            */
  /* -------------------------------------------------------------------------- */

  const overallSummary = useMemo(() => {
    const employees = employeeSummaries

    if (!employees.length) {
      return {
        totalEmployees: 0,
        averageAttendance: 0,
        present: 0,
        leave: 0,
      }
    }


    const totalEmployees = employees.length


    const averageAttendance = Math.round(
      employees.reduce(
        (sum, employee) =>
          sum +
          (Number(
            employee.attendanceRate
          ) || 0),
        0
      ) / totalEmployees
    )


    const present = employees.reduce(
      (sum, employee) =>
        sum + (Number(employee.present) || 0),
      0
    )


    const leave = employees.reduce(
      (sum, employee) =>
        sum + (Number(employee.leave) || 0),
      0
    )


    return {
      totalEmployees,
      averageAttendance,
      present,
      leave,
    }
  }, [employeeSummaries])


  /* -------------------------------------------------------------------------- */
  /* STAT CONFIG                                                                */
  /* -------------------------------------------------------------------------- */

  const getStats = (employee) => [
    {
      label: 'Present',
      value: employee.present,
      icon: CheckCircleRoundedIcon,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      label: 'Late',
      value: employee.late,
      icon: AccessTimeRoundedIcon,
      color: COLORS.warning,
      background: COLORS.warningBg,
    },
    {
      label: 'Half Day',
      value: employee.halfDay,
      icon: EventBusyRoundedIcon,
      color: COLORS.purple,
      background: COLORS.purpleBg,
    },
    {
      label: 'Leave',
      value: employee.leave,
      icon: EventBusyRoundedIcon,
      color: COLORS.blue,
      background: COLORS.blueBg,
    },
    {
      label: 'WFH',
      value: employee.wfh,
      icon: HomeWorkRoundedIcon,
      color: COLORS.cyan,
      background: COLORS.cyanBg,
    },
  ]


  /* -------------------------------------------------------------------------- */
  /* ATTENDANCE COLOR                                                           */
  /* -------------------------------------------------------------------------- */

  const getAttendanceColor = (rate) => {
    if (rate >= 90) {
      return COLORS.primary
    }

    if (rate >= 75) {
      return COLORS.warning
    }

    return COLORS.danger
  }


  const getAttendanceBackground = (rate) => {
    if (rate >= 90) {
      return COLORS.primaryLight
    }

    if (rate >= 75) {
      return COLORS.warningBg
    }

    return COLORS.dangerBg
  }


  /* -------------------------------------------------------------------------- */
  /* LOADING SKELETON                                                           */
  /* -------------------------------------------------------------------------- */

  const renderLoading = () => (
    <Grid container spacing={2}>
      {[1, 2, 3, 4].map((item) => (
        <Grid item xs={12} md={6} key={item}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: `1px solid ${COLORS.border}`,
              boxShadow: 'none',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                gap: 1.5,
                alignItems: 'center',
              }}
            >
              <Skeleton
                variant="circular"
                width={44}
                height={44}
              />

              <Box sx={{ flex: 1 }}>
                <Skeleton width="55%" height={22} />
                <Skeleton width="35%" height={18} />
              </Box>

              <Skeleton
                width={80}
                height={32}
                variant="rounded"
              />
            </Box>

            <Skeleton
              sx={{ mt: 2 }}
              width="100%"
              height={35}
            />

            <Grid
              container
              spacing={1}
              sx={{ mt: 1 }}
            >
              {[1, 2, 3, 4, 5, 6].map(
                (stat) => (
                  <Grid
                    item
                    xs={4}
                    sm={2}
                    key={stat}
                  >
                    <Skeleton
                      variant="rounded"
                      height={58}
                    />
                  </Grid>
                )
              )}
            </Grid>
          </Card>
        </Grid>
      ))}
    </Grid>
  )


  /* -------------------------------------------------------------------------- */
  /* RENDER                                                                     */
  /* -------------------------------------------------------------------------- */

  return (
    <Box
      sx={{
        width: '100%',
        backgroundColor: COLORS.background,
      }}
    >

      {/* ------------------------------------------------------------------ */}
      {/* PAGE HEADER                                                         */}
      {/* ------------------------------------------------------------------ */}

      <Box
        sx={{
          display: 'flex',
          alignItems: {
            xs: 'flex-start',
            md: 'center',
          },
          justifyContent: 'space-between',
          gap: 2,
          mb: 2.5,
          flexWrap: 'wrap',
        }}
      >
        <Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 1.8,
                backgroundColor:
                  COLORS.primaryLight,
                color: COLORS.primary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CalendarMonthRoundedIcon
                sx={{ fontSize: 20 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  color: COLORS.text,
                  fontSize: 18,
                  fontWeight: 750,
                  letterSpacing: '-0.3px',
                }}
              >
                Monthly Attendance
              </Typography>

              <Typography
                sx={{
                  mt: 0.25,
                  color: COLORS.mutedText,
                  fontSize: 11.5,
                }}
              >
                Employee attendance overview for{' '}
                {selectedMonthLabel}
              </Typography>
            </Box>
          </Box>
        </Box>


        {/* HEADER CONTROLS */}

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          {canEditWorkCalendar && (
            <Box
              sx={{
                px: 1.2,
                py: 0.4,
                borderRadius: 2,
                border: `1px solid ${COLORS.border}`,
                backgroundColor: COLORS.white,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={Boolean(
                      saturdayOff
                    )}
                    disabled={
                      workCalendarSaving
                    }
                    onChange={(event) =>
                      onSaturdayOffChange?.(
                        event.target.checked
                      )
                    }
                    size="small"
                    sx={{
                      color: '#b6c5bd',
                      '&.Mui-checked': {
                        color: COLORS.primary,
                      },
                    }}
                  />
                }
                label="Saturday off"
                sx={{
                  m: 0,
                  color: '#52645b',
                  '& .MuiFormControlLabel-label':
                    {
                      fontSize: 11,
                      fontWeight: 600,
                    },
                }}
              />
            </Box>
          )}


          <TextField
            type="month"
            size="small"
            value={activeMonth}
            onChange={handleMonthChange}
            inputProps={{
              max: getCurrentMonth(),
              'aria-label':
                'Select attendance month',
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarMonthRoundedIcon
                    sx={{
                      fontSize: 18,
                      color: COLORS.primary,
                    }}
                  />
                </InputAdornment>
              ),
            }}
            sx={{
              minWidth: 185,
              '& .MuiOutlinedInput-root': {
                height: 40,
                borderRadius: 2,
                backgroundColor:
                  COLORS.white,
                fontSize: 12,
                fontWeight: 600,
                color: COLORS.text,

                '& fieldset': {
                  borderColor: COLORS.border,
                },

                '&:hover fieldset': {
                  borderColor: '#bfd0c7',
                },

                '&.Mui-focused fieldset': {
                  borderColor:
                    COLORS.primary,
                },
              },
            }}
          />
        </Box>
      </Box>


      {/* ------------------------------------------------------------------ */}
      {/* SUMMARY CARDS                                                      */}
      {/* ------------------------------------------------------------------ */}

      {!loading &&
        employeeSummaries.length > 0 && (
          <Grid
            container
            spacing={1.5}
            sx={{ mb: 2.5 }}
          >

            {/* TOTAL EMPLOYEES */}

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 1.8,
                  borderRadius: 2.5,
                  border: `1px solid ${COLORS.border}`,
                  boxShadow:
                    '0 2px 12px rgba(39,61,51,0.035)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.4,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <PeopleAltRoundedIcon
                    sx={{ fontSize: 20 }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color:
                        COLORS.mutedText,
                      fontSize: 10.5,
                    }}
                  >
                    Total Employees
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.15,
                      color: COLORS.text,
                      fontSize: 19,
                      lineHeight: 1.2,
                      fontWeight: 750,
                    }}
                  >
                    {
                      overallSummary.totalEmployees
                    }
                  </Typography>
                </Box>
              </Card>
            </Grid>


            {/* AVERAGE ATTENDANCE */}

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 1.8,
                  borderRadius: 2.5,
                  border: `1px solid ${COLORS.border}`,
                  boxShadow:
                    '0 2px 12px rgba(39,61,51,0.035)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.4,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <TrendingUpRoundedIcon
                    sx={{ fontSize: 20 }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color:
                        COLORS.mutedText,
                      fontSize: 10.5,
                    }}
                  >
                    Avg. Attendance
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.15,
                      color: COLORS.primary,
                      fontSize: 19,
                      lineHeight: 1.2,
                      fontWeight: 750,
                    }}
                  >
                    {
                      overallSummary.averageAttendance
                    }
                    %
                  </Typography>
                </Box>
              </Card>
            </Grid>


            {/* PRESENT */}

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 1.8,
                  borderRadius: 2.5,
                  border: `1px solid ${COLORS.border}`,
                  boxShadow:
                    '0 2px 12px rgba(39,61,51,0.035)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.4,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <CheckCircleRoundedIcon
                    sx={{ fontSize: 20 }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color:
                        COLORS.mutedText,
                      fontSize: 10.5,
                    }}
                  >
                    Present Days
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.15,
                      color: COLORS.text,
                      fontSize: 19,
                      lineHeight: 1.2,
                      fontWeight: 750,
                    }}
                  >
                    {overallSummary.present}
                  </Typography>
                </Box>
              </Card>
            </Grid>


            {/* LEAVE */}

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 1.8,
                  borderRadius: 2.5,
                  border: `1px solid ${COLORS.border}`,
                  boxShadow:
                    '0 2px 12px rgba(39,61,51,0.035)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.4,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      COLORS.blueBg,
                    color: COLORS.blue,
                  }}
                >
                  <EventBusyRoundedIcon
                    sx={{ fontSize: 20 }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color:
                        COLORS.mutedText,
                      fontSize: 10.5,
                    }}
                  >
                    Leave Days
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.15,
                      color: COLORS.text,
                      fontSize: 19,
                      lineHeight: 1.2,
                      fontWeight: 750,
                    }}
                  >
                    {overallSummary.leave}
                  </Typography>
                </Box>
              </Card>
            </Grid>

          </Grid>
        )}


      {/* ------------------------------------------------------------------ */}
      {/* SEARCH + FILTERS                                                   */}
      {/* ------------------------------------------------------------------ */}

      {!loading &&
        employeeSummaries.length > 0 && (
          <Card
            sx={{
              p: 1.4,
              mb: 2,
              borderRadius: 2.5,
              border: `1px solid ${COLORS.border}`,
              boxShadow: 'none',
              backgroundColor: COLORS.white,
            }}
          >
            <Grid
              container
              spacing={1.2}
              alignItems="center"
            >

              {/* SEARCH */}

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Search employee, ID or department..."
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRoundedIcon
                          sx={{
                            fontSize: 18,
                            color:
                              COLORS.mutedText,
                          }}
                        />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root':
                      {
                        height: 40,
                        borderRadius: 2,
                        fontSize: 11.5,

                        '& fieldset': {
                          borderColor:
                            COLORS.border,
                        },

                        '&:hover fieldset': {
                          borderColor:
                            '#bfd0c7',
                        },

                        '&.Mui-focused fieldset':
                          {
                            borderColor:
                              COLORS.primary,
                          },
                      },
                  }}
                />
              </Grid>


              {/* DEPARTMENT */}

              <Grid item xs={12} sm={6} md={3}>
                <FormControl
                  fullWidth
                  size="small"
                >
                  <Select
                    value={departmentFilter}
                    onChange={(event) =>
                      setDepartmentFilter(
                        event.target.value
                      )
                    }
                    displayEmpty
                    sx={{
                      height: 40,
                      borderRadius: 2,
                      fontSize: 11.5,
                      fontWeight: 500,

                      '& fieldset': {
                        borderColor:
                          COLORS.border,
                      },

                      '&.Mui-focused fieldset':
                        {
                          borderColor:
                            COLORS.primary,
                        },
                    }}
                  >
                    <MenuItem value="all">
                      All Departments
                    </MenuItem>

                    {departments.map(
                      (department) => (
                        <MenuItem
                          key={department}
                          value={department}
                          sx={{
                            fontSize: 12,
                          }}
                        >
                          {department}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>
              </Grid>


              {/* ATTENDANCE */}

              <Grid item xs={12} sm={6} md={3}>
                <FormControl
                  fullWidth
                  size="small"
                >
                  <Select
                    value={attendanceFilter}
                    onChange={(event) =>
                      setAttendanceFilter(
                        event.target.value
                      )
                    }
                    sx={{
                      height: 40,
                      borderRadius: 2,
                      fontSize: 11.5,
                      fontWeight: 500,

                      '& fieldset': {
                        borderColor:
                          COLORS.border,
                      },

                      '&.Mui-focused fieldset':
                        {
                          borderColor:
                            COLORS.primary,
                        },
                    }}
                  >
                    <MenuItem
                      value="all"
                      sx={{ fontSize: 12 }}
                    >
                      All Attendance
                    </MenuItem>

                    <MenuItem
                      value="excellent"
                      sx={{ fontSize: 12 }}
                    >
                      90% and above
                    </MenuItem>

                    <MenuItem
                      value="good"
                      sx={{ fontSize: 12 }}
                    >
                      75% – 89%
                    </MenuItem>

                    <MenuItem
                      value="low"
                      sx={{ fontSize: 12 }}
                    >
                      Below 75%
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

            </Grid>
          </Card>
        )}


      {/* ------------------------------------------------------------------ */}
      {/* RESULT INFO                                                        */}
      {/* ------------------------------------------------------------------ */}

      {!loading &&
        employeeSummaries.length > 0 && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
              mb: 1.4,
              px: 0.3,
            }}
          >
            <Typography
              sx={{
                color: COLORS.secondaryText,
                fontSize: 11,
              }}
            >
              Showing{' '}
              <Box
                component="span"
                sx={{
                  color: COLORS.text,
                  fontWeight: 700,
                }}
              >
                {filteredEmployees.length}
              </Box>{' '}
              of{' '}
              <Box
                component="span"
                sx={{
                  color: COLORS.text,
                  fontWeight: 700,
                }}
              >
                {employeeSummaries.length}
              </Box>{' '}
              employees
            </Typography>

            <Chip
              size="small"
              label={selectedMonthLabel}
              sx={{
                height: 26,
                borderRadius: 1.5,
                backgroundColor:
                  COLORS.primaryLight,
                color: COLORS.primaryDark,
                fontSize: 10,
                fontWeight: 700,
                border: `1px solid #d5ebdf`,
              }}
            />
          </Box>
        )}


      {/* ------------------------------------------------------------------ */}
      {/* LOADING                                                            */}
      {/* ------------------------------------------------------------------ */}

      {loading && renderLoading()}


      {/* ------------------------------------------------------------------ */}
      {/* EMPTY STATE                                                        */}
      {/* ------------------------------------------------------------------ */}

      {!loading &&
        employeeSummaries.length === 0 && (
          <Card
            sx={{
              p: {
                xs: 4,
                md: 6,
              },
              textAlign: 'center',
              borderRadius: 3,
              border: `1px solid ${COLORS.border}`,
              boxShadow: 'none',
              backgroundColor:
                COLORS.white,
            }}
          >
            <Box
              sx={{
                width: 58,
                height: 58,
                mx: 'auto',
                borderRadius: 2.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor:
                  COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <CalendarMonthRoundedIcon
                sx={{ fontSize: 27 }}
              />
            </Box>

            <Typography
              sx={{
                mt: 1.8,
                color: COLORS.text,
                fontSize: 15,
                fontWeight: 750,
              }}
            >
              No attendance data
            </Typography>

            <Typography
              sx={{
                mt: 0.6,
                color: COLORS.mutedText,
                fontSize: 11.5,
                maxWidth: 400,
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              No employee attendance data is
              available for {selectedMonthLabel}.
              Try selecting another month.
            </Typography>
          </Card>
        )}


      {/* ------------------------------------------------------------------ */}
      {/* NO FILTER RESULTS                                                  */}
      {/* ------------------------------------------------------------------ */}

      {!loading &&
        employeeSummaries.length > 0 &&
        filteredEmployees.length === 0 && (
          <Card
            sx={{
              p: 5,
              textAlign: 'center',
              borderRadius: 3,
              border: `1px solid ${COLORS.border}`,
              boxShadow: 'none',
              backgroundColor:
                COLORS.white,
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                mx: 'auto',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor:
                  '#f2f5f3',
                color: COLORS.secondaryText,
              }}
            >
              <SearchRoundedIcon
                sx={{ fontSize: 24 }}
              />
            </Box>

            <Typography
              sx={{
                mt: 1.5,
                color: COLORS.text,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              No employees found
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                color: COLORS.mutedText,
                fontSize: 11,
              }}
            >
              Try changing your search or
              filters.
            </Typography>
          </Card>
        )}


      {/* ------------------------------------------------------------------ */}
      {/* EMPLOYEE CARDS                                                     */}
      {/* ------------------------------------------------------------------ */}

      {!loading &&
        filteredEmployees.length > 0 && (
          <Grid container spacing={2}>
            {filteredEmployees.map(
              (employee) => {
                const attendanceRate =
                  Math.min(
                    100,
                    Math.max(
                      0,
                      Number(
                        employee.attendanceRate
                      ) || 0
                    )
                  )


                const attendanceColor =
                  getAttendanceColor(
                    attendanceRate
                  )


                const attendanceBackground =
                  getAttendanceBackground(
                    attendanceRate
                  )


                const stats =
                  getStats(employee)


                const attendedDays =
                  Number(
                    employee.attendedDays
                  ) ||
                  Number(employee.present) +
                    Number(employee.late) +
                    Number(employee.wfh) +
                    Number(
                      employee.halfDay
                    ) *
                      0.5


                return (
                  <Grid
                    item
                    xs={12}
                    md={6}
                    key={
                      employee.employeeId
                    }
                  >
                    <Card
                      sx={{
                        height: '100%',
                        p: {
                          xs: 2,
                          sm: 2.3,
                        },
                        borderRadius: 3,
                        border: `1px solid ${COLORS.border}`,
                        backgroundColor:
                          COLORS.white,
                        boxShadow:
                          '0 3px 16px rgba(39,61,51,0.045)',
                        transition:
                          'all 0.2s ease',

                        '&:hover': {
                          transform:
                            'translateY(-2px)',
                          borderColor:
                            '#d1dfd8',
                          boxShadow:
                            '0 10px 28px rgba(39,61,51,0.08)',
                        },
                      }}
                    >

                      {/* EMPLOYEE HEADER */}

                      <Box
                        sx={{
                          display: 'flex',
                          alignItems:
                            'flex-start',
                          justifyContent:
                            'space-between',
                          gap: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems:
                              'center',
                            gap: 1.3,
                            minWidth: 0,
                          }}
                        >
                          <Avatar
                            sx={{
                              width: 44,
                              height: 44,
                              flexShrink: 0,
                              backgroundColor:
                                COLORS.primaryLight,
                              color:
                                COLORS.primary,
                              fontSize: 13,
                              fontWeight: 750,
                            }}
                          >
                            {getInitials(
                              employee.name
                            )}
                          </Avatar>

                          <Box
                            sx={{
                              minWidth: 0,
                            }}
                          >
                            <Typography
                              sx={{
                                color:
                                  COLORS.text,
                                fontSize: 13.5,
                                fontWeight: 750,
                                lineHeight:
                                  1.25,
                                whiteSpace:
                                  'nowrap',
                                overflow:
                                  'hidden',
                                textOverflow:
                                  'ellipsis',
                              }}
                            >
                              {employee.name}
                            </Typography>

                            <Typography
                              sx={{
                                mt: 0.35,
                                color:
                                  COLORS.mutedText,
                                fontSize: 10.5,
                                whiteSpace:
                                  'nowrap',
                                overflow:
                                  'hidden',
                                textOverflow:
                                  'ellipsis',
                              }}
                            >
                              {employee.employeeId}
                              {' • '}
                              {
                                employee.department
                              }
                            </Typography>
                          </Box>
                        </Box>


                        {/* ATTENDANCE CHIP */}

                        <Chip
                          size="small"
                          icon={
                            <CheckCircleRoundedIcon
                              sx={{
                                fontSize:
                                  '14px !important',
                              }}
                            />
                          }
                          label={`${attendanceRate}%`}
                          sx={{
                            height: 29,
                            flexShrink: 0,
                            borderRadius: 1.7,
                            color:
                              attendanceColor,
                            backgroundColor:
                              attendanceBackground,
                            border: `1px solid ${attendanceColor}25`,
                            fontSize: 11,
                            fontWeight: 800,

                            '& .MuiChip-icon':
                              {
                                color:
                                  attendanceColor,
                              },

                            '& .MuiChip-label':
                              {
                                px: 1,
                              },
                          }}
                        />
                      </Box>


                      {/* ATTENDANCE RATE */}

                      <Box
                        sx={{
                          mt: 2.2,
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems:
                              'flex-end',
                            justifyContent:
                              'space-between',
                            mb: 0.9,
                          }}
                        >
                          <Box>
                            <Typography
                              sx={{
                                color:
                                  COLORS.mutedText,
                                fontSize: 10,
                                fontWeight: 600,
                              }}
                            >
                              Attendance Rate
                            </Typography>

                            <Box
                              sx={{
                                display: 'flex',
                                alignItems:
                                  'baseline',
                                gap: 0.8,
                              }}
                            >
                              <Typography
                                sx={{
                                  color:
                                    attendanceColor,
                                  fontSize: 23,
                                  lineHeight:
                                    1.1,
                                  fontWeight: 800,
                                }}
                              >
                                {
                                  attendanceRate
                                }
                                %
                              </Typography>

                              <Typography
                                sx={{
                                  color:
                                    COLORS.mutedText,
                                  fontSize: 10,
                                }}
                              >
                                attendance
                              </Typography>
                            </Box>
                          </Box>

                          <Typography
                            sx={{
                              color:
                                COLORS.secondaryText,
                              fontSize: 10,
                              fontWeight: 600,
                            }}
                          >
                            {attendedDays}
                            {' / '}
                            {employee.daysInMonth || daysInSelectedMonth}{' '}
                            days
                          </Typography>
                        </Box>


                        {/* PROGRESS BAR */}

                        <Box
                          sx={{
                            height: 8,
                            width: '100%',
                            borderRadius: 10,
                            backgroundColor:
                              '#edf1ef',
                            overflow:
                              'hidden',
                          }}
                        >
                          <Box
                            sx={{
                              width: `${attendanceRate}%`,
                              height: '100%',
                              borderRadius: 10,
                              backgroundColor:
                                attendanceColor,
                              transition:
                                'width 0.35s ease',
                            }}
                          />
                        </Box>
                      </Box>


                      <Divider
                        sx={{
                          my: 1.8,
                          borderColor:
                            COLORS.softBorder,
                        }}
                      />


                      {/* STATISTICS */}

                      <Grid
                        container
                        spacing={1}
                      >
                        {stats.map(
                          (stat) => {
                            const Icon =
                              stat.icon

                            return (
                              <Grid
                                item
                                xs={6}
                                sm={4}
                                key={
                                  stat.label
                                }
                              >
                                <Box
                                  sx={{
                                    minHeight: 58,
                                    p: 1,
                                    borderRadius:
                                      1.8,
                                    border: `1px solid ${COLORS.softBorder}`,
                                    backgroundColor:
                                      '#fbfcfc',
                                    display:
                                      'flex',
                                    alignItems:
                                      'center',
                                    gap: 0.9,
                                    transition:
                                      'all 0.2s ease',

                                    '&:hover':
                                      {
                                        backgroundColor:
                                          stat.background,
                                        borderColor:
                                          stat.background,
                                      },
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 29,
                                      height: 29,
                                      flexShrink: 0,
                                      borderRadius:
                                        1.3,
                                      display:
                                        'flex',
                                      alignItems:
                                        'center',
                                      justifyContent:
                                        'center',
                                      backgroundColor:
                                        stat.background,
                                      color:
                                        stat.color,
                                    }}
                                  >
                                    <Icon
                                      sx={{
                                        fontSize:
                                          15,
                                      }}
                                    />
                                  </Box>

                                  <Box
                                    sx={{
                                      minWidth: 0,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        color:
                                          COLORS.mutedText,
                                        fontSize: 9,
                                        lineHeight:
                                          1.2,
                                        whiteSpace:
                                          'nowrap',
                                        overflow:
                                          'hidden',
                                        textOverflow:
                                          'ellipsis',
                                      }}
                                    >
                                      {
                                        stat.label
                                      }
                                    </Typography>

                                    <Typography
                                      sx={{
                                        mt: 0.2,
                                        color:
                                          COLORS.text,
                                        fontSize: 14,
                                        lineHeight:
                                          1.2,
                                        fontWeight: 750,
                                      }}
                                    >
                                      {
                                        stat.value
                                      }
                                    </Typography>
                                  </Box>
                                </Box>
                              </Grid>
                            )
                          }
                        )}
                      </Grid>


                      {/* FOOTER */}

                      <Box
                        sx={{
                          mt: 1.8,
                          pt: 1.2,
                          borderTop: `1px solid ${COLORS.softBorder}`,
                          display: 'flex',
                          alignItems:
                            'center',
                          justifyContent:
                            'space-between',
                          gap: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            color:
                              COLORS.mutedText,
                            fontSize: 9.5,
                          }}
                        >
                          Monthly overview
                        </Typography>

                        <Typography
                          sx={{
                            color:
                              COLORS.secondaryText,
                            fontSize: 9.5,
                            fontWeight: 650,
                          }}
                        >
                          {selectedMonthLabel}
                        </Typography>
                      </Box>

                    </Card>
                  </Grid>
                )
              }
            )}
          </Grid>
        )}
    </Box>
  )
}


export default MonthlyAttendance
