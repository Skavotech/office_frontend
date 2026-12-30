import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined'
import EmployeeDashboard from '../../Pages/Employee/EmployeeDashboard'
import MyAttendance from '../../Pages/Employee/MyAttendance'
import MyLeave from '../../Pages/Employee/MyLeave'
import Coworkers from '../../Pages/Employee/Coworkers'
import ChangePassword from '../../Pages/Auth/ChangePassword'

export const employeeNavigation = {
  label: 'Employee',
  description: 'Department work',
  sections: [
    { items: [['Dashboard', DashboardOutlinedIcon, '/dashboard-employee', EmployeeDashboard], ['My attendance', CalendarMonthOutlinedIcon, '/my-attendance', MyAttendance], ['My leave', EventAvailableOutlinedIcon, '/my-leave', MyLeave], ['Coworker directory', ContactsOutlinedIcon, '/coworkers', Coworkers], ['Change Password', EventAvailableOutlinedIcon, '/change-password', ChangePassword]] },
  ],
}
