import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Divider,
  IconButton,
  Stack,
} from '@mui/material'

import CloseIcon from '@mui/icons-material/Close'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import TrendingSourceOutlinedIcon from '@mui/icons-material/SourceOutlined'
import EventOutlinedIcon from '@mui/icons-material/EventOutlined'

const LeadFormDialog = ({
  open,
  setOpen,
  editingLead,
  formData,
  handleInputChange,
  handleSaveLead,
}) => {
  const sectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    mb: 2,
  }

  const sectionIconStyle = {
    width: 34,
    height: 34,
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e8f3ef',
    color: '#2f7e5d',
    flexShrink: 0,
  }

  const sectionTitleStyle = {
    color: '#293a35',
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: '0.2px',
  }

  const fieldStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '9px',
      backgroundColor: '#fff',
      transition: 'all 0.2s ease',

      '& fieldset': {
        borderColor: '#d9e2df',
      },

      '&:hover fieldset': {
        borderColor: '#a9c9bd',
      },

      '&.Mui-focused fieldset': {
        borderColor: '#2f7e5d',
        borderWidth: '1px',
      },
    },

    '& .MuiInputLabel-root': {
      color: '#71807b',
      fontSize: 13,
    },

    '& .MuiInputLabel-root.Mui-focused': {
      color: '#2f7e5d',
    },

    '& .MuiInputBase-input': {
      fontSize: 13,
      color: '#293a35',
    },
  }

  const selectStyle = {
    borderRadius: '9px',
    fontSize: 13,

    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#d9e2df',
    },

    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#a9c9bd',
    },

    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#2f7e5d',
      borderWidth: '1px',
    },
  }

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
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
      {/* HEADER */}
      <DialogTitle
        sx={{
          px: 3,
          py: 2,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e7eeeb',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 19,
                fontWeight: 700,
                color: '#293a35',
                lineHeight: 1.3,
              }}
            >
              {editingLead ? 'Edit Lead' : 'Add New Lead'}
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 12.5,
                color: '#7a8883',
              }}
            >
              {editingLead
                ? 'Update lead information and follow-up details.'
                : 'Enter the lead details to create a new sales lead.'}
            </Typography>
          </Box>

          <IconButton
            onClick={() => setOpen(false)}
            size="small"
            sx={{
              width: 34,
              height: 34,
              borderRadius: '9px',
              color: '#71807b',
              backgroundColor: '#f3f6f5',

              '&:hover': {
                backgroundColor: '#e9efec',
                color: '#293a35',
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 19 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      {/* CONTENT */}
      <DialogContent
        dividers
        sx={{
          px: { xs: 2, sm: 3 },
          py: 3,
          borderColor: '#e7eeeb',
          backgroundColor: '#f9fbfa',
        }}
      >
        {/* BASIC INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <PersonOutlineOutlinedIcon sx={{ fontSize: 19 }} />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Lead Information
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Basic information about the sales lead
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Lead Name"
              name="name"
              value={formData.name || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Phone Number"
              name="phone"
              value={formData.phone || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Email"
              name="email"
              value={formData.email || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Company"
              name="company"
              value={formData.company || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: '#e4ebe8' }} />

        {/* BUSINESS INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <BusinessCenterOutlinedIcon sx={{ fontSize: 19 }} />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Business Information
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Company, lead source and estimated opportunity
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Lead Source</InputLabel>

              <Select
                name="source"
                value={formData.source || ''}
                label="Lead Source"
                onChange={handleInputChange}
                sx={selectStyle}
              >
                <MenuItem value="Website">Website</MenuItem>
                <MenuItem value="Referral">Referral</MenuItem>
                <MenuItem value="LinkedIn">LinkedIn</MenuItem>
                <MenuItem value="Cold Call">Cold Call</MenuItem>
                <MenuItem value="Email">Email</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Lead Value"
              name="value"
              value={formData.value || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
              placeholder="e.g. ₹50,000"
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: '#e4ebe8' }} />

        {/* STATUS & FOLLOW UP */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <EventOutlinedIcon sx={{ fontSize: 19 }} />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Status & Follow-up
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Track the current lead stage and next action
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>

              <Select
                name="status"
                value={formData.status || 'New'}
                label="Status"
                onChange={handleInputChange}
                sx={selectStyle}
              >
                <MenuItem value="New">New</MenuItem>
                <MenuItem value="Contacted">Contacted</MenuItem>
                <MenuItem value="Follow-up">Follow-up</MenuItem>
                <MenuItem value="Qualified">Qualified</MenuItem>
                <MenuItem value="Proposal">Proposal</MenuItem>
                <MenuItem value="Won">Won</MenuItem>
                <MenuItem value="Lost">Lost</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              type="date"
              label="Next Follow-up"
              name="followUp"
              value={formData.followUp || ''}
              onChange={handleInputChange}
              InputLabelProps={{
                shrink: true,
              }}
              sx={fieldStyle}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              multiline
              rows={3}
              label="Notes"
              name="notes"
              value={formData.notes || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
              placeholder="Add notes about this lead..."
            />
          </Grid>
        </Grid>
      </DialogContent>

      {/* FOOTER */}
      <DialogActions
        sx={{
          px: 3,
          py: 2,
          backgroundColor: '#ffffff',
          borderTop: '1px solid #e7eeeb',
        }}
      >
        <Stack
          direction="row"
          spacing={1.2}
          sx={{
            width: '100%',
            justifyContent: 'flex-end',
          }}
        >
          <Button
            onClick={() => setOpen(false)}
            sx={{
              minWidth: 90,
              height: 38,
              borderRadius: '9px',
              color: '#586762',
              border: '1px solid #d9e2df',
              backgroundColor: '#ffffff',
              textTransform: 'none',
              fontSize: 13,
              fontWeight: 600,

              '&:hover': {
                backgroundColor: '#f4f7f6',
                borderColor: '#c7d4cf',
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveLead}
            sx={{
              minWidth: 125,
              height: 38,
              borderRadius: '9px',
              backgroundColor: '#2f7e5d',
              boxShadow: 'none',
              textTransform: 'none',
              fontSize: 13,
              fontWeight: 600,

              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow:
                  '0 4px 12px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            {editingLead ? 'Update Lead' : 'Create Lead'}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  )
}

export default LeadFormDialog
