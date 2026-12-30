import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import { PanelHeading } from '../layout/PanelHeading'
import { activity } from './data'

export function MetricCards() {
  const metrics = [{ label: 'Team members', value: '128', note: '+8.2% from last month', icon: <PeopleAltOutlinedIcon />, className: 'metric-green' }, { label: 'Present today', value: '94/128', note: '73.4% attendance rate', icon: <CheckCircleOutlineIcon />, className: 'metric-blue' }, { label: 'On leave', value: '06', note: '2 requests need review', icon: <CalendarMonthOutlinedIcon />, className: 'metric-yellow' }, { label: 'Open positions', value: '09', note: '3 new this week', icon: <AssessmentOutlinedIcon />, className: 'metric-coral' }]
  return <Box className="metrics-grid">{metrics.map((metric) => <Card className={`metric-card ${metric.className}`} key={metric.label}><Box className="metric-top"><Typography>{metric.label}</Typography><Box className="metric-icon">{metric.icon}</Box></Box><Typography className="metric-value">{metric.value}</Typography><Typography className="metric-note"><b>{metric.note.split(' ')[0]}</b> {metric.note.split(' ').slice(1).join(' ')}</Typography><LinearProgress variant="determinate" value={metric.label === 'Present today' ? 73 : metric.label === 'Team members' ? 82 : 42} /></Card>)}</Box>
}

export function AttendanceTable() {
  return <Card className="panel"><PanelHeading title="Today's attendance" subtitle="Live overview of your team's day" action="View all" /><Box className="attendance-summary"><Typography>73.4%</Typography><span>of the team is in</span><LinearProgress variant="determinate" value={73} /><small>Updated just now</small></Box><TableContainer><Table size="small"><TableHead><TableRow><TableCell>Employee</TableCell><TableCell>Status</TableCell><TableCell>Check-in</TableCell><TableCell /></TableRow></TableHead><TableBody>{activity.map((person) => <TableRow key={person.name}><TableCell><Stack direction="row" alignItems="center" spacing={1}><Avatar sx={{ bgcolor: person.color, color: '#49605a', width: 32, height: 32, fontSize: 10 }}>{person.initials}</Avatar><Box><Typography className="employee-name">{person.name}</Typography><Typography className="employee-detail">{person.detail}</Typography></Box></Stack></TableCell><TableCell><Chip size="small" label={person.status} color={person.status === 'Late' ? 'warning' : person.status === 'Remote' ? 'info' : 'success'} /></TableCell><TableCell>{person.time}</TableCell><TableCell><IconButton size="small" aria-label={`More options for ${person.name}`}><MoreHorizIcon /></IconButton></TableCell></TableRow>)}</TableBody></Table></TableContainer></Card>
}

export function TasksCard() { return <Card className="panel tasks-panel"><PanelHeading title="Tasks for you" subtitle="Keep your workplace moving" /><Stack className="task-list">{['Review leave requests', 'Share monthly payroll report', 'Update emergency contacts'].map((task, index) => <Box className="task-row" key={task}><Checkbox defaultChecked={index === 2} /><Box><Typography>{task}</Typography><small>{index === 0 ? 'People operations · Today' : index === 1 ? 'Finance team · Tomorrow' : 'All employees · Sep 16'}</small></Box></Box>)}</Stack><Button size="small">View task list →</Button></Card> }
