import React, { useState } from 'react'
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
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const quotations = [
  {
    id: 1,
    number: 'QT-2026-0012',
    customer: 'ABC Technologies',
    date: '12 Sep 2026',
    amount: '₹1,20,000',
    status: 'Sent',
    validUntil: '27 Sep 2026',
  },
  {
    id: 2,
    number: 'QT-2026-0011',
    customer: 'RM Solutions',
    date: '10 Sep 2026',
    amount: '₹2,40,000',
    status: 'Negotiation',
    validUntil: '25 Sep 2026',
  },
  {
    id: 3,
    number: 'QT-2026-0010',
    customer: 'NP Industries',
    date: '08 Sep 2026',
    amount: '₹1,60,000',
    status: 'Accepted',
    validUntil: '23 Sep 2026',
  },
  {
    id: 4,
    number: 'QT-2026-0009',
    customer: 'Shah Enterprises',
    date: '05 Sep 2026',
    amount: '₹85,000',
    status: 'Draft',
    validUntil: '20 Sep 2026',
  },
]

const Quotations = () => {
  const [status, setStatus] = useState('All')

  const filtered =
    status === 'All'
      ? quotations
      : quotations.filter((item) => item.status === status)

  const columns = [
    { id: 'number', label: 'Quotation No.', width: '18%', cellSx: { color: '#293b34', fontWeight: 700 } },
    { id: 'customer', label: 'Customer', width: '19%' },
    { id: 'date', label: 'Date', width: '13%' },
    { id: 'amount', label: 'Amount', width: '14%', cellSx: { color: '#53645d', fontWeight: 700 } },
    {
      id: 'status',
      label: 'Status',
      width: '14%',
      render: (quotation) => (
        <Chip
          label={quotation.status}
          size="small"
          color={quotation.status === 'Accepted' ? 'success' : quotation.status === 'Draft' ? 'default' : quotation.status === 'Negotiation' ? 'warning' : 'info'}
          sx={{ fontSize: 10, fontWeight: 700 }}
        />
      ),
    },
    { id: 'validUntil', label: 'Valid Until', width: '15%' },
  ]

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      <PageHeader
        icon={AddOutlinedIcon}
        title="Quotations"
        subtitle="Create and manage customer quotations"
        rightContent={(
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
              '&:hover': { backgroundColor: '#26694d', boxShadow: '0 8px 20px rgba(47, 126, 93, 0.22)' },
            }}
          >
            Add Quotation
          </Button>
        )}
      />

      <CommonDataTable
        title="My Quotations"
        subtitle="Review quotation status, value, and validity"
        icon={DescriptionOutlinedIcon}
        data={filtered}
        columns={columns}
        filterContent={(
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select value={status} label="Status" onChange={(event) => setStatus(event.target.value)}>
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
              <MenuItem value="Sent">Sent</MenuItem>
              <MenuItem value="Negotiation">Negotiation</MenuItem>
              <MenuItem value="Accepted">Accepted</MenuItem>
            </Select>
          </FormControl>
        )}
        activeFilterCount={status === 'All' ? 0 : 1}
        countLabel={`${filtered.length} of ${quotations.length} quotations`}
        actions={() => [
          { label: 'View quotation', icon: VisibilityOutlinedIcon },
          { label: 'Edit quotation', icon: EditOutlinedIcon },
          { label: 'Download quotation', icon: DownloadOutlinedIcon },
        ]}
        emptyTitle="No quotations found"
        emptyMessage="Try changing your status filter."
        emptyIcon={DescriptionOutlinedIcon}
        minWidth={1050}
      />
    </Box>
  )
}

export default Quotations
