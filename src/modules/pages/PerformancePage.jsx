import { useMemo, useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import LinearProgress from '@mui/material/LinearProgress'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import { PaginatedTableBody as TableBody } from '../../UILibrary/data-display/PaginatedTableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import CloseIcon from '@mui/icons-material/Close'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
import SearchIcon from '@mui/icons-material/Search'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined'
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined'
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined'

const employees = [
  { name: 'Aarav Thomas', role: 'Product Designer', department: 'Web Design', delivery: 92, attendance: 98, goals: 88, review: 'On track', color: '#f9ddd7' },
  { name: 'Sofia Martinez', role: 'Marketing Lead', department: 'Digital Marketing', delivery: 86, attendance: 96, goals: 91, review: 'On track', color: '#dcecf5' },
  { name: 'James Robinson', role: 'Senior Developer', department: 'Development', delivery: 94, attendance: 93, goals: 87, review: 'Review due', color: '#f7e8bd' },
  { name: 'Lena Nguyen', role: 'QA Engineer', department: 'Testing / QA', delivery: 81, attendance: 91, goals: 79, review: 'Needs support', color: '#d9eddd' },
  { name: 'Rahul Singh', role: 'Sales Executive', department: 'Sales', delivery: 89, attendance: 97, goals: 94, review: 'On track', color: '#e8e2fa' },
  { name: 'Maya Patel', role: 'Content Strategist', department: 'Digital Marketing', delivery: 78, attendance: 95, goals: 84, review: 'Review due', color: '#f6dfc4' },
  { name: 'Noah Williams', role: 'Frontend Developer', department: 'Development', delivery: 88, attendance: 99, goals: 90, review: 'On track', color: '#dce9dc' },
  { name: 'Priya Shah', role: 'Account Executive', department: 'Sales', delivery: 84, attendance: 94, goals: 86, review: 'On track', color: '#f4dfe8' },
]

const roleScope = { admin: 'All company employees', hr: 'All employees · People insights', manager: 'Your direct team', employee: 'Your performance', sales: 'Your sales team', marketing: 'Your marketing team', developer: 'Your engineering team', tester: 'Your QA team', designer: 'Your design team' }

function scoreColor(score) { return score >= 90 ? 'success' : score >= 80 ? 'info' : 'warning' }
function initials(name) { return name.split(' ').map((part) => part[0]).join('') }

function PersonalPerformance({ employee, onBack }) {
  const goals = [
    ['Deliver sprint commitments', 92, '12 of 13 tasks completed'],
    ['Improve review turnaround', 78, 'Average response: 4h 12m'],
    ['Complete quarterly learning goal', 64, '2 of 3 learning sessions'],
  ]
  return <Box className="personal-performance"><Stack className="module-breadcrumb" direction="row" alignItems="center" spacing={1}><Button startIcon={<ArrowBackIcon />} size="small" onClick={onBack}>Dashboard</Button><Typography>/</Typography><Typography color="text.secondary">My performance</Typography><Chip size="small" label="Private to you" icon={<RateReviewOutlinedIcon />} /></Stack><Box className="personal-heading"><Box><Typography className="eyebrow">My workspace · Quarterly review</Typography><Typography variant="h3" component="h1">My performance</Typography><Typography color="text.secondary">Track your progress, goals, and feedback in one place.</Typography></Box><Chip color="success" label="On track" icon={<CheckCircleOutlineIcon />} /></Box><Card className="personal-score-card"><Box className="score-ring"><strong>{Math.round((employee.delivery + employee.attendance + employee.goals) / 3)}%</strong><small>overall score</small></Box><Box className="score-copy"><Typography variant="h6">You&apos;re making strong progress, {employee.name.split(' ')[0]}</Typography><Typography color="text.secondary">Your delivery and attendance are ahead of the team expectations this quarter.</Typography><Stack direction="row" spacing={1} mt={2}><Chip size="small" label="Top 20% delivery" color="success" variant="outlined" /><Chip size="small" label="No overdue reviews" variant="outlined" /></Stack></Box><Button variant="outlined" startIcon={<RateReviewOutlinedIcon />}>Request feedback</Button></Card><Box className="personal-metrics"><Card><AssessmentOutlinedIcon /><small>Delivery</small><strong>{employee.delivery}%</strong><LinearProgress variant="determinate" value={employee.delivery} /></Card><Card><CheckCircleOutlineIcon /><small>Attendance</small><strong>{employee.attendance}%</strong><LinearProgress variant="determinate" value={employee.attendance} /></Card><Card><FlagOutlinedIcon /><small>Goals complete</small><strong>{employee.goals}%</strong><LinearProgress variant="determinate" value={employee.goals} /></Card><Card><EmojiEventsOutlinedIcon /><small>Completed tasks</small><strong>27</strong><Typography className="personal-note">This quarter</Typography></Card></Box><Box className="personal-grid"><Card className="goals-card"><Stack direction="row" justifyContent="space-between" alignItems="center"><Box><Typography variant="h6">My goals</Typography><Typography color="text.secondary">Quarterly goals and progress</Typography></Box><Button size="small">View all</Button></Stack><Stack spacing={2} mt={3}>{goals.map(([title, progress, note]) => <Box className="goal-row" key={title}><Stack direction="row" justifyContent="space-between"><Typography>{title}</Typography><strong>{progress}%</strong></Stack><LinearProgress variant="determinate" value={progress} /><small>{note}</small></Box>)}</Stack></Card><Card className="feedback-card"><Typography variant="h6">Latest feedback</Typography><Typography color="text.secondary">From Rahul Singh · Team Lead</Typography><Box className="feedback-quote">“Aarav consistently delivers thoughtful work and communicates clearly when priorities change. Keep sharing early design explorations with the team.”</Box><Divider /><Stack direction="row" spacing={1} alignItems="center" mt={2}><Avatar sx={{ width: 28, height: 28, bgcolor: '#e8e2fa', color: '#695c9e', fontSize: 10 }}>RS</Avatar><Box><Typography className="feedback-author">Next check-in</Typography><small>September 30, 2026</small></Box></Stack></Card></Box><Card className="personal-activity"><Typography variant="h6">Recent accomplishments</Typography><Stack spacing={1.5} mt={2}><Box><CheckCircleOutlineIcon color="success" /><span><b>Completed landing page redesign</b><small>2 days ago · Project: E-Commerce Website</small></span></Box><Box><EmojiEventsOutlinedIcon color="warning" /><span><b>Reached 90% delivery score</b><small>Last week · Quarterly goal update</small></span></Box><Box><FlagOutlinedIcon color="primary" /><span><b>Started accessibility learning goal</b><small>September 5 · Personal development</small></span></Box></Stack></Card></Box>
}

function PerformancePage({ role, onBack }) {
  const [department, setDepartment] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const visibleEmployees = useMemo(() => {
    const scoped = role === 'employee' ? employees.slice(0, 1) : role === 'manager' || role === 'sales' || role === 'marketing' || role === 'developer' || role === 'tester' || role === 'designer' ? employees.slice(0, 4) : employees
    return scoped.filter((employee) => (department === 'all' || employee.department === department) && employee.name.toLowerCase().includes(query.toLowerCase()))
  }, [department, query, role])
  const average = visibleEmployees.length ? Math.round(visibleEmployees.reduce((sum, employee) => sum + employee.delivery, 0) / visibleEmployees.length) : 0
  const reviewDue = visibleEmployees.filter((employee) => employee.review === 'Review due').length
  if (role === 'employee') return <PersonalPerformance employee={employees[0]} onBack={onBack} />
  return <Box className="performance-page"><Stack className="module-breadcrumb" direction="row" alignItems="center" spacing={1}><Button startIcon={<ArrowBackIcon />} size="small" onClick={onBack}>Dashboard</Button><Typography>/</Typography><Typography color="text.secondary">Performance</Typography><Chip size="small" label={roleScope[role] || 'Performance view'} /></Stack><Box className="performance-heading"><Box><Typography className="eyebrow">People insights · {roleScope[role] || 'Performance'}</Typography><Typography variant="h3" component="h1">Employee performance</Typography><Typography color="text.secondary">Review delivery, attendance, goals, and feedback from one focused view.</Typography></Box><Button variant="outlined" startIcon={<DownloadOutlinedIcon />}>Export review report</Button></Box><Box className="performance-summary"><Card><AssessmentOutlinedIcon /><Box><small>Average delivery</small><strong>{average}%</strong><LinearProgress variant="determinate" value={average} /></Box></Card><Card><CheckCircleOutlineIcon /><Box><small>Goals on track</small><strong>{visibleEmployees.filter((employee) => employee.goals >= 85).length} / {visibleEmployees.length}</strong><LinearProgress variant="determinate" value={visibleEmployees.length ? visibleEmployees.filter((employee) => employee.goals >= 85).length / visibleEmployees.length * 100 : 0} /></Box></Card><Card><TrendingUpIcon /><Box><small>Average attendance</small><strong>{visibleEmployees.length ? Math.round(visibleEmployees.reduce((sum, employee) => sum + employee.attendance, 0) / visibleEmployees.length) : 0}%</strong><LinearProgress variant="determinate" value={visibleEmployees.length ? visibleEmployees.reduce((sum, employee) => sum + employee.attendance, 0) / visibleEmployees.length : 0} /></Box></Card><Card><AssessmentOutlinedIcon /><Box><small>Reviews due</small><strong>{reviewDue}</strong><Typography className="summary-note">This quarter</Typography></Box></Card></Box><Card className="performance-panel"><Box className="performance-toolbar"><TextField size="small" placeholder="Search employees" value={query} onChange={(event) => setQuery(event.target.value)} InputProps={{ startAdornment: <SearchIcon fontSize="small" /> }} /><FormControl size="small"><InputLabel>Department</InputLabel><Select value={department} label="Department" onChange={(event) => setDepartment(event.target.value)}><MenuItem value="all">All departments</MenuItem><MenuItem value="Digital Marketing">Digital Marketing</MenuItem><MenuItem value="Sales">Sales</MenuItem><MenuItem value="Development">Development</MenuItem><MenuItem value="Testing / QA">Testing / QA</MenuItem><MenuItem value="Web Design">Web Design</MenuItem></Select></FormControl><Chip label={`${visibleEmployees.length} employees`} color="primary" variant="outlined" /></Box><Divider /><TableContainer><Table><TableHead><TableRow><TableCell>Employee</TableCell><TableCell>Delivery</TableCell><TableCell>Attendance</TableCell><TableCell>Goals</TableCell><TableCell>Review status</TableCell><TableCell /></TableRow></TableHead><TableBody>{visibleEmployees.map((employee) => <TableRow hover key={employee.name}><TableCell><Stack direction="row" spacing={1.2} alignItems="center"><Avatar sx={{ bgcolor: employee.color, color: '#49605a', width: 34, height: 34, fontSize: 10 }}>{initials(employee.name)}</Avatar><Box><Typography className="performance-name">{employee.name}</Typography><Typography className="performance-role">{employee.role} · {employee.department}</Typography></Box></Stack></TableCell><TableCell><Box className="score-cell"><strong>{employee.delivery}%</strong><LinearProgress color={scoreColor(employee.delivery)} variant="determinate" value={employee.delivery} /></Box></TableCell><TableCell>{employee.attendance}%</TableCell><TableCell>{employee.goals}%</TableCell><TableCell><Chip size="small" label={employee.review} color={employee.review === 'Needs support' ? 'warning' : employee.review === 'Review due' ? 'info' : 'success'} /></TableCell><TableCell><Button size="small" onClick={() => setSelected(employee)}>View</Button></TableCell></TableRow>)}</TableBody></Table></TableContainer></Card><Card className="performance-note"><TrendingUpIcon /><Box><Typography variant="subtitle1">Role-based performance access</Typography><Typography color="text.secondary">{role === 'admin' || role === 'hr' ? 'You can review every employee across the company. Detailed technical metrics remain owned by the relevant team.' : 'You can review the employees in your scope. Company-wide HR data remains protected.'}</Typography></Box></Card><Dialog open={Boolean(selected)} onClose={() => setSelected(null)} fullWidth maxWidth="sm"><DialogTitle>Performance detail <Button onClick={() => setSelected(null)}><CloseIcon /></Button></DialogTitle><DialogContent>{selected && <Stack spacing={2} sx={{ pt: 1 }}><Stack direction="row" spacing={2} alignItems="center"><Avatar sx={{ bgcolor: selected.color, color: '#49605a' }}>{initials(selected.name)}</Avatar><Box><Typography variant="h6">{selected.name}</Typography><Typography color="text.secondary">{selected.role} · {selected.department}</Typography></Box></Stack><Box className="detail-score-grid"><Box><small>Delivery</small><strong>{selected.delivery}%</strong></Box><Box><small>Attendance</small><strong>{selected.attendance}%</strong></Box><Box><small>Goals</small><strong>{selected.goals}%</strong></Box></Box><Typography color="text.secondary">Review status: <b>{selected.review}</b></Typography><TextField label="Manager feedback" multiline minRows={3} fullWidth placeholder="Add notes for the next review" /></Stack>}</DialogContent></Dialog></Box>
}

export default PerformancePage
