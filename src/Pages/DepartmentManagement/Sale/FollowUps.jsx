import React, { useState } from 'react'
import {
  Box,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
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
  Button,
  Avatar
} from '@mui/material'

import SearchIcon from '@mui/icons-material/Search'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import CloseIcon from '@mui/icons-material/Close'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActions'
import ScheduleOutlinedIcon from '@mui/icons-material/Schedule'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const followUps = [
  {
    id: 1,
    customer: 'Priya Shah',
    company: 'Shah Enterprises',
    phone: '+91 9823456789',
    email: 'priya@shahenterprises.com',
    date: '16 Sep 2026',
    time: '11:00 AM',
    type: 'Call',
    status: 'Pending',
    notes: 'Discuss pricing and package',
  },
  {
    id: 2,
    customer: 'Rahul Mehta',
    company: 'RM Solutions',
    phone: '+91 9765432109',
    email: 'rahul@rmsolutions.com',
    meetingLink: 'https://meet.google.com/',
    date: '16 Sep 2026',
    time: '02:30 PM',
    type: 'Meeting',
    status: 'Pending',
    notes: 'Final negotiation',
  },
  {
    id: 3,
    customer: 'Amit Verma',
    company: 'ABC Technologies',
    phone: '+91 9876543210',
    email: 'amit@abctechnologies.com',
    date: '15 Sep 2026',
    time: '04:00 PM',
    type: 'Call',
    status: 'Completed',
    notes: 'Requirement discussion completed',
  },
  {
    id: 4,
    customer: 'Neha Patel',
    company: 'NP Industries',
    phone: '+91 9812345678',
    email: 'neha@npindustries.com',
    date: '18 Sep 2026',
    time: '12:00 PM',
    type: 'Email',
    status: 'Scheduled',
    notes: 'Send quotation',
  },
]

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
const FollowUps = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedFollowUp, setSelectedFollowUp] = useState(null)
  const [contactFollowUp, setContactFollowUp] = useState(null)

  const handleCallCustomer = (followUp) => {
    if (followUp.phone) window.location.href = `tel:${followUp.phone.replace(/\s/g, '')}`
  }

  const handleFollowUpAction = (followUp) => {
    if (followUp.type === 'Meeting' && followUp.meetingLink) {
      window.open(followUp.meetingLink, '_blank', 'noopener,noreferrer')
      return
    }
    if (followUp.type === 'Email' && followUp.email) {
      window.location.href = `mailto:${followUp.email}`
      return
    }
    handleCallCustomer(followUp)
  }

  const getContactAction = (followUp) => {
    if (followUp.type === 'Meeting') return { label: 'Join meeting', icon: LinkOutlinedIcon, detail: followUp.meetingLink || 'No meeting link added' }
    if (followUp.type === 'Email') return { label: 'Send email', icon: EmailOutlinedIcon, detail: followUp.email || 'No email address added' }
    return { label: 'Call customer', icon: PhoneOutlinedIcon, detail: followUp.phone || 'No phone number added' }
  }

  const data = followUps.filter((item) => {
    const searchMatch =
      item.customer.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase())

    const statusMatch = filter === 'All' || item.status === filter

    return searchMatch && statusMatch
  })
  const { visibleRows, pagination } = useTablePagination(data)
  const contactAction = contactFollowUp ? getContactAction(contactFollowUp) : null

  return (
    <Box sx={{ p: 0,minHeight: '100vh' }}>
     <Stack
  direction="row"
  justifyContent="space-between"
  mb={3}
  sx={{ width: '100%' }}
>
  {/* PAGE HEADER */}
  <Card
    sx={{
      width: '100%',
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
            Follow-ups
          </Typography>

          <Typography
            sx={{
              color: '#7f8e89',
              fontSize: 12.5,
              mt: 0.5,
              lineHeight: 1.5,
            }}
          >
            Manage your upcoming and completed follow-ups
          </Typography>
        </Box>
      </Stack>
    </Box>
  </Card>
</Stack>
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
        <StatCard title="Total Leads" value="5" icon={ScheduleOutlinedIcon} />
        <StatCard title="New Leads" value="12" icon={PendingActionsOutlinedIcon} />
        <StatCard title="Qualified" value="24" icon={CheckCircleOutlineIcon} />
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
  {/* Header */}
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
    {/* LEFT SIDE */}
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
        <ScheduleOutlinedIcon sx={{ fontSize: 21 }} />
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
          Follow-up List
        </Typography>

        <Typography
          sx={{
            color: '#899791',
            fontSize: 11,
            mt: 0.35,
          }}
        >
          Track and manage your customer follow-ups
        </Typography>
      </Box>
    </Box>

    {/* RIGHT SIDE */}
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.1,
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
      }}
    >
      {/* SEARCH */}
      <TextField
        size="small"
        placeholder="Search customer..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{
          width: {
            xs: '100%',
            sm: 200,
          },
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#fff',
            borderRadius: 2,
            transition: 'all 0.2s ease',

            '&:hover': {
              boxShadow:
                '0 8px 16px rgba(38, 54, 48, 0.05)',
            },

            '&.Mui-focused': {
              boxShadow:
                '0 0 0 4px rgba(47, 126, 93, 0.08)',
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mr: 1,
              }}
            >
              <SearchIcon
                sx={{
                  color: '#94a39b',
                  fontSize: 18,
                }}
              />
            </Box>
          ),

          endAdornment: search ? (
            <IconButton
              size="small"
              onClick={() => setSearch('')}
              sx={{
                color: '#94a39b',
              }}
            >
              ×
            </IconButton>
          ) : null,
        }}
      />

      {/* FILTER */}
      <Button
        size="small"
        startIcon={
          <ScheduleOutlinedIcon
            sx={{ fontSize: 17 }}
          />
        }
        sx={{
          textTransform: 'none',
          fontWeight: 700,
          fontSize: 12.5,
          color: '#2d765c',
          backgroundColor: '#f1f7f4',
          border: '1px solid #dfece5',
          borderRadius: 2,
          px: 1.6,
          height: 40,
          whiteSpace: 'nowrap',

          '&:hover': {
            backgroundColor: '#e5f3eb',
            borderColor: '#cce2d7',
          },
        }}
      >
        Follow-ups
      </Button>

      {/* COUNT */}
      <Chip
        label={`${data.length} of ${followUps.length} follow-ups`}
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
      {/* TABLE HEAD */}
      <TableHead>
        <TableRow
          sx={{
            backgroundColor: '#f8faf9',
          }}
        >
          <TableCell
            sx={{
              width: '22%',
              px: 2.5,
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
              }}
            >
              Customer
            </Typography>
          </TableCell>

          <TableCell
            sx={{
              width: '12%',
              px: 1.5,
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
              }}
            >
              Date
            </Typography>
          </TableCell>

          <TableCell
            sx={{
              width: '11%',
              px: 1.5,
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
              }}
            >
              Time
            </Typography>
          </TableCell>

          <TableCell
            sx={{
              width: '14%',
              px: 1.5,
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
              }}
            >
              Type
            </Typography>
          </TableCell>

          <TableCell
            sx={{
              width: '13%',
              px: 1.5,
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
              }}
            >
              Status
            </Typography>
          </TableCell>

          <TableCell
            sx={{
              width: '17%',
              px: 1.5,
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
              }}
            >
              Notes
            </Typography>
          </TableCell>

          <TableCell
            align="right"
            sx={{
              width: '11%',
              px: 2,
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
              }}
            >
              Actions
            </Typography>
          </TableCell>
        </TableRow>
      </TableHead>

      {/* TABLE BODY */}
      <TableBody>
        {data.length > 0 ? (
          visibleRows.map((item) => {
            const statusStyle =
              item.status === 'Completed'
                ? {
                    bg: '#eaf8f0',
                    color: '#25805a',
                    border: '#ccebd9',
                  }
                : item.status === 'Scheduled'
                  ? {
                      bg: '#edf5ff',
                      color: '#3d6f9f',
                      border: '#d5e5f7',
                    }
                  : {
                      bg: '#fff6e6',
                      color: '#b66a08',
                      border: '#f4dfb7',
                    }

            const initials = item.customer
              ?.split(' ')
              .map((word) => word.charAt(0))
              .join('')
              .slice(0, 2)
              .toUpperCase()

            return (
              <TableRow
                key={item.id}
                hover
                sx={{
                  transition:
                    'background-color 0.2s ease',

                  '&:hover': {
                    backgroundColor: '#fbfdfc',
                  },

                  '&:last-child td': {
                    borderBottom: 0,
                  },
                }}
              >
                {/* CUSTOMER */}
                <TableCell
                  sx={{
                    px: 2.5,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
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
                        border:
                          '1px solid #d5e8df',
                        color: '#2d765c',
                        fontSize: 11,
                        fontWeight: 800,
                      }}
                    >
                      {initials}
                    </Box>

                    <Box
                      sx={{
                        minWidth: 0,
                      }}
                    >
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
                        {item.customer}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#929f99',
                          fontSize: 10.5,
                          mt: 0.25,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.company}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                {/* DATE */}
                <TableCell
                  sx={{
                    px: 1.5,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
                  }}
                >
                  <Typography
                    sx={{
                      color: '#53645d',
                      fontSize: 11.5,
                      fontWeight: 500,
                    }}
                  >
                    {item.date}
                  </Typography>
                </TableCell>

                {/* TIME */}
                <TableCell
                  sx={{
                    px: 1.5,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
                  }}
                >
                  <Typography
                    sx={{
                      color: '#53645d',
                      fontSize: 11.5,
                      fontWeight: 500,
                    }}
                  >
                    {item.time}
                  </Typography>
                </TableCell>

                {/* TYPE */}
                <TableCell
                  sx={{
                    px: 1.5,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
                  }}
                >
                  <Chip
                    label={item.type}
                    size="small"
                    sx={{
                      height: 27,
                      borderRadius: '8px',
                      backgroundColor: '#f3f6f4',
                      border:
                        '1px solid #e1e8e4',
                      color: '#60716a',
                      fontSize: 9.5,
                      fontWeight: 700,

                      '& .MuiChip-label': {
                        px: 1.1,
                      },
                    }}
                  />
                </TableCell>

                {/* STATUS */}
                <TableCell
                  sx={{
                    px: 1.5,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
                  }}
                >
                  <Chip
                    label={item.status}
                    size="small"
                    sx={{
                      height: 27,
                      borderRadius: '8px',
                      backgroundColor:
                        statusStyle.bg,
                      border: `1px solid ${statusStyle.border}`,
                      color: statusStyle.color,
                      fontSize: 9.5,
                      fontWeight: 700,

                      '& .MuiChip-label': {
                        px: 1.1,
                      },
                    }}
                  />
                </TableCell>

                {/* NOTES */}
                <TableCell
                  sx={{
                    px: 1.5,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
                  }}
                >
                  <Typography
                    sx={{
                      color: '#596a63',
                      fontSize: 11.5,
                      lineHeight: 1.4,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.notes || '-'}
                  </Typography>
                </TableCell>

                {/* ACTIONS */}
                <TableCell
                  align="right"
                  sx={{
                    px: 2,
                    py: 1.7,
                    borderBottom:
                      '1px solid #f0f3f1',
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={0.6}
                    justifyContent="flex-end"
                  >
                    <Tooltip title={`Open ${item.type.toLowerCase()} action`}>
                      <IconButton
                        aria-label={`Open ${item.type.toLowerCase()} action for ${item.customer}`}
                        size="small"
                        onClick={() => setContactFollowUp(item)}
                        sx={{
                        width: 31,
                        height: 31,
                        borderRadius: '8px',
                        backgroundColor: '#f1f8f4',
                        border:
                          '1px solid #deebe4',
                        color: '#2d7a5f',
                        transition:
                          'all 0.2s ease',

                        '&:hover': {
                          backgroundColor:
                            '#e5f3eb',
                          borderColor:
                            '#cce2d7',
                          transform:
                            'translateY(-1px)',
                        },
                      }}
                      >
                        <PhoneOutlinedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="View follow-up">
                      <IconButton
                        aria-label={`View follow-up for ${item.customer}`}
                        size="small"
                        onClick={() => setSelectedFollowUp(item)}
                        sx={{
                        width: 31,
                        height: 31,
                        borderRadius: '8px',
                        backgroundColor: '#f1f8f4',
                        border:
                          '1px solid #deebe4',
                        color: '#2d7a5f',
                        transition:
                          'all 0.2s ease',

                        '&:hover': {
                          backgroundColor:
                            '#e5f3eb',
                          borderColor:
                            '#cce2d7',
                          transform:
                            'translateY(-1px)',
                        },
                      }}
                      >
                        <VisibilityOutlinedIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            )
          })
        ) : (
          <TableRow>
            <TableCell
              colSpan={7}
              sx={{
                py: 7,
                borderBottom: 0,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f2f6f4',
                    color: '#83918b',
                    mb: 1.5,
                  }}
                >
                  <ScheduleOutlinedIcon />
                </Box>

                <Typography
                  sx={{
                    color: '#45574f',
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  No follow-ups found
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
              </Box>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </TableContainer>
  {pagination}
</Box>
<Dialog
  open={Boolean(selectedFollowUp)}
  onClose={() => setSelectedFollowUp(null)}
  fullWidth
  maxWidth="xs"
  aria-labelledby="follow-up-details-title"
>
  <DialogTitle id="follow-up-details-title" sx={{ fontWeight: 700, color: '#24362f' }}>
    Follow-up details
  </DialogTitle>
  <DialogContent dividers>
    {selectedFollowUp && (
      <Stack spacing={2}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{selectedFollowUp.customer}</Typography>
          <Typography variant="body2" color="text.secondary">{selectedFollowUp.company}</Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
          <Box><Typography variant="caption" color="text.secondary">DATE</Typography><Typography>{selectedFollowUp.date}</Typography></Box>
          <Box><Typography variant="caption" color="text.secondary">TIME</Typography><Typography>{selectedFollowUp.time}</Typography></Box>
          <Box><Typography variant="caption" color="text.secondary">TYPE</Typography><Typography>{selectedFollowUp.type}</Typography></Box>
          <Box><Typography variant="caption" color="text.secondary">STATUS</Typography><Typography>{selectedFollowUp.status}</Typography></Box>
          <Box sx={{ gridColumn: '1 / -1' }}><Typography variant="caption" color="text.secondary">PHONE</Typography><Typography>{selectedFollowUp.phone}</Typography></Box>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">NOTES</Typography>
          <Typography sx={{ mt: 0.5 }}>{selectedFollowUp.notes || 'No notes added.'}</Typography>
        </Box>
      </Stack>
    )}
  </DialogContent>
  <DialogActions sx={{ px: 3, py: 2 }}>
    <Button onClick={() => setSelectedFollowUp(null)} color="inherit">Close</Button>
    <Button variant="contained" startIcon={<PhoneOutlinedIcon />} onClick={() => setContactFollowUp(selectedFollowUp)} sx={{ backgroundColor: '#2f7e5d', '&:hover': { backgroundColor: '#26694d' } }}>
      Contact customer
    </Button>
  </DialogActions>
</Dialog>
<Dialog
  open={Boolean(contactFollowUp)}
  onClose={() => setContactFollowUp(null)}
  fullWidth
  maxWidth="xs"
  aria-labelledby="follow-up-action-title"
  PaperProps={{
    sx: {
      borderRadius: '16px',
      overflow: 'hidden',
      border: '1px solid #e1e8e5',
      boxShadow: '0 18px 50px rgba(41, 58, 53, 0.16)',
      backgroundColor: '#f9fbfa',
    },
  }}
>
  <DialogTitle sx={{ px: 3, py: 2, backgroundColor: '#fff', borderBottom: '1px solid #e7eeeb' }}>
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
      <Box>
        <Typography id="follow-up-action-title" sx={{ fontSize: 19, fontWeight: 700, color: '#293a35' }}>
          {contactFollowUp?.type} follow-up
        </Typography>
        <Typography sx={{ mt: 0.5, fontSize: 12.5, color: '#7a8883' }}>
          {contactFollowUp?.customer} · {contactFollowUp?.company}
        </Typography>
      </Box>
      <IconButton aria-label="Close" onClick={() => setContactFollowUp(null)} size="small" sx={{ width: 34, height: 34, borderRadius: '9px', color: '#71807b', backgroundColor: '#f3f6f5', '&:hover': { backgroundColor: '#e9efec', color: '#293a35' } }}>
        <CloseIcon sx={{ fontSize: 19 }} />
      </IconButton>
    </Box>
  </DialogTitle>
  <DialogContent dividers sx={{ px: 3, py: 3, borderColor: '#e7eeeb', backgroundColor: '#f9fbfa' }}>
    {contactFollowUp && contactAction && (
      <Stack spacing={2}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box sx={{ width: 34, height: 34, borderRadius: '10px', display: 'grid', placeItems: 'center', backgroundColor: '#e8f3ef', color: '#2f7e5d' }}>
            <contactAction.icon sx={{ fontSize: 19 }} />
          </Box>
          <Box>
            <Typography sx={{ color: '#293a35', fontSize: 14, fontWeight: 700 }}>{contactAction.label}</Typography>
            <Typography sx={{ color: '#8a9692', fontSize: 11.5, mt: 0.2 }}>Scheduled for {contactFollowUp.date} at {contactFollowUp.time}</Typography>
          </Box>
        </Box>
        <Divider sx={{ borderColor: '#e4ebe8' }} />
        <Box>
          <Typography sx={{ color: '#71807b', fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            {contactFollowUp.type === 'Meeting' ? 'Meeting link' : contactFollowUp.type === 'Email' ? 'Email address' : 'Phone number'}
          </Typography>
          <Typography sx={{ color: '#293a35', fontSize: 15, fontWeight: 600, mt: 0.6, wordBreak: 'break-word' }}>{contactAction.detail}</Typography>
        </Box>
        {contactFollowUp.notes && <Box><Typography sx={{ color: '#71807b', fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Notes</Typography><Typography sx={{ color: '#596a63', fontSize: 13, mt: 0.6 }}>{contactFollowUp.notes}</Typography></Box>}
      </Stack>
    )}
  </DialogContent>
  <DialogActions sx={{ px: 3, py: 2, backgroundColor: '#fff', borderTop: '1px solid #e7eeeb' }}>
    <Button onClick={() => setContactFollowUp(null)} sx={{ minWidth: 90, height: 38, borderRadius: '9px', color: '#586762', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
    <Button
      variant="contained"
      startIcon={contactAction ? <contactAction.icon /> : null}
      disabled={!contactAction?.detail || contactAction.detail.startsWith('No ')}
      onClick={() => handleFollowUpAction(contactFollowUp)}
      sx={{ minWidth: 140, height: 38, borderRadius: '9px', textTransform: 'none', fontWeight: 700, backgroundColor: '#2f7e5d', boxShadow: '0 5px 12px rgba(47, 126, 93, 0.2)', '&:hover': { backgroundColor: '#26694d' } }}
    >
      {contactAction?.label}
    </Button>
  </DialogActions>
</Dialog>
    </Box>
  )
}

export default FollowUps
