import React, { useState } from 'react'
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import { CommonDataTable, PageHeader } from '../../../UILibrary'
import StatCard from '../CommonUI/StatCard'

const opportunities = [
  {
    id: 1,
    name: 'ABC Technologies - CRM',
    customer: 'ABC Technologies',
    stage: 'Qualification',
    probability: 40,
    value: '₹1,20,000',
    closeDate: '25 Sep 2026',
  },
  {
    id: 2,
    name: 'RM Solutions - Website',
    customer: 'RM Solutions',
    stage: 'Negotiation',
    probability: 80,
    value: '₹2,40,000',
    closeDate: '22 Sep 2026',
  },
  {
    id: 3,
    name: 'NP Industries - ERP',
    customer: 'NP Industries',
    stage: 'Proposal',
    probability: 60,
    value: '₹1,60,000',
    closeDate: '30 Sep 2026',
  },
  {
    id: 4,
    name: 'Shah Enterprises - Marketing',
    customer: 'Shah Enterprises',
    stage: 'Won',
    probability: 100,
    value: '₹85,000',
    closeDate: '14 Sep 2026',
  },
]

const Opportunities = () => {
  const [stage, setStage] = useState('All')

  const filtered =
    stage === 'All'
      ? opportunities
      : opportunities.filter((item) => item.stage === stage)

  const columns = [
    { id: 'name', label: 'Opportunity', width: '24%', cellSx: { color: '#293b34', fontWeight: 700 } },
    { id: 'customer', label: 'Customer', width: '17%' },
    { id: 'stage', label: 'Stage', width: '14%', render: (item) => <Chip label={item.stage} size="small" variant="outlined" sx={{ fontSize: 10, fontWeight: 700 }} /> },
    { id: 'probability', label: 'Probability', width: '12%', render: (item) => `${item.probability}%` },
    { id: 'value', label: 'Value', width: '13%', cellSx: { color: '#53645d', fontWeight: 700 } },
    { id: 'closeDate', label: 'Expected Close', width: '15%' },
  ]

  return (
    <Box sx={{ p: 0,minHeight: '100vh' }}>
       <PageHeader
        icon={AddOutlinedIcon}
        title="Opportunities"
        subtitle="Track and move deals through your sales pipeline"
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
        <StatCard title="Open Opportunities" value="9" icon={TrendingUpOutlinedIcon} />
        <StatCard title="Pipeline Value" value="₹8.45L" icon={MonetizationOnOutlinedIcon} />
        <StatCard title="Total Business" value="₹4.25L" icon={CheckCircleOutlineIcon} />
      </Box>
      <CommonDataTable
        title="Opportunity List"
        subtitle="Monitor the value, stage, and expected close date of each deal"
        icon={TrendingUpOutlinedIcon}
        data={filtered}
        columns={columns}
        filterContent={(
          <FormControl fullWidth size="small">
            <InputLabel>Stage</InputLabel>
            <Select value={stage} label="Stage" onChange={(event) => setStage(event.target.value)}>
              <MenuItem value="All">All Stages</MenuItem>
              <MenuItem value="Qualification">Qualification</MenuItem>
              <MenuItem value="Proposal">Proposal</MenuItem>
              <MenuItem value="Negotiation">Negotiation</MenuItem>
              <MenuItem value="Won">Won</MenuItem>
            </Select>
          </FormControl>
        )}
        activeFilterCount={stage === 'All' ? 0 : 1}
        countLabel={`${filtered.length} of ${opportunities.length} opportunities`}
        actions={() => [
          { label: 'View opportunity', icon: VisibilityOutlinedIcon },
          { label: 'Edit opportunity', icon: EditOutlinedIcon },
        ]}
        emptyTitle="No opportunities found"
        emptyMessage="Try changing your stage filter."
        emptyIcon={TrendingUpOutlinedIcon}
        minWidth={1050}
      />
    </Box>
  )
}

export default Opportunities
