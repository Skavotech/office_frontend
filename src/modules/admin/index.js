import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import AdminDashboard from '../../Pages/Admin/Dashboard'
import EmployeeDetails from '../../Pages/Admin/EmployeeDetails'
import Attendance from '../../Pages/Attendance'
import LeaveManagement from '../../Pages/LeaveManagement/LeaveManagement'
import RecruitmentOnboarding from '../../Pages/RecruitmentOnboarding/RecruitmentOnboarding'
export const adminNavigation = {
  label: 'Admin',
  description: 'Full company control',
  sections: [
    { items: [
        ['Overview', DashboardOutlinedIcon, '/overview', AdminDashboard],
        ['Employee List', AssignmentOutlinedIcon, '/employee-list', EmployeeDetails],
        ['Attendance', CalendarMonthOutlinedIcon,"/attendance",Attendance],
        ['Leave', EventAvailableOutlinedIcon,"/leave",LeaveManagement],
        ['Recruitment & Onboarding', GroupsOutlinedIcon,"/recruitment-onboarding",RecruitmentOnboarding],
    ] },
  ],
}
