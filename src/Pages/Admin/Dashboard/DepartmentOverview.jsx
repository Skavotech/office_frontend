import { useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import InputAdornment from '@mui/material/InputAdornment'
import LinearProgress from '@mui/material/LinearProgress'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SearchIcon from '@mui/icons-material/Search'

const departmentData = {
  'Digital Marketing': [
    ['Sofia Martinez', 'Campaign Manager', 28, 25, 91],
    ['Maya Patel', 'Content Strategist', 24, 19, 84],
    ['Daniel Kim', 'SEO Specialist', 21, 20, 88],
  ],

  Sales: [
    ['Rahul Singh', 'Sales Executive', 32, 27, 94],
    ['Priya Shah', 'Account Executive', 26, 22, 86],
    ['Owen Brooks', 'Sales Associate', 19, 17, 82],
  ],

  Development: [
    ['James Robinson', 'Senior Developer', 36, 34, 96],
    ['Noah Williams', 'Frontend Developer', 29, 25, 89],
    ['Aisha Khan', 'Backend Developer', 31, 28, 92],
  ],

  QA: [
    ['Lena Nguyen', 'QA Engineer', 27, 23, 86],
    ['Marcus Lee', 'Test Engineer', 22, 20, 88],
    ['Emma Davis', 'QA Analyst', 18, 16, 81],
  ],
}

const departments = Object.keys(departmentData)

const DepartmentOverview = () => {
  const [activeDepartment, setActiveDepartment] = useState(0)
  const [search, setSearch] = useState('')

  const currentDepartment = departments[activeDepartment]

  const rows = useMemo(() => {
    return departmentData[currentDepartment].filter(([name, title]) =>
      `${name} ${title}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [currentDepartment, search])

  return (
    <Card
      sx={{
        border: '1px solid #e5ebe6',
        borderRadius: 2.5,
        boxShadow: 'none',
        mt: 3,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2.5 },
          pt: 2,
        }}
      >
        <Typography
          sx={{
            color: '#293a35',
            fontSize: 17,
            fontWeight: 700,
          }}
        >
          Department Overview
        </Typography>

        <Typography
          sx={{
            color: '#899791',
            fontSize: 11,
            mt: 0.5,
          }}
        >
          Track employee workload, completed tasks, and performance by team.
        </Typography>

        {/* Department Tabs */}
        <Tabs
          value={activeDepartment}
          onChange={(_, value) => {
            setActiveDepartment(value)
            setSearch('')
          }}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mt: 1 }}
        >
          {departments.map((department) => (
            <Tab
              key={department}
              label={department}
              sx={{
                fontSize: 14,
                minWidth: 0,
                mr: 2,
                textTransform: 'none',
              }}
            />
          ))}
        </Tabs>
      </Box>

      {/* Search + Employee Count */}
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          gap: 1.5,
          justifyContent: 'space-between',
          p: { xs: 1.5, sm: 2.5 },
          flexWrap: 'wrap',
        }}
      >
        <TextField
          size="small"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search employee or role"
          sx={{
            maxWidth: 300,
            width: '100%',
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{
                    color: '#94a39b',
                    fontSize: 18,
                  }}
                />
              </InputAdornment>
            ),
          }}
        />

        <Chip
          label={`${rows.length} employees`}
          color="primary"
          variant="outlined"
          sx={{
            fontSize: 10,
          }}
        />
      </Box>

      {/* Employee Table */}
      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table
          size="small"
          sx={{
            minWidth: 650,
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: '#f7faf7',
              }}
            >
              <TableCell>Employee</TableCell>
              <TableCell>Task completed</TableCell>
              <TableCell>Performance</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.length ? (
              rows.map(
                ([name, title, tasks, completed, performance]) => (
                  <TableRow hover key={name}>
                    {/* Employee */}
                    <TableCell>
                      <Typography
                        sx={{
                          color: '#40534a',
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {name}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#9aa8a1',
                          fontSize: 9,
                          mt: 0.3,
                        }}
                      >
                        {title}
                      </Typography>
                    </TableCell>

                    {/* Tasks */}
                    <TableCell>
                      <Typography
                        sx={{
                          color: '#56685f',
                          fontSize: 11,
                        }}
                      >
                        {completed} / {tasks}
                      </Typography>

                      <LinearProgress
                        variant="determinate"
                        value={(completed / tasks) * 100}
                        sx={{
                          backgroundColor: '#eaf1eb',
                          borderRadius: 4,
                          height: 5,
                          mt: 0.7,
                          maxWidth: 120,

                          '& .MuiLinearProgress-bar': {
                            backgroundColor: '#5ca376',
                            borderRadius: 4,
                          },
                        }}
                      />
                    </TableCell>

                    {/* Performance */}
                    <TableCell>
                      <Typography
                        sx={{
                          color:
                            performance >= 90
                              ? '#39865e'
                              : '#bd7c35',
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        {performance}%
                      </Typography>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Chip
                        size="small"
                        label={
                          performance >= 90
                            ? 'On track'
                            : 'Review'
                        }
                        color={
                          performance >= 90
                            ? 'success'
                            : 'warning'
                        }
                        sx={{
                          fontSize: 9,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                )
              )
            ) : (
              <TableRow>
                <TableCell colSpan={4}>
                  <Typography
                    sx={{
                      color: '#899791',
                      fontSize: 11,
                      py: 2,
                      textAlign: 'center',
                    }}
                  >
                    No employees found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}

export default DepartmentOverview