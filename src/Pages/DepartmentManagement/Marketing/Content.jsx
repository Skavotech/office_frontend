import React, { useMemo, useState } from 'react'
import { Box, Chip, FormControl, InputLabel, MenuItem, Select, Stack } from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const contentData = [
  {
    id: 1,
    title: '10 Benefits of Digital Transformation',
    type: 'Blog',
    client: 'ABC Technologies',
    assigned: 'Rahul Sharma',
    dueDate: '18 Sep 2026',
    status: 'In Review',
  },
  {
    id: 2,
    title: 'Product Feature Article',
    type: 'Article',
    client: 'NP Industries',
    assigned: 'Priya Singh',
    dueDate: '20 Sep 2026',
    status: 'In Progress',
  },
  {
    id: 3,
    title: 'Social Media Copy - September',
    type: 'Social Copy',
    client: 'RM Solutions',
    assigned: 'Neha Verma',
    dueDate: '17 Sep 2026',
    status: 'Completed',
  },
  {
    id: 4,
    title: 'Landing Page Content',
    type: 'Website',
    client: 'Shah Enterprises',
    assigned: 'Amit Patil',
    dueDate: '22 Sep 2026',
    status: 'Pending',
  },
]

const getStatusStyles = (status) => {
  switch (status) {
    case 'Completed':
      return {
        backgroundColor: '#eaf8f0',
        color: '#25805a',
        borderColor: '#ccebd9',
      }

    case 'In Review':
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }

    case 'In Progress':
      return {
        backgroundColor: '#edf5ff',
        color: '#3d6f9f',
        borderColor: '#d5e5f7',
      }

    default:
      return {
        backgroundColor: '#f5f6f8',
        color: '#6b7280',
        borderColor: '#e1e5ea',
      }
  }
}

const Content = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredContent = useMemo(() => {
    return contentData.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.type.toLowerCase().includes(search.toLowerCase()) ||
        item.client.toLowerCase().includes(search.toLowerCase()) ||
        item.assigned.toLowerCase().includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' || item.status === filter

      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  const totalContent = contentData.length

  const inProgressContent = contentData.filter(
    (item) => item.status === 'In Progress',
  ).length

  const completedContent = contentData.filter(
    (item) => item.status === 'Completed',
  ).length

  const inReviewContent = contentData.filter(
    (item) => item.status === 'In Review',
  ).length

  const columns = [
    {
      id: 'title',
      label: 'Content',
      width: 280,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#26352f',
            lineHeight: 1.5,
          }}
        >
          {row.title}
        </Box>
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
            borderRadius: 1.5,
            fontSize: 10.5,
            fontWeight: 600,
            color: '#587267',
            borderColor: '#d8e4dd',
            backgroundColor: '#f8fbf9',
          }}
        />
      ),
    },
    {
      id: 'client',
      label: 'Client',
      width: 170,
      render: (row) => (
        <Box sx={{ fontSize: 12, color: '#53665d' }}>
          {row.client}
        </Box>
      ),
    },
    {
      id: 'assigned',
      label: 'Assigned To',
      width: 150,
      render: (row) => (
        <Box sx={{ fontSize: 12, color: '#53665d' }}>
          {row.assigned}
        </Box>
      ),
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      width: 130,
      render: (row) => (
        <Box sx={{ fontSize: 12, color: '#53665d' }}>
          {row.dueDate}
        </Box>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      width: 130,
      render: (row) => (
        <Chip
          label={row.status}
          size="small"
          variant="outlined"
          sx={{
            height: 26,
            borderRadius: 1.5,
            fontSize: 10.5,
            fontWeight: 700,
            ...getStatusStyles(row.status),
          }}
        />
      ),
    },
  ]

  return (
    <Box>
      <PageHeader
        icon={ArticleOutlinedIcon}
        title="Content"
        subtitle="Manage blogs, articles, website content and social copy"
        rightContent={
          <Box
            component="button"
            type="button"
            onClick={() => {}}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              minHeight: 40,
              px: 2,
              border: 0,
              borderRadius: 2,
              color: '#fff',
              backgroundColor: '#2f7e5d',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow: '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            <AddOutlinedIcon sx={{ fontSize: 18 }} />
            Add Content
          </Box>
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
          title="Total Content"
          value={totalContent}
          subtitle="All content items"
          icon={ArticleOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="In Progress"
          value={inProgressContent}
          subtitle="Currently being prepared"
          icon={PendingActionsOutlinedIcon}
          iconColor="#3d6f9f"
          iconBackground="#edf5ff"
        />

        <StatCard
          title="In Review"
          value={inReviewContent}
          subtitle="Awaiting review"
          icon={RateReviewOutlinedIcon}
          iconColor="#a36d18"
          iconBackground="#fff7e8"
        />

        <StatCard
          title="Completed"
          value={completedContent}
          subtitle="Successfully completed"
          icon={CheckCircleOutlineIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />
      </Box>

      <CommonDataTable
        title="Content List"
        subtitle="Manage blogs, articles, website content and social copy"
        icon={ArticleOutlinedIcon}
        data={filteredContent}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search content..."
        countLabel={`${filteredContent.length} of ${contentData.length} content items`}
        filters={
          <FormControl
            size="small"
            sx={{
              minWidth: 165,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                fontSize: 12,
                backgroundColor: '#fff',
              },
              '& .MuiInputLabel-root': {
                fontSize: 12,
              },
            }}
          >
            <InputLabel>Status</InputLabel>

            <Select
              value={filter}
              label="Status"
              onChange={(event) => setFilter(event.target.value)}
            >
              <MenuItem value="All">All Content</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="In Review">In Review</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'View content',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
          {
            label: 'Edit content',
            icon: EditOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyTitle="No content found"
        emptyMessage="Try changing your search or filter criteria."
        emptyIcon={ArticleOutlinedIcon}
        minWidth={1100}
      />
    </Box>
  )
}

export default Content
