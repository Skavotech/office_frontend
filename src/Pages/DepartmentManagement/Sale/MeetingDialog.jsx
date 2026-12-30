import React, { useEffect, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import VideoCallOutlinedIcon from '@mui/icons-material/VideoCallOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined'

const initialForm = {
  title: '',
  customer: '',
  date: '',
  time: '',
  duration: '30',
  type: 'Online',
  location: '',
  meetingLink: '',
  attendees: '',
  agenda: '',
  status: 'Scheduled',
  notes: '',
}

const MeetingDialog = ({
  open,
  onClose,
  mode = 'add',
  meeting = null,
  onSave,
  onJoin,
}) => {
  const [form, setForm] = useState(initialForm)

  const isView = mode === 'view'
  const isEdit = mode === 'edit'
  const isJoin = mode === 'join'
  const isAdd = mode === 'add'

  useEffect(() => {
    if (meeting) {
      setForm({
        ...initialForm,
        ...meeting,
        attendees: Array.isArray(meeting.attendees)
          ? meeting.attendees.join(', ')
          : meeting.attendees || '',
      })
    } else {
      setForm(initialForm)
    }
  }, [meeting, open])

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = () => {
    const payload = {
      ...form,
      id: meeting?.id || Date.now(),
      attendees: form.attendees
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }

    onSave?.(payload)
    onClose?.()
  }

  const handleJoin = () => {
    if (onJoin) {
      onJoin(meeting)
      return
    }

    if (meeting?.meetingLink) {
      window.open(meeting.meetingLink, '_blank', 'noopener,noreferrer')
    }
  }

  const dialogTitle = isAdd
    ? 'Schedule Meeting'
    : isEdit
      ? 'Edit Meeting'
      : isJoin
        ? 'Join Meeting'
        : 'Meeting Details'

  const renderStatusChip = () => (
    <Chip
      label={form.status}
      size="small"
      sx={{
        fontSize: 10,
        fontWeight: 700,
        backgroundColor:
          form.status === 'Completed' ? '#eaf8f0' : '#edf5ff',
        color: form.status === 'Completed' ? '#25805a' : '#3d6f9f',
      }}
    />
  )

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle
        sx={{
          px: 3,
          py: 2,
          borderBottom: '1px solid #edf0ee',
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
        >
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#edf5f1',
                color: '#2f7e5d',
              }}
            >
              {isJoin ? (
                <VideoCallOutlinedIcon fontSize="small" />
              ) : isEdit ? (
                <EditOutlinedIcon fontSize="small" />
              ) : (
                <CalendarMonthOutlinedIcon fontSize="small" />
              )}
            </Box>

            <Box>
              <Typography
                sx={{
                  color: '#293b34',
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                {dialogTitle}
              </Typography>

              <Typography
                sx={{
                  color: '#8b9992',
                  fontSize: 11,
                  mt: 0.25,
                }}
              >
                {isView
                  ? 'Review meeting information'
                  : isJoin
                    ? 'Access your online meeting'
                    : 'Manage customer meeting details'}
              </Typography>
            </Box>
          </Stack>

          <Button
            onClick={onClose}
            sx={{
              minWidth: 32,
              width: 32,
              height: 32,
              p: 0,
              color: '#7f8e86',
            }}
          >
            <CloseOutlinedIcon fontSize="small" />
          </Button>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {isJoin ? (
          <Box>
            <Box
              sx={{
                p: 2.5,
                border: '1px solid #dcebe2',
                borderRadius: 2.5,
                backgroundColor: '#f7fbf8',
              }}
            >
              <Typography
                sx={{
                  color: '#293b34',
                  fontSize: 16,
                  fontWeight: 800,
                  mb: 1,
                }}
              >
                {meeting?.title}
              </Typography>

              <Typography
                sx={{
                  color: '#718078',
                  fontSize: 12,
                  mb: 2,
                }}
              >
                {meeting?.customer}
              </Typography>

              <Stack spacing={1}>
                <Typography fontSize={12} color="#53645d">
                  <strong>Date:</strong> {meeting?.date}
                </Typography>

                <Typography fontSize={12} color="#53645d">
                  <strong>Time:</strong> {meeting?.time}
                </Typography>

                <Typography fontSize={12} color="#53645d">
                  <strong>Type:</strong> {meeting?.type}
                </Typography>
              </Stack>
            </Box>

            {meeting?.meetingLink ? (
              <Button
                fullWidth
                variant="contained"
                startIcon={<VideoCallOutlinedIcon />}
                onClick={handleJoin}
                sx={{
                  mt: 2,
                  minHeight: 42,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: 12,
                  fontWeight: 700,
                  backgroundColor: '#2f7e5d',
                  '&:hover': {
                    backgroundColor: '#26694d',
                  },
                }}
              >
                Join Online Meeting
              </Button>
            ) : (
              <Typography
                sx={{
                  mt: 2,
                  color: '#b26b16',
                  fontSize: 12,
                  backgroundColor: '#fff8ed',
                  border: '1px solid #f4dfbd',
                  borderRadius: 2,
                  p: 1.5,
                }}
              >
                Meeting link is not available.
              </Typography>
            )}
          </Box>
        ) : (
          <Stack spacing={3}>
            {/* Meeting Information */}
            <Box>
              <Typography
                sx={{
                  color: '#293b34',
                  fontSize: 13,
                  fontWeight: 800,
                  mb: 2,
                }}
              >
                Meeting Information
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    label="Meeting Title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    disabled={isView}
                    placeholder="Enter meeting title"
                    size="small"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    required
                    label="Customer"
                    name="customer"
                    value={form.customer}
                    onChange={handleChange}
                    disabled={isView}
                    placeholder="Enter customer name"
                    size="small"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Meeting Type</InputLabel>

                    <Select
                      label="Meeting Type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      disabled={isView}
                    >
                      <MenuItem value="Online">Online</MenuItem>
                      <MenuItem value="In Person">In Person</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>

            <Divider />

            {/* Schedule Details */}
            <Box>
              <Typography
                sx={{
                  color: '#293b34',
                  fontSize: 13,
                  fontWeight: 800,
                  mb: 2,
                }}
              >
                Schedule Details
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    required
                    type="date"
                    label="Date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    disabled={isView}
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    required
                    type="time"
                    label="Time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    disabled={isView}
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Duration</InputLabel>

                    <Select
                      label="Duration"
                      name="duration"
                      value={form.duration}
                      onChange={handleChange}
                      disabled={isView}
                    >
                      <MenuItem value="15">15 minutes</MenuItem>
                      <MenuItem value="30">30 minutes</MenuItem>
                      <MenuItem value="45">45 minutes</MenuItem>
                      <MenuItem value="60">1 hour</MenuItem>
                      <MenuItem value="90">1.5 hours</MenuItem>
                      <MenuItem value="120">2 hours</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {form.type === 'In Person' ? (
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Meeting Location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      disabled={isView}
                      placeholder="Enter meeting location"
                      size="small"
                    />
                  </Grid>
                ) : (
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Meeting Link"
                      name="meetingLink"
                      value={form.meetingLink}
                      onChange={handleChange}
                      disabled={isView}
                      placeholder="https://meet.google.com/..."
                      size="small"
                      InputProps={{
                        startAdornment: (
                          <LinkOutlinedIcon
                            sx={{
                              mr: 1,
                              color: '#91a098',
                              fontSize: 18,
                            }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                )}
              </Grid>
            </Box>

            <Divider />

            {/* Participants and Agenda */}
            <Box>
              <Typography
                sx={{
                  color: '#293b34',
                  fontSize: 13,
                  fontWeight: 800,
                  mb: 2,
                }}
              >
                Participants & Agenda
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Attendees"
                    name="attendees"
                    value={form.attendees}
                    onChange={handleChange}
                    disabled={isView}
                    placeholder="Enter names separated by commas"
                    size="small"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={3}
                    label="Agenda"
                    name="agenda"
                    value={form.agenda}
                    onChange={handleChange}
                    disabled={isView}
                    placeholder="What will be discussed in this meeting?"
                    size="small"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    disabled={isView}
                    placeholder="Add additional notes"
                    size="small"
                  />
                </Grid>
              </Grid>
            </Box>

            {/* Status for Edit/View */}
            {(isEdit || isView) && (
              <>
                <Divider />

                <Box>
                  <Typography
                    sx={{
                      color: '#293b34',
                      fontSize: 13,
                      fontWeight: 800,
                      mb: 1.5,
                    }}
                  >
                    Meeting Status
                  </Typography>

                  {isView ? (
                    renderStatusChip()
                  ) : (
                    <FormControl fullWidth size="small">
                      <InputLabel>Status</InputLabel>

                      <Select
                        label="Status"
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                      >
                        <MenuItem value="Scheduled">Scheduled</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                </Box>
              </>
            )}
          </Stack>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: '1px solid #edf0ee',
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            minHeight: 38,
            px: 2,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: 12,
            fontWeight: 700,
            color: '#53645d',
            borderColor: '#dce5df',
          }}
        >
          Close
        </Button>

        {isJoin ? null : isView ? (
          <Button
            variant="contained"
            startIcon={<EditOutlinedIcon />}
            onClick={() => onSave?.({ ...meeting, __edit: true })}
            sx={{
              minHeight: 38,
              px: 2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 700,
              backgroundColor: '#2f7e5d',
              '&:hover': {
                backgroundColor: '#26694d',
              },
            }}
          >
            Edit Meeting
          </Button>
        ) : (
          <Button
            variant="contained"
            startIcon={isEdit ? <SaveOutlinedIcon /> : <AddOutlinedIcon />}
            onClick={handleSubmit}
            disabled={!form.title || !form.customer || !form.date || !form.time}
            sx={{
              minHeight: 38,
              px: 2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 700,
              backgroundColor: '#2f7e5d',
              '&:hover': {
                backgroundColor: '#26694d',
              },
            }}
          >
            {isEdit ? 'Save Changes' : 'Schedule Meeting'}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}

export default MeetingDialog