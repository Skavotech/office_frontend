import React, { useMemo, useState } from 'react'
import {
  Box,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  Button ,
} from '@mui/material'

import SearchIcon from '@mui/icons-material/Search'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActions'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import GroupsOutlinedIcon  from '@mui/icons-material/GroupsOutlined'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import FilterListIcon from '@mui/icons-material/FilterList'
import EventOutlinedIcon from '@mui/icons-material/EventOutlined'
import CloseIcon from '@mui/icons-material/Close'
import LeadDetailsDialog from './LeadDetailsDialog'
import LeadFormDialog from './LeadFormDialog'
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const leadsData = [
  {
    id: 1,
    name: 'Amit Verma',
    company: 'ABC Technologies',
    phone: '+91 9876543210',
    source: 'Website',
    status: 'New',
    value: '₹1,20,000',
    followUp: '18 Sep 2026',
  },
  {
    id: 2,
    name: 'Priya Shah',
    company: 'Shah Enterprises',
    phone: '+91 9823456789',
    source: 'Referral',
    status: 'Follow-up',
    value: '₹85,000',
    followUp: '16 Sep 2026',
  },
  {
    id: 3,
    name: 'Rahul Mehta',
    company: 'RM Solutions',
    phone: '+91 9765432109',
    source: 'LinkedIn',
    status: 'Negotiation',
    value: '₹2,40,000',
    followUp: '19 Sep 2026',
  },
  {
    id: 4,
    name: 'Neha Patel',
    company: 'NP Industries',
    phone: '+91 9812345678',
    source: 'Google Ads',
    status: 'Qualified',
    value: '₹1,60,000',
    followUp: '20 Sep 2026',
  },
  {
    id: 5,
    name: 'Vikas Singh',
    company: 'Singh Digital',
    phone: '+91 9898989898',
    source: 'Cold Call',
    status: 'New',
    value: '₹95,000',
    followUp: '21 Sep 2026',
  },
]

const statusStyles = {
  New: { color: '#1976d2', background: '#e3f2fd' },
  'Follow-up': { color: '#ed6c02', background: '#fff3e0' },
  Qualified: { color: '#2e7d32', background: '#e8f5e9' },
  Negotiation: { color: '#7b1fa2', background: '#f3e5f5' },
}

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  valueColor = '#1f2f2a',
  iconColor = '#2f7e5d',
  iconBackground = '#edf5f1',
}) => (
  <Card
    sx={{
      height: '100%',
      p: 2,
      borderRadius: 3,
      border: '1px solid #e3ebe6',
      boxShadow: '0 10px 24px rgba(27, 52, 39, 0.05)',
      transition: 'all 0.2s ease',
      background:
        'linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 14px 28px rgba(27, 52, 39, 0.08)',
      },
    }}
  >
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="flex-start"
      spacing={2}
      sx={{justifyContent: 'space-between', alignItems: 'flex-start', spacing: 2}}
    >
      {/* LEFT CONTENT */}
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            color: '#819088',
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            color: valueColor,
            fontSize: 28,
            fontWeight: 800,
            lineHeight: 1.2,
            mt: 0.7,
          }}
        >
          {value}
        </Typography>

        {subtitle && (
          <Typography
            sx={{
              color: '#8ea09a',
              fontSize: 10,
              mt: 0.5,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {/* RIGHT-SIDE ICON */}
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: iconBackground,
          color: iconColor,
          flexShrink: 0,
        }}
      >
        <Icon sx={{ fontSize: 22 }} />
      </Box>
    </Stack>
  </Card>
);
const MyLeads = () => {
  const [leads, setLeads] = useState(leadsData)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [openLeadForm, setOpenLeadForm] = useState(false);
  const [openLeadDetails, setOpenLeadDetails] = useState(false) 
  const [editingLead, setEditingLead] = useState(null) 
  const [selectedLead, setSelectedLead] = useState(null) 
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', company: '', source: '', status: 'New', value: '', followUp: '', notes: '', })
  const [followUpLead, setFollowUpLead] = useState(null)
  const [openFollowUpDialog, setOpenFollowUpDialog] = useState(false)
  const [followUpData, setFollowUpData] = useState({ date: '', time: '', type: 'Call', notes: '' })

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.company.toLowerCase().includes(search.toLowerCase())

      const matchesStatus = status === 'All' || lead.status === status

      return matchesSearch && matchesStatus
    })
  }, [leads, search, status])
  const { visibleRows, pagination } = useTablePagination(filteredLeads)

