import { useCallback, useEffect, useMemo, useState } from 'react'

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import FormControl from '@mui/material/FormControl'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'

import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteIcon from '@mui/icons-material/Delete'
import PersonOffOutlinedIcon from '@mui/icons-material/PersonOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined'
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined'
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined'
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined'

import AddEmployeeModel from './AddEmployeeModel'
import EmployeeProfileModel from './EmployeeProfileModel'
import DeleteConfirmationModal from '../../../UILibrary/CommonModel/DeleteConfirmationModal'
import { useTablePagination } from '../../../UILibrary/data-display/useTablePagination'
import { API_URL } from '../../../config/api'

const departmentLabels = {
  marketing: 'Digital Marketing',
  sales: 'Sales',
  developer: 'Development',
  tester: 'QA',
  designer: 'Design',
}

const departmentValues = Object.fromEntries(
  Object.entries(departmentLabels).map(([value, label]) => [label, value])
)

const mapEmployee = (user) => {
  const active = user.is_active === 1 || user.is_active === true
  const storedStatus = (user.employment_status || 'active')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase())

  return {
    id: user.id,
    employeeId: user.employee_id || '',
    name: user.name || '',
    username: user.username || '',
    email: user.email || '',
    phone: user.phone || '',
    department: departmentLabels[user.department] || user.department || '',
    designation: user.designation || '',
    isTeamLead: user.is_team_lead === 1 || user.is_team_lead === true,
    role: 'Employee',
    manager: '',
    joiningDate: user.joining_date
      ? new Date(user.joining_date).toISOString().slice(0, 10)
      : '',
    employmentStatus: active ? storedStatus : 'Inactive',
    isActive: active,
    address: user.address || '',
    emergencyContact: user.emergency_contact || '',
  }
}

const departments = [
  'Digital Marketing',
  'Sales',
  'Development',
  'QA',
  'Design',
]

const designations = [
  'Campaign Manager',
  'Content Strategist',
  'SEO Specialist',
  'Sales Executive',
  'Account Executive',
  'Senior Developer',
  'Frontend Developer',
  'Backend Developer',
  'QA Engineer',
  'HR Executive',
]

const roles = [
  'Employee',
]

const managers = [
  'John Smith',
  'Michael Brown',
  'David Wilson',
  'James Robinson',
]

