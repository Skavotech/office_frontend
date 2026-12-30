import React, { useMemo, useState } from 'react'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'

import AddIcon from '@mui/icons-material/Add'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'

import { PageHeader, CommonDataTable } from '../../../UILibrary'
import StatCard from '../CommonUI/StatCard'

const testCases = [
  {
    id: 'TC-1001',
    title: 'Verify employee login',
    project: 'POSITIIVPLUS',
    module: 'Authentication',
    type: 'Functional',
    priority: 'High',
    status: 'Passed',
  },
  {
    id: 'TC-1002',
    title: 'Verify invalid password',
    project: 'POSITIIVPLUS',
    module: 'Authentication',
    type: 'Negative',
    priority: 'High',
    status: 'Failed',
  },
  {
    id: 'TC-1003',
    title: 'Create new employee',
    project: 'HR Management',
    module: 'Employees',
    type: 'Functional',
    priority: 'Medium',
    status: 'Passed',
  },
  {
    id: 'TC-1004',
    title: 'Validate leave balance',
    project: 'HR Management',
    module: 'Leave',
    type: 'Regression',
    priority: 'Medium',
    status: 'Pending',
  },
]

const getStatusStyle = (status) => {
  const styles = {
    Passed: {
      backgroundColor: '#eaf8f0',
      color: '#25805a',
      borderColor: '#ccebd9',
    },
    Failed: {
      backgroundColor: '#fff0f0',
      color: '#c43d3d',
      borderColor: '#f1cccc',
    },
    Pending: {
      backgroundColor: '#fff5e6',
      color: '#a36d18',
      borderColor: '#f0dfba',
    },
  }

  return styles[status] || {
    backgroundColor: '#f5f7f6',
    color: '#68756f',
    borderColor: '#dfe6e2',
  }
}

const getPriorityStyle = (priority) => {
  const styles = {
    High: {
      backgroundColor: '#fff5e6',
      color: '#a36d18',
      borderColor: '#f0dfba',
    },
    Medium: {
      backgroundColor: '#edf5fb',
      color: '#2776a7',
      borderColor: '#cfe4f2',
    },
    Low: {
      backgroundColor: '#f5f7f6',
      color: '#68756f',
      borderColor: '#dfe6e2',
    },
  }

  return styles[priority] || styles.Low
}

export default function TestCases() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const stats = useMemo(() => {
    const total = testCases.length
    const passed = testCases.filter(
      (testCase) => testCase.status === 'Passed'
    ).length
    const failed = testCases.filter(
      (testCase) => testCase.status === 'Failed'
    ).length
    const pending = testCases.filter(
      (testCase) => testCase.status === 'Pending'
    ).length

    return {
      total,
      passed,
      failed,
      pending,
    }
  }, [])

  const filteredTestCases = useMemo(() => {
    return testCases.filter((testCase) => {
      const matchesSearch =
        !search ||
        testCase.id.toLowerCase().includes(search.toLowerCase()) ||
        testCase.title.toLowerCase().includes(search.toLowerCase()) ||
        testCase.project.toLowerCase().includes(search.toLowerCase()) ||
        testCase.module.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === 'All' || testCase.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  const columns = [
    {
      id: 'id',
      label: 'ID',
      width: 110,
      render: (row) => (
        <Typography
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#2f7e5d',
          }}
        >
          {row.id}
        </Typography>
      ),
    },
    {
      id: 'title',
      label: 'Test Case',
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

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 700,
                color: '#27332e',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {row.title}
            </Typography>
          </Box>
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
      id: 'module',
      label: 'Module',
      width: 150,
      render: (row) => (
        <Typography
          sx={{
            fontSize: 11.5,
            color: '#66756e',
            fontWeight: 600,
          }}
        >
          {row.module}
        </Typography>
      ),
    },
    {
      id: 'type',
      label: 'Type',
      width: 130,
      render: (row) => (
        <Chip
          label={row.type}
          size="small"
          variant="outlined"
          sx={{
            height: 25,
            fontSize: 10.5,
            fontWeight: 600,
            borderColor: '#d9e3de',
            color: '#617069',
            backgroundColor: '#fff',
          }}
        />
      ),
    },
    {
      id: 'priority',
      label: 'Priority',
      width: 110,
      render: (row) => {
        const style = getPriorityStyle(row.priority)

        return (
          <Chip
            label={row.priority}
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
    {
      id: 'status',
      label: 'Status',
      width: 120,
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
        title="Test Cases"
        subtitle="Create and manage functional, negative and regression test cases"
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
              boxShadow: '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow: '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Create Test Case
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
          title="Total Test Cases"
          value={stats.total}
          subtitle="All test cases"
          icon={AssignmentOutlinedIcon}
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
          subtitle="Require attention"
          icon={WarningAmberOutlinedIcon}
          valueColor="#c43d3d"
          iconColor="#c43d3d"
          iconBackground="#fff0f0"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          subtitle="Awaiting execution"
          icon={PendingActionsOutlinedIcon}
          valueColor="#a36d18"
          iconColor="#a36d18"
          iconBackground="#fff5e6"
        />
      </Box>

      {/* Test Case Table */}
      <CommonDataTable
        title="Test Case List"
        columns={columns}
        rows={filteredTestCases}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search test cases..."
        filterValue={statusFilter}
        onFilterChange={setStatusFilter}
        filterOptions={[
          { label: 'All Status', value: 'All' },
          { label: 'Passed', value: 'Passed' },
          { label: 'Failed', value: 'Failed' },
          { label: 'Pending', value: 'Pending' },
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
        minWidth={1150}
      />
    </Box>
  )
}