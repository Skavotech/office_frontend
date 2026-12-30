import { useEffect, useMemo, useState } from "react"

import { useDispatch, useSelector } from "react-redux"

import {
  AccountBalanceWalletOutlined as AccountBalanceWalletOutlinedIcon,
  BeachAccessRounded as BeachAccessRoundedIcon,
  CalendarMonthRounded as CalendarMonthRoundedIcon,
  CheckCircleRounded as CheckCircleRoundedIcon,
  EventBusyRounded as EventBusyRoundedIcon,
  HealingRounded as HealingRoundedIcon,
  PersonOutlineRounded as PersonOutlineRoundedIcon,
  WorkHistoryRounded as WorkHistoryRoundedIcon,
} from "@mui/icons-material"

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material"

import {
  getEmployeeLeaveHistory,
  getEmployeeLeaveBalance,
} from "../../redux/slices/leaveSlice"

import { useTablePagination } from "../../UILibrary/data-display/useTablePagination"


const formatDate = (date) => {
  if (!date) return "-"

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return "-"
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}


const normalizeStatus = (status = "") =>
  String(status).trim().toUpperCase()


const leaveStatusSx = (status) => {
  const normalizedStatus = normalizeStatus(status)

  const styles = {
    APPROVED: {
      backgroundColor: "#E8F7EF",
      color: "#2F7E5D",
    },

    PENDING: {
      backgroundColor: "#FFF7E6",
      color: "#B7791F",
    },

    REJECTED: {
      backgroundColor: "#FDECEC",
      color: "#C24141",
    },

    CANCELLED: {
      backgroundColor: "#F1F3F2",
      color: "#69766F",
    },
  }

  return {
    height: 26,
    borderRadius: "7px",
    fontSize: 10,
    fontWeight: 700,
    ...(styles[normalizedStatus] || {
      backgroundColor: "#F1F3F2",
      color: "#69766F",
    }),
  }
}


const leaveTableSx = {
  minWidth: 720,

  "& .MuiTableCell-head": {
    backgroundColor: "#F7FAF8",
    color: "#718079",
    fontSize: 10,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    borderBottom: "1px solid #E4EBE7",
    py: 1.5,
  },

  "& .MuiTableCell-body": {
    color: "#41534B",
    fontSize: 12,
    borderBottom: "1px solid #EEF2F0",
    py: 1.6,
  },

  "& .MuiTableRow-root:last-child .MuiTableCell-body": {
    borderBottom: "none",
  },

  "& .MuiTableRow-root:hover": {
    backgroundColor: "#FAFCFB",
  },
}


const leaveTableContainerSx = {
  overflowX: "auto",

  "&::-webkit-scrollbar": {
    height: 6,
  },

  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#DCE5E0",
    borderRadius: 10,
  },
}


const getInitials = (name = "") =>
  name
    .split(" ")
    .map((item) => item.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase()


/*
 * Supports different possible backend field names.
 * This keeps the component flexible if your controller
 * returns leaveTypeName / type / leaveType etc.
 */
const getLeaveTypeName = (item) =>
  item.leaveType ||
  item.leaveTypeName ||
  item.leave_type ||
  item.type ||
  "Leave"


const getFromDate = (item) =>
  item.from ||
  item.fromDate ||
  item.startDate ||
  item.start ||
  null


const getToDate = (item) =>
  item.to ||
  item.toDate ||
  item.endDate ||
  item.end ||
  null


const getDateYear = (value) => {
  if (!value) return null
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return Number(value.slice(0, 4))
  }

  const parsedDate = new Date(value)
  return Number.isNaN(parsedDate.getTime())
    ? null
    : parsedDate.getFullYear()
}


const getDays = (item) =>
  Number(
    item.days ??
      item.totalDays ??
      item.leaveDays ??
      0
  )


const getReason = (item) =>
  item.reason ||
  item.remarks ||
  item.description ||
  "-"