const EmployeeDetails = () => {
  const [employees, setEmployees] = useState([])
  const [loadingEmployees, setLoadingEmployees] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [toast, setToast] = useState({ open: false, severity: 'success', message: '' })

  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const [openForm, setOpenForm] = useState(false)
  const [openProfile, setOpenProfile] = useState(false)
  const [openPermissions, setOpenPermissions] = useState(false)

  const [editingEmployee, setEditingEmployee] = useState(null)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    username: '',
    password: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    isTeamLead: false,
    role: 'Employee',
    manager: '',
    joiningDate: '',
    employmentStatus: 'Active',
    address: '',
    emergencyContact: '',
  })

  const [openDeactivate, setOpenDeactivate] = useState(false)
  const [deactivateLoading, setDeactivateLoading] = useState(false)
  const [employeeToDeactivate, setEmployeeToDeactivate] = useState(null)
  const [openPermanentDelete, setOpenPermanentDelete] = useState(false)
  const [permanentDeleteLoading, setPermanentDeleteLoading] = useState(false)
  const [employeeToPermanentlyDelete, setEmployeeToPermanentlyDelete] = useState(null)

  const fetchEmployees = useCallback(async () => {
    setLoadingEmployees(true)
    setErrorMessage('')

    try {
      const token = localStorage.getItem('officeflow_token')
      const response = await fetch(`${API_URL}/users?role=employee`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load employees')
      }

      setEmployees(
        data.users
          .filter((user) => user.role === 'employee')
          .map(mapEmployee)
      )
    } catch (error) {
      setErrorMessage(error.message || 'Unable to load employees')
    } finally {
      setLoadingEmployees(false)
    }
  }, [])

  useEffect(() => {
    fetchEmployees()
  }, [fetchEmployees])

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        `${employee.name} ${employee.employeeId} ${employee.email} ${employee.designation}`
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesDepartment =
        !departmentFilter ||
        employee.department === departmentFilter

      const matchesStatus =
        !statusFilter ||
        employee.employmentStatus === statusFilter

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus
      )
    })
  }, [employees, search, departmentFilter, statusFilter])
  const { visibleRows: pageEmployees, pagination: employeePagination } =
    useTablePagination(filteredEmployees)

  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAddEmployee = () => {
    setEditingEmployee(null)

    setFormData({
      employeeId: `EMP-${String(employees.length + 1).padStart(3, '0')}`,
      name: '',
      username: '',
      password: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      isTeamLead: false,
      role: 'Employee',
      manager: '',
      joiningDate: '',
      employmentStatus: 'Active',
      address: '',
      emergencyContact: '',
    })

    setOpenForm(true)
  }

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee)

    setFormData({
      employeeId: employee.employeeId,
      name: employee.name,
      username: employee.username,
      password: '',
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      isTeamLead: employee.isTeamLead,
      role: employee.role,
      manager: employee.manager,
      joiningDate: employee.joiningDate,
      employmentStatus: employee.employmentStatus,
      address: employee.address || '',
      emergencyContact: employee.emergencyContact || '',
    })

    setOpenForm(true)
  }

  const handleSaveEmployee = async () => {
    if (
      !formData.name.trim() ||
      !formData.username.trim() ||
      !formData.department ||
      (!editingEmployee && !formData.password)
    ) {
      setErrorMessage('Name, username, department and password are required.')
      return
    }

    setSaving(true)
    setErrorMessage('')

    try {
      const token = localStorage.getItem('officeflow_token')
      const payload = {
        employeeId: formData.employeeId.trim() || null,
        name: formData.name.trim(),
        username: formData.username.trim(),
        email: formData.email.trim() || null,
        phone: formData.phone.trim() || null,
        address: formData.address.trim() || null,
        emergencyContact: formData.emergencyContact.trim() || null,
        department: departmentValues[formData.department],
        designation: formData.designation.trim() || null,
        isTeamLead: formData.isTeamLead === true,
        joiningDate: formData.joiningDate || null,
        employmentStatus: formData.employmentStatus.toLowerCase(),
      }

      if (!editingEmployee) {
        payload.password = formData.password
        payload.role = 'employee'
      } else {
        payload.isActive = formData.employmentStatus !== 'Inactive'
      }

      const response = await fetch(
        editingEmployee
          ? `${API_URL}/users/${editingEmployee.id}`
          : `${API_URL}/users`,
        {
          method: editingEmployee ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save employee')
      }

      await fetchEmployees()
      setOpenForm(false)
      setEditingEmployee(null)
      setToast({
        open: true,
        severity: 'success',
        message: editingEmployee
          ? 'Employee details updated successfully.'
          : 'Employee added successfully.',
      })
    } catch (error) {
      const message = error.message || 'Unable to save employee'
      setErrorMessage(message)
      setToast({ open: true, severity: 'error', message })
    } finally {
      setSaving(false)
    }
  }

  const handleOpenDeactivate = (employee) => {
    setEmployeeToDeactivate(employee)
    setOpenDeactivate(true)
  }

  const handleDeactivateEmployee = async () => {
    if (!employeeToDeactivate) return

    setDeactivateLoading(true)
    setErrorMessage('')

    try {
      const token = localStorage.getItem('officeflow_token')
      const response = await fetch(
        `${API_URL}/users/${employeeToDeactivate.id}/deactivate`,
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to deactivate employee')
      }

      await fetchEmployees()
      setOpenDeactivate(false)
      setEmployeeToDeactivate(null)
      setToast({
        open: true,
        severity: 'success',
        message: 'Employee deactivated. They can no longer sign in.',
      })
    } catch (error) {
      const message = error.message || 'Unable to deactivate employee'
      setErrorMessage(message)
      setToast({ open: true, severity: 'error', message })
    } finally {
      setDeactivateLoading(false)
    }
  }

  const handleActivateEmployee = async (employee) => {
    setSaving(true)
    try {
      const token = localStorage.getItem('officeflow_token')
      const response = await fetch(`${API_URL}/users/${employee.id}/activate`, {
        method: 'PATCH',
        headers: { Authorization: ['Bearer', token].join(' ') },
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Unable to activate employee')
      }
      await fetchEmployees()
      setToast({
        open: true,
        severity: 'success',
        message: 'Employee account reactivated successfully.',
      })
    } catch (error) {
      const message = error.message || 'Unable to activate employee'
      setErrorMessage(message)
      setToast({ open: true, severity: 'error', message })
    } finally {
      setSaving(false)
    }
  }

  const handleOpenPermanentDelete = (employee) => {
    setEmployeeToPermanentlyDelete(employee)
    setOpenPermanentDelete(true)
  }

  const handlePermanentlyDeleteEmployee = async () => {
    if (!employeeToPermanentlyDelete) return

    setPermanentDeleteLoading(true)
    setErrorMessage('')
    try {
      const token = localStorage.getItem('officeflow_token')
      const response = await fetch(
        `${API_URL}/users/${employeeToPermanentlyDelete.id}`,
        {
          method: 'DELETE',
          headers: { Authorization: ['Bearer', token].join(' ') },
        }
      )
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Unable to permanently delete employee')
      }
      await fetchEmployees()
      setOpenPermanentDelete(false)
      setEmployeeToPermanentlyDelete(null)
      setToast({
        open: true,
        severity: 'success',
        message: 'Employee and associated attendance/leave records permanently deleted.',
      })
    } catch (error) {
      const message = error.message || 'Unable to permanently delete employee'
      setErrorMessage(message)
      setToast({ open: true, severity: 'error', message })
    } finally {
      setPermanentDeleteLoading(false)
    }
  }

  const handleViewProfile = (employee) => {
    setSelectedEmployee(employee)
    setOpenProfile(true)
  }

  const handlePermissions = (employee) => {
    setSelectedEmployee(employee)
    setOpenPermissions(true)
  }

  const activeEmployees = employees.filter(
    (employee) => employee.employmentStatus === 'Active'
  ).length

  const onLeaveEmployees = employees.filter(
    (employee) => employee.employmentStatus === 'On Leave'
  ).length

  const getInitials = (name = '') => {
    return name
      .split(' ')
      .map((part) => part.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }

  const getAvatarBackground = (name = '') => {
    const colors = [
      '#e6f3ee',
      '#eaf1f8',
      '#f4eee4',
      '#eeeaf7',
      '#e9f2f3',
    ]

    const index =
      name.split('').reduce(
        (total, character) =>
          total + character.charCodeAt(0),
        0
      ) % colors.length

    return colors[index]
  }

  const getStatusStyles = (status) => {
    if (status === 'Active') {
      return {
        color: '#28764f',
        backgroundColor: '#eaf7f0',
        borderColor: '#ccebd9',
      }
    }

    if (status === 'On Leave') {
      return {
        color: '#a36b19',
        backgroundColor: '#fff6e5',
        borderColor: '#f3dfb8',
      }
    }

    return {
      color: '#69766f',
      backgroundColor: '#f1f4f2',
      borderColor: '#dfe6e1',
    }
  }

  const getRoleStyles = (role) => {
    if (role === 'Manager' || role === 'Admin') {
      return {
        color: '#665798',
        backgroundColor: '#f3f0fb',
        borderColor: '#e2dcf3',
      }
    }

    if (role === 'Team Lead') {
      return {
        color: '#31738a',
        backgroundColor: '#edf7fa',
        borderColor: '#d4ebf1',
      }
    }

    return {
      color: '#5e6e67',
      backgroundColor: '#f4f6f5',
      borderColor: '#e2e8e4',
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100%',
        background:
          'radial-gradient(circle at top, rgba(84, 180, 122, 0.08), transparent 32%), #f5f7f4',
        p: 0,
      }}
    >
      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      {/* PAGE HEADER */}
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
              <GroupsOutlinedIcon sx={{ fontSize: 25 }} />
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
                Employee Details
              </Typography>

              <Typography
                sx={{
                  color: '#7f8e89',
                  fontSize: 12.5,
                  mt: 0.5,
                  lineHeight: 1.5,
                }}
              >
                Manage employees, departments, roles,
                reporting managers and employment information.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddEmployee}
            sx={{
              minHeight: 40,
              px: 2,
              borderRadius: 2,
              backgroundColor: '#2f7e5d',
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 700,
              boxShadow:
                '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow:
                  '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Add Employee
          </Button>
        </Box>
      </Card>

      {/* SUMMARY CARDS */}
      <Grid
        container
        spacing={1.75}
        sx={{ mb: 2.5 }}
      >
        {/* TOTAL */}
        <Grid item xs={12} sm={4}>
          <Card
            sx={{
              height: '100%',
              p: 2,
              borderRadius: 3,
              border: '1px solid #e3ebe6',
              boxShadow:
                '0 10px 24px rgba(27, 52, 39, 0.05)',
              transition: 'all 0.2s ease',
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
            >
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
                  Total Employees
                </Typography>

                <Typography
                  sx={{
                    color: '#1f2f2a',
                    fontSize: 28,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    mt: 0.7,
                  }}
                >
                  {employees.length}
                </Typography>

                <Typography
                  sx={{
                    color: '#8ea09a',
                    fontSize: 10,
                    mt: 0.5,
                  }}
                >
                  Registered employees
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf5f1',
                  color: '#2f7e5d',
                }}
              >
                <GroupsOutlinedIcon sx={{ fontSize: 22 }} />
              </Box>
            </Stack>
          </Card>
        </Grid>

        {/* ACTIVE */}
        <Grid item xs={12} sm={4}>
          <Card
            sx={{
              height: '100%',
              p: 2,
              borderRadius: 3,
              border: '1px solid #e3ebe6',
              boxShadow:
                '0 10px 24px rgba(27, 52, 39, 0.05)',
              transition: 'all 0.2s ease',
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
            >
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
                  Active Employees
                </Typography>

                <Typography
                  sx={{
                    color: '#2a8b5c',
                    fontSize: 28,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    mt: 0.7,
                  }}
                >
                  {activeEmployees}
                </Typography>

                <Typography
                  sx={{
                    color: '#8ea09a',
                    fontSize: 10,
                    mt: 0.5,
                  }}
                >
                  Currently working
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#eaf7f0',
                  color: '#31845b',
                }}
              >
                <CheckCircleOutlineRoundedIcon
                  sx={{ fontSize: 22 }}
                />
              </Box>
            </Stack>
          </Card>
        </Grid>
      </Grid>

      {/* EMPLOYEE LIST */}
      <Card
        sx={{
          border: '1px solid #e2e9e5',
          borderRadius: 3,
          boxShadow:
            '0 8px 30px rgba(42, 67, 56, 0.045)',
          overflow: 'hidden',
          backgroundColor: '#ffffff',
        }}
      >
        {/* LIST HEADER */}
        <Box
          sx={{
            px: {
              xs: 2,
              sm: 2.5,
            },
            pt: 2.2,
            pb: 1.8,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 1.7,
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            <Box>
              <Typography
                sx={{
                  color: '#1f2f2a',
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                Employee Directory
              </Typography>

              <Typography
                sx={{
                  color: '#99a59f',
                  fontSize: 10.5,
                  mt: 0.3,
                }}
              >
                {filteredEmployees.length} employee
                {filteredEmployees.length !== 1 ? 's' : ''} displayed
              </Typography>
            </Box>

            <Chip
              label="Live"
              size="small"
              sx={{
                backgroundColor: '#edf7f1',
                border: '1px solid #dfeee4',
                color: '#2d7a5f',
                fontWeight: 700,
                height: 28,
              }}
            />
          </Box>

          {/* FILTERS */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.2,
              flexWrap: 'wrap',
            }}
          >
            <TextField
              size="small"
              placeholder="Search by name, ID, email or designation..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              sx={{
                flex: 1,
                minWidth: {
                  xs: '100%',
                  sm: 260,
                },
                '& .MuiOutlinedInput-root': {
                  minHeight: 40,
                  borderRadius: 2,
                  backgroundColor: '#ffffff',
                  fontSize: 11.5,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    boxShadow: '0 8px 16px rgba(38, 54, 48, 0.05)',
                  },
                  '&.Mui-focused': {
                    boxShadow: '0 0 0 4px rgba(47, 126, 93, 0.08)',
                  },
                  '& fieldset': {
                    borderColor: '#e1e8e4',
                  },
                  '&:hover fieldset': {
                    borderColor: '#c6d4cc',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#6aa68a',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{
                        color: '#93a29a',
                        fontSize: 19,
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl
              size="small"
              sx={{
                minWidth: {
                  xs: '100%',
                  sm: 180,
                },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#ffffff',
                  borderRadius: 2,
                },
              }}
            >
              <InputLabel
                sx={{
                  fontSize: 12,
                }}
              >
                Department
              </InputLabel>

              <Select
                value={departmentFilter}
                label="Department"
                onChange={(event) =>
                  setDepartmentFilter(event.target.value)
                }
                sx={{
                  minHeight: 40,
                  borderRadius: 2,
                  backgroundColor: '#ffffff',
                  fontSize: 11.5,
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#e1e8e4',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#c6d4cc',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#6aa68a',
                  },
                }}
              >
                <MenuItem value="">
                  All Departments
                </MenuItem>

                {departments.map((department) => (
                  <MenuItem
                    key={department}
                    value={department}
                  >
                    {department}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl
              size="small"
              sx={{
                minWidth: {
                  xs: '100%',
                  sm: 145,
                },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#ffffff',
                  borderRadius: 2,
                },
              }}
            >
              <InputLabel
                sx={{
                  fontSize: 12,
                }}
              >
                Status
              </InputLabel>

              <Select
                value={statusFilter}
                label="Status"
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
                sx={{
                  minHeight: 40,
                  borderRadius: 2,
                  backgroundColor: '#ffffff',
                  fontSize: 11.5,
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#e1e8e4',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#c6d4cc',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#6aa68a',
                  },
                }}
              >
                <MenuItem value="">
                  All Status
                </MenuItem>

                <MenuItem value="Active">
                  Active
                </MenuItem>

                <MenuItem value="On Leave">
                  On Leave
                </MenuItem>

                <MenuItem value="Inactive">
                  Inactive
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        <Divider sx={{ borderColor: '#edf1ee' }} />

        {/* TABLE */}
        <TableContainer
          sx={{
            overflowX: 'auto',
            '&::-webkit-scrollbar': {
              height: 7,
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#f5f7f6',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#cbd5cf',
              borderRadius: 10,
            },
          }}
        >
          <Table sx={{ minWidth: 1150 }}>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#f8faf9',
                }}
              >
                {[
                  'Employee',
                  'Department',
                  'Role',
                  'Manager / Lead',
                  'Joining Date',
                  'Status',
                  'Actions',
                ].map((heading, index) => (
                  <TableCell
                    key={heading}
                    align={index === 7 ? 'right' : 'left'}
                    sx={{
                      py: 1.5,
                      px: 1.8,
                      borderBottom:
                        '1px solid #e6ece8',
                      color: '#718079',
                      fontSize: 9.5,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.45px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {pageEmployees.map((employee) => {
                const statusStyles =
                  getStatusStyles(
                    employee.employmentStatus
                  )

                const roleStyles =
                  getRoleStyles(employee.role)

                return (
                  <TableRow
                    hover
                    key={employee.id}
                    sx={{
                      transition: 'background-color 0.15s ease',
                      '&:hover': {
                        backgroundColor: '#fbfdfc !important',
                      },
                      '&:last-child td': {
                        borderBottom: 0,
                      },
                    }}
                  >
                    {/* EMPLOYEE */}
                    <TableCell
                      sx={{
                        px: 1.8,
                        py: 1.6,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1.2}
                        alignItems="center"
                      >
                        <Avatar
                          sx={{
                            width: 38,
                            height: 38,
                            fontSize: 11,
                            fontWeight: 700,
                            color: '#39765b',
                            backgroundColor:
                              getAvatarBackground(
                                employee.name
                              ),
                            border:
                              '2px solid #ffffff',
                            boxShadow:
                              '0 2px 7px rgba(42, 67, 56, 0.08)',
                          }}
                        >
                          {getInitials(employee.name)}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              color: '#34483f',
                              fontSize: 11.5,
                              fontWeight: 700,
                              lineHeight: 1.4,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {employee.name}
                          </Typography>

                          <Typography
                            sx={{
                              color: '#9aa7a1',
                              fontSize: 9.5,
                              mt: 0.2,
                            }}
                          >
                            {employee.employeeId}
                          </Typography>

                          <Typography
                            sx={{
                              color: '#a1ada7',
                              fontSize: 9.5,
                              maxWidth: 170,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {employee.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    {/* DEPARTMENT */}
                    <TableCell
                      sx={{
                        px: 1.8,
                        py: 1.6,
                      }}
                    >
                      <Chip
                        icon={
                          <BusinessOutlinedIcon
                            sx={{
                              fontSize: 14,
                              color: '#648477 !important',
                            }}
                          />
                        }
                        label={employee.department}
                        size="small"
                        variant="outlined"
                        sx={{
                          height: 26,
                          borderRadius: 1.5,
                          color: '#566b61',
                          backgroundColor: '#f8faf9',
                          borderColor: '#dfe7e2',
                          fontSize: 9.5,
                          fontWeight: 600,
                          '& .MuiChip-label': {
                            px: 0.8,
                          },
                        }}
                      />
                    </TableCell>

                    {/* ROLE */}
                    <TableCell
                      sx={{
                        px: 1.8,
                        py: 1.6,
                      }}
                    >
                      <Chip
                        label={employee.role}
                        size="small"
                        variant="outlined"
                        sx={{
                          height: 25,
                          borderRadius: 1.5,
                          fontSize: 9,
                          fontWeight: 650,
                          color: roleStyles.color,
                          backgroundColor:
                            roleStyles.backgroundColor,
                          borderColor:
                            roleStyles.borderColor,
                        }}
                      />
                    </TableCell>

                    {/* MANAGER */}
                    <TableCell
                      sx={{
                        px: 1.8,
                        py: 1.6,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.8}
                        alignItems="center"
                      >
                        <SupervisorAccountOutlinedIcon
                          sx={{
                            color: '#81938a',
                            fontSize: 17,
                          }}
                        />

                        <Typography
                          sx={{
                            color: '#56685f',
                            fontSize: 10.5,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {employee.manager || '-'}
                        </Typography>
                      </Stack>
                    </TableCell>

                    {/* JOINING DATE */}
                    <TableCell
                      sx={{
                        px: 1.8,
                        py: 1.6,
                      }}
                    >
                      <Typography
                        sx={{
                          color: '#64746c',
                          fontSize: 10.5,
                          fontWeight: 500,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {employee.joiningDate}
                      </Typography>
                    </TableCell>

                    {/* STATUS */}
                    <TableCell
                      sx={{
                        px: 1.8,
                        py: 1.6,
                      }}
                    >
                      <Chip
                        label={employee.employmentStatus}
                        size="small"
                        variant="outlined"
                        sx={{
                          height: 25,
                          borderRadius: 1.5,
                          fontSize: 9,
                          fontWeight: 650,
                          color: statusStyles.color,
                          backgroundColor:
                            statusStyles.backgroundColor,
                          borderColor:
                            statusStyles.borderColor,
                        }}
                      />
                    </TableCell>

                    {/* ACTIONS */}
                    <TableCell
                      align="right"
                      sx={{
                        px: 1.5,
                        py: 1.6,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.6}
                        justifyContent="flex-end"
                      >
                        {/* VIEW PROFILE */}
                        <IconButton
                          size="small"
                          title="View Employee Profile"
                          onClick={() =>
                            handleViewProfile(employee)
                          }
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
                              transform: 'translateY(-1px)',
                            },
                          }}
                        >
                          <VisibilityOutlinedIcon
                            sx={{ fontSize: 16 }}
                          />
                        </IconButton>

                        {/* EDIT */}
                        <IconButton
                          size="small"
                          title="Edit Employee"
                          onClick={() =>
                            handleEditEmployee(employee)
                          }
                          sx={{
                            width: 31,
                            height: 31,
                            borderRadius: '8px',
                            backgroundColor: '#f5f3ff',
                            border: '1px solid #e7e2fa',
                            color: '#6253bd',
                            '&:hover': {
                              backgroundColor: '#eeebff',
                              borderColor: '#dcd5f5',
                              transform: 'translateY(-1px)',
                            },
                          }}
                        >
                          <EditOutlinedIcon
                            sx={{ fontSize: 16 }}
                          />
                        </IconButton>

                        {employee.isActive ? (
                          <IconButton
                            size="small"
                            title="Deactivate Employee"
                            aria-label={`Deactivate ${employee.name}`}
                            onClick={() => handleOpenDeactivate(employee)}
                            sx={{
                              width: 31,
                              height: 31,
                              borderRadius: '8px',
                              backgroundColor: '#fff7e8',
                              border: '1px solid #f3e2bd',
                              color: '#a86c12',
                              '&:hover': {
                                backgroundColor: '#fff0d1',
                                borderColor: '#ead3a4',
                                transform: 'translateY(-1px)',
                              },
                            }}
                          >
                            <PersonOffOutlinedIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        ) : (
                          <IconButton
                            size="small"
                            title="Reactivate Employee"
                            aria-label={`Reactivate ${employee.name}`}
                            disabled={saving}
                            onClick={() => handleActivateEmployee(employee)}
                            sx={{
                              width: 31,
                              height: 31,
                              borderRadius: '8px',
                              backgroundColor: '#edf7f1',
                              border: '1px solid #dfeee4',
                              color: '#2d7a5f',
                              '&:hover': {
                                backgroundColor: '#e5f3eb',
                                borderColor: '#cce2d7',
                                transform: 'translateY(-1px)',
                              },
                            }}
                          >
                            <CheckCircleOutlineRoundedIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        )}
                        <IconButton
                          size="small"
                          title={
                            employee.isActive
                              ? 'Deactivate the employee before deleting'
                              : 'Permanently Delete Employee'
                          }
                          aria-label={`Permanently delete ${employee.name}`}
                          disabled={employee.isActive}
                          onClick={() => handleOpenPermanentDelete(employee)}
                          sx={{
                            width: 31,
                            height: 31,
                            borderRadius: '8px',
                            backgroundColor: employee.isActive ? '#f5f5f5' : '#fff1f0',
                            border: '1px solid #f7d9d4',
                            color: employee.isActive ? '#a9afac' : '#c75d54',
                            '&:hover': {
                              backgroundColor: '#ffeae8',
                              borderColor: '#f2c8c3',
                              transform: 'translateY(-1px)',
                            },
                          }}
                        >
                          <DeleteIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )
              })}

              {/* EMPTY STATE */}
              {!filteredEmployees.length && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    sx={{
                      borderBottom: 0,
                    }}
                  >
                    <Box
                      sx={{
                        py: 7,
                        textAlign: 'center',
                      }}
                    >
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          mx: 'auto',
                          mb: 1.5,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#f1f5f3',
                          color: '#91a098',
                        }}
                      >
                        <PersonAddAlt1OutlinedIcon
                          sx={{ fontSize: 26 }}
                        />
                      </Box>

                      <Typography
                        sx={{
                          color: '#52645b',
                          fontSize: 13,
                          fontWeight: 650,
                        }}
                      >
                        {loadingEmployees ? 'Loading employees…' : 'No employees found'}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#9aa69f',
                          fontSize: 10.5,
                          mt: 0.5,
                        }}
                      >
                        Try changing your search or filter
                        criteria.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {filteredEmployees.length > 5 && employeePagination}
      </Card>

      {/* ADD / EDIT EMPLOYEE DIALOG */}
      <AddEmployeeModel
        openForm={openForm}
        setOpenForm={setOpenForm}
        editingEmployee={editingEmployee}
        formData={formData}
        handleInputChange={handleInputChange}
        handleSaveEmployee={handleSaveEmployee}
        saving={saving}
        errorMessage={errorMessage}
        departments={departments}
        designations={designations}
        roles={roles}
        managers={managers}
      />

      {/* EMPLOYEE PROFILE */}
      <EmployeeProfileModel
        openProfile={openProfile}
        setOpenProfile={setOpenProfile}
        selectedEmployee={selectedEmployee}
      />

      {/* DEACTIVATE MODEL */}
      <DeleteConfirmationModal
        open={openDeactivate}
        onClose={() => {
          setOpenDeactivate(false)
          setEmployeeToDeactivate(null)
        }}
        onConfirm={handleDeactivateEmployee}
        title="Deactivate Employee"
        confirmLabel="Deactivate"
        loadingLabel="Deactivating..."
        description="The employee will no longer be able to sign in. Their account can be reactivated by an administrator."
        itemName={employeeToDeactivate?.name}
        loading={deactivateLoading}
      />

      <DeleteConfirmationModal
        open={openPermanentDelete}
        onClose={() => {
          setOpenPermanentDelete(false)
          setEmployeeToPermanentlyDelete(null)
        }}
        onConfirm={handlePermanentlyDeleteEmployee}
        title="Permanently Delete Employee"
        confirmLabel="Permanently Delete"
        description="This permanently removes the employee account and their attendance, corrections, leave requests, and leave balances. This cannot be undone. Deactivate the employee first."
        itemName={employeeToPermanentlyDelete?.name}
        loading={permanentDeleteLoading}
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={4500}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={() => setToast((current) => ({ ...current, open: false }))}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((current) => ({ ...current, open: false }))}
          sx={{
            minWidth: 300,
            borderRadius: 2,
            boxShadow: '0 10px 28px rgba(26, 48, 38, 0.2)',
            '& .MuiAlert-message': { fontWeight: 600 },
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default EmployeeDetails
