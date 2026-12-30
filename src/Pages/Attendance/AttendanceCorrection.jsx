import { useEffect, useState } from 'react'

import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Grid from '@mui/material/Grid'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'

const AttendanceCorrection = ({
  open,
  onClose,
  employee,
  onSubmit,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    status: 'Present',
    reason: '',
  })

  useEffect(() => {
    if (employee) {
      setFormData({
        checkIn: employee.checkIn || '',
        checkOut: employee.checkOut || '',
        status:
          employee.status && employee.status !== 'Not Marked'
            ? employee.status
            : 'Present',
        reason: '',
      })
    }
  }, [employee])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async () => {
    const saved = await onSubmit({
      employee,
      ...formData,
    })

    if (saved) {
      onClose()
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Correct Attendance 
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="Employee"
              value={employee?.name || ''}
              disabled
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              size="small"
              label="Check In"
              name="checkIn"
              type="time"
              value={formData.checkIn}
              onChange={handleChange}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              size="small"
              label="Check Out"
              name="checkOut"
              type="time"
              value={formData.checkOut}
              onChange={handleChange}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              select
              fullWidth
              size="small"
              label="Attendance Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <MenuItem value="Present">
                Present
              </MenuItem>

              <MenuItem value="Absent">
                Absent
              </MenuItem>

              <MenuItem value="Late">
                Late
              </MenuItem>

              <MenuItem value="Half Day">
                Half Day
              </MenuItem>

              <MenuItem value="Leave">
                Leave
              </MenuItem>

              <MenuItem value="WFH">
                WFH
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              size="small"
              label="Correction Reason"
              name="reason"
              placeholder="Enter reason for attendance correction..."
              value={formData.reason}
              onChange={handleChange}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
          sx={{ textTransform: 'none' }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          sx={{
            backgroundColor: '#2f7e5d',
            textTransform: 'none',
          }}
        >
          {loading ? 'Saving...' : 'Save Attendance'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AttendanceCorrection