function BalanceCard({
  title,
  allocated,
  used,
  remaining,
  icon: Icon,
  iconColor,
  iconBackground,
}) {
  const safeAllocated = Math.max(Number(allocated) || 0, 0)
  const safeUsed = Math.max(Number(used) || 0, 0)
  const safeRemaining = Math.max(
    Number(remaining ?? safeAllocated - safeUsed),
    0
  )

  const percentage =
    safeAllocated > 0
      ? Math.min((safeUsed / safeAllocated) * 100, 100)
      : 0

  return (
    <Grid item xs={12} sm={6} md={4}>
      <Card
        variant="outlined"
        sx={{
          height: "100%",
          borderRadius: "14px",
          borderColor: "#E3EAE6",
          boxShadow: "0 2px 8px rgba(31, 48, 40, 0.04)",
          transition: "all 0.2s ease",

          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 8px 20px rgba(31, 48, 40, 0.08)",
            borderColor: "#D5E1DB",
          },
        }}
      >
        <CardContent
          sx={{
            p: 2,
            "&:last-child": {
              pb: 2,
            },
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack
              direction="row"
              spacing={1.2}
              alignItems="center"
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: iconBackground,
                  color: iconColor,
                  flexShrink: 0,
                }}
              >
                <Icon sx={{ fontSize: 20 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#41534B",
                  }}
                >
                  {title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 10,
                    color: "#8A9690",
                    mt: 0.2,
                  }}
                >
                  Leave balance
                </Typography>
              </Box>
            </Stack>

            <AccountBalanceWalletOutlinedIcon
              sx={{
                fontSize: 18,
                color: "#B7C3BD",
              }}
            />
          </Stack>

          <Box sx={{ mt: 2 }}>
            <Stack
              direction="row"
              alignItems="baseline"
              spacing={0.7}
            >
              <Typography
                sx={{
                  fontSize: 26,
                  lineHeight: 1,
                  fontWeight: 800,
                  color: "#24352E",
                }}
              >
                {safeRemaining}
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#89958F",
                }}
              >
                remaining
              </Typography>
            </Stack>
          </Box>

          {/* Progress */}
          <Box sx={{ mt: 1.5 }}>
            <Box
              sx={{
                height: 5,
                borderRadius: 10,
                backgroundColor: "#EEF2F0",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: `${percentage}%`,
                  height: "100%",
                  borderRadius: 10,
                  backgroundColor: iconColor,
                  transition: "width 0.3s ease",
                }}
              />
            </Box>
          </Box>

          <Divider
            sx={{
              my: 1.5,
              borderColor: "#EEF2F0",
            }}
          />

          <Stack
            direction="row"
            justifyContent="space-between"
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 9,
                  color: "#96A19C",
                  textTransform: "uppercase",
                  letterSpacing: "0.3px",
                }}
              >
                Allocated
              </Typography>

              <Typography
                sx={{
                  mt: 0.2,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#52625B",
                }}
              >
                {safeAllocated}
              </Typography>
            </Box>

            <Box sx={{ textAlign: "right" }}>
              <Typography
                sx={{
                  fontSize: 9,
                  color: "#96A19C",
                  textTransform: "uppercase",
                  letterSpacing: "0.3px",
                }}
              >
                Used
              </Typography>

              <Typography
                sx={{
                  mt: 0.2,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#52625B",
                }}
              >
                {safeUsed}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Grid>
  )
}


