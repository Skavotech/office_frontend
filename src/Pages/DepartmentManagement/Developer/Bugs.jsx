
import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const bugs = [
  {
    id: 'BUG-1024',
    title: 'Login API returns 500 error',
    project: 'POSITIIVPLUS',
    severity: 'Critical',
    priority: 'High',
    status: 'In Progress',
    assigned: 'Rahul Sharma',
    created: '14 Sep 2026',
  },
  {
    id: 'BUG-1023',
    title: 'Dashboard cards overlap on tablet',
    project: 'CRM Application',
    severity: 'High',
    priority: 'High',
    status: 'Open',
    assigned: 'Rahul Sharma',
    created: '13 Sep 2026',
  },
  {
    id: 'BUG-1022',
    title: 'Incorrect task status after refresh',
    project: 'HR Management',
    severity: 'Medium',
    priority: 'Medium',
    status: 'Resolved',
    assigned: 'Rahul Sharma',
    created: '12 Sep 2026',
  },
  {
    id: 'BUG-1021',
    title: 'Button alignment issue',
    project: 'CRM Application',
    severity: 'Low',
    priority: 'Low',
    status: 'Closed',
    assigned: 'Amit Patil',
    created: '10 Sep 2026',
  },
]

const getSeverityStyles = (severity) => {
  switch (severity) {
    case 'Critical':
      return {
        backgroundColor: '#fff0f0',
        color: '#c0392b',
        borderColor: '#f3c9c5',
      }

    case 'High':
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }

    case 'Medium':
      return {
        backgroundColor: '#edf5ff',
        color: '#3d6f9f',
        borderColor: '#d5e5f7',
      }

    default:
      return {
        backgroundColor: '#f1f4f3',
        color: '#718079',
        borderColor: '#dfe6e2',
      }
  }
}

const getPriorityStyles = (priority) => {
  switch (priority) {
    case 'High':
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }

    case 'Medium':
      return {
        backgroundColor: '#edf5ff',
        color: '#3d6f9f',
        borderColor: '#d5e5f7',
      }

    default:
      return {
        backgroundColor: '#f1f4f3',
        color: '#718079',
        borderColor: '#dfe6e2',
      }
  }
}

const getStatusStyles = (status) => {
  switch (status) {
    case 'Resolved':
    case 'Closed':
      return {
        backgroundColor: '#eaf8f0',
        color: '#25805a',
        borderColor: '#ccebd9',
      }

    case 'In Progress':
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }

    default:
      return {
        backgroundColor: '#fff0f0',
        color: '#c0392b',
        borderColor: '#f3c9c5',
      }
  }
}

