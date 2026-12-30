import React, { useMemo, useState } from 'react'
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'

import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import PlayCircleOutlineOutlinedIcon from '@mui/icons-material/PlayCircleOutlineOutlined'
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const projects = [
  {
    id: 1,
    name: 'POSITIIVPLUS',
    client: 'Aditya Birla',
    testCases: 86,
    executed: 68,
    passed: 58,
    failed: 10,
    bugs: 12,
    status: 'Testing',
  },
  {
    id: 2,
    name: 'CRM Application',
    client: 'ABC Solutions',
    testCases: 64,
    executed: 52,
    passed: 46,
    failed: 6,
    bugs: 7,
    status: 'Testing',
  },
  {
    id: 3,
    name: 'HR Management',
    client: 'Internal',
    testCases: 48,
    executed: 48,
    passed: 45,
    failed: 3,
    bugs: 4,
    status: 'Completed',
  },
  {
    id: 4,
    name: 'E-Commerce Platform',
    client: 'TechMart',
    testCases: 72,
    executed: 20,
    passed: 17,
    failed: 3,
    bugs: 5,
    status: 'Testing',
  },
]

const statusStyles = {
  Testing: {
    backgroundColor: '#fff5e6',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  Completed: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
}

export default function Projects() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const totalProjects = projects.length

  const totalTestCases = projects.reduce(
    (total, project) => total + project.testCases,
    0,
  )

  const totalBugs = projects.reduce(
    (total, project) => total + project.bugs,
    0,
  )

  const testingProjects = projects.filter(
    (project) => project.status === 'Testing',
  ).length

  const filteredProjects = useMemo(() => {
    const searchValue = search.toLowerCase().trim()

    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchValue) ||
        project.client.toLowerCase().includes(searchValue) ||
        project.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || project.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'name',
      label: 'Project',
      width: 230,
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
            <AssignmentOutlinedIcon sx={{ fontSize: 18 }} />
          </Box>

          <Box
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#25352f',
              lineHeight: 1.4,
            }}
          >
            {row.name}
          </Box>
        </Box>
      ),
    },

    {
      id: 'client',
      label: 'Client',
      width: 170,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
            fontWeight: 600,
          }}
        >
          {row.client}
        </Box>
      ),
    },

    {
      id: 'testCases',
      label: 'Test Cases',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#25352f',
            fontWeight: 700,
          }}
        >
          {row.testCases}
        </Box>
      ),
    },

    {
      id: 'execution',
      label: 'Execution',
      width: 190,
      render: (row) => {
        const progress = Math.round(
          (row.executed / row.testCases) * 100,
        )

        return (
          <Box sx={{ minWidth: 150 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 0.6,
              }}
            >
              <Box
                sx={{
                  fontSize: 11,
                  color: '#596861',
                }}
              >
                {row.executed} / {row.testCases}
              </Box>

              <Box
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#2f7e5d',
                }}
              >
                {progress}%
              </Box>
            </Box>

            <Box
              sx={{
                height: 6,
                borderRadius: 5,
                backgroundColor: '#edf1ef',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  width: `${progress}%`,
                  height: '100%',
                  borderRadius: 5,
                  backgroundColor: '#2f7e5d',
                }}
              />
            </Box>
          </Box>
        )
      },
    },

    {
      id: 'passed',
      label: 'Passed',
      width: 100,
      render: (row) => (
        <Chip
          label={row.passed}
          size="small"
          sx={{
            height: 26,
            minWidth: 42,
            fontSize: 10.5,
            fontWeight: 700,
            borderRadius: 1.5,
            backgroundColor: '#eaf8f0',
            color: '#25805a',
            border: '1px solid #ccebd9',
          }}
        />
      ),
    },

    {
      id: 'failed',
      label: 'Failed',
      width: 100,
      render: (row) => (
        <Chip
          label={row.failed}
          size="small"
          sx={{
            height: 26,
            minWidth: 42,
            fontSize: 10.5,
            fontWeight: 700,
            borderRadius: 1.5,
            backgroundColor: '#fdecec',
            color: '#c62828',
            border: '1px solid #f3caca',
          }}
        />
      ),
    },

    {
      id: 'bugs',
      label: 'Bugs',
      width: 100,
      render: (row) => (
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.6,
            fontSize: 12,
            fontWeight: 700,
            color: row.bugs > 0 ? '#b56a00' : '#596861',
          }}
        >
          <BugReportOutlinedIcon sx={{ fontSize: 16 }} />
          {row.bugs}
        </Box>
      ),
    },

    {
      id: 'status',
      label: 'Status',
      width: 130,
      render: (row) => {
        const style =
          statusStyles[row.status] || statusStyles.Testing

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
        icon={AssignmentOutlinedIcon}
        title="Projects"
        subtitle="View projects assigned for QA and testing"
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
          title="Assigned Projects"
          value={totalProjects}
          subtitle="Projects assigned to QA"
          icon={AssignmentOutlinedIcon}
        />

        <StatCard
          title="Test Cases"
          value={totalTestCases}
          subtitle="Total test cases"
          icon={TaskAltOutlinedIcon}
        />

        <StatCard
          title="Open Bugs"
          value={totalBugs}
          subtitle="Bugs across projects"
          icon={BugReportOutlinedIcon}
          iconColor="#b56a00"
          iconBackground="#fff5e6"
          valueColor="#9a620c"
        />

        <StatCard
          title="Testing"
          value={testingProjects}
          subtitle="Projects currently testing"
          icon={ScienceOutlinedIcon}
          iconColor="#2776a7"
          iconBackground="#edf5fb"
          valueColor="#2776a7"
        />
      </Box>

      <CommonDataTable
        title="Project List"
        subtitle="Monitor QA execution, test results and project defects"
        icon={AssignmentOutlinedIcon}
        data={filteredProjects}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search projects..."
        countLabel="projects"
        filters={
          <FormControl
            size="small"
            sx={{ minWidth: 160 }}
          >
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Testing">Testing</MenuItem>
              <MenuItem value="Completed">
                Completed
              </MenuItem>
            </Select>
          </FormControl>
        }
        actions={() => []}
        emptyState="No projects found."
        minWidth={1150}
      />
    </Box>
  )
}