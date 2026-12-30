import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PanelHeading } from '../layout/PanelHeading'

const chartData = [
  { day: 'Mon', present: 82, remote: 18 }, { day: 'Tue', present: 88, remote: 20 },
  { day: 'Wed', present: 76, remote: 25 }, { day: 'Thu', present: 94, remote: 22 },
  { day: 'Fri', present: 91, remote: 27 }, { day: 'Sat', present: 42, remote: 9 },
  { day: 'Sun', present: 24, remote: 4 },
]

export function AnalyticsCard() {
  return <Card className="panel chart-panel"><PanelHeading title="Attendance trends" subtitle="This week's team activity" action="Export" /><Box className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="presentFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4d9a70" stopOpacity={0.28} /><stop offset="95%" stopColor="#4d9a70" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#edf1ee" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#96a39e', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#96a39e', fontSize: 10 }} /><Tooltip /><Area type="monotone" dataKey="present" stroke="#3d8c63" fill="url(#presentFill)" strokeWidth={2} /><Area type="monotone" dataKey="remote" stroke="#e4a35d" fill="none" strokeWidth={2} /></AreaChart></ResponsiveContainer></Box><Button className="chart-export" size="small">Download data</Button></Card>
}