export default function Bugs() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const [bugList, setBugList] = useState(bugs)

  const filteredBugs = useMemo(() => {
    return bugList.filter((bug) => {
      const matchesStatus =
        filter === 'All' || bug.status === filter

      const searchText = search.trim().toLowerCase()

      const matchesSearch =
        !searchText ||
        bug.id.toLowerCase().includes(searchText) ||
        bug.title.toLowerCase().includes(searchText) ||
        bug.project.toLowerCase().includes(searchText) ||
        bug.severity.toLowerCase().includes(searchText) ||
        bug.priority.toLowerCase().includes(searchText) ||
        bug.assigned.toLowerCase().includes(searchText) ||
        bug.status.toLowerCase().includes(searchText)

      return matchesStatus && matchesSearch
    })
  }, [bugList, filter, search])

  const totalBugs = bugList.length

  const criticalHighBugs = bugList.filter(
    (bug) =>
      bug.severity === 'Critical' ||
      bug.severity === 'High',
  ).length

  const resolvedBugs = bugList.filter(
    (bug) =>
      bug.status === 'Resolved' ||
      bug.status === 'Closed',
  ).length

  const openBugs = bugList.filter(
    (bug) =>
      bug.status === 'Open' ||
      bug.status === 'In Progress',
  ).length

  const handleReportBug = () => undefined

  const handleViewBug = () => undefined

  const handleEditBug = () => undefined

  const handleResolveBug = (bug) => {
    setBugList((previousBugs) =>
      previousBugs.map((item) =>
        item.id === bug.id
          ? {
              ...item,
              status: 'Resolved',
            }
          : item,
      ),
    )
  }

  const filterContent = (
    <FormControl fullWidth size="small">
      <InputLabel>Status</InputLabel>

      <Select
        value={filter}
        label="Status"
        onChange={(event) => setFilter(event.target.value)}
      >
        <MenuItem value="All">All Bugs</MenuItem>
        <MenuItem value="Open">Open</MenuItem>
        <MenuItem value="In Progress">In Progress</MenuItem>
        <MenuItem value="Resolved">Resolved</MenuItem>
        <MenuItem value="Closed">Closed</MenuItem>
      </Select>
    </FormControl>
  )

  const columns = [
    {
      id: 'id',
      label: 'Bug ID',
      width: 125,
      render: (bug) => (
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 800,
            color: '#2f7e5d',
          }}
        >
          {bug.id}
        </Typography>
      ),
    },

    {
      id: 'title',
      label: 'Bug',
      width: 280,
      render: (bug) => (
        <Box>
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#25352f',
            }}
          >
            {bug.title}
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: '#8a9992',
              mt: 0.3,
            }}
          >
            Created {bug.created}
          </Typography>
        </Box>
      ),
    },

    {
      id: 'project',
      label: 'Project',
      width: 165,
      render: (bug) => (
        <Typography
          sx={{
            fontSize: 11.5,
            fontWeight: 600,
            color: '#53635c',
          }}
        >
          {bug.project}
        </Typography>
      ),
    },

    {
      id: 'severity',
      label: 'Severity',
      width: 115,
      render: (bug) => {
        const styles = getSeverityStyles(bug.severity)

        return (
          <Chip
            label={bug.severity}
            size="small"
            sx={{
              height: 25,
              px: 0.3,
              fontSize: 10,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: styles.backgroundColor,
              color: styles.color,
              border: `1px solid ${styles.borderColor}`,
            }}
          />
        )
      },
    },

    {
      id: 'priority',
      label: 'Priority',
      width: 115,
      render: (bug) => {
        const styles = getPriorityStyles(bug.priority)

        return (
          <Chip
            label={bug.priority}
            size="small"
            sx={{
              height: 25,
              px: 0.3,
              fontSize: 10,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: styles.backgroundColor,
              color: styles.color,
              border: `1px solid ${styles.borderColor}`,
            }}
          />
        )
      },
    },

    {
      id: 'assigned',
      label: 'Assigned To',
      width: 170,
      render: (bug) => (
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#edf5f1',
              color: '#2f7e5d',
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            {bug.assigned
              .split(' ')
              .map((name) => name[0])
              .join('')
              .slice(0, 2)}
          </Box>

          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 600,
              color: '#53635c',
            }}
          >
            {bug.assigned}
          </Typography>
        </Stack>
      ),
    },

    {
      id: 'status',
      label: 'Status',
      width: 125,
      render: (bug) => {
        const styles = getStatusStyles(bug.status)

        return (
          <Chip
            label={bug.status}
            size="small"
            sx={{
              height: 25,
              px: 0.3,
              fontSize: 10,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: styles.backgroundColor,
              color: styles.color,
              border: `1px solid ${styles.borderColor}`,
            }}
          />
        )
      },
    },
  ]

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      <PageHeader
        icon={BugReportOutlinedIcon}
        title="Bugs"
        subtitle="Track and resolve assigned development bugs"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={handleReportBug}
            sx={{
              minHeight: 40,
              px: 2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 700,
              backgroundColor: '#2f7e5d',
              boxShadow:
                '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow:
                  '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Report Bug
          </Button>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Total Bugs"
          value={totalBugs}
          subtitle="Assigned development bugs"
          icon={BugReportOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="Critical / High"
          value={criticalHighBugs}
          subtitle="Needs attention"
          icon={WarningAmberOutlinedIcon}
          valueColor="#a36d18"
          iconColor="#a36d18"
          iconBackground="#fff7e8"
        />

        <StatCard
          title="Resolved"
          value={resolvedBugs}
          subtitle="Resolved or closed"
          icon={CheckCircleOutlineIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="Open Bugs"
          value={openBugs}
          subtitle="Open or in progress"
          icon={WarningAmberOutlinedIcon}
          valueColor="#c0392b"
          iconColor="#c0392b"
          iconBackground="#fff0f0"
        />
      </Box>

      <CommonDataTable
        title="Bug List"
        subtitle="View and manage your assigned development bugs"
        icon={BugReportOutlinedIcon}
        data={filteredBugs}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search bugs..."
        filterContent={filterContent}
        activeFilterCount={filter === 'All' ? 0 : 1}
        countLabel={`${filteredBugs.length} of ${bugList.length} bugs`}
        actions={(bug) => [
          ...(bug.status === 'Open' ||
          bug.status === 'In Progress'
            ? [
                {
                  label: 'Mark resolved',
                  icon: CheckCircleOutlineIcon,
                  onClick: () => handleResolveBug(bug),
                },
              ]
            : []),

          {
            label: 'View bug',
            icon: VisibilityOutlinedIcon,
            onClick: () => handleViewBug(bug),
          },

          {
            label: 'Edit bug',
            icon: EditOutlinedIcon,
            onClick: () => handleEditBug(bug),
          },
        ]}
        emptyTitle="No bugs found"
        emptyMessage="Try changing your search or status filter."
        emptyIcon={BugReportOutlinedIcon}
        minWidth={1200}
      />
    </Box>
  )
}
