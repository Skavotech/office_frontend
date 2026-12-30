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

import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined'
//import ReleaseIcon from '@mui/icons-material/Release';
import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const releases = [
  {
    id: 1,
    version: 'v2.8.0',
    project: 'POSITIIVPLUS',
    releaseDate: '18 Sep 2026',
    testCases: 120,
    passed: 104,
    bugs: 12,
    blocker: 0,
    status: 'Testing',
  },
  {
    id: 2,
    version: 'v1.6.0',
    project: 'CRM Application',
    releaseDate: '15 Sep 2026',
    testCases: 86,
    passed: 81,
    bugs: 5,
    blocker: 0,
    status: 'Ready',
  },
  {
    id: 3,
    version: 'v1.3.0',
    project: 'HR Management',
    releaseDate: '10 Sep 2026',
    testCases: 74,
    passed: 74,
    bugs: 0,
    blocker: 0,
    status: 'Released',
  },
  {
    id: 4,
    version: 'v3.1.0',
    project: 'E-Commerce Platform',
    releaseDate: '25 Sep 2026',
    testCases: 110,
    passed: 42,
    bugs: 8,
    blocker: 2,
    status: 'Testing',
  },
]

const statusStyles = {
  Testing: {
    backgroundColor: '#fff5e6',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  Ready: {
    backgroundColor: '#edf5fb',
    color: '#2776a7',
    borderColor: '#cfe4f2',
  },
  Released: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
}

export default function Releases() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const upcomingReleases = releases.length

  const readyForRelease = releases.filter(
    (release) => release.status === 'Ready',
  ).length

  const openReleaseBugs = releases.reduce(
    (total, release) => total + release.bugs,
    0,
  )

  const testingReleases = releases.filter(
    (release) => release.status === 'Testing',
  ).length

  const filteredReleases = useMemo(() => {
    const searchValue = search.toLowerCase().trim()

    return releases.filter((release) => {
      const matchesSearch =
        release.version.toLowerCase().includes(searchValue) ||
        release.project.toLowerCase().includes(searchValue) ||
        release.releaseDate.toLowerCase().includes(searchValue) ||
        release.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || release.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'version',
      label: 'Version',
      width: 160,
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
            <RocketLaunchOutlinedIcon sx={{ fontSize: 18 }} />
          </Box>

          <Box
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#25352f',
            }}
          >
            {row.version}
          </Box>
        </Box>
      ),
    },

    {
      id: 'project',
      label: 'Project',
      width: 180,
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
      id: 'releaseDate',
      label: 'Release Date',
      width: 140,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
          }}
        >
          {row.releaseDate}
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
            fontWeight: 700,
            color: '#25352f',
          }}
        >
          {row.testCases}
        </Box>
      ),
    },

    {
      id: 'progress',
      label: 'QA Progress',
      width: 200,
      render: (row) => {
        const progress = row.testCases
          ? Math.round(
              (row.passed / row.testCases) * 100,
            )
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
                {row.passed} / {row.testCases}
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
      id: 'bugs',
      label: 'Open Bugs',
      width: 120,
      render: (row) => (
        <Chip
          label={row.bugs}
          size="small"
          sx={{
            height: 26,
            minWidth: 42,
            fontSize: 10.5,
            fontWeight: 700,
            borderRadius: 1.5,
            backgroundColor:
              row.bugs > 0 ? '#fff5e6' : '#eaf8f0',
            color:
              row.bugs > 0 ? '#a36d18' : '#25805a',
            border:
              row.bugs > 0
                ? '1px solid #f0dfba'
                : '1px solid #ccebd9',
          }}
        />
      ),
    },

    {
      id: 'blocker',
      label: 'Blockers',
      width: 110,
      render: (row) => (
        <Chip
          label={row.blocker}
          size="small"
          sx={{
            height: 26,
            minWidth: 42,
            fontSize: 10.5,
            fontWeight: 700,
            borderRadius: 1.5,
            backgroundColor:
              row.blocker > 0 ? '#fdecec' : '#eaf8f0',
            color:
              row.blocker > 0 ? '#c62828' : '#25805a',
            border:
              row.blocker > 0
                ? '1px solid #f3caca'
                : '1px solid #ccebd9',
          }}
        />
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
        icon={ScheduleOutlinedIcon}
        title="Releases"
        subtitle="Track release readiness and QA approval status"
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
          title="Upcoming Releases"
          value={upcomingReleases}
          subtitle="Total release versions"
          icon={RocketLaunchOutlinedIcon}
        />

        <StatCard
          title="Ready for Release"
          value={readyForRelease}
          subtitle="QA ready releases"
          icon={CheckCircleOutlinedIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
          valueColor="#25805a"
        />

        <StatCard
          title="Open Release Bugs"
          value={openReleaseBugs}
          subtitle="Bugs across releases"
          icon={BugReportOutlinedIcon}
          iconColor="#a36d18"
          iconBackground="#fff5e6"
          valueColor="#9a620c"
        />

        <StatCard
          title="Testing Releases"
          value={testingReleases}
          subtitle="Currently under testing"
          icon={ScheduleOutlinedIcon}
          iconColor="#2776a7"
          iconBackground="#edf5fb"
          valueColor="#2776a7"
        />
      </Box>

      <CommonDataTable
        title="Release List"
        subtitle="Monitor release readiness, QA progress, bugs and blockers"
        icon={ScheduleOutlinedIcon}
        data={filteredReleases}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search releases..."
        countLabel="releases"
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
              <MenuItem value="Ready">Ready</MenuItem>
              <MenuItem value="Released">Released</MenuItem>
            </Select>
          </FormControl>
        }
        actions={() => []}
        emptyState="No releases found."
        minWidth={1150}
      />
    </Box>
  )
}