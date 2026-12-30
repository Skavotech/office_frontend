import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  useDispatch,
  useSelector,
} from 'react-redux'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'

import AttendanceSummaryCards from './AttendanceSummaryCards'
import TodayAttendance from './TodayAttendance'
import AttendanceDetails from './AttendanceDetails'
import AttendanceCorrection from './AttendanceCorrection'
import CorrectionRequests from './CorrectionRequests'
import LateArrivals from './LateArrivals'
import Overtime from './Overtime'
import MonthlyAttendance from './MonthlyAttendance'
import AttendanceCorrectionModal from './AttendanceCorrectionModal'

import {
  getTodayAttendance,
  getAttendanceRecords,
  getCorrectionRequests,
  updateAttendanceRecord,
  updateCorrection,
  approveCorrection,
  rejectCorrection,
  getCompanyWorkCalendar,
  updateCompanyWorkCalendar,
  clearAttendanceError,
  clearAttendanceMessage,
} from '../../redux/slices/attendanceSlice'
import { getLeaveCalendar } from '../../redux/slices/leaveSlice'


/* =========================================================
   HELPERS
========================================================= */

const getToday = () => {
  const date = new Date()

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const getCurrentMonth = () => {
  const date = new Date()

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')

  return `${year}-${month}`
}


/* =========================================================
   COMPONENT
========================================================= */

const Attendance = () => {
  const dispatch = useDispatch()

  /* =======================================================
     LOCAL UI STATE
  ======================================================= */

  const [tab, setTab] = useState(0)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [openDetails, setOpenDetails] = useState(false)
  const [openCorrection, setOpenCorrection] = useState(false)
  const [selectedCorrection, setSelectedCorrection] = useState(null)
  const [openCorrectionEdit, setOpenCorrectionEdit] = useState(false)
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  })
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth())


  /* =======================================================
     REDUX STATE
  ======================================================= */

  const {
    todayRecords = [],
    attendanceRecords = [],
    correctionRequests = [],

    todayLoading = false,
    recordsLoading = false,
    correctionsLoading = false,

    actionLoading = false,

    error = null,
    successMessage = '',
    workCalendar = { saturdayOff: false },
    workCalendarLoading = false,
    workCalendarSaving = false,
  } = useSelector(
    (state) => state.attendance || {}
  )
  const userRole = useSelector((state) => state.auth?.user?.role)
  const {
    leaveCalendar: monthlyLeaves = [],
    calendarLoading: monthlyLeavesLoading = false,
  } = useSelector((state) => state.leave || {})


  /* =======================================================
     NORMALIZE TODAY RECORDS
     
     This keeps the existing child components working even
     if backend returns slightly different property names.
  ======================================================= */

  const employees = useMemo(() => {
    if (!Array.isArray(todayRecords)) {
      return []
    }

    return todayRecords.map((item) => ({
      ...item,

      id:
        item.id ||
        item.user_id ||
        item.employee_id,

      userId:
        item.userId ||
        item.user_id,

      employeeId:
        item.employeeId ||
        item.employee_id,

      name:
        item.name ||
        item.employee_name ||
        item.user_name ||
        item.employee?.name ||
        'Unknown Employee',

      employee:
        item.employee ||
        item.employee_name ||
        item.name ||
        'Unknown Employee',

      department:
        item.department ||
        item.employee?.department ||
        '-',

      teamLead:
        item.teamLead ||
        item.team_lead ||
        item.employee?.team_lead ||
        '-',

      status:
        item.status ||
        (item.checkIn || item.check_in ? 'Present' : 'Not Marked'),

      checkIn:
        item.checkIn ||
        item.check_in ||
        null,

      checkOut:
        item.checkOut ||
        item.check_out ||
        null,

      breakMinutes:
        item.breakMinutes ??
        item.break_minutes ??
        0,

      workingHours:
        item.workingHours ||
        item.working_hours ||
        '0h',

      overtime:
        item.overtime ||
        item.overtime_hours ||
        0,

      lateBy:
        item.lateBy ??
        item.late_by ??
        0,

      date:
        item.date ||
        item.attendance_date ||
        getToday(),
    }))
  }, [todayRecords])


  /* =======================================================
     ATTENDANCE RECORDS
  ======================================================= */

  const monthlyEmployees = useMemo(() => {
    if (!Array.isArray(attendanceRecords)) {
      return []
    }

    return attendanceRecords.map((item) => ({
      ...item,

      id:
        item.id ||
        item.user_id ||
        item.employee_id,

      userId:
        item.userId ||
        item.user_id,

      employeeId:
        item.employeeId ||
        item.employee_id,

      name:
        item.name ||
        item.employee_name ||
        item.user_name ||
        item.employee?.name ||
        'Unknown Employee',

      department:
        item.department ||
        item.employee?.department ||
        '-',

      status:
        item.status ||
        (item.checkIn || item.check_in
          ? 'Present'
          : 'Unknown'),

      checkIn:
        item.checkIn ||
        item.check_in ||
        null,

      checkOut:
        item.checkOut ||
        item.check_out ||
        null,

      overtime:
        item.overtime ||
        item.overtime_hours ||
        0,

      date:
        item.date ||
        item.attendance_date,

    }))
  }, [attendanceRecords])


  /* =======================================================
     SUMMARY
  ======================================================= */
  const summary = useMemo(() => {
    return {
      present: employees.filter(
        (item) => item.status === 'Present'
      ).length,

      absent: employees.filter(
        (item) => item.status === 'Absent'
      ).length,

      late: employees.filter(
        (item) => item.status === 'Late'
      ).length,

      halfDay: employees.filter(
        (item) => item.status === 'Half Day'
      ).length,

      leave: employees.filter(
        (item) => item.status === 'Leave'
      ).length,

      wfh: employees.filter(
        (item) => item.status === 'WFH'
      ).length,
    }
  }, [employees])


  /* =======================================================
     LOAD TODAY ATTENDANCE
  ======================================================= */

  const loadTodayAttendance = useCallback(() => {
    dispatch(
      getTodayAttendance(getToday())
    )
  }, [dispatch])


  /* =======================================================
     LOAD ATTENDANCE RECORDS
  ======================================================= */

 const loadAttendanceRecords = useCallback(
  (month = selectedMonth) => {
    dispatch(
      getAttendanceRecords({
        month,
      })
    )
  },
  [dispatch, selectedMonth]
)


  /* =======================================================
     LOAD CORRECTIONS
  ======================================================= */

  const loadCorrectionRequests = useCallback(() => {dispatch(getCorrectionRequests())}, [dispatch])


  /* =======================================================
     INITIAL LOAD
  ======================================================= */

  useEffect(() => {
    loadTodayAttendance()
    loadCorrectionRequests()
    dispatch(getCompanyWorkCalendar())
  }, [
    loadTodayAttendance,
    loadCorrectionRequests,
    dispatch,
  ])


  /* =======================================================
     LOAD RECORDS WHEN TAB CHANGES
  ======================================================= */

 useEffect(() => {
  if (tab === 4) {
    loadAttendanceRecords(selectedMonth)
    const [year, month] = selectedMonth.split('-').map(Number)
    let isCurrentRequest = true
    dispatch(getLeaveCalendar({ year, month }))
      .unwrap()
      .catch((requestError) => {
        if (isCurrentRequest) {
          setSnackbar({
            open: true,
            message:
              typeof requestError === 'string'
                ? requestError
                : 'Unable to load approved leave for monthly attendance',
            severity: 'error',
          })
        }
      })
    return () => {
      isCurrentRequest = false
    }
  }
}, [
  tab,
  selectedMonth,
  loadAttendanceRecords,
  dispatch,
])


  /* =======================================================
     SUCCESS MESSAGE
  ======================================================= */

  useEffect(() => {
    if (!successMessage) {
      return
    }

    setSnackbar({
      open: true,
      message: successMessage,
      severity: 'success',
    })

    dispatch(clearAttendanceMessage())
  }, [
    successMessage,
    dispatch,
  ])


  /* =======================================================
     ERROR MESSAGE
  ======================================================= */

  useEffect(() => {
    if (!error) {
      return
    }

    setSnackbar({
      open: true,
      message: error,
      severity: 'error',
    })

    dispatch(clearAttendanceError())
  }, [
    error,
    dispatch,
  ])


  /* =======================================================
     VIEW EMPLOYEE
  ======================================================= */

  const handleView = (employee) => {
    setSelectedEmployee(employee)
    setOpenDetails(true)
  }


  /* =======================================================
     OPEN CORRECTION
  ======================================================= */

  const handleCorrect = (employee) => {
    setSelectedEmployee(employee)
    setOpenCorrection(true)
  }


  /* =======================================================
     EDIT CORRECTION
  ======================================================= */

  const handleEditCorrection = (request) => {
    setSelectedCorrection(request)
    setOpenCorrectionEdit(true)
  }


  /* =======================================================
     CLOSE EDIT CORRECTION
  ======================================================= */

  const handleCloseCorrectionEdit = () => {
    setOpenCorrectionEdit(false)
    setSelectedCorrection(null)
  }


  /* =======================================================
     SAVE CORRECTION
  ======================================================= */

  const handleSaveCorrection = async (
    updatedRequest
  ) => {
    if (!updatedRequest?.id) {
      return
    }

    try {
      await dispatch(
        updateCorrection({
          id: updatedRequest.id,
          payload: updatedRequest,
        })
      ).unwrap()

      setOpenCorrectionEdit(false)
      setSelectedCorrection(null)

      loadCorrectionRequests()
      loadTodayAttendance()
    } catch {
      // Redux handles the error message
    }
  }


  /* =======================================================
     SAVE ATTENDANCE
  ======================================================= */

  const handleCorrectionSubmit = async (data) => {
    const userId =
      data?.employee?.userId ||
      data?.employee?.user_id
    const date =
      data?.employee?.date ||
      data?.employee?.attendance_date ||
      getToday()

    if (!userId) {
      setSnackbar({
        open: true,
        message: 'Unable to update attendance: employee ID is unavailable.',
        severity: 'error',
      })
      return false
    }

    try {
      await dispatch(
        updateAttendanceRecord({
          userId,
          date,
          payload: {
            checkIn: data.checkIn,
            checkOut: data.checkOut,
            status: data.status,
            reason: data.reason,
          },
        })
      ).unwrap()

      setOpenCorrection(false)
      loadAttendanceRecords()
      loadTodayAttendance()
      return true
    } catch {
      return false
    }
  }


  /* =======================================================
     APPROVE CORRECTION
  ======================================================= */

  const handleApprove = async (id) => {
    if (!id) {
      return
    }

    try {
      await dispatch(
        approveCorrection(id)
      ).unwrap()

      loadCorrectionRequests()
      loadTodayAttendance()
      loadAttendanceRecords()
    } catch {
      // Redux handles error
    }
  }


  /* =======================================================
     REJECT CORRECTION
  ======================================================= */

  const handleReject = async (
    id,
    reason = ''
  ) => {
    if (!id) {
      return
    }

    try {
      await dispatch(
        rejectCorrection({
          id,
          reason,
        })
      ).unwrap()

      loadCorrectionRequests()
      loadTodayAttendance()
      loadAttendanceRecords()
    } catch {
      // Redux handles error
    }
  }


  /* =======================================================
     CLOSE SNACKBAR
  ======================================================= */

  const handleCloseSnackbar = (
    event,
    reason
  ) => {
    if (reason === 'clickaway') {
      return
    }

    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }))
  }


  /*  RENDER CONTENT */

  const renderContent = () => {
    switch (tab) {
  
      /* TODAY */
      case 0:
        return (
          <>
            <AttendanceSummaryCards
              summary={summary}
            />

            <TodayAttendance
              employees={employees}
              loading={
                recordsLoading ||
                todayLoading
              }
              onView={handleView}
              onCorrect={handleCorrect}
              actionLoading={actionLoading}
            />
          </>
        )



      /* ===================================================
         CORRECTIONS
      =================================================== */

      case 1:
        return (
          <CorrectionRequests
            requests={correctionRequests}
            loading={correctionsLoading}
            onApprove={handleApprove}
            onReject={handleReject}
            onEdit={handleEditCorrection}
          />
        )


      /* ===================================================
         LATE ARRIVALS
      =================================================== */

      case 2:
        return (
          <LateArrivals
            employees={employees.filter(
              (employee) =>
                employee.status === 'Late'
            )}
            loading={todayLoading}
          />
        )


      /* ===================================================
         OVERTIME
      =================================================== */

      case 3:
        return (
          <Overtime
            employees={employees.filter(
              (employee) =>
                Boolean(employee.overtime)
            )}
            loading={todayLoading}
          />
        )


      /* ===================================================
         MONTHLY ATTENDANCE
      =================================================== */

      case 4:
        return (
         <MonthlyAttendance
  employees={monthlyEmployees}
  employeeRoster={employees}
  loading={recordsLoading || monthlyLeavesLoading || workCalendarLoading}
  selectedMonth={selectedMonth}
  onMonthChange={setSelectedMonth}
  approvedLeaves={monthlyLeaves}
  saturdayOff={workCalendar.saturdayOff}
  workCalendarSaving={workCalendarSaving}
  canEditWorkCalendar={userRole === 'admin'}
  onSaturdayOffChange={(saturdayOff) =>
    dispatch(updateCompanyWorkCalendar({ saturdayOff }))
  }
/>
        )


      default:
        return null
    }
  }


  /* =======================================================
     UI
  ======================================================= */

  return (
    <>
      {/* ===================================================
          PAGE HEADER
      =================================================== */}

      <Card
        sx={{
          mb: 2.5,
          p: {
            xs: 2,
            sm: 2.5,
          },
          borderRadius: 3,
          border: '1px solid #e3ebe6',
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
            justifyContent: 'space-between',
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
                justifyContent: 'center',
                backgroundColor: '#e9f5ef',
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
                  letterSpacing: '-0.03em',
                  lineHeight: 1.2,
                }}
              >
                Attendance
              </Typography>

              <Typography
                sx={{
                  color: '#7f8e89',
                  fontSize: 12.5,
                  mt: 0.5,
                  lineHeight: 1.5,
                }}
              >
                Manage employee attendance, corrections,
                overtime and monthly records.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            sx={{
              borderColor: '#2f7e5d',
              borderRadius: 2,
              color: '#2f7e5d',
              fontWeight: 600,
              px: 2,
              py: 0.9,
              textTransform: 'none',
              '&:hover': {
                borderColor: '#256b4d',
                backgroundColor: '#edf9f2',
              },
            }}
          >
            Export Attendance
          </Button>
        </Box>
      </Card>


      {/* ===================================================
          MAIN CONTENT
      =================================================== */}

      <Box
        sx={{
          background:
            'radial-gradient(circle at top, rgba(84, 180, 122, 0.08), transparent 38%), #f5f7f4',
          minHeight: '100%',
          p: {
            xs: 0,
            sm: 0,
          },
        }}
      >

        {/* =================================================
            TABS
        ================================================= */}

        <Card
          sx={{
            background: '#fff',
            border: '1px solid #e5ebe6',
            borderRadius: 1,
            boxShadow:
              '0 8px 20px rgba(27, 52, 39, 0.04)',
            mb: 2.5,
            overflow: 'hidden',
          }}
        >
          <Tabs
            value={tab}
            onChange={(event, newValue) =>
              setTab(newValue)
            }
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTabs-indicator': {
                backgroundColor: '#2f7e5d',
                height: 3,
                borderRadius:
                  '8px 8px 0 0',
              },

              '& .MuiTab-root': {
                color: '#607268',
                fontWeight: 600,
                minHeight: 52,
                textTransform: 'none',
              },

              '& .Mui-selected': {
                color:
                  '#1f2f2a !important',
              },
            }}
          >
          <Tab label="Today" />

            <Tab label="Corrections" />

            <Tab label="Late Arrivals" />

            <Tab label="Overtime" />

            <Tab label="Monthly Attendance" />
          </Tabs>
        </Card>


        {/* =================================================
            TAB CONTENT
        ================================================= */}

        {renderContent()}


        {/* =================================================
            ATTENDANCE DETAILS
        ================================================= */}

        <AttendanceDetails
          open={openDetails}
          onClose={() =>
            setOpenDetails(false)
          }
          employee={selectedEmployee}
        />


        {/* =================================================
            CREATE CORRECTION
        ================================================= */}

        <AttendanceCorrection
          open={openCorrection}
          onClose={() =>
            setOpenCorrection(false)
          }
          employee={selectedEmployee}
          loading={actionLoading}
          onSubmit={
            handleCorrectionSubmit
          }
        />


        {/* =================================================
            EDIT CORRECTION
        ================================================= */}

        <AttendanceCorrectionModal
          open={openCorrectionEdit}
          request={selectedCorrection}
          onClose={
            handleCloseCorrectionEdit
          }
          onSave={
            handleSaveCorrection
          }
          loading={actionLoading}
        />


        {/* =================================================
            SNACKBAR
        ================================================= */}

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={
            handleCloseSnackbar
          }
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
        >
          <Alert
            onClose={
              handleCloseSnackbar
            }
            severity={
              snackbar.severity
            }
            variant="filled"
            sx={{
              width: '100%',
              borderRadius: 2,
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

      </Box>
    </>
  )
}

export default Attendance