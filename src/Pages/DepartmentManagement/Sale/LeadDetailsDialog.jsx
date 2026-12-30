import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  Button,
  Box,
  Divider,
  IconButton,
  Stack,
  Chip,
} from '@mui/material'

import CloseIcon from '@mui/icons-material/Close'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import EventOutlinedIcon from '@mui/icons-material/EventOutlined'

const LeadDetailsDialog = ({
  open,
  setOpen,
  lead,
  onEdit,
}) => {
  if (!lead) return null

  const getInitials = (name = '') => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('')
  }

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
  }

  const sectionTitleStyle = {
    color: '#293a35',
    fontSize: 14,
    fontWeight: 700,
  }

  const detailBoxStyle = {
    p: 1.5,
    borderRadius: '9px',
    border: '1px solid #e1e9e5',
    backgroundColor: '#ffffff',
  }

  const detailLabelStyle = {
    color: '#8a9692',
    fontSize: 10.5,
    mb: 0.4,
  }

  const detailValueStyle = {
    color: '#293a35',
    fontSize: 13,
    fontWeight: 600,
  }

  const statusStyles = {
    New: {
      background: '#edf5ff',
      color: '#3974b8',
      border: '#d7e7f8',
    },
    Contacted: {
      background: '#f1f5ff',
      color: '#596fbd',
      border: '#dfe6fa',
    },
    'Follow-up': {
      background: '#fff7e8',
      color: '#b47b27',
      border: '#f3e4c2',
    },
    Qualified: {
      background: '#edf8f2',
      color: '#2f7e5d',
      border: '#d8ecdf',
    },
    Proposal: {
      background: '#f4efff',
      color: '#7658ae',
      border: '#e6dcf7',
    },
    Won: {
      background: '#eaf7ef',
      color: '#27714f',
      border: '#d4eadc',
    },
    Lost: {
      background: '#fff0f0',
      color: '#bd5757',
      border: '#f1d8d8',
    },
  }

  const currentStatus =
    statusStyles[lead.status] || statusStyles.New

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
          boxShadow:
            '0 18px 50px rgba(41, 58, 53, 0.16)',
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
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  'linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)',
                border: '1px solid #d5e8df',
                color: '#2d765c',
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              {getInitials(lead.name)}
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: '#293a35',
                  lineHeight: 1.3,
                }}
              >
                {lead.name}
              </Typography>

              <Typography
                sx={{
                  mt: 0.4,
                  fontSize: 12,
                  color: '#7a8883',
                }}
              >
                {lead.company || 'No company specified'}
              </Typography>
            </Box>
          </Stack>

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
        {/* CONTACT INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <ContactMailOutlinedIcon sx={{ fontSize: 19 }} />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Contact Information
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Lead contact details
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Phone Number
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.phone || '—'}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Email
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.email || '—'}
              </Typography>
            </Box>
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
              Company and opportunity information
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Company
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.company || '—'}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Lead Source
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.source || '—'}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Lead Value
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.value || '—'}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: '#e4ebe8' }} />

        {/* STATUS */}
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
              Current lead progress and next action
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Current Status
              </Typography>

              <Chip
                label={lead.status || 'New'}
                size="small"
                sx={{
                  height: 27,
                  borderRadius: '8px',
                  backgroundColor: currentStatus.background,
                  border: `1px solid ${currentStatus.border}`,
                  color: currentStatus.color,
                  fontSize: 9.5,
                  fontWeight: 700,
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Next Follow-up
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.followUp || '—'}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Lead ID
              </Typography>
              <Typography sx={detailValueStyle}>
                {lead.id || '—'}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Box sx={detailBoxStyle}>
              <Typography sx={detailLabelStyle}>
                Notes
              </Typography>

              <Typography
                sx={{
                  color: '#53645d',
                  fontSize: 12,
                  lineHeight: 1.6,
                }}
              >
                {lead.notes || 'No notes added for this lead.'}
              </Typography>
            </Box>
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
            Close
          </Button>

          <Button
            variant="contained"
            startIcon={<EditOutlinedIcon sx={{ fontSize: 17 }} />}
            onClick={() => {
              setOpen(false)
              onEdit(lead)
            }}
            sx={{
              minWidth: 120,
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
            Edit Lead
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  )
}

export default LeadDetailsDialog
