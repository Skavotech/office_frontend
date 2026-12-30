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
import AdsClickOutlinedIcon from '@mui/icons-material/AdsClickOutlined'
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const ads = [
  {
    id: 1,
    campaign: 'ABC Lead Generation',
    platform: 'Google Ads',
    budget: '₹50,000',
    spent: '₹32,500',
    clicks: 1842,
    leads: 84,
    ctr: '4.8%',
    status: 'Active',
  },
  {
    id: 2,
    campaign: 'NP Product Promotion',
    platform: 'Meta Ads',
    budget: '₹40,000',
    spent: '₹27,800',
    clicks: 2156,
    leads: 62,
    ctr: '5.2%',
    status: 'Active',
  },
  {
    id: 3,
    campaign: 'RM B2B Campaign',
    platform: 'LinkedIn Ads',
    budget: '₹60,000',
    spent: '₹60,000',
    clicks: 1240,
    leads: 48,
    ctr: '3.9%',
    status: 'Completed',
  },
  {
    id: 4,
    campaign: 'Brand Awareness',
    platform: 'Meta Ads',
    budget: '₹30,000',
    spent: '₹0',
    clicks: 0,
    leads: 0,
    ctr: '0%',
    status: 'Draft',
  },
]

const getStatusStyles = (status) => {
  switch (status) {
    case 'Active':
      return {
        backgroundColor: '#eaf8f0',
        color: '#25805a',
        borderColor: '#ccebd9',
      }

    case 'Completed':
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

const PaidAds = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filteredAds = useMemo(() => {
    return ads.filter((item) => {
      const searchValue = search.toLowerCase()

      const matchesSearch =
        item.campaign.toLowerCase().includes(searchValue) ||
        item.platform.toLowerCase().includes(searchValue) ||
        item.status.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' || item.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const totalSpend = ads.reduce(
    (total, ad) =>
      total + Number(ad.spent.replace(/[₹,]/g, '')),
    0,
  )

  const totalClicks = ads.reduce(
    (total, ad) => total + ad.clicks,
    0,
  )

  const totalLeads = ads.reduce(
    (total, ad) => total + ad.leads,
    0,
  )

  const totalImpressions = ads.reduce((total, ad) => {
    const ctr = Number(ad.ctr.replace('%', ''))

    if (!ctr || !ad.clicks) {
      return total
    }

    return total + ad.clicks / (ctr / 100)
  }, 0)

  const averageCtr =
    totalImpressions > 0
      ? ((totalClicks / totalImpressions) * 100).toFixed(1)
      : '0.0'

  const columns = [
    {
      id: 'campaign',
      label: 'Campaign',
      width: 230,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: '#26352f',
            lineHeight: 1.5,
          }}
        >
          {row.campaign}
        </Box>
      ),
    },
    {
      id: 'platform',
      label: 'Platform',
      width: 140,
      render: (row) => (
        <Chip
          label={row.platform}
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
      id: 'budget',
      label: 'Budget',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#53665d',
            fontWeight: 600,
          }}
        >
          {row.budget}
        </Box>
      ),
    },
    {
      id: 'spent',
      label: 'Spent',
      width: 120,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#53665d',
            fontWeight: 600,
          }}
        >
          {row.spent}
        </Box>
      ),
    },
    {
      id: 'clicks',
      label: 'Clicks',
      width: 100,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#53665d',
          }}
        >
          {row.clicks.toLocaleString()}
        </Box>
      ),
    },
    {
      id: 'leads',
      label: 'Leads',
      width: 100,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#26352f',
            fontWeight: 700,
          }}
        >
          {row.leads}
        </Box>
      ),
    },
    {
      id: 'ctr',
      label: 'CTR',
      width: 90,
      render: (row) => (
        <Box
          sx={{
            fontSize: 12,
            color: '#53665d',
            fontWeight: 600,
          }}
        >
          {row.ctr}
        </Box>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      width: 120,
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
        icon={CampaignOutlinedIcon}
        title="Paid Ads"
        subtitle="Monitor Google, Meta and other paid advertising campaigns"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={() => {}}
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
            Create Ad Campaign
          </Button>
        }
      />

      {/* SUMMARY CARDS */}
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
          title="Ad Spend"
          value={`₹${(totalSpend / 100000).toFixed(2)}L`}
          subtitle="Total campaign spend"
          icon={MonetizationOnOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="Clicks"
          value={totalClicks.toLocaleString()}
          subtitle="Total campaign clicks"
          icon={AdsClickOutlinedIcon}
          iconColor="#3d6f9f"
          iconBackground="#edf5ff"
        />

        <StatCard
          title="Leads"
          value={totalLeads}
          subtitle="Generated from campaigns"
          icon={TrendingUpOutlinedIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="Average CTR"
          value={`${averageCtr}%`}
          subtitle="Across advertising campaigns"
          icon={TrendingUpOutlinedIcon}
          iconColor="#a36d18"
          iconBackground="#fff7e8"
        />
      </Box>

      {/* CAMPAIGN TABLE */}
      <CommonDataTable
        title="Ad Campaigns"
        subtitle="Monitor budgets, spending, clicks, leads and campaign performance"
        icon={CampaignOutlinedIcon}
        data={filteredAds}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search campaigns..."
        countLabel={`${filteredAds.length} of ${ads.length} campaigns`}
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
              value={status}
              label="Status"
              onChange={(event) =>
                setStatus(event.target.value)
              }
            >
              <MenuItem value="All">
                All Campaigns
              </MenuItem>

              <MenuItem value="Active">
                Active
              </MenuItem>

              <MenuItem value="Completed">
                Completed
              </MenuItem>

              <MenuItem value="Draft">
                Draft
              </MenuItem>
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
        emptyTitle="No campaigns found"
        emptyMessage="Try changing your search or status filter."
        emptyIcon={CampaignOutlinedIcon}
        minWidth={1200}
      />
    </Box>
  )
}

export default PaidAds

