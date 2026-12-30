
import { useMemo, useState } from 'react'

import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import InputLabel from '@mui/material/InputLabel'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import SearchIcon from '@mui/icons-material/Search'
import FilterListIcon from '@mui/icons-material/FilterList'
import CloseIcon from '@mui/icons-material/Close'

const TodayAttendance = ({
  employees,
  onView,
  onCorrect,
  actionLoading = false,
}) => {
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [status, setStatus] = useState('')
  const [date, setDate] = useState('')
  const [filterAnchor, setFilterAnchor] = useState(null)

  const filterOpen = Boolean(filterAnchor)

  const departments = useMemo(() => {
    return Array.from(
      new Set(
        employees
          .map((employee) => employee.department)
          .filter(Boolean)
      )
    )
  }, [employees])

  const statuses = useMemo(() => {
    return Array.from(
      new Set(
        employees
          .map((employee) => employee.status)
          .filter(Boolean)
      )
    )
  }, [employees])

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch = `${employee.name} ${employee.employeeId} ${employee.department}`
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesDepartment =
        !department || employee.department === department

      const matchesStatus = !status || employee.status === status

      const matchesDate = !date || employee.date === date

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus &&
        matchesDate
      )
    })
  }, [employees, search, department, status, date])

  const activeFilterCount = [department, status, date].filter(
    Boolean
  ).length

  const handleFilterOpen = (event) => {
    setFilterAnchor(event.currentTarget)
  }

  const handleFilterClose = () => {
    setFilterAnchor(null)
  }

  const handleClearFilters = () => {
    setDepartment('')
    setStatus('')
    setDate('')
  }

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Present':
        return {
          bg: '#eaf8f0',
          color: '#25805a',
          border: '#ccebd9',
        }

      case 'Late':
        return {
          bg: '#fff6e6',
          color: '#b66a08',
          border: '#f4dfb7',
        }

      case 'Absent':
        return {
          bg: '#fff0ef',
          color: '#c94d47',
          border: '#f3d0cd',
        }

      case 'Leave':
        return {
          bg: '#edf5ff',
          color: '#3d6f9f',
          border: '#d5e5f7',
        }

      case 'WFH':
        return {
          bg: '#f0f1ff',
          color: '#5865ad',
          border: '#dcdef8',
        }

      default:
        return {
          bg: '#f3f6f4',
          color: '#60716a',
          border: '#e1e8e4',
        }
    }
  }

  const getInitials = (name = '') => {
    return name
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }

  return (
    <Box
      sx={{
        backgroundColor: '#ffffff',
        border: '1px solid #e5ece8',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 30px rgba(36, 58, 48, 0.055)',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          minHeight: 74,
          px: { xs: 2, md: 2.5 },
          py: 1.8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
          borderBottom: '1px solid #edf1ef',
          background:
            'linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.4,
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '11px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#edf7f1',
              color: '#2d7a5f',
              border: '1px solid #dceee4',
              flexShrink: 0,
            }}
          >
            <AccessTimeRoundedIcon sx={{ fontSize: 21 }} />
          </Box>

          <Box>
            <Typography
              sx={{
                color: '#24362f',
                fontSize: 15,
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              Today's Attendance
            </Typography>

            <Typography
              sx={{
                color: '#899791',
                fontSize: 11,
                mt: 0.35,
              }}
            >
              12 September 2026
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.1,
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          <TextField
            size="small"
            placeholder="Search employee..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: '100%', sm: 200 },
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  boxShadow: '0 8px 16px rgba(38, 54, 48, 0.05)',
                },
                '&.Mui-focused': {
                  boxShadow: '0 0 0 4px rgba(47, 126, 93, 0.08)',
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{
                      color: '#94a39b',
                      fontSize: 18,
                    }}
                  />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setSearch('')}
                    sx={{ color: '#94a39b' }}
                  >
                    <CloseIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />

          <Badge
            color="success"
            variant="dot"
            invisible={activeFilterCount === 0}
            sx={{
              '& .MuiBadge-dot': {
                right: 6,
                top: 6,
              },
            }}
          >
            <Button
              size="small"
              onClick={handleFilterOpen}
              startIcon={<FilterListIcon sx={{ fontSize: 17 }} />}
              sx={{
                textTransform: 'none',
                fontWeight: 700,
                fontSize: 12.5,
                color: '#2d765c',
                backgroundColor: '#f1f7f4',
                border: '1px solid #dfece5',
                borderRadius: 2,
                px: 1.6,
                height: 40,
                whiteSpace: 'nowrap',
                '&:hover': {
                  backgroundColor: '#e5f3eb',
                  borderColor: '#cce2d7',
                },
              }}
            >
              Filters
              {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </Button>
          </Badge>

          <Menu
            anchorEl={filterAnchor}
            open={filterOpen}
            onClose={handleFilterClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <Box sx={{ px: 2, py: 1.6, width: 270 }}>
              <Typography
                sx={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: '#708078',
                  letterSpacing: '0.055em',
                  textTransform: 'uppercase',
                  mb: 1.4,
                }}
              >
                Filter Attendance
              </Typography>

              <Stack spacing={1.6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={department}
                    label="Department"
                    onChange={(event) =>
                      setDepartment(event.target.value)
                    }
                  >
                    <MenuItem value="">All Departments</MenuItem>
                    {departments.map((item) => (
                      <MenuItem key={item} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={status}
                    label="Status"
                    onChange={(event) =>
                      setStatus(event.target.value)
                    }
                  >
                    <MenuItem value="">All Status</MenuItem>
                    {statuses.map((item) => (
                      <MenuItem key={item} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="Date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>

              <Divider sx={{ my: 1.6 }} />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Button
                  size="small"
                  onClick={handleClearFilters}
                  disabled={activeFilterCount === 0}
                  sx={{
                    textTransform: 'none',
                    color: '#8a978f',
                    fontWeight: 600,
                  }}
                >
                  Clear
                </Button>

                <Button
                  size="small"
                  variant="contained"
                  onClick={handleFilterClose}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 700,
                    backgroundColor: '#2d765c',
                    boxShadow: 'none',
                    '&:hover': {
                      backgroundColor: '#25604c',
                      boxShadow: 'none',
                    },
                  }}
                >
                  Done
                </Button>
              </Stack>
            </Box>
          </Menu>

          <Chip
            label={`${filteredEmployees.length} of ${employees.length} employees`}
            size="small"
            sx={{
              height: 30,
              px: 0.6,
              borderRadius: '8px',
              backgroundColor: '#f1f7f4',
              border: '1px solid #dfece5',
              color: '#2d765c',
              fontSize: 10.5,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          />
        </Box>
      </Box>

      {/* Table */}
      <TableContainer
        sx={{
          overflowX: 'auto',
          '&::-webkit-scrollbar': {
            height: 6,
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#dce5e0',
            borderRadius: 10,
          },
        }}
      >
        <Table
          sx={{
            minWidth: 1250,
            tableLayout: 'fixed',
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: '#f8faf9',
              }}
            >
              <TableCell
                sx={{
                  width: '17%',
                  px: 2.5,
                  py: 1.4,
                  borderBottom: '1px solid #e9efec',
                }}
              >
                <Typography
                  sx={{
                    color: '#708078',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.055em',
                    textTransform: 'uppercase',
                  }}
                >
                  Employee
                </Typography>
              </TableCell>

              <TableCell
                sx={{
                  width: '12%',
                  px: 1.5,
                  py: 1.4,
                  borderBottom: '1px solid #e9efec',
                }}
              >
                <Typography
                  sx={{
                    color: '#708078',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.055em',
                    textTransform: 'uppercase',
                  }}
                >
                  Department
                </Typography>
              </TableCell>

              <TableCell
                sx={{
                  width: '9%',
                  px: 1.5,
                  py: 1.4,
                  borderBottom: '1px solid #e9efec',
                }}
              >
                <Typography
                  sx={{
                    color: '#708078',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.055em',
                    textTransform: 'uppercase',
                  }}
                >
                  Status
                </Typography>
              </TableCell>

              {['Check In', 'Check Out', 'Working Hours', 'Overtime'].map(
                (header) => (
                  <TableCell
                    key={header}
                    sx={{
                      width:
                        header === 'Working Hours' ? '11%' : '8%',
                      px: 1.5,
                      py: 1.4,
                      borderBottom: '1px solid #e9efec',
                    }}
                  >
                    <Typography
                      sx={{
                        color: '#708078',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.055em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {header}
                    </Typography>
                  </TableCell>
                )
              )}

              <TableCell
                align="right"
                sx={{
                  width: '10%',
                  px: 2,
                  py: 1.4,
                  borderBottom: '1px solid #e9efec',
                }}
              >
                <Typography
                  sx={{
                    color: '#708078',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.055em',
                    textTransform: 'uppercase',
                  }}
                >
                  Actions
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => {
                const statusStyle = getStatusStyles(employee.status)
                return (
                  <TableRow
                    key={employee.id}
                    hover
                    sx={{
                      transition: 'background-color 0.2s ease',

                      '&:hover': {
                        backgroundColor: '#fbfdfc',
                      },

                      '&:last-child td': {
                        borderBottom: 0,
                      },
                    }}
                  >
                    {/* Employee */}
                    <TableCell
                      sx={{
                        px: 2.5,
                        py: 1.7,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.3,
                          minWidth: 0,
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '10px',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background:
                              'linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)',
                            border: '1px solid #d5e8df',
                            color: '#2d765c',
                            fontSize: 11,
                            fontWeight: 800,
                          }}
                        >
                          {getInitials(employee.name)}
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              color: '#293b34',
                              fontSize: 12,
                              fontWeight: 700,
                              lineHeight: 1.35,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {employee.name}
                          </Typography>

                          <Typography
                            sx={{
                              color: '#929f99',
                              fontSize: 10.5,
                              mt: 0.25,
                            }}
                          >
                            {employee.employeeId}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    {/* Department */}
                    <TableCell
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      <Typography
                        sx={{
                          color: '#596a63',
                          fontSize: 11.5,
                          lineHeight: 1.4,
                        }}
                      >
                        {employee.department}
                      </Typography>
                    </TableCell>

                    {/* Status */}
                    <TableCell
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      <Chip
                        label={employee.status}
                        size="small"
                        sx={{
                          height: 27,
                          borderRadius: '8px',
                          backgroundColor: statusStyle.bg,
                          border: `1px solid ${statusStyle.border}`,
                          color: statusStyle.color,
                          fontSize: 9.5,
                          fontWeight: 700,
                          '& .MuiChip-label': {
                            px: 1.1,
                          },
                        }}
                      />
                    </TableCell>

                    {/* Check In */}
                    <TableCell
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        color: '#53645d',
                        fontSize: 11.5,
                        fontWeight: 500,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      {employee.checkIn || '-'}
                    </TableCell>

                    {/* Check Out */}
                    <TableCell
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        color: '#53645d',
                        fontSize: 11.5,
                        fontWeight: 500,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      {employee.checkOut || '-'}
                    </TableCell>

                    {/* Working Hours */}
                    <TableCell
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        color: '#53645d',
                        fontSize: 11.5,
                        fontWeight: 600,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      {employee.workingHours || '-'}
                    </TableCell>

                    {/* Overtime */}
                    <TableCell
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        color:
                          employee.overtime && employee.overtime !== '-'
                            ? '#6b5bc7'
                            : '#9aa49f',
                        fontSize: 11.5,
                        fontWeight:
                          employee.overtime && employee.overtime !== '-'
                            ? 600
                            : 500,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      {employee.overtime || '-'}
                    </TableCell>

                    {/* Actions */}
                    <TableCell
                      align="center"
                      sx={{
                        px: 2,
                        py: 1.7,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.6}
                        justifyContent="center"
                      >
                        <IconButton
                          size="small"
                          title="Edit Attendance"
                          onClick={() => onCorrect(employee)}
                          disabled={actionLoading}
                          sx={{
                            width: 31,
                            height: 31,
                            borderRadius: '8px',
                            backgroundColor: '#f1f8f4',
                            border: '1px solid #deebe4',
                            color: '#2d7a5f',
                            '&:hover': {
                              backgroundColor: '#e5f3eb',
                              borderColor: '#cce2d7',
                            },
                          }}
                        >
                          <EditOutlinedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          title="View Attendance"
                          onClick={() => onView(employee)}
                          sx={{
                            width: 31,
                            height: 31,
                            borderRadius: '8px',
                            backgroundColor: '#f1f8f4',
                            border: '1px solid #deebe4',
                            color: '#2d7a5f',
                            transition: 'all 0.2s ease',

                            '&:hover': {
                              backgroundColor: '#e5f3eb',
                              borderColor: '#cce2d7',
                              transform: 'translateY(-1px)',
                            },
                          }}
                        >
                          <VisibilityOutlinedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  sx={{
                    py: 7,
                    borderBottom: 0,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#f2f6f4',
                        color: '#83918b',
                        mb: 1.5,
                      }}
                    >
                      <AccessTimeRoundedIcon />
                    </Box>

                    <Typography
                      sx={{
                        color: '#45574f',
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      No attendance records found
                    </Typography>

                    <Typography
                      sx={{
                        color: '#98a39e',
                        fontSize: 11,
                        mt: 0.5,
                      }}
                    >
                      Try changing your search or filter criteria.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default TodayAttendance
