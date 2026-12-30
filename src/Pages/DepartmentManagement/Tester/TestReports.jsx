import React, { useMemo, useState } from 'react'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'

import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'

import { PageHeader, CommonDataTable } from '../../../UILibrary'
import StatCard from '../CommonUI/StatCard'

const reports = [
  {
    id: 1,
    name: 'POSITIIVPLUS QA Report',
    project: 'POSITIIVPLUS',
    total: 120,
    passed: 104,
    failed: 12,
    blocked: 4,
    passRate: 86.7,
    date: '14 Sep 2026',
    status: 'Ready',
  },
  {
    id: 2,
    name: 'CRM QA Report',
    project: 'CRM Application',
    total: 86,
    passed: 81,
    failed: 5,
    blocked: 0,
    passRate: 94.2,
    date: '12 Sep 2026',
    status: 'Published',
  },
  {
    id: 3,
    name: 'HR QA Report',
    project: 'HR Management',
    total: 74,
    passed: 68,
    failed: 4,
    blocked: 2,
    passRate: 91.9,
    date: '10 Sep 2026',
    status: 'Published',
  },
]

const getStatusStyle = (status) => {
  const styles = {
    Ready: {
      backgroundColor: '#edf5fb',
      color: '#2776a7',
      borderColor: '#cfe4f2',
    },
    Published: {
      backgroundColor: '#eaf8f0',
      color: '#25805a',
      borderColor: '#ccebd9',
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

export default function TestReports() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const stats = useMemo(() => {
    const totalReports = reports.length

    const totalPassed = reports.reduce(
      (sum, report) => sum + report.passed,
      0
    )

    const totalBugs = reports.reduce(
      (sum, report) => sum + report.failed,
      0
    )

    const averagePassRate =
      reports.length > 0
        ? (
            reports.reduce(
              (sum, report) => sum + report.passRate,
              0
            ) / reports.length
          ).toFixed(1)
        : 0

    return {
      totalReports,
      totalPassed,
      totalBugs,
      averagePassRate,
    }
  }, [])

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        !search ||
        report.name.toLowerCase().includes(searchText) ||
        report.project.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'All' || report.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  const columns = [
    {
      id: 'name',
      label: 'Report',
      width: 270,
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
            <AssessmentOutlinedIcon sx={{ fontSize: 18 }} />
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
      id: 'total',
      label: 'Total Cases',
      width: 105,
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
      id: 'blocked',
      label: 'Blocked',
      width: 90,
      render: (row) => (
        <Chip
          label={row.blocked}
          size="small"
          sx={{
            height: 25,
            minWidth: 40,
            fontSize: 10.5,
            fontWeight: 700,
            backgroundColor:
              row.blocked > 0 ? '#fff5e6' : '#f5f7f6',
            color:
              row.blocked > 0 ? '#a36d18' : '#68756f',
            border: `1px solid ${
              row.blocked > 0 ? '#f0dfba' : '#dfe6e2'
            }`,
          }}
        />
      ),
    },

    {
      id: 'passRate',
      label: 'Pass Rate',
      width: 180,
      render: (row) => (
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
              QA Progress
            </Typography>

            <Typography
              sx={{
                fontSize: 10.5,
                color: '#2f7e5d',
                fontWeight: 700,
              }}
            >
              {row.passRate}%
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
                width: `${row.passRate}%`,
                height: '100%',
                borderRadius: 5,
                backgroundColor: '#2f7e5d',
              }}
            />
          </Box>
        </Box>
      ),
    },

    {
      id: 'date',
      label: 'Date',
      width: 120,
      render: (row) => (
        <Typography
          sx={{
            fontSize: 11.5,
            color: '#66756e',
            fontWeight: 600,
          }}
        >
          {row.date}
        </Typography>
      ),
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
        title="Test Reports"
        subtitle="Review testing results and quality metrics"
        rightContent={
          <Button
            variant="contained"
            startIcon={<DownloadOutlinedIcon />}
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
            Generate Report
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
          title="Total Reports"
          value={stats.totalReports}
          subtitle="QA reports generated"
          icon={AssessmentOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="Average Pass Rate"
          value={`${stats.averagePassRate}%`}
          subtitle="Across all reports"
          icon={TrendingUpOutlinedIcon}
          valueColor="#25805a"
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="Passed Cases"
          value={stats.totalPassed}
          subtitle="Successfully passed"
          icon={CheckCircleOutlineIcon}
          valueColor="#25805a"
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="Open Bugs"
          value={stats.totalBugs}
          subtitle="Failed cases requiring attention"
          icon={BugReportOutlinedIcon}
          valueColor="#c43d3d"
          iconColor="#c43d3d"
          iconBackground="#fff0f0"
        />
      </Box>

      {/* Reports Table */}
      <CommonDataTable
        title="QA Reports"
        columns={columns}
        rows={filteredReports}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search reports..."
        filterValue={statusFilter}
        onFilterChange={setStatusFilter}
        filterOptions={[
          { label: 'All Status', value: 'All' },
          { label: 'Ready', value: 'Ready' },
          { label: 'Published', value: 'Published' },
        ]}
        actions={(row) => [
          {
            label: 'View',
            icon: <VisibilityOutlinedIcon fontSize="small" />,
            onClick: () => undefined,
          },
        ]}
        minWidth={1250}
      />
    </Box>
  )
}