const getInitials = (name = '') => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}

const handleInputChange = (event) => { 
  const { name, value } = event.target 
  setFormData((prev) => ({ ...prev, [name]: value, })) } 
  const handleAddLead = () => { setEditingLead(null) 
    setFormData({ name: '', phone: '', email: '', company: '', source: '', status: 'New', value: '', followUp: '', notes: '', })
     setOpenLeadForm(true) } 
     const handleEditLead = (lead) => { setEditingLead(lead) 
      setFormData({ name: lead.name || '', phone: lead.phone || '', email: lead.email || '', company: lead.company || '', source: lead.source || '', status: lead.status || 'New', value: lead.value || '', followUp: lead.followUp || '', notes: lead.notes || '', }) 
      setOpenLeadForm(true) } 
      const handleViewLead = (lead) => { setSelectedLead(lead) 
        setOpenLeadDetails(true) } 
        const handleSaveLead = () => { setOpenLeadForm(false) }
  const handleOpenFollowUp = (lead) => {
    setFollowUpLead(lead)
    setFollowUpData({ date: '', time: '', type: 'Call', notes: '' })
    setOpenFollowUpDialog(true)
  }

  const handleScheduleFollowUp = () => {
    if (!followUpLead || !followUpData.date || !followUpData.time) return

    const scheduledDate = new Date(`${followUpData.date}T12:00:00`)
    const formattedDate = scheduledDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    setLeads((currentLeads) => currentLeads.map((lead) => (
      lead.id === followUpLead.id
        ? {
            ...lead,
            followUp: formattedDate,
            status: lead.status === 'New' ? 'Follow-up' : lead.status,
            notes: followUpData.notes || lead.notes,
          }
        : lead
    )))
    setOpenFollowUpDialog(false)
    setFollowUpLead(null)
  }
  return (
    <Box sx={{ p: 0,minHeight: '100vh' }}>
         {/* PAGE HEADER */}
            <Card
                    sx={{
                      mb: 2.5,
                      p: {
                        xs: 2,
                        sm: 2.5,
                      },
                      borderRadius: 3,
                      border: '1px solid #e3ebe6',
                      background:
                        'linear-gradient(135deg, #ffffff 0%, #f7fbf9 100%)',
                      boxShadow:
                        '0 8px 30px rgba(42, 67, 56, 0.05)',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: {
                          xs: 'flex-start',
                          sm: 'center',
                        },
                        justifyContent: 'space-between',
                        gap: 2,
                        flexWrap: 'wrap',
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                      >
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#e9f5ef',
                            color: '#2f7e5d',
                            flexShrink: 0,
                          }}
                        >
                          <GroupsOutlinedIcon sx={{ fontSize: 25 }} />
                        </Box>
            
                        <Box>
                          <Typography
                            component="h3"
                            sx={{
                              color: '#1d2f2a',
                              fontSize: {
                                xs: 21,
                                sm: 25,
                              },
                              fontWeight: 800,
                              letterSpacing: '-0.03em',
                              lineHeight: 1.2,
                            }}
                          >
                          My Leads
                          </Typography>
            
                          <Typography
                            sx={{
                              color: '#7f8e89',
                              fontSize: 12.5,
                              mt: 0.5,
                              lineHeight: 1.5,
                            }}
                          >
            Manage and track your assigned sales leads
                          </Typography>
                        </Box>
                      </Stack>
            
                      <Button
                        variant="contained"
                        startIcon={<AddOutlinedIcon />}
onClick={handleAddLead}      
                        sx={{
                          minHeight: 40,
                          px: 2,
                          borderRadius: 2,
                          backgroundColor: '#2f7e5d',
                          textTransform: 'none',
                          fontSize: 12,
                          fontWeight: 700,
                          boxShadow:
                            '0 6px 16px rgba(47, 126, 93, 0.18)',
                          '&:hover': {
                            backgroundColor: '#26694d',
                            boxShadow:
                              '0 8px 20px rgba(47, 126, 93, 0.22)',
                          },
                        }}
                      >
                      Add Lead
                      </Button>
                    </Box>
             </Card>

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
        <StatCard title="Total Leads" value="32" icon={PersonOutlineOutlinedIcon} />
        <StatCard title="New Leads" value="8" icon={TrendingUpOutlinedIcon} />
        <StatCard title="Follow-ups" value="12" icon={PendingActionsOutlinedIcon} />
        <StatCard title="Qualified" value="9" icon={CheckCircleOutlineIcon} />
      </Box>

    <Box
  sx={{
    backgroundColor: '#ffffff',
    border: '1px solid #e5ece8',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 8px 30px rgba(36, 58, 48, 0.055)',
  }}
>
  {/* HEADER */}
  <Box
    sx={{
      minHeight: 74,
      px: { xs: 2, md: 2.5 },
      py: 1.8,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 2,
      flexWrap: 'wrap',
      borderBottom: '1px solid #edf1ef',
      background:
        'linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)',
    }}
  >
    {/* LEFT HEADER */}
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.4,
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: '11px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#edf7f1',
          color: '#2d7a5f',
          border: '1px solid #dceee4',
          flexShrink: 0,
        }}
      >
        <PeopleAltOutlinedIcon sx={{ fontSize: 21 }} />
      </Box>

      <Box>
        <Typography
          sx={{
            color: '#24362f',
            fontSize: 15,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          Leads
        </Typography>

        <Typography
          sx={{
            color: '#899791',
            fontSize: 11,
            mt: 0.35,
          }}
        >
          Manage and track your leads
        </Typography>
      </Box>
    </Box>

    {/* SEARCH, FILTER AND COUNT */}
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.1,
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
      }}
    >
      <TextField
        size="small"
        placeholder="Search leads..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          width: { xs: '100%', sm: 200 },
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#fff',
            borderRadius: 2,
            transition: 'all 0.2s ease',
            '&:hover': {
              boxShadow: '0 8px 16px rgba(38, 54, 48, 0.05)',
            },
            '&.Mui-focused': {
              boxShadow: '0 0 0 4px rgba(47, 126, 93, 0.08)',
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon
                sx={{
                  color: '#94a39b',
                  fontSize: 18,
                }}
              />
            </InputAdornment>
          ),
          endAdornment: search ? (
            <InputAdornment position="end">
              <IconButton
                size="small"
                onClick={() => setSearch('')}
                sx={{ color: '#94a39b' }}
              >
                <CloseIcon sx={{ fontSize: 14 }} />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
      />

      <FormControl size="small" sx={{ minWidth: 120 }}>
        <InputLabel id="lead-status-filter-label">Status</InputLabel>
        <Select
          labelId="lead-status-filter-label"
          value={status}
          label="Status"
          onChange={(event) => setStatus(event.target.value)}
          startAdornment={<FilterListIcon sx={{ color: '#2d765c', fontSize: 17, mr: 0.75 }} />}
          sx={{
            height: 40,
            borderRadius: 2,
            color: '#2d765c',
            fontSize: 12.5,
            fontWeight: 700,
            backgroundColor: '#f1f7f4',
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#dfece5' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#cce2d7' },
          }}
        >
          {['All', 'New', 'Follow-up', 'Qualified', 'Negotiation'].map((option) => (
            <MenuItem key={option} value={option}>{option}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Chip
        label={`${filteredLeads.length} of ${leads.length} leads`}
        size="small"
        sx={{
          height: 30,
          px: 0.6,
          borderRadius: '8px',
          backgroundColor: '#f1f7f4',
          border: '1px solid #dfece5',
          color: '#2d765c',
          fontSize: 10.5,
          fontWeight: 700,
          whiteSpace: 'nowrap',
        }}
      />
    </Box>
  </Box>

  {/* TABLE */}
  <TableContainer
    sx={{
      overflowX: 'auto',
      '&::-webkit-scrollbar': {
        height: 6,
      },
      '&::-webkit-scrollbar-thumb': {
        backgroundColor: '#dce5e0',
        borderRadius: 10,
      },
    }}
  >
    <Table
      sx={{
        minWidth: 1050,
        tableLayout: 'fixed',
      }}
    >
      <TableHead>
        <TableRow
          sx={{
            backgroundColor: '#f8faf9',
          }}
        >
          {[
            { label: 'Lead', width: '20%' },
            { label: 'Company', width: '15%' },
            { label: 'Source', width: '11%' },
            { label: 'Status', width: '11%' },
            { label: 'Value', width: '12%' },
            { label: 'Next Follow-up', width: '18%' },
            { label: 'Actions', width: '13%' },
          ].map((header) => (
            <TableCell
              key={header.label}
              align={header.label === 'Actions' ? 'right' : 'left'}
              sx={{
                width: header.width,
                px: header.label === 'Lead' ? 2.5 : 1.5,
                py: 1.4,
                borderBottom: '1px solid #e9efec',
              }}
            >
              <Typography
                sx={{
                  color: '#708078',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.055em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {header.label}
              </Typography>
            </TableCell>
          ))}
        </TableRow>
      </TableHead>

      <TableBody>
        {visibleRows.map((lead) => (
          <TableRow
            key={lead.id}
            hover
            sx={{
              transition: 'background-color 0.2s ease',
              '&:hover': {
                backgroundColor: '#fbfdfc',
              },
              '&:last-child td': {
                borderBottom: 0,
              },
            }}
          >
            {/* LEAD WITH AVATAR */}
            <TableCell
              sx={{
                px: 2.5,
                py: 1.7,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.3,
                  minWidth: 0,
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background:
                      'linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)',
                    border: '1px solid #d5e8df',
                    color: '#2d765c',
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  {getInitials(lead.name)}
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      color: '#293b34',
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: 1.35,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {lead.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: '#929f99',
                      fontSize: 10.5,
                      mt: 0.25,
                    }}
                  >
                    {lead.phone}
                  </Typography>
                </Box>
              </Box>
            </TableCell>

            {/* KEEPING ORIGINAL CONTENT */}
            <TableCell
              sx={{
                px: 1.5,
                py: 1.7,
                color: '#596a63',
                fontSize: 11.5,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              {lead.company}
            </TableCell>

            <TableCell
              sx={{
                px: 1.5,
                py: 1.7,
                color: '#596a63',
                fontSize: 11.5,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              {lead.source}
            </TableCell>

            <TableCell
              sx={{
                px: 1.5,
                py: 1.7,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              <Chip
                label={lead.status}
                size="small"
                sx={{
                  height: 27,
                  borderRadius: '8px',
                  backgroundColor:
                    statusStyles[lead.status]?.background,
                  border: `1px solid ${
                    statusStyles[lead.status]?.border ||
                    'transparent'
                  }`,
                  color: statusStyles[lead.status]?.color,
                  fontSize: 9.5,
                  fontWeight: 700,
                  '& .MuiChip-label': {
                    px: 1.1,
                  },
                }}
              />
            </TableCell>

            <TableCell
              sx={{
                px: 1.5,
                py: 1.7,
                color: '#53645d',
                fontSize: 11.5,
                fontWeight: 600,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              {lead.value}
            </TableCell>

            <TableCell
              sx={{
                px: 1.5,
                py: 1.7,
                color: '#53645d',
                fontSize: 11.5,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              {lead.followUp}
            </TableCell>

            <TableCell
              align="right"
              sx={{
                px: 2,
                py: 1.7,
                borderBottom: '1px solid #f0f3f1',
              }}
            >
              <Stack
                direction="row"
                spacing={0.6}
                justifyContent="flex-end"
              >
                <Tooltip title="View lead">
                  <IconButton aria-label={`View ${lead.name}`} size="small" onClick={() => handleViewLead(lead)} sx={{ width: 31, height: 31, borderRadius: '8px', backgroundColor: '#f1f8f4', border: '1px solid #deebe4', color: '#2d7a5f', '&:hover': { backgroundColor: '#e5f3eb', borderColor: '#cce2d7', transform: 'translateY(-1px)', }, }} > 
                    <VisibilityOutlinedIcon sx={{ fontSize: 16 }} /> 
                  </IconButton>
                </Tooltip>

                <Tooltip title="Schedule follow-up">
                  <IconButton
                    aria-label={`Schedule follow-up for ${lead.name}`}
                    size="small"
                    onClick={() => handleOpenFollowUp(lead)}
                    sx={{ width: 31, height: 31, borderRadius: '8px', backgroundColor: '#fff7e8', border: '1px solid #f5dfae', color: '#b66b00', '&:hover': { backgroundColor: '#fff0d3', borderColor: '#edcf8d', transform: 'translateY(-1px)' } }}
                  >
                    <EventOutlinedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Edit lead">
                  <IconButton aria-label={`Edit ${lead.name}`} size="small" onClick={() => handleEditLead(lead)} sx={{ width: 31, height: 31, borderRadius: '8px', backgroundColor: '#f1f8f4', border: '1px solid #deebe4', color: '#2d7a5f', '&:hover': { backgroundColor: '#e5f3eb', borderColor: '#cce2d7', transform: 'translateY(-1px)', }, }} > 
                    <EditOutlinedIcon sx={{ fontSize: 16 }} /> 
                  </IconButton>
                </Tooltip>
              </Stack>
            </TableCell>
          </TableRow>
        ))}

        {!filteredLeads.length && (
          <TableRow>
            <TableCell
              colSpan={7}
              align="center"
              sx={{
                py: 7,
                borderBottom: 0,
              }}
            >
              <WarningAmberOutlinedIcon color="disabled" />

              <Typography
                sx={{
                  color: '#45574f',
                  fontSize: 13,
                  fontWeight: 700,
                  mt: 1,
                }}
              >
                No leads found
              </Typography>

              <Typography
                sx={{
                  color: '#98a39e',
                  fontSize: 11,
                  mt: 0.5,
                }}
              >
                Try changing your search or filter criteria.
              </Typography>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </TableContainer>
  {pagination}
</Box>
<LeadFormDialog 
open={openLeadForm} 
setOpen={setOpenLeadForm} 
editingLead={editingLead} 
formData={formData} 
handleInputChange={handleInputChange} 
handleSaveLead={handleSaveLead} /> 
<LeadDetailsDialog open={openLeadDetails} 
setOpen={setOpenLeadDetails} 
lead={selectedLead} 
onEdit={handleEditLead} />
<Dialog
  open={openFollowUpDialog}
  onClose={() => setOpenFollowUpDialog(false)}
  fullWidth
  maxWidth="sm"
  aria-labelledby="schedule-follow-up-title"
>
  <DialogTitle id="schedule-follow-up-title" sx={{ fontWeight: 700, color: '#24362f' }}>
    Schedule follow-up{followUpLead ? ` · ${followUpLead.name}` : ''}
  </DialogTitle>
  <DialogContent dividers>
    <Stack spacing={2.25} sx={{ pt: 0.5 }}>
      <Typography variant="body2" color="text.secondary">
        Choose when and how you want to reconnect with {followUpLead?.company || 'this lead'}.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          required
          fullWidth
          label="Date"
          type="date"
          value={followUpData.date}
          onChange={(event) => setFollowUpData((current) => ({ ...current, date: event.target.value }))}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          required
          fullWidth
          label="Time"
          type="time"
          value={followUpData.time}
          onChange={(event) => setFollowUpData((current) => ({ ...current, time: event.target.value }))}
          InputLabelProps={{ shrink: true }}
        />
      </Stack>
      <FormControl fullWidth>
        <InputLabel id="follow-up-type-label">Follow-up type</InputLabel>
        <Select
          labelId="follow-up-type-label"
          label="Follow-up type"
          value={followUpData.type}
          onChange={(event) => setFollowUpData((current) => ({ ...current, type: event.target.value }))}
        >
          <MenuItem value="Call">Call</MenuItem>
          <MenuItem value="Email">Email</MenuItem>
          <MenuItem value="Meeting">Meeting</MenuItem>
          <MenuItem value="WhatsApp">WhatsApp</MenuItem>
        </Select>
      </FormControl>
      <TextField
        fullWidth
        multiline
        minRows={3}
        label="Notes"
        placeholder="What should this follow-up cover?"
        value={followUpData.notes}
        onChange={(event) => setFollowUpData((current) => ({ ...current, notes: event.target.value }))}
      />
    </Stack>
  </DialogContent>
  <DialogActions sx={{ px: 3, py: 2 }}>
    <Button onClick={() => setOpenFollowUpDialog(false)} color="inherit">Cancel</Button>
    <Button
      variant="contained"
      startIcon={<EventOutlinedIcon />}
      disabled={!followUpData.date || !followUpData.time}
      onClick={handleScheduleFollowUp}
      sx={{ backgroundColor: '#2f7e5d', '&:hover': { backgroundColor: '#26694d' } }}
    >
      Schedule follow-up
    </Button>
  </DialogActions>
</Dialog>
    </Box>
  )
}

export default MyLeads
