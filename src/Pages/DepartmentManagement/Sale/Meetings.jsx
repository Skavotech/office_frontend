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
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import VideoCallOutlinedIcon from '@mui/icons-material/VideoCallOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'

import MeetingDialog from './MeetingDialog'
import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const initialMeetings = [
  {
    id: 1,
    title: 'CRM Requirement Discussion',
    customer: 'ABC Technologies',
    date: '16 Sep 2026',
    time: '10:30 AM',
    duration: '30',
    type: 'Online',
    status: 'Scheduled',
    meetingLink: 'https://meet.google.com/example-meeting-1',
    location: '',
    attendees: 'Amit Verma, Sales Team',
    agenda: 'Discuss CRM requirements and project scope.',
    notes: '',
  },
  {
    id: 2,
    title: 'Final Proposal Meeting',
    customer: 'RM Solutions',
    date: '16 Sep 2026',
    time: '02:30 PM',
    duration: '45',
    type: 'Online',
    status: 'Scheduled',
    meetingLink: 'https://meet.google.com/example-meeting-2',
    location: '',
    attendees: 'Rahul Mehta, Sales Manager',
    agenda: 'Discuss the final proposal and pricing.',
    notes: '',
  },
  {
    id: 3,
    title: 'Product Demo',
    customer: 'NP Industries',
    date: '17 Sep 2026',
    time: '11:00 AM',
    duration: '60',
    type: 'In Person',
    status: 'Scheduled',
    meetingLink: '',
    location: 'NP Industries Office',
    attendees: 'Neha Patel, Product Team',
    agenda: 'Demonstrate the product features.',
    notes: '',
  },
  {
    id: 4,
    title: 'Marketing Discussion',
    customer: 'Shah Enterprises',
    date: '14 Sep 2026',
    time: '03:00 PM',
    duration: '30',
    type: 'Online',
    status: 'Completed',
    meetingLink: 'https://meet.google.com/example-meeting-4',
    location: '',
    attendees: 'Priya Shah, Marketing Team',
    agenda: 'Discuss marketing campaign requirements.',
    notes: 'Meeting completed successfully.',
  },
]

