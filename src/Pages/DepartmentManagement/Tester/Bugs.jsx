import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const bugs = [
  {
    id: 'BUG-2051',
    title: 'Login fails with valid credentials',
    project: 'POSITIIVPLUS',
    severity: 'Critical',
    priority: 'High',
    developer: 'Amit Patil',
    status: 'Open',
  },
  {
    id: 'BUG-2050',
    title: 'Leave balance showing incorrect value',
    project: 'HR Management',
    severity: 'High',
    priority: 'High',
    developer: 'Rahul Sharma',
    status: 'In Progress',
  },
  {
    id: 'BUG-2049',
    title: 'Table pagination issue',
    project: 'CRM Application',
    severity: 'Medium',
    priority: 'Medium',
    developer: 'Sneha Joshi',
    status: 'Ready for Testing',
  },
  {
    id: 'BUG-2048',
    title: 'Mobile menu alignment',
    project: 'CRM Application',
    severity: 'Low',
    priority: 'Low',
    developer: 'Amit Patil',
    status: 'Verified',
  },
]

const severityStyles = {
  Critical: {
    backgroundColor: '#fdecec',
    color: '#c62828',
    borderColor: '#f3caca',
  },
  High: {
    backgroundColor: '#fff5e6',
    color: '#b56a00',
    borderColor: '#f1ddb8',
  },
  Medium: {
    backgroundColor: '#edf5fb',
    color: '#2776a7',
    borderColor: '#cfe4f2',
  },
  Low: {
    backgroundColor: '#f5f6f8',
    color: '#6b7280',
    borderColor: '#e1e5ea',
  },
}

const statusStyles = {
  Open: {
    backgroundColor: '#fdecec',
    color: '#c62828',
    borderColor: '#f3caca',
  },
  'In Progress': {
    backgroundColor: '#fff5e6',
    color: '#b56a00',
    borderColor: '#f1ddb8',
  },
  'Ready for Testing': {
    backgroundColor: '#edf5fb',
    color: '#2776a7',
    borderColor: '#cfe4f2',
  },
  Verified: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
}

const priorityStyles = {
  High: {
    backgroundColor: '#fff5e6',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  Medium: {
    backgroundColor: '#f3f7f5',
    color: '#496159',
    borderColor: '#dce8e2',
  },
  Low: {
    backgroundColor: '#f5f6f8',
    color: '#6b7280',
    borderColor: '#e1e5ea',
  },
}

export default function Bugs() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const assignedBugs = bugs.length

  const criticalHighCount = bugs.filter(
    (bug) =>
      bug.severity === 'Critical' ||
      bug.severity === 'High',
  ).length

  const readyForTestingCount = bugs.filter(
    (bug) => bug.status === 'Ready for Testing',
  ).length

  const verifiedCount = bugs.filter(
    (bug) => bug.status === 'Verified',
  ).length

  const filteredBugs = useMemo(() => {
    const searchValue = search.toLowerCase().trim()

    return bugs.filter((bug) => {
      const matchesSearch =
        bug.id.toLowerCase().includes(searchValue) ||
        bug.title.toLowerCase().includes(searchValue) ||
        bug.project.toLowerCase().includes(searchValue) ||
        bug.severity.toLowerCase().includes(searchValue) ||
        bug.priority.toLowerCase().includes(searchValue) ||
        bug.developer.toLowerCase().includes(searchValue) ||
        bug.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || bug.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'id',
      label: 'Bug ID',
      width: 130,
      render: (row) => (
        <Box
          sx={{
            fontSize: 11.5,
            fontWeight: 700,
            color: '#2f7e5d',
          }}
        >
          {row.id}
        </Box>
      ),
    },

    {
      id: 'title',
      label: 'Bug',
      width: 290,
      render: (row) => (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.2,
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: 1.8,
              backgroundColor: '#edf5f1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#2f7e5d',
              flexShrink: 0,
            }}
          >
            <BugReportOutlinedIcon sx={{ fontSize: 18 }} />
          </Box>

          <Box
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#25352f',
              lineHeight: 1.4,
            }}
          >
            {row.title}
          </Box>
        </Box>
      ),
    },

    {
      id: 'project',
      label: 'Project',
      width: 170,
      render: (row) => (
        <Box
          sx={{
            display: 'inline-flex',
            px: 1.2,
            py: 0.6,
            borderRadius: 1.5,
            backgroundColor: '#f3f7f5',
            color: '#496159',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {row.project}
        </Box>
      ),
    },

    {
      id: 'severity',
      label: 'Severity',
      width: 130,
      render: (row) => {
        const style =
          severityStyles[row.severity] || severityStyles.Low

        return (
          <Chip
            label={row.severity}
            size="small"
            sx={{
              height: 26,
              fontSize: 10.5,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: style.backgroundColor,
              color: style.color,
              border: `1px solid ${style.borderColor}`,
            }}
          />
        )
      },
    },

    {
      id: 'priority',
      label: 'Priority',
      width: 120,
      render: (row) => {
        const style =
          priorityStyles[row.priority] || priorityStyles.Low

        return (
          <Chip
            label={row.priority}
            size="small"
            sx={{
              height: 26,
              fontSize: 10.5,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: style.backgroundColor,
              color: style.color,
              border: `1px solid ${style.borderColor}`,
            }}
          />
        )
      },
    },

    {
      id: 'developer',
      label: 'Developer',
      width: 160,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
            fontWeight: 600,
          }}
        >
          {row.developer}
        </Box>
      ),
    },

    {
      id: 'status',
      label: 'Status',
      width: 160,
      render: (row) => {
        const style =
          statusStyles[row.status] || statusStyles.Open

        return (
          <Chip
            label={row.status}
            size="small"
            sx={{
              height: 26,
              fontSize: 10.5,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: style.backgroundColor,
              color: style.color,
              border: `1px solid ${style.borderColor}`,
            }}
          />
        )
      },
    },
  ]

  return (
    <Box sx={{ p: 3 }}>
      <PageHeader
        icon={BugReportOutlinedIcon}
        title="Bugs"
        subtitle="Track, verify and manage project defects"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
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
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Assigned Bugs"
          value={assignedBugs}
          subtitle="Total assigned bugs"
          icon={BugReportOutlinedIcon}
        />

        <StatCard
          title="Critical / High"
          value={criticalHighCount}
          subtitle="High priority defects"
          icon={WarningAmberOutlinedIcon}
          iconColor="#b56a00"
          iconBackground="#fff5e6"
          valueColor="#9a620c"
        />

        <StatCard
          title="Ready for Testing"
          value={readyForTestingCount}
          subtitle="Waiting for QA verification"
          icon={ScienceOutlinedIcon}
          iconColor="#2776a7"
          iconBackground="#edf5fb"
          valueColor="#2776a7"
        />

        <StatCard
          title="Verified"
          value={verifiedCount}
          subtitle="Successfully verified"
          icon={CheckCircleOutlinedIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
          valueColor="#25805a"
        />
      </Box>

      <CommonDataTable
        title="Bug List"
        subtitle="Track project defects, severity, priority and verification status"
        icon={BugReportOutlinedIcon}
        data={filteredBugs}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search bugs..."
        countLabel="bugs"
        filters={
          <FormControl
            size="small"
            sx={{
              minWidth: 160,
            }}
          >
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="In Progress">
                In Progress
              </MenuItem>
              <MenuItem value="Ready for Testing">
                Ready for Testing
              </MenuItem>
              <MenuItem value="Verified">
                Verified
              </MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'View bug',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyState="No bugs found."
        minWidth={1200}
      />
    </Box>
  )
}