export default function EmployeeLeaveHistory({
  employees = [],
}) {
  const dispatch = useDispatch()

  const {
    employeeLeaveHistory: employeeHistory = [],
    employeeLeaveBalance: employeeBalance = [],
    employeeHistoryLoading: historyLoading,
    employeeBalanceLoading: balanceLoading,
    error,
  } = useSelector((state) => state.leave)

  const balanceYear = new Date().getFullYear()

  const [selectedEmployee, setSelectedEmployee] = useState(
    employees[0]?.id ?? ""
  )

  const selectedEmployeeId =
    selectedEmployee || employees[0]?.id || ""


  /*
   * Load selected employee history + balance
   */
  useEffect(() => {
    if (!selectedEmployeeId) return

    dispatch(
      getEmployeeLeaveHistory({
        employeeId: selectedEmployeeId,
        year: balanceYear,
      })
    )

    dispatch(
      getEmployeeLeaveBalance({
        employeeId: selectedEmployeeId,
        year: balanceYear,
      })
    )
  }, [dispatch, selectedEmployeeId, balanceYear])

  const employee = employees.find(
    (item) =>
      String(item.id) === String(selectedEmployeeId)
  )


  /*
   * Normalize history response.
   *
   * Backend may return:
   * [
   *   ...
   * ]
   *
   * or:
   * {
   *   requests: [...]
   * }
   */
  const history = useMemo(() => {
    if (Array.isArray(employeeHistory)) {
      return employeeHistory
    }

    if (
      Array.isArray(employeeHistory?.requests)
    ) {
      return employeeHistory.requests
    }

    if (
      Array.isArray(employeeHistory?.history)
    ) {
      return employeeHistory.history
    }

    if (
      Array.isArray(employeeHistory?.data)
    ) {
      return employeeHistory.data
    }

    return []
  }, [employeeHistory])

  const { visibleRows, pagination } = useTablePagination(history)


  /*
   * Normalize balance response.
   */
  const balances = useMemo(() => {
    if (Array.isArray(employeeBalance)) {
      return employeeBalance
    }

    if (
      Array.isArray(employeeBalance?.balances)
    ) {
      return employeeBalance.balances
    }

    if (
      Array.isArray(employeeBalance?.data)
    ) {
      return employeeBalance.data
    }

    return []
  }, [employeeBalance])


  /*
   * Convert balance API data into a common format.
   */
  const getBalance = (typeNames = []) => {
    const balance = balances.find((item) => {
      const type = String(
        item.leaveType ||
          item.leaveTypeName ||
          item.type ||
          item.name ||
          ""
      ).toLowerCase()

      return typeNames.some(
        (name) =>
          type === name.toLowerCase()
      )
    })

    if (!balance) {
      return {
        allocated: 0,
        used: 0,
        remaining: 0,
      }
    }

    const allocated = Number(
      balance.allocated ??
        balance.allocatedDays ??
        balance.allocated_days ??
        balance.annualAllocation ??
        balance.annual_allocation ??
        balance.total ??
        balance.entitled ??
        balance.totalDays ??
        0
    )

    const used = Number(
      balance.used ??
        balance.usedDays ??
        balance.used_days ??
        balance.taken ??
        0
    )

    const remaining = Number(
      balance.remaining ??
        balance.remainingDays ??
        balance.remaining_days ??
        Math.max(allocated - used, 0)
    )

    return {
      allocated,
      used,
      remaining,
    }
  }


  const casualBalance = getBalance([
    "Casual Leave",
    "Casual",
  ])

  const sickBalance = getBalance([
    "Sick Leave",
    "Sick",
  ])

  const unpaidBalance = getBalance([
    "Unpaid Leave",
    "Unpaid",
  ])

  const unpaidLeaveUsed = history.reduce((total, item) => {
    const isUnpaidLeave =
      getLeaveTypeName(item).trim().toLowerCase() === "unpaid leave"
    const isCurrentYear =
      getDateYear(getFromDate(item)) === balanceYear

    return isUnpaidLeave &&
      isCurrentYear &&
      normalizeStatus(item.status) === "APPROVED"
      ? total + getDays(item)
      : total
  }, 0)

  const unpaidBalanceSummary = {
    ...unpaidBalance,
    used: unpaidLeaveUsed,
    remaining: Math.max(
      unpaidBalance.allocated - unpaidLeaveUsed,
      0
    ),
  }


  /*
   * Total approved leave days.
   */
  const totalUsedLeaves = useMemo(
    () =>
      history.reduce(
        (total, item) =>
          normalizeStatus(item.status) ===
          "APPROVED"
            ? total + getDays(item)
            : total,
        0
      ),
    [history]
  )


  return (
    <Box
      sx={{
        p: {
          xs: 1.5,
          sm: 2.5,
          md: 3,
        },
        backgroundColor: "#FBFCFB",
      }}
    >
      {/* Page Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          justifyContent: "space-between",
          gap: 2,
          mb: 2.5,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "9px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#EAF5F0",
                color: "#3C8065",
              }}
            >
              <WorkHistoryRoundedIcon
                sx={{ fontSize: 19 }}
              />
            </Box>

            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 800,
                color: "#24352E",
              }}
            >
              Employee Leave History
            </Typography>
          </Stack>

          <Typography
            sx={{
              mt: 0.7,
              ml: { sm: 5.5 },
              fontSize: 12,
              color: "#84918B",
            }}
          >
            View leave balance and leave history
            for individual employees
          </Typography>
        </Box>

        {/* Employee Select */}
        <FormControl
          size="small"
          sx={{
            minWidth: {
              xs: "100%",
              sm: 260,
            },

            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#FFFFFF",
              fontSize: 12,
              fontWeight: 600,
            },

            "& .MuiInputLabel-root": {
              fontSize: 12,
            },
          }}
        >
          <InputLabel>
            Select Employee
          </InputLabel>

          <Select
            value={selectedEmployeeId}
            label="Select Employee"
            onChange={(event) =>
              setSelectedEmployee(event.target.value)
            }
            startAdornment={
              <PersonOutlineRoundedIcon
                sx={{
                  mr: 0.8,
                  fontSize: 18,
                  color: "#718079",
                }}
              />
            }
          >
            {employees.map((item) => (
              <MenuItem
                key={item.id}
                value={item.id}
              >
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>


      {/* Error */}
      {error && (
        <Box
          sx={{
            mb: 2,
            p: 1.5,
            borderRadius: "10px",
            border: "1px solid #F3D2D2",
            backgroundColor: "#FFF7F7",
            color: "#C24141",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {error}
        </Box>
      )}


      {/* Employee Profile */}
      {employee && (
        <Card
          variant="outlined"
          sx={{
            mb: 2.5,
            borderRadius: "16px",
            borderColor: "#E2EAE5",
            background:
              "linear-gradient(135deg, #FFFFFF 0%, #F7FBF9 100%)",
            boxShadow:
              "0 3px 12px rgba(31, 48, 40, 0.04)",
          }}
        >
          <CardContent
            sx={{
              p: {
                xs: 2,
                sm: 2.5,
              },

              "&:last-child": {
                pb: {
                  xs: 2,
                  sm: 2.5,
                },
              },
            }}
          >
            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
              alignItems={{
                xs: "flex-start",
                sm: "center",
              }}
              justifyContent="space-between"
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
              >
                <Avatar
                  sx={{
                    width: 54,
                    height: 54,
                    fontSize: 17,
                    fontWeight: 800,
                    backgroundColor: "#DDEFE7",
                    color: "#3C8065",
                    border: "3px solid #FFFFFF",
                    boxShadow:
                      "0 2px 8px rgba(31, 48, 40, 0.08)",
                  }}
                >
                  {getInitials(employee.name)}
                </Avatar>

                <Box>
                  <Typography
                    sx={{
                      fontSize: 17,
                      fontWeight: 800,
                      color: "#24352E",
                    }}
                  >
                    {employee.name}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.4,
                      fontSize: 11,
                      color: "#78857F",
                    }}
                  >
                    {employee.designation} •{" "}
                    {employee.department}
                  </Typography>
                </Box>
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "auto",
                  },
                }}
              >
                <Box
                  sx={{
                    px: 1.5,
                    py: 1,
                    minWidth: 105,
                    borderRadius: "9px",
                    backgroundColor: "#F4F8F6",
                    border:
                      "1px solid #E6ECE9",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 9,
                      color: "#89958F",
                      textTransform:
                        "uppercase",
                    }}
                  >
                    Total Requests
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.3,
                      fontSize: 16,
                      fontWeight: 800,
                      color: "#34463E",
                    }}
                  >
                    {history.length}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    px: 1.5,
                    py: 1,
                    minWidth: 105,
                    borderRadius: "9px",
                    backgroundColor: "#F4F8F6",
                    border:
                      "1px solid #E6ECE9",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 9,
                      color: "#89958F",
                      textTransform:
                        "uppercase",
                    }}
                  >
                    Days Used
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.3,
                      fontSize: 16,
                      fontWeight: 800,
                      color: "#34463E",
                    }}
                  >
                    {totalUsedLeaves}
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      )}


      {/* Leave Balance Section */}
      <Box sx={{ mb: 2.8 }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mb: 1.5 }}
        >
          <CalendarMonthRoundedIcon
            sx={{
              fontSize: 19,
              color: "#4C806A",
            }}
          />

          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 800,
              color: "#34463E",
            }}
          >
            Leave Balance
          </Typography>

          <Box
            sx={{
              flex: 1,
              height: "1px",
              backgroundColor: "#E5EBE7",
            }}
          />
        </Stack>

        {balanceLoading ? (
          <Box
            sx={{
              minHeight: 150,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress
              size={28}
              sx={{ color: "#3C8065" }}
            />
          </Box>
        ) : (
          <Grid container spacing={1.8}>
            <BalanceCard
              title="Casual Leave"
              allocated={
                casualBalance.allocated
              }
              used={casualBalance.used}
              remaining={
                casualBalance.remaining
              }
              icon={BeachAccessRoundedIcon}
              iconColor="#3B82F6"
              iconBackground="#EAF2FF"
            />

            <BalanceCard
              title="Sick Leave"
              allocated={
                sickBalance.allocated
              }
              used={sickBalance.used}
              remaining={
                sickBalance.remaining
              }
              icon={HealingRoundedIcon}
              iconColor="#E05252"
              iconBackground="#FDEDED"
            />

            <BalanceCard
              title="Unpaid Leave"
              allocated={
                unpaidBalanceSummary.allocated
              }
              used={unpaidBalanceSummary.used}
              remaining={
                unpaidBalanceSummary.remaining
              }
              icon={EventBusyRoundedIcon}
              iconColor="#8B5CF6"
              iconBackground="#F2EDFF"
            />
          </Grid>
        )}
      </Box>


      {/* Leave History Header */}
      <Card
        variant="outlined"
        sx={{
          borderRadius: "14px",
          borderColor: "#E2EAE5",
          overflow: "hidden",
          boxShadow:
            "0 2px 8px rgba(31, 48, 40, 0.03)",
        }}
      >
        <Box
          sx={{
            px: {
              xs: 1.5,
              sm: 2,
            },
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            borderBottom:
              "1px solid #E8EEEB",
            backgroundColor: "#FFFFFF",
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#F0F6F3",
                color: "#4C806A",
              }}
            >
              <WorkHistoryRoundedIcon
                sx={{ fontSize: 17 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#34463E",
                }}
              >
                Leave History
              </Typography>

              <Typography
                sx={{
                  fontSize: 10,
                  color: "#8A9690",
                  mt: 0.2,
                }}
              >
                {history.length} leave request
                {history.length !== 1
                  ? "s"
                  : ""}
              </Typography>
            </Box>
          </Stack>

          <Chip
            size="small"
            icon={
              <CheckCircleRoundedIcon
                sx={{
                  fontSize:
                    "15px !important",
                }}
              />
            }
            label={`${totalUsedLeaves} Days Used`}
            sx={{
              height: 27,
              borderRadius: "7px",
              backgroundColor: "#EAF6EF",
              color: "#3C8065",
              fontSize: 10,
              fontWeight: 700,

              "& .MuiChip-icon": {
                color: "#3C8065",
              },
            }}
          />
        </Box>


        {/* Table */}
        <TableContainer
          sx={leaveTableContainerSx}
        >
          <Table sx={leaveTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>
                  Leave Type
                </TableCell>

                <TableCell>
                  From
                </TableCell>

                <TableCell>
                  To
                </TableCell>

                <TableCell>
                  Days
                </TableCell>

                <TableCell>
                  Reason
                </TableCell>

                <TableCell>
                  Status
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {history.length > 0 ? (
                visibleRows.map((item) => {
                  const status =
                    normalizeStatus(
                      item.status
                    )

                  const from =
                    getFromDate(item)

                  const to =
                    getToDate(item)

                  const days =
                    getDays(item)

                  return (
                    <TableRow
                      key={item.id}
                    >
                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={1}
                          alignItems="center"
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius:
                                "7px",
                              display:
                                "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                              backgroundColor:
                                "#F1F6F3",
                              color:
                                "#4C806A",
                            }}
                          >
                            <EventBusyRoundedIcon
                              sx={{
                                fontSize: 15,
                              }}
                            />
                          </Box>

                          <Typography
                            sx={{
                              fontSize: 12,
                              fontWeight: 700,
                              color:
                                "#41534B",
                            }}
                          >
                            {getLeaveTypeName(
                              item
                            )}
                          </Typography>
                        </Stack>
                      </TableCell>

                      <TableCell>
                        {formatDate(from)}
                      </TableCell>

                      <TableCell>
                        {formatDate(to)}
                      </TableCell>

                      <TableCell>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color:
                              "#34463E",
                          }}
                        >
                          {days}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography
                          sx={{
                            maxWidth: 220,
                            overflow:
                              "hidden",
                            textOverflow:
                              "ellipsis",
                            whiteSpace:
                              "nowrap",
                            color:
                              "#718079",
                          }}
                        >
                          {getReason(
                            item
                          )}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Chip
                          size="small"
                          label={
                            status ||
                            "UNKNOWN"
                          }
                          sx={leaveStatusSx(
                            status
                          )}
                        />
                      </TableCell>
                    </TableRow>
                  )
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                  >
                    {historyLoading ? (
                      <Box
                        sx={{
                          py: 6,
                          display: "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",
                        }}
                      >
                        <CircularProgress
                          size={28}
                          sx={{
                            color:
                              "#3C8065",
                          }}
                        />
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          py: 6,
                          textAlign:
                            "center",
                        }}
                      >
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            mx: "auto",
                            mb: 1.5,
                            borderRadius:
                              "12px",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "center",
                            backgroundColor:
                              "#F3F7F5",
                            color:
                              "#9AA8A1",
                          }}
                        >
                          <CalendarMonthRoundedIcon />
                        </Box>

                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: 700,
                            color:
                              "#52625B",
                          }}
                        >
                          No leave history
                          found
                        </Typography>

                        <Typography
                          sx={{
                            mt: 0.5,
                            fontSize: 11,
                            color:
                              "#94A19B",
                          }}
                        >
                          This employee
                          has no leave
                          requests yet.
                        </Typography>
                      </Box>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {pagination}
      </Card>
    </Box>
  )
}