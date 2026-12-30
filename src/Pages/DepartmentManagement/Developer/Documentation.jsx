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
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined'
import DraftsOutlinedIcon from '@mui/icons-material/DraftsOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const documents = [
  {
    id: 1,
    title: 'Employee Management API',
    type: 'API Documentation',
    project: 'HR Management',
    author: 'Rahul Sharma',
    updated: '14 Sep 2026',
    status: 'Published',
  },
  {
    id: 2,
    title: 'Authentication Flow',
    type: 'Technical Documentation',
    project: 'POSITIIVPLUS',
    author: 'Amit Patil',
    updated: '13 Sep 2026',
    status: 'Published',
  },
  {
    id: 3,
    title: 'Leave Management Guide',
    type: 'Development Guide',
    project: 'HR Management',
    author: 'Rahul Sharma',
    updated: '12 Sep 2026',
    status: 'Draft',
  },
  {
    id: 4,
    title: 'Database Architecture',
    type: 'Technical Documentation',
    project: 'POSITIIVPLUS',
    author: 'Sneha Joshi',
    updated: '10 Sep 2026',
    status: 'Review',
  },
  {
    id: 5,
    title: 'Deployment Guide',
    type: 'Development Guide',
    project: 'CRM Application',
    author: 'Rahul Sharma',
    updated: '08 Sep 2026',
    status: 'Published',
  },
]

const statusStyles = {
  Published: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
  Review: {
    backgroundColor: '#fff7e8',
    color: '#a36d18',
    borderColor: '#f0dfba',
  },
  Draft: {
    backgroundColor: '#f5f6f8',
    color: '#6b7280',
    borderColor: '#e1e5ea',
  },
}

export default function Documentation() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const publishedCount = documents.filter(
    (doc) => doc.status === 'Published',
  ).length

  const draftCount = documents.filter(
    (doc) => doc.status === 'Draft',
  ).length

  const reviewCount = documents.filter(
    (doc) => doc.status === 'Review',
  ).length

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const searchValue = search.toLowerCase()

      const matchesSearch =
        doc.title.toLowerCase().includes(searchValue) ||
        doc.type.toLowerCase().includes(searchValue) ||
        doc.project.toLowerCase().includes(searchValue) ||
        doc.author.toLowerCase().includes(searchValue) ||
        doc.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || doc.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'title',
      label: 'Document',
      width: 290,
      render: (row) => (
        <Box>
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
              <DescriptionOutlinedIcon sx={{ fontSize: 18 }} />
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
        </Box>
      ),
    },
    {
      id: 'type',
      label: 'Type',
      width: 190,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
          }}
        >
          {row.type}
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
      id: 'updated',
      label: 'Last Updated',
      width: 140,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#596861',
          }}
        >
          {row.updated}
        </Box>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      width: 130,
      render: (row) => {
        const style =
          statusStyles[row.status] || statusStyles.Draft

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
        icon={DescriptionOutlinedIcon}
        title="Documentation"
        subtitle="Manage technical and project documentation"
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
                boxShadow:
                  '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Add Documentation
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
          title="Total Documents"
          value={documents.length}
          subtitle="All documentation"
          icon={DescriptionOutlinedIcon}
        />

        <StatCard
          title="Published"
          value={publishedCount}
          subtitle="Published documents"
          icon={CheckCircleOutlinedIcon}
        />

        <StatCard
          title="Under Review"
          value={reviewCount}
          subtitle="Awaiting review"
          icon={RateReviewOutlinedIcon}
        />

        <StatCard
          title="Drafts"
          value={draftCount}
          subtitle="Documents in draft"
          icon={DraftsOutlinedIcon}
        />
      </Box>

      {/* Documentation Table */}
      <CommonDataTable
        title="Documentation List"
        subtitle="Manage technical guides, API documentation and project documents"
        icon={DescriptionOutlinedIcon}
        data={filteredDocuments}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search documentation..."
        countLabel="documents"
        filters={
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Published">Published</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
              <MenuItem value="Review">Review</MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'View documentation',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
          {
            label: 'Edit documentation',
            icon: EditOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyState="No documentation found."
        minWidth={1150}
      />
    </Box>
  )
}

