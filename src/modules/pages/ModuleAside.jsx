import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import AddTaskOutlinedIcon from '@mui/icons-material/AddTaskOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import GroupAddOutlinedIcon from '@mui/icons-material/GroupAddOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined'

const actionSets = {
  employees: [['Add employee', GroupAddOutlinedIcon], ['Import employee list', UploadFileOutlinedIcon], ['Review inactive profiles', CheckCircleOutlineIcon]],
  attendance: [['Correct attendance', AccessTimeOutlinedIcon], ['Approve corrections', CheckCircleOutlineIcon], ['Export attendance', UploadFileOutlinedIcon]],
  leave: [['Review leave requests', CheckCircleOutlineIcon], ['Open leave calendar', EventAvailableOutlinedIcon], ['Configure leave policy', AccessTimeOutlinedIcon]],
  recruitment: [['Create job opening', GroupAddOutlinedIcon], ['Schedule interview', EventAvailableOutlinedIcon], ['Review candidates', CheckCircleOutlineIcon]],
  tasks: [['Create task', AddTaskOutlinedIcon], ['View overdue work', AccessTimeOutlinedIcon], ['Review submissions', CheckCircleOutlineIcon]],
  projects: [['Create project', AddTaskOutlinedIcon], ['Review project health', CheckCircleOutlineIcon], ['Open releases', ArrowForwardIcon]],
  sales: [['Add lead', GroupAddOutlinedIcon], ['Schedule follow-up', AccessTimeOutlinedIcon], ['Review pipeline', ArrowForwardIcon]],
  marketing: [['Create campaign', AddTaskOutlinedIcon], ['Review approvals', CheckCircleOutlineIcon], ['Open content calendar', EventAvailableOutlinedIcon]],
  development: [['Create sprint task', AddTaskOutlinedIcon], ['Review pull requests', CheckCircleOutlineIcon], ['Log engineering time', AccessTimeOutlinedIcon]],
  qa: [['Run test suite', ArrowForwardIcon], ['Create bug', AddTaskOutlinedIcon], ['Prepare release report', UploadFileOutlinedIcon]],
  'my-tasks': [['Start next task', ArrowForwardIcon], ['Submit work', CheckCircleOutlineIcon], ['Add work log', AccessTimeOutlinedIcon]],
  'my-leave': [['Apply for leave', EventAvailableOutlinedIcon], ['View holiday calendar', EventAvailableOutlinedIcon], ['Review leave balance', CheckCircleOutlineIcon]],
}

const activityByModule = {
  employees: '6 new profiles were added this month.',
  attendance: '2 late arrivals need review today.',
  leave: '4 requests are waiting for approval.',
  tasks: '18 tasks are due this week.',
  projects: '4 projects are currently at risk.',
  recruitment: '3 candidates are ready for the offer stage.',
  sales: '8 follow-ups are due today.',
  marketing: '3 campaigns are waiting for approval.',
  development: '3 code reviews are waiting for an owner.',
  qa: '2 critical bugs are blocking release readiness.',
}

export function ModuleAside({ slug, role, onCreate }) {
  const actions = actionSets[slug] || [['Create item', AddTaskOutlinedIcon], ['Review activity', CheckCircleOutlineIcon], ['Export data', UploadFileOutlinedIcon]]
  const activity = activityByModule[slug] || 'Your latest activity will appear here as work moves forward.'
  return <Box className="module-aside"><Card className="aside-card aside-actions"><Typography className="aside-kicker">Quick actions</Typography><Typography variant="h6">Move work forward</Typography><List disablePadding>{actions.map(([label, Icon]) => <ListItem disableGutters key={label}><ListItemIcon><Icon /></ListItemIcon><ListItemText primary={label} /><ArrowForwardIcon className="aside-arrow" /></ListItem>)}</List><Button fullWidth variant="contained" onClick={onCreate}>Open primary action</Button></Card><Card className="aside-card"><Stack direction="row" justifyContent="space-between" alignItems="center"><Typography className="aside-kicker">Live signal</Typography><Chip size="small" label="Updated now" color="success" variant="outlined" /></Stack><Typography className="aside-activity">{activity}</Typography><Divider /><Stack className="aside-progress" spacing={1}><Box><Stack direction="row" justifyContent="space-between"><Typography>Module health</Typography><strong>82%</strong></Stack><Box className="aside-progress-track"><i /></Box></Box><Box><Stack direction="row" justifyContent="space-between"><Typography>Role access</Typography><strong className="access-label">Allowed</strong></Stack></Box></Stack></Card><Card className="aside-card aside-permission"><LockOutlinedIcon /><Typography variant="subtitle1">{role} access</Typography><Typography>Actions in this panel follow the selected role permissions. Sensitive company data stays protected.</Typography><Button size="small">View permissions</Button></Card></Box>
}
