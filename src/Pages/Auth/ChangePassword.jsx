import { useMemo, useState } from 'react'
import {
  Alert,
  Typography,
  Box,
  Stack,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  LinearProgress,
  Divider,
  Card,
} from '@mui/material'

import CloseIcon from '@mui/icons-material/Close'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'

const ChangePassword = ({
  onClose,
  onChangePassword,
}) => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false)

  const [showNewPassword, setShowNewPassword] =
    useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      ...(name === 'newPassword'
        ? { confirmPassword: '' }
        : {}),
    }))
  }

  const passwordStrength = useMemo(() => {
    const password = formData.newPassword

    if (!password) {
      return {
        score: 0,
        label: '',
      }
    }

    let score = 0

    if (password.length >= 8) score += 1
    if (/[A-Z]/.test(password)) score += 1
    if (/[a-z]/.test(password)) score += 1
    if (/[0-9]/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password)) score += 1

    if (score <= 2) {
      return {
        score,
        label: 'Weak',
      }
    }

    if (score === 3) {
      return {
        score,
        label: 'Medium',
      }
    }

    return {
      score,
      label: 'Strong',
    }
  }, [formData.newPassword])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.currentPassword.trim()) {
      newErrors.currentPassword =
        'Current password is required.'
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword =
        'New password is required.'
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword =
        'Password must be at least 8 characters.'
    } else if (
      formData.newPassword === formData.currentPassword
    ) {
      newErrors.newPassword =
        'New password must be different from current password.'
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword =
        'Please confirm your new password.'
    } else if (
      formData.newPassword !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        'Passwords do not match.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) {
      return
    }

    setSubmitting(true)

    try {
      if (onChangePassword) {
        await onChangePassword({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword,
        })
      }

      handleClose()
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        submit: error.message || 'Unable to change password.',
      }))
    } finally {
      setSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })

    setErrors({})

    setShowCurrentPassword(false)
    setShowNewPassword(false)
    setShowConfirmPassword(false)

    onClose()
  }

  const fieldStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '9px',
      backgroundColor: '#ffffff',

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

  const getPasswordProgress = () => {
    return (passwordStrength.score / 5) * 100
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        p: { xs: 2, sm: 3, md: 4 },
        backgroundColor: '#f6f8f9',
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 620,
          mx: 'auto',
          mt: { xs: 1, sm: 3 },
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid #e1e8e5',
          boxShadow: '0 6px 24px rgba(41, 58, 53, 0.07)',
          backgroundColor: '#ffffff',
        }}
      >
      {/* HEADER */}
      <Box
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
          <Stack
            direction="row"
            spacing={1.3}
            alignItems="center"
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#e8f3ef',
                color: '#2f7e5d',
              }}
            >
              <LockOutlinedIcon
                sx={{ fontSize: 20 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#293a35',
                }}
              >
                Change Password
              </Typography>

              <Typography
                sx={{
                  mt: 0.3,
                  fontSize: 12,
                  color: '#899791',
                }}
              >
                Update your account password securely
              </Typography>
            </Box>
          </Stack>

          <IconButton
            size="small"
            onClick={handleClose}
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
      </Box>

      {/* CONTENT */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: { xs: 2.5, sm: 3 },
          backgroundColor: '#ffffff',
        }}
      >
        {errors.submit && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errors.submit}
          </Alert>
        )}

        <Box
          sx={{
            mb: 2.5,
            p: 1.5,
            borderRadius: '10px',
            backgroundColor: '#edf7f2',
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
            Use a strong password that you do not use for
            other accounts.
          </Typography>
        </Box>

        <Stack spacing={2}>
          {/* CURRENT PASSWORD */}
          <TextField
            fullWidth
            size="small"
            label="Current Password"
            name="currentPassword"
            type={
              showCurrentPassword
                ? 'text'
                : 'password'
            }
            value={formData.currentPassword}
            onChange={handleChange}
            error={Boolean(errors.currentPassword)}
            helperText={errors.currentPassword}
            sx={fieldStyle}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() =>
                      setShowCurrentPassword(
                        (prev) => !prev
                      )
                    }
                    edge="end"
                  >
                    {showCurrentPassword ? (
                      <VisibilityOffOutlinedIcon
                        sx={{ fontSize: 19 }}
                      />
                    ) : (
                      <VisibilityOutlinedIcon
                        sx={{ fontSize: 19 }}
                      />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Divider
            sx={{
              borderColor: '#e4ebe8',
            }}
          />

          {/* NEW PASSWORD */}
          <TextField
            fullWidth
            size="small"
            label="New Password"
            name="newPassword"
            type={
              showNewPassword ? 'text' : 'password'
            }
            value={formData.newPassword}
            onChange={handleChange}
            error={Boolean(errors.newPassword)}
            helperText={errors.newPassword}
            sx={fieldStyle}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() =>
                      setShowNewPassword(
                        (prev) => !prev
                      )
                    }
                    edge="end"
                  >
                    {showNewPassword ? (
                      <VisibilityOffOutlinedIcon
                        sx={{ fontSize: 19 }}
                      />
                    ) : (
                      <VisibilityOutlinedIcon
                        sx={{ fontSize: 19 }}
                      />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* PASSWORD STRENGTH */}
          {formData.newPassword && (
            <Box sx={{ mt: -1 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  mb: 0.6,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10.5,
                    color: '#899791',
                  }}
                >
                  Password strength
                </Typography>

                <Typography
                  sx={{
                    fontSize: 10.5,
                    fontWeight: 600,
                    color:
                      passwordStrength.label === 'Strong'
                        ? '#28784f'
                        : passwordStrength.label ===
                          'Medium'
                        ? '#a36a16'
                        : '#b84a4a',
                  }}
                >
                  {passwordStrength.label}
                </Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={getPasswordProgress()}
                sx={{
                  height: 5,
                  borderRadius: 5,
                  backgroundColor: '#e5ebe8',

                  '& .MuiLinearProgress-bar': {
                    borderRadius: 5,
                    backgroundColor:
                      passwordStrength.label ===
                      'Strong'
                        ? '#2f7e5d'
                        : passwordStrength.label ===
                          'Medium'
                        ? '#d39a35'
                        : '#c85c5c',
                  },
                }}
              />

              <Stack
                spacing={0.5}
                sx={{ mt: 1.2 }}
              >
                <Typography
                  sx={{
                    fontSize: 10.5,
                    color:
                      formData.newPassword.length >= 8
                        ? '#28784f'
                        : '#899791',
                  }}
                >
                  {formData.newPassword.length >= 8
                    ? '✓'
                    : '○'}{' '}
                  At least 8 characters
                </Typography>

                <Typography
                  sx={{
                    fontSize: 10.5,
                    color:
                      /[A-Z]/.test(
                        formData.newPassword
                      ) &&
                      /[a-z]/.test(
                        formData.newPassword
                      )
                        ? '#28784f'
                        : '#899791',
                  }}
                >
                  {/[A-Z]/.test(
                    formData.newPassword
                  ) &&
                  /[a-z]/.test(
                    formData.newPassword
                  )
                    ? '✓'
                    : '○'}{' '}
                  Uppercase and lowercase letters
                </Typography>

                <Typography
                  sx={{
                    fontSize: 10.5,
                    color:
                      /[0-9]/.test(
                        formData.newPassword
                      )
                        ? '#28784f'
                        : '#899791',
                  }}
                >
                 {/[0-9]/.test(formData.newPassword)
  ? '✓'
  : '○'}{' '}
At least one number
                </Typography>

                <Typography
                  sx={{
                    fontSize: 10.5,
                    color:
                      /[^A-Za-z0-9]/.test(
                        formData.newPassword
                      )
                        ? '#28784f'
                        : '#899791',
                  }}
                >
                  {/[^A-Za-z0-9]/.test(
                    formData.newPassword
                  )
                    ? '✓'
                    : '○'}{' '}
                  At least one special character
                </Typography>
              </Stack>
            </Box>
          )}

          {/* CONFIRM PASSWORD */}
          <TextField
            fullWidth
            size="small"
            label="Confirm New Password"
            name="confirmPassword"
            type={
              showConfirmPassword
                ? 'text'
                : 'password'
            }
            value={formData.confirmPassword}
            onChange={handleChange}
            error={Boolean(errors.confirmPassword)}
            helperText={errors.confirmPassword}
            sx={fieldStyle}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {formData.confirmPassword &&
                    formData.newPassword ===
                      formData.confirmPassword && (
                      <CheckCircleOutlineOutlinedIcon
                        sx={{
                          mr: 0.5,
                          fontSize: 19,
                          color: '#2f7e5d',
                        }}
                      />
                    )}

                  <IconButton
                    size="small"
                    onClick={() =>
                      setShowConfirmPassword(
                        (prev) => !prev
                      )
                    }
                    edge="end"
                  >
                    {showConfirmPassword ? (
                      <VisibilityOffOutlinedIcon
                        sx={{ fontSize: 19 }}
                      />
                    ) : (
                      <VisibilityOutlinedIcon
                        sx={{ fontSize: 19 }}
                      />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Stack>
      </Box>

      {/* FOOTER */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1.7,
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
            onClick={handleClose}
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
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitting}
            sx={{
              minWidth: 135,
              height: 37,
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
            {submitting ? 'Updating...' : 'Change Password'}
          </Button>
        </Stack>
      </Box>
      </Card>
    </Box>
  )
}

export default ChangePassword
