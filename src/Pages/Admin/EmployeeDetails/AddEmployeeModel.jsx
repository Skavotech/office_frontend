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
  InputAdornment,
} from '@mui/material'

import CloseIcon from '@mui/icons-material/Close'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined'
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined'
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined'

const AddEmployeeModel = ({
  openForm,
  setOpenForm,
  editingEmployee,
  formData,
  handleInputChange,
  handleSaveEmployee,
  saving = false,
  errorMessage = '',
  departments,
  roles,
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

  /*
   * Generate a random temporary password.
   *
   * Password contains:
   * - uppercase letter
   * - lowercase letter
   * - number
   * - special character
   *
   * Total length: 10 characters
   */
  const generatePassword = () => {
    const uppercase = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
    const lowercase = 'abcdefghijkmnopqrstuvwxyz'
    const numbers = '23456789'
    const symbols = '@#$%&*'

    const getRandomCharacter = (characters) => {
      return characters[
        Math.floor(Math.random() * characters.length)
      ]
    }

    const allCharacters =
      uppercase +
      lowercase +
      numbers +
      symbols

    let password =
      getRandomCharacter(uppercase) +
      getRandomCharacter(lowercase) +
      getRandomCharacter(numbers) +
      getRandomCharacter(symbols)

    while (password.length < 10) {
      password += getRandomCharacter(allCharacters)
    }

    password = password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('')

    handleInputChange({
      target: {
        name: 'password',
        value: password,
      },
    })
  }

  /*
   * When department changes, keep Team Lead status.
   *
   * Team Lead is not another employee.
   * The employee currently being created/edited is
   * the Team Lead when isTeamLead = true.
   */
  const handleDepartmentChange = (event) => {
    handleInputChange(event)
  }

  return (
    <Dialog
      open={openForm}
      onClose={() => setOpenForm(false)}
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
          <Box>
            <Typography
              sx={{
                fontSize: 19,
                fontWeight: 700,
                color: '#293a35',
                lineHeight: 1.3,
              }}
            >
              {editingEmployee
                ? 'Edit Employee'
                : 'Add New Employee'}
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 12.5,
                color: '#7a8883',
              }}
            >
              {editingEmployee
                ? 'Update employee information and employment details.'
                : 'Enter the employee details to create a new employee profile.'}
            </Typography>
          </Box>

          <IconButton
            onClick={() => setOpenForm(false)}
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
        {errorMessage && (
          <Typography
            role="alert"
            sx={{ color: '#b42318', fontSize: 12, mb: 2 }}
          >
            {errorMessage}
          </Typography>
        )}

        {/* BASIC INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <PersonOutlineOutlinedIcon
              sx={{ fontSize: 19 }}
            />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Basic Information
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Employee identification and personal details
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          {/* EMPLOYEE ID */}
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              size="small"
              label="Employee ID"
              name="employeeId"
              value={formData.employeeId || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>

          {/* FULL NAME */}
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              size="small"
              label="Full Name"
              name="name"
              value={formData.name || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 3,
            borderColor: '#e4ebe8',
          }}
        />

        {/* CONTACT INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <ContactMailOutlinedIcon
              sx={{ fontSize: 19 }}
            />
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
              Contact details and emergency information
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          {/* EMAIL */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Email"
              name="email"
              type="email"
              value={formData.email || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>

          {/* PHONE */}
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

          {/* ADDRESS */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="Address"
              name="address"
              value={formData.address || ''}
              onChange={handleInputChange}
              multiline
              rows={2}
              sx={fieldStyle}
            />
          </Grid>

          {/* EMERGENCY CONTACT */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Emergency Contact"
              name="emergencyContact"
              value={formData.emergencyContact || ''}
              onChange={handleInputChange}
              sx={fieldStyle}
            />
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 3,
            borderColor: '#e4ebe8',
          }}
        />

        {/* DEPARTMENT & TEAM LEAD */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <BusinessCenterOutlinedIcon
              sx={{ fontSize: 19 }}
            />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Department & Team Lead
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Assign the department lead. Only one active team lead can be assigned per department.
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          {/* DEPARTMENT */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Department</InputLabel>

              <Select
                name="department"
                value={formData.department || ''}
                label="Department"
                onChange={handleDepartmentChange}
                sx={selectStyle}
              >
                {departments.map((department) => (
                  <MenuItem
                    key={department}
                    value={department}
                    sx={{
                      fontSize: 13,
                    }}
                  >
                    {department}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* ASSIGN AS TEAM LEAD */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Team Lead</InputLabel>

              <Select
                name="isTeamLead"
                value={
                  formData.isTeamLead === true
                    ? 'Yes'
                    : 'No'
                }
                label="Team Lead"
                onChange={(event) => {
                  handleInputChange({
                    target: {
                      name: 'isTeamLead',
                      value:
                        event.target.value === 'Yes',
                    },
                  })
                }}
                sx={selectStyle}
              >
                <MenuItem
                  value="No"
                  sx={{ fontSize: 13 }}
                >
                  No
                </MenuItem>

                <MenuItem
                  value="Yes"
                  sx={{ fontSize: 13 }}
                >
                  Yes - Assign as Team Lead
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* ROLE */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Role</InputLabel>

              <Select
                name="role"
                value={formData.role || ''}
                label="Role"
                onChange={handleInputChange}
                sx={selectStyle}
              >
                {roles.map((role) => (
                  <MenuItem
                    key={role}
                    value={role}
                    sx={{
                      fontSize: 13,
                    }}
                  >
                    {role}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* TEAM LEAD INFORMATION */}
        {formData.isTeamLead === true && (
          <Box
            sx={{
              mt: 1.5,
              px: 1.5,
              py: 1.2,
              borderRadius: '9px',
              backgroundColor: '#eef7f3',
              border: '1px solid #d8ebe2',
            }}
          >
            <Typography
              sx={{
                fontSize: 11.5,
                color: '#477061',
                lineHeight: 1.5,
              }}
            >
              This employee will be assigned as the Team Lead
              for the selected department.
            </Typography>
          </Box>
        )}

        <Divider
          sx={{
            my: 3,
            borderColor: '#e4ebe8',
          }}
        />

        {/* LOGIN INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <SupervisorAccountOutlinedIcon
              sx={{ fontSize: 19 }}
            />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Login Information
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Admin will create the employee login credentials
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          {/* USERNAME */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Username"
              name="username"
              value={formData.username || ''}
              onChange={handleInputChange}
              disabled={!!editingEmployee}
              helperText={
                editingEmployee
                  ? 'Username cannot be changed.'
                  : 'Username for employee login.'
              }
              sx={{
                ...fieldStyle,

                '& .MuiFormHelperText-root': {
                  fontSize: 10.5,
                  color: '#8a9692',
                },
              }}
            />
          </Grid>

          {/* PASSWORD */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Password"
              name="password"
              type="text"
              value={formData.password || ''}
              onChange={handleInputChange}
              disabled={!!editingEmployee}
              helperText={
                editingEmployee
                  ? 'Password is not changed while editing.'
                  : 'Generate a password for the employee.'
              }
              InputProps={{
                endAdornment: !editingEmployee ? (
                  <InputAdornment position="end">
                    <Button
                      size="small"
                      onClick={generatePassword}
                      startIcon={
                        <RefreshOutlinedIcon />
                      }
                      sx={{
                        minWidth: 'auto',
                        px: 1,
                        color: '#2f7e5d',
                        textTransform: 'none',
                        fontSize: 11.5,
                        fontWeight: 600,
                      }}
                    >
                      Generate
                    </Button>
                  </InputAdornment>
                ) : null,
              }}
              sx={{
                ...fieldStyle,

                '& .MuiFormHelperText-root': {
                  fontSize: 10.5,
                  color: '#8a9692',
                },
              }}
            />
          </Grid>
        </Grid>

        {!editingEmployee && (
          <Box
            sx={{
              mt: 1.5,
              px: 1.5,
              py: 1.2,
              borderRadius: '9px',
              backgroundColor: '#eef7f3',
              border: '1px solid #d8ebe2',
            }}
          >
            <Typography
              sx={{
                fontSize: 11.5,
                color: '#477061',
                lineHeight: 1.5,
              }}
            >
              Generate the password once while creating the
              employee and provide the login credentials securely
              to the employee.
            </Typography>
          </Box>
        )}

        <Divider
          sx={{
            my: 3,
            borderColor: '#e4ebe8',
          }}
        />

        {/* EMPLOYMENT INFORMATION */}
        <Box sx={sectionStyle}>
          <Box sx={sectionIconStyle}>
            <WorkOutlineOutlinedIcon
              sx={{ fontSize: 19 }}
            />
          </Box>

          <Box>
            <Typography sx={sectionTitleStyle}>
              Employment Information
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: '#8a9692',
                mt: 0.2,
              }}
            >
              Joining date and current employment status
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          {/* JOINING DATE */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              type="date"
              label="Joining Date"
              name="joiningDate"
              value={formData.joiningDate || ''}
              onChange={handleInputChange}
              InputLabelProps={{
                shrink: true,
              }}
              sx={fieldStyle}
            />
          </Grid>

          {/* EMPLOYMENT STATUS */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>
                Employment Status
              </InputLabel>

              <Select
                name="employmentStatus"
                value={
                  formData.employmentStatus ||
                  'Active'
                }
                label="Employment Status"
                onChange={handleInputChange}
                sx={selectStyle}
              >
                <MenuItem
                  value="Active"
                  sx={{ fontSize: 13 }}
                >
                  Active
                </MenuItem>
                <MenuItem
                  value="On Leave"
                  sx={{ fontSize: 13 }}
                >
                  On Leave
                </MenuItem>
                <MenuItem
                  value="Inactive"
                  sx={{ fontSize: 13 }}
                >
                  Inactive
                </MenuItem>
              </Select>
            </FormControl>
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
          {/* CANCEL */}
          <Button
            onClick={() => setOpenForm(false)}
            disabled={saving}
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

          {/* SAVE */}
          <Button
            variant="contained"
            onClick={handleSaveEmployee}
            disabled={saving}
            sx={{
              minWidth: 145,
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
            {saving
              ? 'Saving…'
              : editingEmployee
              ? 'Update Employee'
              : 'Create Employee'}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  )
}

export default AddEmployeeModel
