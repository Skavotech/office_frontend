
import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import './App.css'

import { createTheme, ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Drawer from '@mui/material/Drawer'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

import AddIcon from '@mui/icons-material/Add'

import {
  Brand,
  Navigation,
  Sidebar,
  Header,
} from './UILibrary'

import { ModulePage } from './modules/pages/ModulePage'
import { ModuleAside } from './modules/pages/ModuleAside'

import { adminNavigation } from './modules/admin'
import { hrNavigation } from './modules/hr'
import { employeeNavigation } from './modules/employee'

import { departmentModules } from './modules/departments'

import Auth from './Pages/Auth'
import ChangePassword from './Pages/Auth/ChangePassword'
import { logoutUser } from './redux/slices/authSlice'
import { API_URL } from './config/api'


// ===============================
// THEME
// ===============================

const theme = createTheme({
  palette: {
    primary: {
      main: '#2f7e5d',
    },
    secondary: {
      main: '#e77464',
    },
    background: {
      default: '#f5f7f4',
    },
  },

  typography: {
    fontFamily: 'DM Sans, sans-serif',

    h1: {
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 700,
    },

    h2: {
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 700,
    },

    h3: {
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 700,
    },

    h4: {
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 700,
    },

    h5: {
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 700,
    },

    h6: {
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 700,
    },

    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 9,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          border: '1px solid #e5ebe6',
        },
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
  },
})


// ===============================
// NAVIGATION CONFIGURATION
// ===============================

const configuredNavigations = {
  admin: adminNavigation,
  hr: hrNavigation,
  employee: employeeNavigation,
}


// ===============================
// GLOBAL ROUTE REGISTRY
// ===============================
//
// Collect routes from all role navigations
// and department modules.
//
// Expected item structure:
//
// [label, Icon, path, Component]
//
// ===============================

const allNavigationItems = Object.entries(configuredNavigations)
  .flatMap(([allowedRole, navigation]) =>
    navigation?.sections?.flatMap(
      (section) => (section.items || []).map((item) => ({
        item,
        allowedRoles: [allowedRole],
      }))
    ) || []
  )

const allDepartmentItems = Object.entries(departmentModules)
  .flatMap(([allowedDepartment, department]) =>
    (department.items || []).map((item) => ({
      item,
      allowedRoles: ['employee'],
      allowedDepartments: [allowedDepartment],
    }))
  )

const routeRegistry = [
  ...allNavigationItems,
  ...allDepartmentItems,
].map((entry) => {
  const [label, Icon, path, Component] = entry.item

  return {
    label,
    Icon,
    path,
    Component,
    allowedRoles: entry.allowedRoles,
    allowedDepartments: entry.allowedDepartments || [],
  }
})


// ===============================
// DASHBOARD PATH
// ===============================
//
// Admin = one admin dashboard
// HR = one HR dashboard
// Employee = one common employee dashboard
//
// Department only controls navigation,
// NOT the employee dashboard.
//
// ===============================

const getDashboardPath = (user) => {
  if (!user) {
    return '/login'
  }

  if (user.role === 'admin') {
    return '/overview'
  }

  if (user.role === 'hr') {
    return '/hr/dashboard'
  }

  if (user.role === 'employee') {
    return '/dashboard-employee'
  }

  return '/login'
}


// ===============================
// GET LOGGED-IN USER
// ===============================

const getStoredUser = () => {
  const storedUser =
    localStorage.getItem('officeflow_user')

  if (!storedUser) {
    return null
  }

  try {
    return JSON.parse(storedUser)
  } catch {
    return null
  }
}


// ===============================
// APP COMPONENT
// ===============================

