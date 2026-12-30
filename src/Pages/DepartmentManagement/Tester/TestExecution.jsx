import React, { useMemo, useState } from 'react'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'

import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'

import { PageHeader, CommonDataTable } from '../../../UILibrary'
import StatCard from '../CommonUI/StatCard'

const executions = [
  {
    id: 1,
    suite: 'Authentication Suite',
    project: 'POSITIIVPLUS',
    tester: 'Rahul Verma',
    total: 28,
    passed: 25,
    failed: 3,
    blocked: 0,
    status: 'Completed',
  },
  {
    id: 2,
    suite: 'Employee Management',
    project: 'HR Management',
    tester: 'Rahul Verma',
    total: 42,
    passed: 28,
    failed: 3,
    blocked: 2,
    status: 'In Progress',
  },
  {
    id: 3,
    suite: 'CRM Regression',
    project: 'CRM Application',
    tester: 'Sneha Joshi',
    total: 36,
    passed: 0,
    failed: 0,
    blocked: 0,
    status: 'Not Started',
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
    'Not Started': {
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

export default function TestExecution() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const stats = useMemo(() => {
    const testRuns = executions.length

    const passed = executions.reduce(
      (total, execution) => total + execution.passed,
      0
    )

    const failed = executions.reduce(
      (total, execution) => total + execution.failed,
      0
    )

    const executed = executions.reduce(
      (total, execution) =>
        total +
        execution.passed +
        execution.failed +
        execution.blocked,
      0
    )

    const totalCases = executions.reduce(
      (total, execution) => total + execution.total,
      0
    )

    const pending = Math.max(totalCases - executed, 0)

    return {
      testRuns,
      passed,
      failed,
      pending,
    }
  }, [])

  const filteredExecutions = useMemo(() => {
    return executions.filter((execution) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        !search ||
        execution.suite.toLowerCase().includes(searchText) ||
        execution.project.toLowerCase().includes(searchText) ||
        execution.tester.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'All' || execution.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  const columns = [
    {
      id: 'suite',
      label: 'Test Suite',
      width: 260,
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
            <AssignmentOutlinedIcon sx={{ fontSize: 18 }} />
          </Box>

          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#27332e',
            }}
          >
            {row.suite}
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
      id: 'tester',
      label: 'Tester',
      width: 150,
      render: (row) => (
        <Typography
          sx={{
            fontSize: 11.5,
            color: '#52635b',
            fontWeight: 600,
          }}
        >
          {row.tester}
        </Typography>
      ),
    },
    {
      id: 'total',
      label: 'Total',
      width: 80,
      render: (row) => (
        <Typography
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#27332e',
          }}
        >
          {row.total}
        </Typography>
      ),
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
            minWidth: 38,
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
            minWidth: 38,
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
      id: 'blocked',
      label: 'Blocked',
      width: 90,
      render: (row) => (
        <Chip
          label={row.blocked}
          size="small"
          sx={{
            height: 25,
            minWidth: 38,
            fontSize: 10.5,
            fontWeight: 700,
            backgroundColor:
              row.blocked > 0 ? '#fff5e6' : '#f5f7f6',
            color: row.blocked > 0 ? '#a36d18' : '#68756f',
            border: `1px solid ${
              row.blocked > 0 ? '#f0dfba' : '#dfe6e2'
            }`,
          }}
        />
      ),
    },
    {
      id: 'progress',
      label: 'Progress',
      width: 180,
      render: (row) => {
        const executed =
          row.passed + row.failed + row.blocked

        const progress = row.total
          ? Math.round((executed / row.total) * 100)
          : 0

        return (
          <Box sx={{ width: 155 }}>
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
                {executed}/{row.total} executed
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
        title="Test Execution"
        subtitle="Execute test suites and track testing results"
        rightContent={
          <Button
            variant="contained"
            startIcon={<PlayArrowOutlinedIcon />}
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
            Start Test Run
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
          title="Test Runs"
          value={stats.testRuns}
          subtitle="Total execution runs"
          icon={PlayArrowOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="Passed"
          value={stats.passed}
          subtitle="Successfully passed"
          icon={CheckCircleOutlineIcon}
          valueColor="#25805a"
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="Failed"
          value={stats.failed}
          subtitle="Failed test cases"
          icon={ErrorOutlineOutlinedIcon}
          valueColor="#c43d3d"
          iconColor="#c43d3d"
          iconBackground="#fff0f0"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          subtitle="Not yet executed"
          icon={PendingActionsOutlinedIcon}
          valueColor="#a36d18"
          iconColor="#a36d18"
          iconBackground="#fff5e6"
        />
      </Box>

      {/* Execution Table */}
      <CommonDataTable
        title="Test Execution Runs"
        columns={columns}
        rows={filteredExecutions}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search test suites..."
        filterValue={statusFilter}
        onFilterChange={setStatusFilter}
        filterOptions={[
          { label: 'All Status', value: 'All' },
          { label: 'Not Started', value: 'Not Started' },
          { label: 'In Progress', value: 'In Progress' },
          { label: 'Completed', value: 'Completed' },
        ]}
        actions={(row) => [
          {
            label: 'View',
            icon: <VisibilityOutlinedIcon fontSize="small" />,
            onClick: () => undefined,
          },
        ]}
        minWidth={1200}
      />
    </Box>
  )
}