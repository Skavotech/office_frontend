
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
import MergeOutlinedIcon from '@mui/icons-material/MergeType'
import ReviewsOutlinedIcon from '@mui/icons-material/RateReview'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircle'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const pullRequests = [
  {
    id: 'PR-248',
    title: 'Add employee dashboard',
    repository: 'positiivplus-frontend',
    source: 'feature/employee-dashboard',
    target: 'development',
    author: 'Rahul Sharma',
    reviewers: 2,
    status: 'Open',
  },
  {
    id: 'PR-247',
    title: 'Fix attendance validation',
    repository: 'positiivplus-backend',
    source: 'fix/attendance',
    target: 'development',
    author: 'Rahul Sharma',
    reviewers: 2,
    status: 'Under Review',
  },
  {
    id: 'PR-246',
    title: 'Leave module API',
    repository: 'positiivplus-backend',
    source: 'feature/leave-api',
    target: 'development',
    author: 'Amit Patil',
    reviewers: 3,
    status: 'Approved',
  },
  {
    id: 'PR-245',
    title: 'Update CRM UI',
    repository: 'crm-application',
    source: 'feature/crm-ui',
    target: 'main',
    author: 'Sneha Joshi',
    reviewers: 2,
    status: 'Merged',
  },
]

const statusStyles = {
  Open: {
    backgroundColor: '#edf5f1',
    color: '#2f7e5d',
    borderColor: '#d4e8dd',
  },
  'Under Review': {
    backgroundColor: '#fff7e8',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  Approved: {
    backgroundColor: '#edf5ff',
    color: '#3d6f9f',
    borderColor: '#d5e5f7',
  },
  Merged: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
}

export default function PullRequests() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filteredPullRequests = useMemo(() => {
    return pullRequests.filter((pr) => {
      const searchValue = search.toLowerCase()

      const matchesSearch =
        pr.id.toLowerCase().includes(searchValue) ||
        pr.title.toLowerCase().includes(searchValue) ||
        pr.repository.toLowerCase().includes(searchValue) ||
        pr.source.toLowerCase().includes(searchValue) ||
        pr.target.toLowerCase().includes(searchValue) ||
        pr.author.toLowerCase().includes(searchValue) ||
        pr.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || pr.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'id',
      label: 'PR',
      width: 100,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 800,
            color: '#2f7e5d',
          }}
        >
          {row.id}
        </Box>
      ),
    },
    {
      id: 'title',
      label: 'Title',
      width: 260,
      render: (row) => (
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
      ),
    },
    {
      id: 'repository',
      label: 'Repository',
      width: 210,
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
            fontFamily: 'monospace',
          }}
        >
          {row.repository}
        </Box>
      ),
    },
    {
      id: 'sourceTarget',
      label: 'Source → Target',
      width: 270,
      render: (row) => (
        <Box>
          <Box
            sx={{
              fontSize: 11,
              fontWeight: 600,
              color: '#33443d',
              fontFamily: 'monospace',
            }}
          >
            {row.source}
          </Box>

          <Box
            sx={{
              fontSize: 11,
              color: '#8a9993',
              mt: 0.4,
              fontFamily: 'monospace',
            }}
          >
            → {row.target}
          </Box>
        </Box>
      ),
    },
    {
      id: 'author',
      label: 'Author',
      width: 150,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
            fontWeight: 600,
          }}
        >
          {row.author}
        </Box>
      ),
    },
    {
      id: 'reviewers',
      label: 'Reviewers',
      width: 110,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#33443d',
          }}
        >
          {row.reviewers}
        </Box>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      width: 140,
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
    <Box sx={{ p: 0 }}>
      <PageHeader
        icon={MergeOutlinedIcon}
        title="Pull Requests"
        subtitle="Create and track your code pull requests"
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
              boxShadow: '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow: '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Create Pull Request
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
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="My PRs"
          value="8"
          subtitle="Pull requests created"
          icon={ReviewsOutlinedIcon}
        />

        <StatCard
          title="Open"
          value="3"
          subtitle="Currently open"
          icon={ReviewsOutlinedIcon}
        />

        <StatCard
          title="Approved"
          value="2"
          subtitle="Ready to merge"
          icon={CheckCircleOutlinedIcon}
        />

        <StatCard
          title="Merged"
          value="12"
          subtitle="Successfully merged"
          icon={MergeOutlinedIcon}
        />
      </Box>

      {/* Pull Request Table */}
      <CommonDataTable
        title="Pull Request List"
        subtitle="Review branches, authors, reviewers and merge status"
        icon={MergeOutlinedIcon}
        data={filteredPullRequests}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search pull requests..."
        countLabel="pull requests"
        filters={
          <FormControl size="small" sx={{ minWidth: 170 }}>
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="Under Review">
                Under Review
              </MenuItem>
              <MenuItem value="Approved">Approved</MenuItem>
              <MenuItem value="Merged">Merged</MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'View PR',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyState="No pull requests found."
        minWidth={1250}
      />
    </Box>
  )
}
