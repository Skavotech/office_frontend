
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
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import SendOutlinedIcon from '@mui/icons-material/SendOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const emailCampaigns = [
  {
    id: 1,
    name: 'September Product Newsletter',
    client: 'ABC Technologies',
    recipients: '12,500',
    sent: '12,500',
    openRate: '42.8%',
    clickRate: '8.4%',
    date: '15 Sep 2026',
    status: 'Sent',
  },
  {
    id: 2,
    name: 'New Product Announcement',
    client: 'NP Industries',
    recipients: '8,400',
    sent: '0',
    openRate: '—',
    clickRate: '—',
    date: '18 Sep 2026',
    status: 'Scheduled',
  },
  {
    id: 3,
    name: 'Monthly Customer Update',
    client: 'RM Solutions',
    recipients: '6,200',
    sent: '6,200',
    openRate: '38.6%',
    clickRate: '6.2%',
    date: '10 Sep 2026',
    status: 'Sent',
  },
  {
    id: 4,
    name: 'Special Offer Campaign',
    client: 'Shah Enterprises',
    recipients: '5,800',
    sent: '0',
    openRate: '—',
    clickRate: '—',
    date: '25 Sep 2026',
    status: 'Draft',
  },
]

const statusStyles = {
  Sent: {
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

const EmailMarketing = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const totalCampaigns = emailCampaigns.length

  const totalEmailsSent = emailCampaigns.reduce(
    (total, campaign) =>
      total + Number(campaign.sent.replace(/,/g, '')),
    0,
  )

  const campaignsWithOpenRate = emailCampaigns.filter(
    (campaign) => campaign.openRate !== '—',
  )

  const campaignsWithClickRate = emailCampaigns.filter(
    (campaign) => campaign.clickRate !== '—',
  )

  const averageOpenRate =
    campaignsWithOpenRate.length > 0
      ? (
          campaignsWithOpenRate.reduce(
            (total, campaign) =>
              total + Number(campaign.openRate.replace('%', '')),
            0,
          ) / campaignsWithOpenRate.length
        ).toFixed(1)
      : '0.0'

  const averageClickRate =
    campaignsWithClickRate.length > 0
      ? (
          campaignsWithClickRate.reduce(
            (total, campaign) =>
              total + Number(campaign.clickRate.replace('%', '')),
            0,
          ) / campaignsWithClickRate.length
        ).toFixed(1)
      : '0.0'

  const filteredCampaigns = useMemo(() => {
    return emailCampaigns.filter((campaign) => {
      const searchValue = search.toLowerCase()

      const matchesSearch =
        campaign.name.toLowerCase().includes(searchValue) ||
        campaign.client.toLowerCase().includes(searchValue) ||
        campaign.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || campaign.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns = [
    {
      id: 'name',
      label: 'Campaign',
      width: 280,
      render: (row) => (
        <Box>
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
      id: 'recipients',
      label: 'Recipients',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 600,
            color: '#33443d',
          }}
        >
          {row.recipients}
        </Box>
      ),
    },
    {
      id: 'sent',
      label: 'Sent',
      width: 110,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 600,
            color: '#33443d',
          }}
        >
          {row.sent}
        </Box>
      ),
    },
    {
      id: 'openRate',
      label: 'Open Rate',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: row.openRate === '—' ? '#9aa7a1' : '#2f7e5d',
          }}
        >
          {row.openRate}
        </Box>
      ),
    },
    {
      id: 'clickRate',
      label: 'Click Rate',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: row.clickRate === '—' ? '#9aa7a1' : '#3d6f9f',
          }}
        >
          {row.clickRate}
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
        title="Email Marketing"
        subtitle="Create, schedule and track email marketing campaigns"
        icon={EmailOutlinedIcon}
        actionLabel="Create Campaign"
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
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Total Campaigns"
          value={totalCampaigns}
          subtitle="Email campaigns"
          icon={EmailOutlinedIcon}
        />

        <StatCard
          title="Emails Sent"
          value={`${(totalEmailsSent / 1000).toFixed(1)}K`}
          subtitle="Successfully delivered"
          icon={SendOutlinedIcon}
        />

        <StatCard
          title="Avg. Open Rate"
          value={`${averageOpenRate}%`}
          subtitle="Across sent campaigns"
          icon={TrendingUpOutlinedIcon}
        />

        <StatCard
          title="Avg. Click Rate"
          value={`${averageClickRate}%`}
          subtitle="Across sent campaigns"
          icon={TrendingUpOutlinedIcon}
        />
      </Box>

      {/* Campaign Table */}
      <CommonDataTable
        title="Email Campaigns"
        subtitle="Manage recipients, delivery status and campaign performance"
        icon={EmailOutlinedIcon}
        data={filteredCampaigns}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search campaigns..."
        countLabel="campaigns"
        filters={
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Status</InputLabel>

            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All Campaigns</MenuItem>
              <MenuItem value="Sent">Sent</MenuItem>
              <MenuItem value="Scheduled">Scheduled</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
            </Select>
          </FormControl>
        }
        actions={(row) => [
          {
            label: 'View campaign',
            icon: VisibilityOutlinedIcon,
            onClick: () => {},
          },
          {
            label: 'Edit campaign',
            icon: EditOutlinedIcon,
            onClick: () => {},
          },
        ]}
        emptyState="No email campaigns found."
        minWidth={1200}
      />
    </Box>
  )
}

export default EmailMarketing
