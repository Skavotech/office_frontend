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
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined'
import PlayCircleOutlineOutlinedIcon from '@mui/icons-material/PlayCircleOutlineOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const regressionRuns = [
  {
    id: 1,
    name: 'Release 2.8 Regression',
    project: 'POSITIIVPLUS',
    cases: 120,
    executed: 108,
    passed: 96,
    failed: 12,
    date: '14 Sep 2026',
    status: 'Running',
  },
  {
    id: 2,
    name: 'CRM September Regression',
    project: 'CRM Application',
    cases: 86,
    executed: 86,
    passed: 81,
    failed: 5,
    date: '12 Sep 2026',
    status: 'Completed',
  },
  {
    id: 3,
    name: 'HR Release Regression',
    project: 'HR Management',
    cases: 74,
    executed: 0,
    passed: 0,
    failed: 0,
    date: '16 Sep 2026',
    status: 'Planned',
  },
]

const statusStyles = {
  Running: {
    backgroundColor: '#fff5e6',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  Completed: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
  Planned: {
    backgroundColor: '#f5f6f8',
    color: '#6b7280',
    borderColor: '#e1e5ea',
  },
}

export default function Regression() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const totalRuns = regressionRuns.length

  const totalExecuted = regressionRuns.reduce(
    (total, run) => total + run.executed,
    0,
  )

  const totalPassed = regressionRuns.reduce(
    (total, run) => total + run.passed,
    0,
  )

  const totalFailed = regressionRuns.reduce(
    (total, run) => total + run.failed,
    0,
  )

  const runningCount = regressionRuns.filter(
    (run) => run.status === 'Running',
  ).length

  const completedCases = totalPassed + totalFailed

  const passRate = completedCases
    ? ((totalPassed / completedCases) * 100).toFixed(1)
    : '0.0'

  const filteredRuns = useMemo(() => {
    const searchValue = search.toLowerCase().trim()

    return regressionRuns.filter((run) => {
      const matchesSearch =
        run.name.toLowerCase().includes(searchValue) ||
        run.project.toLowerCase().includes(searchValue) ||
        run.date.toLowerCase().includes(searchValue) ||
        run.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || run.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'name',
      label: 'Regression',
      width: 280,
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
            <RestartAltOutlinedIcon sx={{ fontSize: 18 }} />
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
      id: 'cases',
      label: 'Test Cases',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#25352f',
          }}
        >
          {row.cases}
        </Box>
      ),
    },

    {
      id: 'progress',
      label: 'Progress',
      width: 200,
      render: (row) => {
        const progress = row.cases
          ? Math.round((row.executed / row.cases) * 100)
          : 0

        return (
          <Box sx={{ minWidth: 160 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 0.6,
              }}
            >
              <Box
                sx={{
                  fontSize: 11,
                  color: '#596861',
                }}
              >
                {row.executed} / {row.cases}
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
      id: 'date',
      label: 'Date',
      width: 140,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
          }}
        >
          {row.date}
        </Box>
      ),
    },

    {
      id: 'status',
      label: 'Status',
      width: 130,
      render: (row) => {
        const style =
          statusStyles[row.status] || statusStyles.Planned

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
    <Box sx={{ p: 0 }}>
      <PageHeader
        icon={RestartAltOutlinedIcon}
        title="Regression"
        subtitle="Manage regression testing cycles and results"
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
            Start Regression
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
          title="Regression Runs"
          value={totalRuns}
          subtitle="Total regression cycles"
          icon={RestartAltOutlinedIcon}
        />

        <StatCard
          title="Pass Rate"
          value={`${passRate}%`}
          subtitle={`${totalPassed} test cases passed`}
          icon={CheckCircleOutlinedIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
          valueColor="#25805a"
        />

        <StatCard
          title="Failed Cases"
          value={totalFailed}
          subtitle="Failed regression cases"
          icon={ErrorOutlineOutlinedIcon}
          iconColor="#c62828"
          iconBackground="#fdecec"
          valueColor="#c62828"
        />

        <StatCard
          title="Running"
          value={runningCount}
          subtitle={`${totalExecuted} cases executed`}
          icon={PlayCircleOutlineOutlinedIcon}
          iconColor="#a36d18"
          iconBackground="#fff5e6"
          valueColor="#9a620c"
        />
      </Box>

      <CommonDataTable
        title="Regression Runs"
        subtitle="Monitor regression execution, test results and pass rates"
        icon={RestartAltOutlinedIcon}
        data={filteredRuns}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search regression runs..."
        countLabel="runs"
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
              <MenuItem value="Planned">Planned</MenuItem>
              <MenuItem value="Running">Running</MenuItem>
              <MenuItem value="Completed">
                Completed
              </MenuItem>
            </Select>
          </FormControl>
        }
        actions={() => []}
        emptyState="No regression runs found."
        minWidth={1150}
      />
    </Box>
  )
}