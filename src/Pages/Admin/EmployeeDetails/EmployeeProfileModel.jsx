import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  Box,
  Stack,
  Button,
  Chip,
  Divider,
  IconButton,
} from '@mui/material'

import CloseIcon from '@mui/icons-material/Close'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import ContactEmergencyOutlinedIcon from '@mui/icons-material/ContactEmergencyOutlined'

const EmployeeProfileModel = ({
  openProfile,
  setOpenProfile,
  selectedEmployee,
}) => {
  const getInitials = (name = '') => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('')
  }

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Active':
        return {
          color: '#28784f',
          backgroundColor: '#e9f7ef',
          borderColor: '#c9ead7',
        }

      case 'On Leave':
        return {
          color: '#a36a16',
          backgroundColor: '#fff5df',
          borderColor: '#f2dfb6',
        }

      case 'Inactive':
        return {
          color: '#727b78',
          backgroundColor: '#f0f2f1',
          borderColor: '#dce1df',
        }

      default:
        return {
          color: '#28784f',
          backgroundColor: '#e9f7ef',
          borderColor: '#c9ead7',
        }
    }
  }

  const InfoItem = ({
    icon,
    label,
    value,
    fullWidth = false,
  }) => {
    return (
      <Grid item xs={12} sm={fullWidth ? 12 : 6}>
        <Box
          sx={{
            height: '100%',
            p: 1.6,
            border: '1px solid #e5ebe8',
            borderRadius: '11px',
            backgroundColor: '#ffffff',
            transition: 'all 0.2s ease',

            '&:hover': {
              borderColor: '#cbdcd4',
              boxShadow:
                '0 4px 14px rgba(41, 58, 53, 0.05)',
            },
          }}
        >
          <Stack
            direction="row"
            spacing={1.2}
            alignItems="flex-start"
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                flexShrink: 0,
                borderRadius: '9px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#edf6f2',
                color: '#2f7e5d',
              }}
            >
              {icon}
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 10.5,
                  fontWeight: 500,
                  color: '#899791',
                  mb: 0.4,
                  textTransform: 'uppercase',
                  letterSpacing: '0.4px',
                }}
              >
                {label}
              </Typography>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#293a35',
                  wordBreak: 'break-word',
                  lineHeight: 1.4,
                }}
              >
                {value || '-'}
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Grid>
    )
  }

  if (!selectedEmployee) {
    return null
  }

  const statusStyles = getStatusStyles(
    selectedEmployee.employmentStatus
  )

  const isTeamLead =
    selectedEmployee.isTeamLead === true ||
    selectedEmployee.isTeamLead === 1 ||
    selectedEmployee.isTeamLead === 'true'

  return (
    <Dialog
      open={openProfile}
      onClose={() => setOpenProfile(false)}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid #e1e8e5',
          boxShadow:
            '0 20px 55px rgba(41, 58, 53, 0.16)',
          backgroundColor: '#f8faf9',
        },
      }}
    >
      {/* HEADER */}
      <DialogTitle
        sx={{
          p: 0,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e7eeeb',
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 700,
                color: '#293a35',
              }}
            >
              Employee Profile
            </Typography>

            <Typography
              sx={{
                mt: 0.3,
                fontSize: 12,
                color: '#899791',
              }}
            >
              Employee information and employment details
            </Typography>
          </Box>

          <IconButton
            size="small"
            onClick={() => setOpenProfile(false)}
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
          p: 0,
          borderColor: '#e7eeeb',
          backgroundColor: '#f8faf9',
        }}
      >
        {/* PROFILE HERO */}
        <Box
          sx={{
            px: 3,
            py: 2.5,
            background:
              'linear-gradient(135deg, #edf7f2 0%, #f9fbfa 100%)',
            borderBottom: '1px solid #e3ebe7',
          }}
        >
          <Stack
            direction="row"
            spacing={1.8}
            alignItems="center"
          >
            {/* AVATAR */}
            <Box
              sx={{
                width: 58,
                height: 58,
                flexShrink: 0,
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#2f7e5d',
                color: '#ffffff',
                fontSize: 20,
                fontWeight: 700,
                boxShadow:
                  '0 7px 18px rgba(47, 126, 93, 0.20)',
              }}
            >
              {getInitials(selectedEmployee.name)}
            </Box>

            {/* NAME */}
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                sx={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: '#293a35',
                  lineHeight: 1.3,
                }}
              >
                {selectedEmployee.name}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                flexWrap="wrap"
                sx={{ mt: 0.7 }}
              >
                <Typography
                  sx={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: '#71807b',
                  }}
                >
                  ID: {selectedEmployee.employeeId || '-'}
                </Typography>

                <Box
                  sx={{
                    width: 3,
                    height: 3,
                    borderRadius: '50%',
                    backgroundColor: '#aab5b1',
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 11.5,
                    color: '#71807b',
                  }}
                >
                  {selectedEmployee.department || '-'}
                </Typography>
              </Stack>
            </Box>
          </Stack>

          {/* STATUS + TEAM LEAD */}
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            sx={{ mt: 2 }}
          >
            <Chip
              size="small"
              label={
                selectedEmployee.employmentStatus || 'Active'
              }
              sx={{
                height: 27,
                borderRadius: '7px',
                fontSize: 11,
                fontWeight: 600,
                color: statusStyles.color,
                backgroundColor:
                  statusStyles.backgroundColor,
                border: `1px solid ${statusStyles.borderColor}`,
              }}
            />

            {isTeamLead && (
              <Chip
                size="small"
                label="Team Lead"
                sx={{
                  height: 27,
                  borderRadius: '7px',
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#2f7e5d',
                  backgroundColor: '#edf7f2',
                  border: '1px solid #cfe5da',
                }}
              />
            )}
          </Stack>
        </Box>

        {/* DETAILS */}
        <Box sx={{ px: 3, py: 2.5 }}>
          {/* CONTACT INFORMATION */}
          <Box sx={{ mb: 2.5 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ mb: 1.5 }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf6f2',
                  color: '#2f7e5d',
                }}
              >
                <EmailOutlinedIcon sx={{ fontSize: 16 }} />
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#293a35',
                }}
              >
                Contact Information
              </Typography>
            </Stack>

            <Grid container spacing={1.5}>
              <InfoItem
                icon={
                  <EmailOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Email"
                value={selectedEmployee.email}
              />

              <InfoItem
                icon={
                  <PhoneOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Phone"
                value={selectedEmployee.phone}
              />

              <InfoItem
                icon={
                  <LocationOnOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Address"
                value={selectedEmployee.address}
                fullWidth
              />

              <InfoItem
                icon={
                  <ContactEmergencyOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Emergency Contact"
                value={selectedEmployee.emergencyContact}
              />
            </Grid>
          </Box>

          <Divider
            sx={{
              borderColor: '#e4ebe8',
              mb: 2.5,
            }}
          />

          {/* ORGANIZATION */}
          <Box sx={{ mb: 2.5 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ mb: 1.5 }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf6f2',
                  color: '#2f7e5d',
                }}
              >
                <BusinessCenterOutlinedIcon
                  sx={{ fontSize: 16 }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#293a35',
                }}
              >
                Organization
              </Typography>
            </Stack>

            <Grid container spacing={1.5}>
              {/* DEPARTMENT */}
              <InfoItem
                icon={
                  <BusinessCenterOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Department"
                value={selectedEmployee.department}
              />

              {/* ROLE */}
              <InfoItem
                icon={
                  <PersonOutlineOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Role"
                value={selectedEmployee.role}
              />

              {/* TEAM LEAD */}
              <InfoItem
                icon={
                  <SupervisorAccountOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Team Lead"
                value={isTeamLead ? 'Yes' : 'No'}
              />
            </Grid>
          </Box>

          <Divider
            sx={{
              borderColor: '#e4ebe8',
              mb: 2.5,
            }}
          />

          {/* LOGIN INFORMATION */}
          <Box sx={{ mb: 2.5 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ mb: 1.5 }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf6f2',
                  color: '#2f7e5d',
                }}
              >
                <LockOutlinedIcon sx={{ fontSize: 16 }} />
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#293a35',
                }}
              >
                Login Information
              </Typography>
            </Stack>

            <Grid container spacing={1.5}>
              <InfoItem
                icon={
                  <PersonOutlineOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Username"
                value={selectedEmployee.username}
              />

              <Grid item xs={12} sm={6}>
                <Box
                  sx={{
                    height: '100%',
                    p: 1.6,
                    border: '1px solid #e5ebe8',
                    borderRadius: '11px',
                    backgroundColor: '#ffffff',
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.2}
                    alignItems="flex-start"
                  >
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        flexShrink: 0,
                        borderRadius: '9px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#edf6f2',
                        color: '#2f7e5d',
                      }}
                    >
                      <LockOutlinedIcon
                        sx={{ fontSize: 17 }}
                      />
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 10.5,
                          fontWeight: 500,
                          color: '#899791',
                          mb: 0.4,
                          textTransform: 'uppercase',
                          letterSpacing: '0.4px',
                        }}
                      >
                        Password
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: '#71807b',
                        }}
                      >
                        ••••••••
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Divider
            sx={{
              borderColor: '#e4ebe8',
              mb: 2.5,
            }}
          />

          {/* EMPLOYMENT */}
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ mb: 1.5 }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf6f2',
                  color: '#2f7e5d',
                }}
              >
                <CalendarMonthOutlinedIcon
                  sx={{ fontSize: 16 }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#293a35',
                }}
              >
                Employment
              </Typography>
            </Stack>

            <Grid container spacing={1.5}>
              {/* JOINING DATE */}
              <InfoItem
                icon={
                  <CalendarMonthOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />
                }
                label="Joining Date"
                value={selectedEmployee.joiningDate}
              />

              {/* EMPLOYMENT STATUS */}
              <Grid item xs={12} sm={6}>
                <Box
                  sx={{
                    height: '100%',
                    p: 1.6,
                    border: '1px solid #e5ebe8',
                    borderRadius: '11px',
                    backgroundColor: '#ffffff',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10.5,
                      fontWeight: 500,
                      color: '#899791',
                      mb: 0.8,
                      textTransform: 'uppercase',
                      letterSpacing: '0.4px',
                    }}
                  >
                    Employment Status
                  </Typography>

                  <Chip
                    size="small"
                    label={
                      selectedEmployee.employmentStatus ||
                      'Active'
                    }
                    sx={{
                      height: 26,
                      borderRadius: '7px',
                      fontSize: 11,
                      fontWeight: 600,
                      color: statusStyles.color,
                      backgroundColor:
                        statusStyles.backgroundColor,
                      border: `1px solid ${statusStyles.borderColor}`,
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </DialogContent>

      {/* FOOTER */}
      <DialogActions
        sx={{
          px: 3,
          py: 1.7,
          backgroundColor: '#ffffff',
          borderTop: '1px solid #e7eeeb',
        }}
      >
        <Button
          onClick={() => setOpenProfile(false)}
          sx={{
            minWidth: 85,
            height: 37,
            borderRadius: '9px',
            border: '1px solid #d9e2df',
            color: '#586762',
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
      </DialogActions>
    </Dialog>
  )
}

export default EmployeeProfileModel