import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import { NavLink } from 'react-router-dom'
import { adminNavigation } from '../../modules/admin'
import { employeeNavigation } from '../../modules/employee'
import { hrNavigation } from '../../modules/hr'
//import { departmentModules } from '../../modules/departments'


/* =========================================================
   TOP LEVEL ROLES
   ========================================================= */

const roleNavigation = {
  admin: adminNavigation,
  hr: hrNavigation,
  employee: employeeNavigation,
}


/* =========================================================
   NAVIGATION
   ========================================================= */

export function Navigation({
  role = 'admin',
  department = 'developer',
  onNavigate,
}) {

  /*
   * Only admin, hr and employee are actual roles.
   *
   * Department is used only when role === employee.
   */
  const navigation =
    roleNavigation[role] || adminNavigation

  /*
   * Create a copy so the original navigation configuration
   * is never modified.
   */
  const sections = [...navigation.sections]

  return (
    <List
      className="primary-nav"
      disablePadding
    >
      {sections.map((section) => (
        <Box key={section.label}>

          <Typography
            className={`nav-label ${
              section.label !== 'Workspace' &&
              section.label !== 'People' &&
              section.label !== 'My workspace'
                ? 'nav-label-spaced'
                : ''
            }`}
          >
            {section.label}
          </Typography>


          {section.items.map(
            ([label, Icon, path]) => (
              <NavLink
                key={label}
                to={path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `nav-link ${
                    isActive ? 'active' : ''
                  }`
                }
              >
                <ListItemButton className="nav-item">

                  <ListItemIcon className="nav-icon">
                    <Icon />
                  </ListItemIcon>

                  <ListItemText
                    primary={label}
                  />

                  {label === 'Leave requests' && (
                    <Chip
                      size="small"
                      label={4}
                      className="nav-count"
                    />
                  )}

                </ListItemButton>
              </NavLink>
            )
          )}

        </Box>
      ))}
    </List>
  )
}


/* =========================================================
   BRAND
   ========================================================= */

export function Brand() {
  return (
    <Box className="brand">
      <span className="brand-mark">
        O
      </span>

      <span>
        office
        <span className="brand-accent">
          flow
        </span>
      </span>
    </Box>
  )
}


/* =========================================================
   SIDEBAR
   ========================================================= */

export function Sidebar({
  role = 'admin',
  department = 'developer',
  onRoleChange,
  onNavigate,
}) {
  return (
    <Box
      component="aside"
      className="sidebar"
    >

      <Brand />


      {/* Workspace switcher - unchanged */}

      <Button
        className="workspace-switcher"
        variant="outlined"
      >
        <Avatar
          sx={{
            bgcolor: '#e0a25d',
            width: 29,
            height: 29,
            fontSize: 14,
          }}
        >
          S
        </Avatar>

        <span className="workspace-copy">
          <strong>
            Skavop Tech
          </strong>

          <small>
            Workspace
          </small>
        </span>

        <KeyboardArrowDownIcon />
      </Button>

      {/* Navigation */}

      <Navigation
        role={role}
        department={department}
        onNavigate={onNavigate}
      />
    </Box>
  )
}
