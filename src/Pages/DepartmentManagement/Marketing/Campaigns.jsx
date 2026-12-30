import React, { useMemo, useState } from 'react'
import {
Box,
Button,
Chip,
FormControl,
InputLabel,
MenuItem,
Select,
Stack,
Typography,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const campaigns = [
{
id: 1,
name: 'Summer Website Promotion',
client: 'ABC Technologies',
platform: 'Google + Meta',
startDate: '01 Sep 2026',
endDate: '30 Sep 2026',
leads: 84,
status: 'Active',
},
{
id: 2,
name: 'Product Awareness Campaign',
client: 'NP Industries',
platform: 'Meta',
startDate: '05 Sep 2026',
endDate: '25 Sep 2026',
leads: 52,
status: 'Active',
},
{
id: 3,
name: 'B2B Lead Generation',
client: 'RM Solutions',
platform: 'LinkedIn',
startDate: '10 Aug 2026',
endDate: '10 Sep 2026',
leads: 96,
status: 'Completed',
},
{
id: 4,
name: 'Brand Awareness',
client: 'Shah Enterprises',
platform: 'Instagram',
startDate: '15 Sep 2026',
endDate: '15 Oct 2026',
leads: 28,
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
    backgroundColor: '#f1f4f3',
    color: '#718079',
    borderColor: '#dfe6e2',
  }
}
}

const Campaigns = () => {
const [status, setStatus] = useState('All')
const [search, setSearch] = useState('')

const filteredCampaigns = useMemo(() => {
const searchText = search.trim().toLowerCase()
return campaigns.filter((campaign) => {
  const matchesStatus =
    status === 'All' || campaign.status === status

  const matchesSearch =
    !searchText ||
    campaign.name.toLowerCase().includes(searchText) ||
    campaign.client.toLowerCase().includes(searchText) ||
    campaign.platform.toLowerCase().includes(searchText) ||
    campaign.status.toLowerCase().includes(searchText)

  return matchesStatus && matchesSearch
})
}, [search, status])

const totalCampaigns = campaigns.length

const activeCampaigns = campaigns.filter(
(campaign) => campaign.status === 'Active',
).length

const completedCampaigns = campaigns.filter(
(campaign) => campaign.status === 'Completed',
).length

const totalLeads = campaigns.reduce(
(total, campaign) => total + campaign.leads,
0,
)

const handleCreateCampaign = () => undefined

const handleViewCampaign = () => undefined

const handleEditCampaign = () => undefined

const filterContent = ( <FormControl fullWidth size="small"> <InputLabel>Status</InputLabel>
  <Select
    value={status}
    label="Status"
    onChange={(event) => setStatus(event.target.value)}
  >
    <MenuItem value="All">All Campaigns</MenuItem>
    <MenuItem value="Active">Active</MenuItem>
    <MenuItem value="Completed">Completed</MenuItem>
    <MenuItem value="Draft">Draft</MenuItem>
  </Select>
</FormControl>

)

const columns = [
{
id: 'name',
label: 'Campaign',
width: 270,
render: (campaign) => ( <Stack
       direction="row"
       alignItems="center"
       spacing={1.2}
     >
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
<CampaignOutlinedIcon sx={{ fontSize: 19 }} /> </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11.5,
            fontWeight: 800,
            color: '#25352f',
          }}
        >
          {campaign.name}
        </Typography>

        <Typography
          sx={{
            fontSize: 9.5,
            color: '#8a9992',
            mt: 0.25,
          }}
        >
          Campaign #{campaign.id}
        </Typography>
      </Box>
    </Stack>
  ),
},

{
  id: 'client',
  label: 'Client',
  width: 180,
  render: (campaign) => (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1}
    >
      <Box
        sx={{
          width: 30,
          height: 30,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f1f4f3',
          color: '#718079',
          flexShrink: 0,
        }}
      >
        <GroupsOutlinedIcon sx={{ fontSize: 16 }} />
      </Box>

      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 600,
          color: '#53635c',
        }}
      >
        {campaign.client}
      </Typography>
    </Stack>
  ),
},

