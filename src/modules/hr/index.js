import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined'
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import HRDashboard from '../../Pages/HRDasboard'
import Attendance from '../../Pages/Attendance'
import LeaveManagement from '../../Pages/LeaveManagement/LeaveManagement'
import RecruitmentOnboarding from '../../Pages/RecruitmentOnboarding/RecruitmentOnboarding'
export const hrNavigation = {
  label: 'HR',
  description: 'People management',
  sections: [
    { items: [['Dashboard', DashboardOutlinedIcon, '/hr/dashboard', HRDashboard], ['Recruitment & Onboarding', GroupsOutlinedIcon, '/recruitment-onboarding', RecruitmentOnboarding],['Attendance', EventAvailableOutlinedIcon, '/attendance', Attendance],['Leave', EventAvailableOutlinedIcon, '/leave',LeaveManagement]] },
  ],
}