const Meetings = () => {
  const [meetings, setMeetings] = useState(initialMeetings)
  const [status, setStatus] = useState('All')

  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState('add')
  const [selectedMeeting, setSelectedMeeting] = useState(null)

  const filtered = useMemo(() => {
    if (status === 'All') {
      return meetings
    }

    return meetings.filter((meeting) => meeting.status === status)
  }, [meetings, status])

  const totalMeetings = meetings.length

  const scheduledMeetings = meetings.filter(
    (meeting) => meeting.status === 'Scheduled',
  ).length

  const completedMeetings = meetings.filter(
    (meeting) => meeting.status === 'Completed',
  ).length

  const onlineMeetings = meetings.filter(
    (meeting) => meeting.type === 'Online',
  ).length

  const handleScheduleMeeting = () => {
    setSelectedMeeting(null)
    setDialogMode('add')
    setDialogOpen(true)
  }

  const handleViewMeeting = (meeting) => {
    setSelectedMeeting(meeting)
    setDialogMode('view')
    setDialogOpen(true)
  }

  const handleEditMeeting = (meeting) => {
    setSelectedMeeting(meeting)
    setDialogMode('edit')
    setDialogOpen(true)
  }

  const handleJoinMeeting = (meeting) => {
    if (meeting?.meetingLink) {
      window.open(
        meeting.meetingLink,
        '_blank',
        'noopener,noreferrer',
      )
    } else {
      setSelectedMeeting(meeting)
      setDialogMode('join')
      setDialogOpen(true)
    }
  }

  const handleSaveMeeting = (meetingData) => {
    setMeetings((previousMeetings) => {
      const existingMeeting = previousMeetings.some(
        (meeting) => meeting.id === meetingData.id,
      )

      if (existingMeeting) {
        return previousMeetings.map((meeting) =>
          meeting.id === meetingData.id
            ? meetingData
            : meeting,
        )
      }

      return [...previousMeetings, meetingData]
    })

    setDialogOpen(false)
  }

  const columns = [
    {
      id: 'title',
      label: 'Meeting',
      width: '24%',
      cellSx: {
        color: '#293b34',
        fontWeight: 700,
      },
    },
    {
      id: 'customer',
      label: 'Customer',
      width: '20%',
    },
    {
      id: 'date',
      label: 'Date',
      width: '14%',
    },
    {
      id: 'time',
      label: 'Time',
      width: '13%',
    },
    {
      id: 'type',
      label: 'Type',
      width: '13%',
      render: (meeting) => (
        <Chip
          label={meeting.type}
          size="small"
          variant="outlined"
          sx={{
            fontSize: 10,
            fontWeight: 700,
            color: '#53645d',
            borderColor: '#dce6e0',
          }}
        />
      ),
    },
    {
      id: 'status',
      label: 'Status',
      width: '14%',
      render: (meeting) => (
        <Chip
          label={meeting.status}
          size="small"
          sx={{
            fontSize: 10,
            fontWeight: 700,
            backgroundColor:
              meeting.status === 'Completed'
                ? '#eaf8f0'
                : meeting.status === 'Cancelled'
                  ? '#fff1f1'
                  : '#edf5ff',
            color:
              meeting.status === 'Completed'
                ? '#25805a'
                : meeting.status === 'Cancelled'
                  ? '#c34d4d'
                  : '#3d6f9f',
            border:
              meeting.status === 'Completed'
                ? '1px solid #ccebd9'
                : meeting.status === 'Cancelled'
                  ? '1px solid #f1d0d0'
                  : '1px solid #d5e5f7',
          }}
        />
      ),
    },
  ]

  const filterContent = (
    <FormControl fullWidth size="small">
      <InputLabel>Status</InputLabel>

      <Select
        value={status}
        label="Status"
        onChange={(event) => setStatus(event.target.value)}
      >
        <MenuItem value="All">All Meetings</MenuItem>
        <MenuItem value="Scheduled">Scheduled</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
        <MenuItem value="Cancelled">Cancelled</MenuItem>
      </Select>
    </FormControl>
  )

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      <PageHeader
        icon={CalendarMonthOutlinedIcon}
        title="Meetings"
        subtitle="Manage your customer meetings and appointments"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={handleScheduleMeeting}
            sx={{
              minHeight: 40,
              px: 2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 700,
              backgroundColor: '#2f7e5d',
              boxShadow: '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow:
                  '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Schedule Meeting
          </Button>
        }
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
          title="Total Meetings"
          value={totalMeetings}
          icon={CalendarMonthOutlinedIcon}
        />

        <StatCard
          title="Scheduled Meetings"
          value={scheduledMeetings}
          icon={EventAvailableOutlinedIcon}
        />

        <StatCard
          title="Completed Meetings"
          value={completedMeetings}
          icon={CheckCircleOutlineIcon}
        />

        <StatCard
          title="Online Meetings"
          value={onlineMeetings}
          icon={VideoCallOutlinedIcon}
        />
      </Box>

      {/* Meetings Table */}
      <CommonDataTable
        title="My Meetings"
        subtitle="Review scheduled and completed customer meetings"
        icon={GroupsOutlinedIcon}
        data={filtered}
        columns={columns}
        filterContent={filterContent}
        activeFilterCount={status === 'All' ? 0 : 1}
        countLabel={`${filtered.length} of ${meetings.length} meetings`}
        actions={(meeting) => [
          ...(meeting.type === 'Online' &&
          meeting.status === 'Scheduled'
            ? [
                {
                  label: 'Join meeting',
                  icon: VideoCallOutlinedIcon,
                  onClick: () => handleJoinMeeting(meeting),
                },
              ]
            : []),
          {
            label: 'View meeting',
            icon: VisibilityOutlinedIcon,
            onClick: () => handleViewMeeting(meeting),
          },
          {
            label: 'Edit meeting',
            icon: EditOutlinedIcon,
            onClick: () => handleEditMeeting(meeting),
          },
        ]}
        emptyTitle="No meetings found"
        emptyMessage="Try changing your status filter."
        emptyIcon={CalendarMonthOutlinedIcon}
        minWidth={1050}
      />

      {/* Schedule, View, Edit and Join Dialog */}
      <MeetingDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        mode={dialogMode}
        meeting={selectedMeeting}
        onSave={handleSaveMeeting}
        onJoin={handleJoinMeeting}
      />
    </Box>
  )
}

export default Meetings