{
  id: 'platform',
  label: 'Platform',
  width: 150,
  render: (campaign) => (
    <Chip
      label={campaign.platform}
      size="small"
      sx={{
        height: 25,
        borderRadius: 1.5,
        backgroundColor: '#f4f7f5',
        color: '#53635c',
        border: '1px solid #dfe7e2',
        fontSize: 10,
        fontWeight: 600,
      }}
    />
  ),
},

{
  id: 'duration',
  label: 'Duration',
  width: 170,
  render: (campaign) => (
    <Box>
      <Typography
        sx={{
          fontSize: 10.5,
          fontWeight: 600,
          color: '#53635c',
        }}
      >
        {campaign.startDate}
      </Typography>

      <Typography
        sx={{
          fontSize: 10,
          color: '#8a9992',
          mt: 0.3,
        }}
      >
        to {campaign.endDate}
      </Typography>
    </Box>
  ),
},

{
  id: 'leads',
  label: 'Leads',
  width: 100,
  render: (campaign) => (
    <Stack
      direction="row"
      alignItems="center"
      spacing={0.7}
    >
      <TrendingUpOutlinedIcon
        sx={{
          fontSize: 17,
          color: '#2f7e5d',
        }}
      />

      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 800,
          color: '#25352f',
        }}
      >
        {campaign.leads}
      </Typography>
    </Stack>
  ),
},

{
  id: 'status',
  label: 'Status',
  width: 125,
  render: (campaign) => {
    const styles = getStatusStyles(campaign.status)

    return (
      <Chip
        label={campaign.status}
        size="small"
        sx={{
          height: 25,
          px: 0.3,
          borderRadius: 1.5,
          fontSize: 10,
          fontWeight: 700,
          backgroundColor: styles.backgroundColor,
          color: styles.color,
          border: `1px solid ${styles.borderColor}`,
        }}
      />
    )
  },
},

]

return (
<Box sx={{ p: 0, minHeight: '100vh' }}>
<PageHeader
icon={CampaignOutlinedIcon}
title="Campaigns"
subtitle="Manage and monitor your digital marketing campaigns"
rightContent={
<Button
variant="contained"
startIcon={<AddOutlinedIcon />}
onClick={handleCreateCampaign}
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
Create Campaign </Button>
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
      title="Total Campaigns"
      value={totalCampaigns}
      subtitle="All marketing campaigns"
      icon={CampaignOutlinedIcon}
      iconColor="#2f7e5d"
      iconBackground="#edf5f1"
    />

    <StatCard
      title="Active Campaigns"
      value={activeCampaigns}
      subtitle="Currently running"
      icon={TrendingUpOutlinedIcon}
      iconColor="#25805a"
      iconBackground="#eaf8f0"
    />

    <StatCard
      title="Completed"
      value={completedCampaigns}
      subtitle="Successfully completed"
      icon={CheckCircleOutlineIcon}
      iconColor="#3d6f9f"
      iconBackground="#edf5ff"
    />

    <StatCard
      title="Total Leads"
      value={totalLeads}
      subtitle="Generated by campaigns"
      icon={TrendingUpOutlinedIcon}
      iconColor="#a36d18"
      iconBackground="#fff7e8"
    />
  </Box>

  {/* Campaign Table */}
  <CommonDataTable
    title="Campaign List"
    subtitle="View and manage your digital marketing campaigns"
    icon={CampaignOutlinedIcon}
    data={filteredCampaigns}
    columns={columns}
    searchValue={search}
    onSearchChange={setSearch}
    searchPlaceholder="Search campaigns..."
    filterContent={filterContent}
    activeFilterCount={status === 'All' ? 0 : 1}
    countLabel={`${filteredCampaigns.length} of ${campaigns.length} campaigns`}
    actions={(campaign) => [
      {
        label: 'View campaign',
        icon: VisibilityOutlinedIcon,
        onClick: () => handleViewCampaign(campaign),
      },
      {
        label: 'Edit campaign',
        icon: EditOutlinedIcon,
        onClick: () => handleEditCampaign(campaign),
      },
    ]}
    emptyTitle="No campaigns found"
    emptyMessage="Try changing your search or status filter."
    emptyIcon={CampaignOutlinedIcon}
    minWidth={1100}
  />
</Box>

)
}

export default Campaigns
