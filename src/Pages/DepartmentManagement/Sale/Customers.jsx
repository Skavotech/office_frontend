import React, { useState } from 'react'
import {
  Box,
  Chip,
  Typography,
} from '@mui/material'

import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined'
import StatCard from '../CommonUI/StatCard'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const customers = [
  {
    id: 1,
    name: 'ABC Technologies',
    contact: 'Amit Verma',
    phone: '+91 9876543210',
    email: 'amit@abctech.com',
    industry: 'IT Services',
    status: 'Active',
    totalBusiness: '₹4,80,000',
  },
  {
    id: 2,
    name: 'Shah Enterprises',
    contact: 'Priya Shah',
    phone: '+91 9823456789',
    email: 'priya@shahenterprises.com',
    industry: 'Manufacturing',
    status: 'Active',
    totalBusiness: '₹2,25,000',
  },
  {
    id: 3,
    name: 'RM Solutions',
    contact: 'Rahul Mehta',
    phone: '+91 9765432109',
    email: 'rahul@rmsolutions.com',
    industry: 'Software',
    status: 'Prospect',
    totalBusiness: '₹0',
  },
  {
    id: 4,
    name: 'NP Industries',
    contact: 'Neha Patel',
    phone: '+91 9812345678',
    email: 'neha@npindustries.com',
    industry: 'Industrial',
    status: 'Active',
    totalBusiness: '₹3,10,000',
  },
]

const Customers = () => {
  const [search, setSearch] = useState('')

  const filtered = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.contact.toLowerCase().includes(search.toLowerCase()),
  )

  const columns = [
    {
      id: 'name',
      label: 'Customer',
      width: '22%',
      render: (customer) => (
        <Box>
          <Typography sx={{ color: '#293b34', fontSize: 12, fontWeight: 700 }}>{customer.name}</Typography>
          <Typography sx={{ color: '#929f99', fontSize: 10.5, mt: 0.25 }}>{customer.email}</Typography>
        </Box>
      ),
    },
    { id: 'contact', label: 'Contact Person', width: '16%' },
    { id: 'phone', label: 'Phone', width: '15%' },
    { id: 'industry', label: 'Industry', width: '14%' },
    {
      id: 'status',
      label: 'Status',
      width: '12%',
      render: (customer) => <Chip label={customer.status} size="small" color={customer.status === 'Active' ? 'success' : 'warning'} sx={{ fontSize: 10, fontWeight: 700 }} />,
    },
    {
      id: 'totalBusiness',
      label: 'Total Business',
      width: '14%',
      cellSx: { color: '#53645d', fontWeight: 700 },
    },
  ]

  return (
    <Box sx={{ p:0, minHeight: '100vh' }}>
      <PageHeader
        icon={GroupsOutlinedIcon}
        title="Customers"
        subtitle="Manage your assigned customers and accounts"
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
        <StatCard title="Total Customers" value="28" icon={BusinessOutlinedIcon} />
        <StatCard title="Active Customers" value="12" icon={PeopleOutlineIcon} />
        <StatCard title="Total Business" value="24" icon={BusinessOutlinedIcon} />
      </Box>
      <CommonDataTable
        title="Customer List"
        subtitle="Manage your assigned customers and accounts"
        icon={PeopleOutlineIcon}
        data={filtered}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search customers..."
        countLabel={`${filtered.length} of ${customers.length} customers`}
        actions={() => [
          { label: 'View customer', icon: VisibilityOutlinedIcon, onClick: () => {} },
          { label: 'Edit customer', icon: EditOutlinedIcon, onClick: () => {} },
        ]}
        emptyTitle="No customers found"
        emptyMessage="Try changing your search criteria."
        emptyIcon={PeopleOutlineIcon}
        minWidth={1050}
      />
    </Box>
  )
}

export default Customers
