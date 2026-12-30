import { useState } from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import ButtonGroup from '@mui/material/ButtonGroup'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import InputLabel from '@mui/material/InputLabel'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Pagination from '@mui/material/Pagination'
import Paper from '@mui/material/Paper'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import Checkbox from '@mui/material/Checkbox'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import CloseIcon from '@mui/icons-material/Close'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import TuneIcon from '@mui/icons-material/Tune'
import { activity } from '../data-display/data'

export function ComponentShowcase({ onDialog }) {
    const [anchor, setAnchor] = useState(null)
    const [choice, setChoice] = useState('week')
    const [tab, setTab] = useState(0)
    return <><Box className="section-heading"><Box>
        <Typography className="eyebrow">Reusable UI kit</Typography>
        <Typography variant="h4" component="h2">Common components</Typography>
        <Typography color="text.secondary">A practical library for the next office management screens.</Typography>
        </Box><Button variant="contained" startIcon={<TuneIcon />} onClick={onDialog}>Customize view</Button>
        </Box>
        <Box className="component-grid">
            <Card className="showcase-card">
                <Typography variant="subtitle1">Buttons &amp; actions</Typography>
                <Stack direction="row" flexWrap="wrap" gap={1} mt={2}>
                    <Button variant="contained">Primary</Button>
                    <Button variant="outlined">Secondary</Button>
                    <Button variant="text">Text button</Button>
                    <Button color="error" startIcon={<CloseIcon />}>Delete</Button>
                </Stack>
                <ButtonGroup sx={{ mt: 2 }} variant="outlined">
                    <Button>Day</Button><Button>Week</Button><Button>Month</Button>
                </ButtonGroup></Card><Card className="showcase-card">
                    <Typography variant="subtitle1">Badges, avatars &amp; cards</Typography>
                    <Stack direction="row" alignItems="center" spacing={2} mt={2}>
                        <Badge badgeContent={4} color="secondary">
                            <Avatar sx={{ bgcolor: '#dcecf5', color: '#4d7390' }}>
                                <PeopleAltOutlinedIcon /></Avatar>
                                </Badge>
                                <AvatarGroup max={4}>
                                    <Avatar sx={{ bgcolor: '#f9ddd7' }}>AT</Avatar>
                                    <Avatar sx={{ bgcolor: '#dcecf5' }}>SM</Avatar>
                                    <Avatar sx={{ bgcolor: '#f7e8bd' }}>JR</Avatar>
                                    <Avatar>LN</Avatar></AvatarGroup>
                                    <Chip label="Approved" color="success" variant="outlined" />
                                    <Chip label="Needs review" color="warning" />
                                    </Stack>
                                    </Card>
                                    <Card className="showcase-card">
                                        <Typography variant="subtitle1">Form controls &amp; dropdowns</Typography>
                                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} mt={2}>
                                            <TextField size="small" label="Employee name" placeholder="Search" fullWidth />
                                            <FormControl size="small" fullWidth>
                                                <InputLabel>Department</InputLabel>
                                                <Select label="Department" defaultValue="all">
                                                    <MenuItem value="all">All departments</MenuItem>
                                                    <MenuItem value="engineering">Engineering</MenuItem>
                                                    <MenuItem value="people">People operations</MenuItem>
                                                    </Select>
                                                    </FormControl>
                                                </Stack>
                                                <FormControl sx={{ mt: 2 }}>
                                                    <FormLabel>View range</FormLabel>
                                                    <ToggleButtonGroup value={choice} exclusive onChange={(_, value) => value && setChoice(value)} size="small">
                                                        <ToggleButton value="week">Week</ToggleButton>
                                                        <ToggleButton value="month">Month</ToggleButton>
                                                        </ToggleButtonGroup>
                                                        </FormControl>
                                                        </Card>
                                                        <Card className="showcase-card">
                                                            <Typography variant="subtitle1">Alerts &amp; popovers</Typography>
                                                            <Stack spacing={1.5} mt={2}>
                                                                <Alert severity="success" variant="outlined">Changes saved successfully.</Alert>
                                                                <Alert severity="info" variant="outlined">You have 4 leave requests to review.</Alert>
                                                                <Button variant="outlined" onClick={(event) => setAnchor(event.currentTarget)}>Open action menu</Button>
                                                                <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
                                                                    <MenuItem onClick={() => setAnchor(null)}>Edit employee</MenuItem>
                                                                    <MenuItem onClick={() => setAnchor(null)}>Export report</MenuItem>
                                                                    <MenuItem onClick={() => setAnchor(null)}>Archive</MenuItem>
                                                                    </Menu>
                                                                    </Stack>
                                                                    </Card>
                                                                    <Card className="showcase-card">
                                                                        <Typography variant="subtitle1">Accordion &amp; tabs</Typography>
                                                                        <Tabs value={tab} onChange={(_, value) => setTab(value)} sx={{ mt: 1 }}>
                                                                        <Tab label="Overview" /><Tab label="Details" />
                                                                        <Tab label="Notes" /></Tabs>
                                                                        <Accordion disableGutters elevation={0}>
                                                                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                                                        <Typography>{['What is included?', 'Employee details', 'Workspace notes'][tab]}</Typography>
                                                                        </AccordionSummary>
                                                                        <AccordionDetails>
                                                                            <Typography color="text.secondary">Reusable spacing, states, actions, and responsive behavior are available across the app.</Typography>
                                                                            </AccordionDetails>
                                                                            </Accordion>
                                                                            </Card>
                                                                        <Card className="showcase-card">
                                                                            <Typography variant="subtitle1">Breadcrumbs &amp; timeline</Typography>
                                                                            <Breadcrumbs sx={{ mt: 2 }}>
                                                                                <Typography color="text.secondary">People</Typography>
                                                                                <Typography color="text.secondary">Employees</Typography>
                                                                                <Typography color="primary">Aarav Thomas</Typography>
                                                                            </Breadcrumbs>
                                                                            <Stack className="timeline" spacing={1.5} mt={2}>
                                                                                <Box>
                                                                                    <CheckCircleOutlineIcon color="success" />
                                                                                    <span><b>Profile created</b><small>Today, 08:42 AM</small>
                                                                                    </span>
                                                                                 </Box>
                                                                                <Box>
                                                                                    <AssignmentOutlinedIcon color="primary" />
                                                                                    <span><b>Leave request approved</b>
                                                                                    <small>Yesterday, 04:18 PM</small>
                                                                                    </span>
                                                                                </Box>
                                                                            </Stack>
                                                                            </Card>
                                                                            <Card className="showcase-card table-showcase">
                                                                                <Typography variant="subtitle1">Basic data table</Typography>
                                                                                <TableContainer component={Paper} variant="outlined" sx={{ mt: 2 }}>
                                                                                    <Table size="small"><TableHead>
                                                                                        <TableRow>
                                                                                            <TableCell>Name</TableCell>
                                                                                            <TableCell>Role</TableCell>
                                                                                            <TableCell>Status</TableCell>
                                                                                            </TableRow></TableHead>
                                                                                            <TableBody>{activity.slice(0, 3).map((row) => <TableRow key={row.name}>
                                                                                                <TableCell>{row.name}</TableCell>
                                                                                                <TableCell>{row.detail}</TableCell>
                                                                                                <TableCell><Chip size="small" label="Active" color="success" /></TableCell>
                                                                                                </TableRow>)}
                                                                                                </TableBody>
                                                                                                </Table>
                                                                                                </TableContainer>
                                                                                                <Pagination count={4} color="primary" size="small" sx={{ mt: 2 }} />
                                                                                                <Checkbox sx={{ display: 'none' }} />
                                                                                                </Card>
                                                                                                </Box>
                                                                                                </>
}
