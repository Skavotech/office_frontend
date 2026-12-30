import React, { useMemo, useState } from 'react'
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import InstagramIcon from '@mui/icons-material/Instagram'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const socialPosts = [
  {
    id: 1,
    title: 'New Product Launch',
    platform: 'Instagram',
    client: 'ABC Technologies',
    date: '16 Sep 2026',
    likes: 428,
    reach: '12.5K',
    status: 'Published',
  },
  {
    id: 2,
    title: 'Industry Tips',
    platform: 'LinkedIn',
    client: 'NP Industries',
    date: '17 Sep 2026',
    likes: 215,
    reach: '8.4K',
    status: 'Scheduled',
  },
  {
    id: 3,
    title: 'Customer Success Story',
    platform: 'Facebook',
    client: 'RM Solutions',
    date: '15 Sep 2026',
    likes: 182,
    reach: '6.8K',
    status: 'Published',
  },
  {
    id: 4,
    title: 'Weekend Promotion',
    platform: 'Instagram',
    client: 'Shah Enterprises',
    date: '20 Sep 2026',
    likes: 0,
    reach: '—',
    status: 'Draft',
  },
]

const statusStyles = {
  Published: {
    backgroundColor: '#eaf8f0',
    color: '#25805a',
    borderColor: '#ccebd9',
  },
  Scheduled: {
    backgroundColor: '#edf5ff',
    color: '#3d6f9f',
    borderColor: '#d5e5f7',
  },
  Draft: {
    backgroundColor: '#f5f6f8',
    color: '#6b7280',
    borderColor: '#e1e5ea',
  },
}

const platformStyles = {
  Instagram: {
    backgroundColor: '#fdf0f6',
    color: '#b34d78',
  },
  LinkedIn: {
    backgroundColor: '#edf5ff',
    color: '#3d6f9f',
  },
  Facebook: {
    backgroundColor: '#eef4ff',
    color: '#496fa8',
  },
}

const SocialMedia = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filteredPosts = useMemo(() => {
    return socialPosts.filter((post) => {
      const searchValue = search.toLowerCase()

      const matchesSearch =
        post.title.toLowerCase().includes(searchValue) ||
        post.platform.toLowerCase().includes(searchValue) ||
        post.client.toLowerCase().includes(searchValue) ||
        post.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || post.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'title',
      label: 'Post',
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
      id: 'platform',
      label: 'Platform',
      width: 140,
      render: (row) => {
        const style =
          platformStyles[row.platform] || {
            backgroundColor: '#f5f6f8',
            color: '#6b7280',
          }

        return (
          <Chip
            label={row.platform}
            size="small"
            sx={{
              height: 26,
              fontSize: 10.5,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: style.backgroundColor,
              color: style.color,
            }}
          />
        )
      },
    },
    {
      id: 'client',
      label: 'Client',
      width: 180,
      render: (row) => (
        <Box sx={{ fontSize: 12, color: '#596861' }}>
          {row.client}
        </Box>
      ),
    },
    {
      id: 'date',
      label: 'Date',
      width: 130,
      render: (row) => (
        <Box sx={{ fontSize: 12, color: '#596861' }}>
          {row.date}
        </Box>
      ),
    },
    {
      id: 'likes',
      label: 'Likes',
      width: 100,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#33443d',
          }}
        >
          {row.likes.toLocaleString()}
        </Box>
      ),
    },
    {
      id: 'reach',
      label: 'Reach',
      width: 110,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#2f7e5d',
          }}
        >
          {row.reach}
        </Box>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      width: 120,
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
        title="Social Media"
        subtitle="Manage social media posts, publishing and performance"
        icon={InstagramIcon}
        actionLabel="Create Post"
        actionIcon={AddOutlinedIcon}
        onAction={() => {}}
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
          title="Posts This Month"
          value="48"
          subtitle="Published and scheduled"
          icon={InstagramIcon}
        />

        <StatCard
          title="Total Reach"
          value="128K"
          subtitle="Across social platforms"
          icon={PeopleOutlineIcon}
        />

        <StatCard
          title="Engagement"
          value="6.8%"
          subtitle="Average engagement rate"
          icon={ThumbUpAltOutlinedIcon}
        />
      </Box>

      {/* Social Posts Table */}
      <CommonDataTable
        title="Social Media Posts"
        subtitle="Manage publishing schedules, platforms and post performance"
        icon={InstagramIcon}
        data={filteredPosts}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search posts..."
        countLabel="posts"
        filters={
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All Posts</MenuItem>
              <MenuItem value="Published">Published</MenuItem>
              <MenuItem value="Scheduled">Scheduled</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'View post',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
          {
            label: 'Edit post',
            icon: EditOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyState="No social media posts found."
        minWidth={1100}
      />
    </Box>
  )
}

export default SocialMedia

