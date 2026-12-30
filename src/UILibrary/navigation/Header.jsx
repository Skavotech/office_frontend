import { useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import MenuIcon from '@mui/icons-material/Menu'
import Tooltip from '@mui/material/Tooltip'
import { Brand } from './Navigation'

export function Header({ onMenu,onLogout, user }) {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    handleClose()
    onLogout()
  }

  return (
    <header className="topbar">
      <Box className="mobile-brand">
        <IconButton
          className="mobile-menu"
          onClick={onMenu}
          aria-label="Open navigation"
        >
          <MenuIcon />
        </IconButton>

        <Brand />
      </Box>

      <Box className="topbar-actions">
        <Tooltip title="Search">
          <IconButton>
            {/* Search icon */}
          </IconButton>
        </Tooltip>

        <Button
          className="topbar-profile"
          variant="text"
          onClick={handleProfileClick}
          sx={{
            minWidth: 0,
            px: 1,
            display: 'flex !important',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Avatar
            sx={{
              bgcolor: '#e8e2fa',
              color: '#695c9e',
              width: 28,
              height: 28,
              fontSize: 10,
            }}
          >
            {user?.name?.slice(0, 2)?.toUpperCase() || 'U'}
          </Avatar>

          {/* Hide name on mobile, show on desktop */}
          <Box
            component="span"
            sx={{
              display: {
                xs: 'none',
                sm: 'inline',
              },
            }}
          >
            {user?.name || user?.username || 'Account'}
          </Box>

          <KeyboardArrowDownIcon fontSize="small" />
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem onClick={handleLogout}>
            Sign out
          </MenuItem>
        </Menu>
      </Box>
    </header>
  )
}
