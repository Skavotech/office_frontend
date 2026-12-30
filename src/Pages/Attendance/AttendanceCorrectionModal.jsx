import { useEffect, useState } from 'react'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined'
import EditCalendarRoundedIcon from '@mui/icons-material/EditCalendarRounded'
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'

const AttendanceCorrectionModal = ({
  open,
  request,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    status: 'Present',
    adminComment: '',
  })

  useEffect(() => {
    if (request) {
      setFormData({
        checkIn:
          request.correctedCheckIn ||
          request.checkIn ||
          '',
        checkOut:
          request.correctedCheckOut ||
          request.checkOut ||
          '',
        status: request.correctedStatus ||
          'Present',
        adminComment: request.adminComment || '',
      })
    }
  }, [request])

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    if (!request) return

    onSave({
      ...request,
      correctedCheckIn: formData.checkIn,
      correctedCheckOut: formData.checkOut,
      correctedStatus: formData.status,
      adminComment: formData.adminComment,
      status: 'Approved',
    })
  }

  if (!request) return null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: '18px',
          overflow: 'hidden',
          border: '1px solid #e3ebe6',
          boxShadow:
            '0 24px 70px rgba(31, 55, 44, 0.16)',
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        {/* Header */}
        <Box
          sx={{
            px: 3,
            py: 2.2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #edf1ee',
            background:
              'linear-gradient(180deg, #ffffff 0%, #f9fcfa 100%)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.4,
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#eaf7f0',
                color: '#2f7e5d',
              }}
            >
              <EditCalendarRoundedIcon />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#293a35',
                  lineHeight: 1.3,
                }}
              >
                Edit Attendance
              </Typography>

              <Typography
                sx={{
                  mt: 0.3,
                  fontSize: 11,
                  color: '#7a8882',
                }}
              >
                Review and update attendance before approval
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              color: '#718079',
              '&:hover': {
                backgroundColor: '#f1f5f2',
                color: '#293a35',
              },
            }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Employee Information */}
        <Box sx={{ px: 3, pt: 2.5 }}>
          <Box
            sx={{
              p: 1.8,
              borderRadius: '13px',
              border: '1px solid #e4ebe7',
              backgroundColor: '#fafcfb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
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
                  width: 40,
                  height: 40,
                  minWidth: 40,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#e7f3ed',
                  color: '#2f7e5d',
                }}
              >
                <PersonOutlineRoundedIcon />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#293a35',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {request.employee}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.3,
                    fontSize: 11,
                    color: '#78867f',
                  }}
                >
                  Attendance correction request
                </Typography>
              </Box>
            </Box>

            <Chip
              label={request.status}
              size="small"
              sx={{
                height: 26,
                fontSize: 10,
                fontWeight: 600,
                backgroundColor: '#fff5e5',
                color: '#a66a10',
                border: '1px solid #f1dfbd',
              }}
            />
          </Box>
        </Box>

        {/* Request Details */}
        <Box sx={{ px: 3, pt: 2.5 }}>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: '#34443e',
              mb: 1.3,
            }}
          >
            Employee Request
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
              },
              gap: 1.2,
            }}
          >
            <Box
              sx={{
                p: 1.5,
                borderRadius: '10px',
                backgroundColor: '#f8faf9',
                border: '1px solid #e9eeeb',
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  color: '#7a8882',
                  mb: 0.5,
                }}
              >
                Requested Check In
              </Typography>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#34443e',
                }}
              >
                {request.checkIn || '--'}
              </Typography>
            </Box>

            <Box
              sx={{
                p: 1.5,
                borderRadius: '10px',
                backgroundColor: '#f8faf9',
                border: '1px solid #e9eeeb',
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  color: '#7a8882',
                  mb: 0.5,
                }}
              >
                Requested Check Out
              </Typography>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#34443e',
                }}
              >
                {request.checkOut || '--'}
              </Typography>
            </Box>
          </Box>

          {/* Employee Reason */}
          <Box
            sx={{
              mt: 1.2,
              p: 1.5,
              borderRadius: '10px',
              backgroundColor: '#fffaf0',
              border: '1px solid #f0e3c5',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.8,
                mb: 0.6,
              }}
            >
              <CommentOutlinedIcon
                sx={{
                  fontSize: 16,
                  color: '#a66a10',
                }}
              />

              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#8c641e',
                }}
              >
                Employee Reason
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 12,
                lineHeight: 1.6,
                color: '#5e5849',
              }}
            >
              {request.reason || 'No reason provided'}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        {/* Admin Correction */}
        <Box sx={{ px: 3 }}>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: '#34443e',
              mb: 1.5,
            }}
          >
            Admin Correction
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
              },
              gap: 1.5,
            }}
          >
            <TextField
              fullWidth
              size="small"
              label="Check In"
              type="time"
              value={formData.checkIn}
              onChange={(event) =>
                handleChange(
                  'checkIn',
                  event.target.value
                )
              }
              InputLabelProps={{
                shrink: true,
              }}
              InputProps={{
                startAdornment: (
                  <AccessTimeRoundedIcon
                    sx={{
                      mr: 1,
                      fontSize: 18,
                      color: '#7b8983',
                    }}
                  />
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                },
                '& .MuiInputLabel-root': {
                  fontSize: 12,
                },
              }}
            />

            <TextField
              fullWidth
              size="small"
              label="Check Out"
              type="time"
              value={formData.checkOut}
              onChange={(event) =>
                handleChange(
                  'checkOut',
                  event.target.value
                )
              }
              InputLabelProps={{
                shrink: true,
              }}
              InputProps={{
                startAdornment: (
                  <AccessTimeRoundedIcon
                    sx={{
                      mr: 1,
                      fontSize: 18,
                      color: '#7b8983',
                    }}
                  />
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                },
                '& .MuiInputLabel-root': {
                  fontSize: 12,
                },
              }}
            />
          </Box>

          <FormControl
            fullWidth
            size="small"
            sx={{
              mt: 1.5,
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
              },
              '& .MuiInputLabel-root': {
                fontSize: 12,
              },
            }}
          >
            <InputLabel>Attendance Status</InputLabel>

            <Select
              value={formData.status}
              label="Attendance Status"
              onChange={(event) =>
                handleChange(
                  'status',
                  event.target.value
                )
              }
            >
              <MenuItem value="Present">
                Present
              </MenuItem>

              <MenuItem value="Late">
                Late
              </MenuItem>

              <MenuItem value="Half Day">
                Half Day
              </MenuItem>

              <MenuItem value="Absent">
                Absent
              </MenuItem>

              <MenuItem value="Leave">
                Leave
              </MenuItem>

              <MenuItem value="WFH">
                WFH
              </MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            multiline
            minRows={2}
            maxRows={4}
            size="small"
            label="Admin Comment"
            placeholder="Add a comment about this correction..."
            value={formData.adminComment}
            onChange={(event) =>
              handleChange(
                'adminComment',
                event.target.value
              )
            }
            sx={{
              mt: 1.5,
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
              },
              '& .MuiInputLabel-root': {
                fontSize: 12,
              },
            }}
          />
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 2.5,
            px: 3,
            py: 2,
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            borderTop: '1px solid #edf1ee',
            backgroundColor: '#fafcfb',
          }}
        >
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{
              minWidth: 90,
              height: 38,
              borderRadius: '9px',
              borderColor: '#d9e2dd',
              color: '#596961',
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 600,
              '&:hover': {
                borderColor: '#c4d0ca',
                backgroundColor: '#f4f7f5',
              },
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSave}
            variant="contained"
            startIcon={
              <SaveRoundedIcon sx={{ fontSize: 17 }} />
            }
            sx={{
              minWidth: 145,
              height: 38,
              borderRadius: '9px',
              backgroundColor: '#2f7e5d',
              color: '#ffffff',
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: '#276b4f',
                boxShadow: 'none',
              },
            }}
          >
            Save & Approve
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default AttendanceCorrectionModal

