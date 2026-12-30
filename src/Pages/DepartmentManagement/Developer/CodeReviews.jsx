
import React, { useMemo, useState } from 'react'
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'

import ReviewsOutlinedIcon from '@mui/icons-material/RateReviewOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const reviews = [
  {
    id: 1,
    pr: 'PR-248',
    title: 'Add employee dashboard',
    repository: 'positiivplus-frontend',
    developer: 'Rahul Sharma',
    reviewer: 'Amit Patil',
    date: '14 Sep 2026',
    status: 'Pending',
  },
  {
    id: 2,
    pr: 'PR-247',
    title: 'Fix attendance validation',
    repository: 'positiivplus-backend',
    developer: 'Rahul Sharma',
    reviewer: 'Sneha Joshi',
    date: '13 Sep 2026',
    status: 'Changes Requested',
  },
  {
    id: 3,
    pr: 'PR-246',
    title: 'Leave module API',
    repository: 'positiivplus-backend',
    developer: 'Amit Patil',
    reviewer: 'Rahul Sharma',
    date: '12 Sep 2026',
    status: 'Approved',
  },
]

const statusStyles = {
  Pending: {
    backgroundColor: '#fff7e8',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  'Changes Requested': {
    backgroundColor: '#fff0f0',
    color: '#b45353',
    borderColor: '#f0d0d0',
  },
  Approved: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
}

export default function CodeReviews() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const searchValue = search.toLowerCase()

      const matchesSearch =
        review.pr.toLowerCase().includes(searchValue) ||
        review.title.toLowerCase().includes(searchValue) ||
        review.repository.toLowerCase().includes(searchValue) ||
        review.developer.toLowerCase().includes(searchValue) ||
        review.reviewer.toLowerCase().includes(searchValue) ||
        review.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || review.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'pr',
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
          {row.pr}
        </Box>
      ),
    },
    {
      id: 'title',
      label: 'Change',
      width: 270,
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
      width: 220,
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
      id: 'reviewer',
      label: 'Reviewer',
      width: 160,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
            fontWeight: 600,
          }}
        >
          {row.reviewer}
        </Box>
      ),
    },
    {
      id: 'date',
      label: 'Date',
      width: 130,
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
      width: 160,
      render: (row) => {
        const style =
          statusStyles[row.status] || statusStyles.Pending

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
        icon={ReviewsOutlinedIcon}
        title="Code Reviews"
        subtitle="Review pull requests and provide development feedback"
      />

      {/* Summary Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Pending Reviews"
          value="4"
          subtitle="Reviews awaiting action"
          icon={PendingActionsOutlinedIcon}
        />

        <StatCard
          title="Reviewed This Week"
          value="12"
          subtitle="Reviews completed"
          icon={ReviewsOutlinedIcon}
        />

        <StatCard
          title="Approved"
          value="9"
          subtitle="Pull requests approved"
          icon={CheckCircleOutlinedIcon}
        />
      </Box>

      {/* Review Requests */}
      <CommonDataTable
        title="Review Requests"
        subtitle="Track pull requests, developers, reviewers and review status"
        icon={ReviewsOutlinedIcon}
        data={filteredReviews}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search reviews..."
        countLabel="reviews"
        filters={
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Changes Requested">
                Changes Requested
              </MenuItem>
              <MenuItem value="Approved">Approved</MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'Open Review',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
          {
            label: 'Add Review',
            icon: EditNoteOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyState="No code reviews found."
        minWidth={1200}
      />
    </Box>
  )
}