function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)


  // ===============================
  // LOGGED-IN USER
  // ===============================

  const user = getStoredUser()

  const role = user?.role || null

  const department =
    user?.role === 'employee'
      ? user?.department
      : null

  const dashboardPath =
    getDashboardPath(user)


  // ===============================
  // HANDLERS
  // ===============================

  const closeDrawer = () => {
    setDrawerOpen(false)
  }

  const openDialog = () => {
    setDialogOpen(true)
  }

  // ===============================
  // AUTH ROUTES
  // ===============================

  if (
    pathname === '/auth' ||
    pathname === '/login'
  ) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Auth />
      </ThemeProvider>
    )
  }


  // ===============================
  // PROTECT APP
  // ===============================

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    )
  }

  if (pathname === '/change-password') {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ChangePassword
          open
          onClose={() => navigate(dashboardPath, { replace: true })}
          onChangePassword={async (passwordData) => {
            const token = localStorage.getItem('officeflow_token')
            const response = await fetch(
              `${API_URL}/auth/change-password`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(passwordData),
              }
            )
            const data = await response.json()

            if (!response.ok) {
              throw new Error(data.message || 'Unable to change password')
            }
          }}
        />
      </ThemeProvider>
    )
  }


  // ===============================
  // COMMON / OLD DASHBOARD
  // ===============================
  //
  // There is no common dashboard.
  //
  // Both "/" and old "/dashboard"
  // redirect to the correct dashboard.
  //
  // ===============================

  if (
    pathname === '/' ||
    pathname === '/dashboard'
  ) {
    return (
      <Navigate
        to={dashboardPath}
        replace
      />
    )
  }


  // ===============================
  // ROUTE RESOLUTION
  // ===============================

  const pathIsRegistered = routeRegistry.some(
    (route) => route.path === pathname
  )
  const matchingRoute = routeRegistry.find(
    (route) => route.path === pathname &&
      route.allowedRoles.includes(role) &&
      (!route.allowedDepartments.length ||
        route.allowedDepartments.includes(department))
  )

  if (pathIsRegistered && !matchingRoute) {
    return <Navigate to={dashboardPath} replace />
  }

  const ConfiguredComponent =
    matchingRoute?.Component


  const isModulePage =
    pathname !== '/' &&
    pathname !== '/dashboard'

  const moduleSlug =
    pathname
      .split('/')
      .filter(Boolean)
      .pop() || 'dashboard'


  // ===============================
  // MAIN APP
  // ===============================

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box className="app-shell">

        {/* =================================
            DESKTOP SIDEBAR
            ================================= */}

        <Sidebar
          role={role}
          department={department}
          onNavigate={closeDrawer}
        />


        {/* =================================
            MOBILE DRAWER
            ================================= */}

        <Drawer
          open={drawerOpen}
          onClose={closeDrawer}
          className="mobile-drawer"
        >
          <Box
            sx={{
              width: 270,
              p: 2,
            }}
          >

            <Brand />

            <Navigation
              role={role}
              department={department}
              onNavigate={closeDrawer}
            />

          </Box>
        </Drawer>


        {/* =================================
            MAIN CONTENT
            ================================= */}

        <Box
          component="main"
          className="main-content"
        >

          {/* =================================
              HEADER

              KEEPING YOUR PREVIOUS HEADER
              FOR DESKTOP + MOBILE
              ================================= */}

          <Header
            user={user}
            onLogout={async () => {
              await dispatch(logoutUser())
              navigate('/login', { replace: true })
            }}
            onMenu={() =>
              setDrawerOpen(true)
            }
            onDialog={openDialog}
            onToast={() =>
              setToastOpen(true)
            }
          />


          <Box className="page-content">

            {/* =================================
                CONFIGURED PAGE
                ================================= */}

            {ConfiguredComponent ? (

              <ConfiguredComponent
                onBack={() =>
                  navigate(dashboardPath)
                }
              />

            ) : isModulePage ? (

              /* =================================
                 MODULE PAGE
                 ================================= */

              moduleSlug === 'my-attendance' ? (

                <ModulePage
                  pathname={pathname}
                  role={role}
                  onBack={() =>
                    navigate(dashboardPath)
                  }
                  onCreate={openDialog}
                />

              ) : (

                <Box className="module-layout">

                  <Box className="module-main">

                    <ModulePage
                      pathname={pathname}
                      role={role}
                      onBack={() =>
                        navigate(dashboardPath)
                      }
                      onCreate={openDialog}
                    />

                  </Box>

                  <ModuleAside
                    slug={moduleSlug}
                    role={role}
                    onCreate={openDialog}
                  />

                </Box>

              )

            ) : (

              /* =================================
                 UNKNOWN ROUTE
                 ================================= */

              <Navigate
                to={dashboardPath}
                replace
              />

            )}

          </Box>

        </Box>

      </Box>


      {/* =================================
          ADD EMPLOYEE DIALOG
          ================================= */}

      <Dialog
        open={dialogOpen}
        onClose={() =>
          setDialogOpen(false)
        }
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>
          Add employee
        </DialogTitle>

        <DialogContent>

          <Stack
            spacing={2}
            sx={{ pt: 1 }}
          >

            <TextField
              label="Full name"
              fullWidth
              autoFocus
            />

            <TextField
              label="Work email"
              type="email"
              fullWidth
            />

            <FormControl fullWidth>

              <InputLabel>
                Department
              </InputLabel>

              <Select
                label="Department"
                defaultValue="engineering"
              >

                <MenuItem value="engineering">
                  Engineering
                </MenuItem>

                <MenuItem value="design">
                  Design
                </MenuItem>

                <MenuItem value="people">
                  People operations
                </MenuItem>

              </Select>

            </FormControl>

          </Stack>

        </DialogContent>

        <DialogActions>

          <Button
            onClick={() =>
              setDialogOpen(false)
            }
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => {
              setDialogOpen(false)
              setToastOpen(true)
            }}
          >
            Save employee
          </Button>

        </DialogActions>

      </Dialog>


      {/* =================================
          TOAST
          ================================= */}

      <Snackbar
        open={toastOpen}
        autoHideDuration={3500}
        onClose={() =>
          setToastOpen(false)
        }
        message="Action completed successfully"
      />

    </ThemeProvider>
  )
}

export default App
