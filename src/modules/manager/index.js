import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'

export const managerNavigation = {
  label: 'Manager',
  description: 'Team leadership',
  sections: [
    { label: 'Team workspace', items: [['Dashboard', DashboardOutlinedIcon, '/dashboard'], ['My team', GroupsOutlinedIcon, '/my-team'], ['Tasks', AssignmentOutlinedIcon, '/tasks'], ['Projects', AccountTreeOutlinedIcon, '/projects']] },
    { label: 'Reviews', items: [['Team attendance', CalendarMonthOutlinedIcon, '/team-attendance'], ['Performance', AssessmentOutlinedIcon, '/performance'], ['Reports', AssessmentOutlinedIcon, '/reports']] },
    { label: 'Manage', items: [['Notifications', NotificationsNoneOutlinedIcon, '/notifications'], ['Profile', AccountCircleOutlinedIcon, '/profile']] },
  ],
}
