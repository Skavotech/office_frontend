import React, { useMemo, useState } from 'react'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'

import AddIcon from '@mui/icons-material/Add'
import ViewModuleOutlinedIcon from '@mui/icons-material/ViewModuleOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'

import { PageHeader, CommonDataTable } from '../../../UILibrary'
import StatCard from '../CommonUI/StatCard'

const suites = [
  {
    id: 1,
    name: 'Authentication Suite',
    project: 'POSITIIVPLUS',
    cases: 28,
    executed: 28,
    passed: 25,
    failed: 3,
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Employee Management Suite',
    project: 'HR Management',
    cases: 42,
    executed: 31,
    passed: 28,
    failed: 3,
    status: 'In Progress',
  },
  {
    id: 3,
    name: 'Leave Management Suite',
    project: 'HR Management',
    cases: 24,
    executed: 12,
    passed: 10,
    failed: 2,
    status: 'In Progress',
  },
  {
    id: 4,
    name: 'CRM Regression Suite',
    project: 'CRM Application',
    cases: 36,
    executed: 0,
    passed: 0,
    failed: 0,
    status: 'Pending',
  },
]

const getStatusStyle = (status) => {
  const styles = {
    Completed: {
      backgroundColor: '#eaf8f0',
      color: '#25805a',
      borderColor: '#ccebd9',
    },
    'In Progress': {
      backgroundColor: '#fff5e6',
      color: '#a36d18',
      borderColor: '#f0dfba',
    },
    Pending: {
      backgroundColor: '#f5f7f6',
      color: '#68756f',
      borderColor: '#dfe6e2',
    },
  }

  return (
    styles[status] || {
      backgroundColor: '#f5f7f6',
      color: '#68756f',
      borderColor: '#dfe6e2',
    }
  )
}

export default function TestSuites() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const stats = useMemo(() => {
    const totalSuites = suites.length

    const completed = suites.filter(
      (suite) => suite.status === 'Completed'
    ).length

    const inProgress = suites.filter(
      (suite) => suite.status === 'In Progress'
    ).length

    const pending = suites.filter(
      (suite) => suite.status === 'Pending'
    ).length

    return {
      totalSuites,
      completed,
      inProgress,
      pending,
    }
  }, [])

  const filteredSuites = useMemo(() => {
    return suites.filter((suite) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        !search ||
        suite.name.toLowerCase().includes(searchText) ||
        suite.project.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'All' || suite.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  const columns = [
    {
      id: 'name',
      label: 'Suite',
      width: 280,
      render: (row) => (
        <Stack direction="row" spacing={1.2} alignItems="center">
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: 1.8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#edf5f1',
              color: '#2f7e5d',
              flexShrink: 0,
            }}
          >
            <ViewModuleOutlinedIcon sx={{ fontSize: 18 }} />
          </Box>

          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#27332e',
            }}
          >
            {row.name}
          </Typography>
        </Stack>
      ),
    },

    {
      id: 'project',
      label: 'Project',
      width: 170,
      render: (row) => (
        <Chip
          label={row.project}
          size="small"
          sx={{
            height: 25,
            fontSize: 10.5,
            fontWeight: 600,
            backgroundColor: '#f3f7f5',
            color: '#52635b',
            border: '1px solid #dfe8e3',
          }}
        />
      ),
    },

    {
      id: 'cases',
      label: 'Test Cases',
      width: 105,
      render: (row) => (
        <Typography
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#27332e',
          }}
        >
          {row.cases}
        </Typography>
      ),
    },

    {
      id: 'execution',
      label: 'Execution',
      width: 190,
      render: (row) => {
        const progress = row.cases
          ? Math.round((row.executed / row.cases) * 100)
          : 0

        return (
          <Box sx={{ width: 160 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={0.5}
            >
              <Typography
                sx={{
                  fontSize: 10.5,
                  color: '#66756e',
                  fontWeight: 600,
                }}
              >
                {row.executed}/{row.cases} executed
              </Typography>

              <Typography
                sx={{
                  fontSize: 10.5,
                  color: '#2f7e5d',
                  fontWeight: 700,
                }}
              >
                {progress}%
              </Typography>
            </Stack>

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
                  transition: 'width 0.3s ease',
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
      width: 90,
      render: (row) => (
        <Chip
          label={row.passed}
          size="small"
          sx={{
            height: 25,
            minWidth: 40,
            fontSize: 10.5,
            fontWeight: 700,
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
      width: 90,
      render: (row) => (
        <Chip
          label={row.failed}
          size="small"
          sx={{
            height: 25,
            minWidth: 40,
            fontSize: 10.5,
            fontWeight: 700,
            backgroundColor: '#fff0f0',
            color: '#c43d3d',
            border: '1px solid #f1cccc',
          }}
        />
      ),
    },

    {
      id: 'status',
      label: 'Status',
      width: 130,
      render: (row) => {
        const style = getStatusStyle(row.status)

        return (
          <Chip
            label={row.status}
            size="small"
            sx={{
              height: 25,
              fontSize: 10.5,
              fontWeight: 700,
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
    <Box>
      <PageHeader
        title="Test Suites"
        subtitle="Group test cases into reusable test suites"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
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
            Create Test Suite
          </Button>
        }
      />

      {/* Summary Cards */}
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
          title="Total Suites"
          value={stats.totalSuites}
          subtitle="All test suites"
          icon={ViewModuleOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          subtitle="Completed suites"
          icon={CheckCircleOutlineIcon}
          valueColor="#25805a"
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="In Progress"
          value={stats.inProgress}
          subtitle="Currently being executed"
          icon={PlayCircleOutlineIcon}
          valueColor="#a36d18"
          iconColor="#a36d18"
          iconBackground="#fff5e6"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          subtitle="Awaiting execution"
          icon={PendingActionsOutlinedIcon}
          iconColor="#68756f"
          iconBackground="#f5f7f6"
        />
      </Box>

      {/* Test Suite Table */}
      <CommonDataTable
        title="Test Suite List"
        columns={columns}
        rows={filteredSuites}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search test suites..."
        filterValue={statusFilter}
        onFilterChange={setStatusFilter}
        filterOptions={[
          { label: 'All Status', value: 'All' },
          { label: 'Pending', value: 'Pending' },
          { label: 'In Progress', value: 'In Progress' },
          { label: 'Completed', value: 'Completed' },
        ]}
        actions={(row) => [
          {
            label: 'View',
            icon: <VisibilityOutlinedIcon fontSize="small" />,
            onClick: () => undefined,
          },
          {
            label: 'Edit',
            icon: <EditOutlinedIcon fontSize="small" />,
            onClick: () => undefined,
          },
        ]}
        minWidth={1100}
      />
    </Box>
  )
}