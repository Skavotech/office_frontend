import { useState } from 'react'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import CloseIcon from '@mui/icons-material/Close'
import EditCalendarOutlinedIcon from '@mui/icons-material/EditCalendarOutlined'
import NotesOutlinedIcon from '@mui/icons-material/NotesOutlined'
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined'

import { useDispatch, useSelector } from 'react-redux'

import {
  createCorrectionRequest,
} from '../../redux/slices/attendanceSlice'

const initialForm = {
  date: '',
  correctionType: 'check-in',
  requestedTime: '',
  reason: '',
}

export default function RequestCorrectionDialog({
  open,
  onClose,
  onSubmitted,
}) {
  const dispatch = useDispatch()

  const {
    actionLoading,
    error: reduxError,
  } = useSelector(
    (state) => state.attendance
  )

  const [form, setForm] =
    useState(initialForm)

  const [error, setError] =
    useState('')

  const updateField =
    (field) => (event) => {
      setForm((current) => ({
        ...current,
        [field]: event.target.value,
      }))

      setError('')
    }

  const handleClose = () => {
    if (actionLoading) {
      return
    }

    setForm(initialForm)
    setError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.date) {
      setError(
        'Please select the attendance date.'
      )
      return
    }

    if (!form.requestedTime) {
      setError(
        form.correctionType === 'status'
          ? 'Please enter the requested attendance status.'
          : 'Please select the requested time.'
      )
      return
    }

    if (!form.reason.trim()) {
      setError(
        'Please enter a reason for the correction.'
      )
      return
    }

    try {
      await dispatch(
        createCorrectionRequest({
          date: form.date,
          correctionType:
            form.correctionType,
          requestedTime:
            form.requestedTime,
          reason:
            form.reason.trim(),
        })
      ).unwrap()

      onSubmitted?.(form)

      setForm(initialForm)
      setError('')

      onClose()
    } catch (submitError) {
      setError(
        submitError ||
          'Unable to send attendance correction request.'
      )
    }
  }

  const displayError =
    error || reduxError
  const fieldStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '9px',
      backgroundColor: '#fff',
      '& fieldset': { borderColor: '#d9e2df' },
      '&:hover fieldset': { borderColor: '#a9c9bd' },
      '&.Mui-focused fieldset': {
        borderColor: '#2f7e5d',
        borderWidth: '1px',
      },
    },
    '& .MuiInputLabel-root': {
      color: '#71807b',
      fontSize: 13,
    },
    '& .MuiInputLabel-root.Mui-focused': { color: '#2f7e5d' },
    '& .MuiInputBase-input': { fontSize: 13, color: '#293a35' },
  }
  const selectStyle = {
    borderRadius: '9px',
    fontSize: 13,
    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d9e2df' },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#a9c9bd' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#2f7e5d',
      borderWidth: '1px',
    },
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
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
      <DialogTitle
        sx={{
          px: { xs: 2, sm: 3 },
          py: 2,
          backgroundColor: '#fff',
          borderBottom: '1px solid #e7eeeb',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
          <Stack direction="row" spacing={1.3} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '11px',
                display: 'grid',
                placeItems: 'center',
                backgroundColor: '#e8f3ef',
                color: '#2f7e5d',
              }}
            >
              <EditCalendarOutlinedIcon sx={{ fontSize: 21 }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 17, fontWeight: 700, color: '#293a35' }}>
                Request attendance correction
              </Typography>
              <Typography sx={{ mt: 0.3, fontSize: 12, color: '#899791' }}>
                Send an attendance update request to HR for review
              </Typography>
            </Box>
          </Stack>
          <IconButton
            aria-label="Close correction request"
            onClick={handleClose}
            disabled={actionLoading}
            size="small"
            sx={{
              width: 34,
              height: 34,
              borderRadius: '9px',
              color: '#71807b',
              backgroundColor: '#f3f6f5',
              '&:hover': { backgroundColor: '#e9efec', color: '#293a35' },
            }}
          >
            <CloseIcon sx={{ fontSize: 19 }} />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ px: { xs: 2, sm: 3 }, py: 2.5 }}>
        <Box
          sx={{
            mb: 2.5,
            px: 1.7,
            py: 1.35,
            borderRadius: '10px',
            backgroundColor: '#eef7f3',
            border: '1px solid #d8ebe2',
          }}
        >
          <Typography sx={{ fontSize: 12, color: '#477061', lineHeight: 1.55 }}>
            Choose the date and detail that need correction. HR will review the request before changing your attendance record.
          </Typography>
        </Box>

        <Stack
          component="form"
          id="attendance-correction-form"
          spacing={2.25}
          onSubmit={handleSubmit}
        >
          {displayError && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {displayError}
            </Alert>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: -0.25 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: '9px', display: 'grid', placeItems: 'center', bgcolor: '#e8f3ef', color: '#2f7e5d' }}>
              <CalendarMonthOutlinedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box>
              <Typography sx={{ color: '#293a35', fontSize: 13.5, fontWeight: 700 }}>
                Attendance details
              </Typography>
              <Typography sx={{ color: '#899791', fontSize: 11 }}>
                Select the record and the value that should be reviewed
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              required
              type="date"
              label="Attendance date"
              value={form.date}
              onChange={updateField('date')}
              InputLabelProps={{ shrink: true }}
              disabled={actionLoading}
              sx={fieldStyle}
            />

            <FormControl fullWidth disabled={actionLoading}>
              <InputLabel id="correction-type-label">Correction type</InputLabel>
              <Select
                labelId="correction-type-label"
                label="Correction type"
                value={form.correctionType}
                onChange={updateField('correctionType')}
                sx={selectStyle}
              >
                <MenuItem value="check-in">Check-in time</MenuItem>
                <MenuItem value="check-out">Check-out time</MenuItem>
                <MenuItem value="status">Attendance status</MenuItem>
              </Select>
            </FormControl>

            {form.correctionType === 'status' ? (
              <FormControl fullWidth required disabled={actionLoading}>
                <InputLabel id="requested-status-label">Requested status</InputLabel>
                <Select
                  labelId="requested-status-label"
                  label="Requested status"
                  value={form.requestedTime}
                  onChange={updateField('requestedTime')}
                  sx={selectStyle}
                >
                  <MenuItem value="Present">Present</MenuItem>
                  <MenuItem value="Late">Late</MenuItem>
                  <MenuItem value="WFH">Work From Home</MenuItem>
                  <MenuItem value="Leave">Leave</MenuItem>
                </Select>
              </FormControl>
            ) : (
              <TextField
                fullWidth
                required
                type="time"
                label="Requested time"
                value={form.requestedTime}
                onChange={updateField('requestedTime')}
                InputLabelProps={{ shrink: true }}
                disabled={actionLoading}
                sx={fieldStyle}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ScheduleOutlinedIcon sx={{ fontSize: 18, color: '#8a9992' }} />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          </Box>

          <Divider sx={{ borderColor: '#e4ebe8' }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: -0.25 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: '9px', display: 'grid', placeItems: 'center', bgcolor: '#e8f3ef', color: '#2f7e5d' }}>
              <NotesOutlinedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box>
              <Typography sx={{ color: '#293a35', fontSize: 13.5, fontWeight: 700 }}>
                Reason for request
              </Typography>
              <Typography sx={{ color: '#899791', fontSize: 11 }}>
                Add enough detail to help HR review your request
              </Typography>
            </Box>
          </Box>

          <TextField
            fullWidth
            required
            multiline
            minRows={3}
            label="Reason"
            value={form.reason}
            onChange={updateField('reason')}
            placeholder="Explain why this attendance record needs correction"
            disabled={actionLoading}
            sx={fieldStyle}
          />
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1.7,
          backgroundColor: '#fff',
          borderTop: '1px solid #e7eeeb',
        }}
      >
        <Button
          onClick={handleClose}
          disabled={actionLoading}
          sx={{
            minWidth: 90,
            height: 38,
            borderRadius: '9px',
            border: '1px solid #d9e2df',
            color: '#586762',
            backgroundColor: '#fff',
            textTransform: 'none',
            '&:hover': { backgroundColor: '#f4f7f6', borderColor: '#c7d4cf' },
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          type="submit"
          form="attendance-correction-form"
          disabled={actionLoading}
          sx={{
            minWidth: 145,
            height: 38,
            borderRadius: '9px',
            backgroundColor: '#2f7e5d',
            boxShadow: 'none',
            textTransform: 'none',
            '&:hover': { backgroundColor: '#26694d', boxShadow: '0 4px 12px rgba(47, 126, 93, 0.22)' },
          }}
        >
          {actionLoading
            ? 'Sending...'
            : 'Send request'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
