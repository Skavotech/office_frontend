import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import {
    loginUser,
    clearAuthError,
} from '../../redux/slices/authSlice'

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'


function Brand() {
    return (
        <Box className="auth-brand">
            <span className="auth-brand-mark">
                O
            </span>

            <Typography>
                office<span>flow</span>
            </Typography>
        </Box>
    )
}


function Auth() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const {
        loading,
        error,
    } = useSelector(
        (state) => state.auth
    )

    const [showPassword, setShowPassword] =
        useState(false)

    const [username, setUsername] =
        useState('')

    const [password, setPassword] =
        useState('')

    const [message, setMessage] =
        useState('')


    const handleSubmit = async (event) => {
        event.preventDefault()

        setMessage('')

        if (!username.trim() || !password) {
            return
        }

        const result = await dispatch(
            loginUser({
                username: username.trim(),
                password,
            })
        )

        if (
            loginUser.fulfilled.match(result)
        ) {
            const { user } = result.payload

            /*
             * Role comes from backend.
             * User does NOT select role during login.
             */
            if (user.role === 'admin') {
                navigate(
                    '/overview',
                    {
                        replace: true,
                    }
                )
            } else if (
                user.role === 'hr'
            ) {
                navigate(
                    '/dashboard-hr',
                    {
                        replace: true,
                    }
                )
            } else {
                navigate(
                    '/dashboard-employee',
                    {
                        replace: true,
                    }
                )
            }
        }
    }


    const handleUsernameChange = (
        event
    ) => {
        setUsername(event.target.value)

        if (error) {
            dispatch(clearAuthError())
        }
    }


    const handlePasswordChange = (
        event
    ) => {
        setPassword(event.target.value)

        if (error) {
            dispatch(clearAuthError())
        }
    }


    return (
        <Box className="auth-page">

            {/* LEFT VISUAL */}

            <Box className="auth-visual">

                <Box className="auth-visual-content">

                    <Brand />

                    <Box className="auth-visual-copy">

                        <Typography className="auth-eyebrow">
                            One calm place for busy teams
                        </Typography>

                        <Typography variant="h1">
                            Make every workday <em>flow.</em>
                        </Typography>

                        <Typography>
                            Bring people, projects, and progress
                            together in a workspace that feels as
                            organized as your best day.
                        </Typography>

                    </Box>

                    <Box className="auth-visual-footer">

                        <CheckCircleOutlineIcon />

                        <span>
                            Trusted workspace for modern teams
                        </span>

                        <span className="auth-footer-dot">
                            ·
                        </span>

                        <span>
                            Secure by design
                        </span>

                    </Box>

                </Box>

                <Box className="auth-shape auth-shape-one" />
                <Box className="auth-shape auth-shape-two" />
                <Box className="auth-grid" />

            </Box>


            {/* RIGHT LOGIN PANEL */}

            <Box
                component="main"
                className="auth-panel"
            >

                <Box className="auth-form-wrap">

                    <Box className="auth-mobile-brand">
                        <Brand />
                    </Box>


                    <Box className="auth-form-heading">

                        <Typography className="auth-kicker">
                            Welcome back
                        </Typography>

                        <Typography variant="h2">
                            Sign in to your workspace
                        </Typography>

                        <Typography>
                            Use your work account to continue to
                            officeflow.
                        </Typography>

                    </Box>


                    {/* ERROR */}

                    {error && (
                        <Alert
                            severity="error"
                            sx={{ mb: 2 }}
                        >
                            {error}
                        </Alert>
                    )}


                    {/* SUCCESS MESSAGE */}

                    {message && (
                        <Alert
                            severity="success"
                            sx={{ mb: 2 }}
                        >
                            {message}
                        </Alert>
                    )}


                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        noValidate
                    >

                        <Stack spacing={2.1}>

                            {/* USERNAME */}

                            <TextField
                                label="Username"
                                value={username}
                                onChange={
                                    handleUsernameChange
                                }
                                placeholder="Enter your username"
                                autoComplete="username"
                                fullWidth
                                disabled={loading}
                            />


                            {/* PASSWORD */}

                            <TextField
                                label="Password"
                                type={
                                    showPassword
                                        ? 'text'
                                        : 'password'
                                }
                                value={password}
                                onChange={
                                    handlePasswordChange
                                }
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                fullWidth
                                disabled={loading}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                        <InputAdornment position="end">

                                            <IconButton
                                                aria-label={
                                                    showPassword
                                                        ? 'Hide password'
                                                        : 'Show password'
                                                }
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword
                                                    )
                                                }
                                                edge="end"
                                                disabled={loading}
                                            >
                                                {showPassword ? (
                                                    <VisibilityOffIcon />
                                                ) : (
                                                    <VisibilityIcon />
                                                )}
                                            </IconButton>

                                        </InputAdornment>
                                        ),
                                    },
                                }}
                            />


                            {/* OPTIONS */}

                            <Box className="auth-options">

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            size="small"
                                            disabled={loading}
                                        />
                                    }
                                    label="Remember me"
                                />

                                <Link
                                    component="button"
                                    type="button"
                                    disabled={loading}
                                    onClick={() => {
                                        dispatch(
                                            clearAuthError()
                                        )

                                        setMessage(
                                            'Password reset instructions are ready to send to your username.'
                                        )
                                    }}
                                >
                                    Forgot password?
                                </Link>

                            </Box>
                            {/* SIGN IN */}

                            <Button
                                className="auth-submit"
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={
                                    loading ||
                                    !username.trim() ||
                                    !password
                                }
                                endIcon={
                                    !loading && (
                                        <ArrowForwardIcon />
                                    )
                                }
                            >
                                {loading
                                    ? 'Signing in...'
                                    : 'Sign in'}
                            </Button>

                        </Stack>

                    </Box>


                    {/* GOOGLE */}
                    <Box className="auth-secure">

                        <LockOutlinedIcon />

                        <span>
                            Your workspace connection is encrypted
                            and secure.
                        </span>

                    </Box>

                </Box>

            </Box>

        </Box>
    )
}


export default Auth