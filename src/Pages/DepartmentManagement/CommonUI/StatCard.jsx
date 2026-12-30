import React from 'react'
import { Box, Card, Stack, Typography } from '@mui/material'

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  valueColor = '#1f2f2a',
  iconColor = '#2f7e5d',
  iconBackground = '#edf5f1',
}) => (
  <Card
    sx={{
      height: '100%',
      p: 2,
      borderRadius: 3,
      border: '1px solid #e3ebe6',
      boxShadow: '0 10px 24px rgba(27, 52, 39, 0.05)',
      transition: 'all 0.2s ease',
      background:
        'linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 14px 28px rgba(27, 52, 39, 0.08)',
      },
    }}
  >
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="flex-start"
      spacing={2}
      sx={{justifyContent:"space-between"}}
    >
      {/* LEFT CONTENT */}
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            color: '#819088',
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            color: valueColor,
            fontSize: 28,
            fontWeight: 800,
            lineHeight: 1.2,
            mt: 0.7,
          }}
        >
          {value}
        </Typography>

        {subtitle && (
          <Typography
            sx={{
              color: '#8ea09a',
              fontSize: 10,
              mt: 0.5,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {/* RIGHT-SIDE ICON */}
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: iconBackground,
          color: iconColor,
          flexShrink: 0,
        }}
      >
        {Icon && <Icon sx={{ fontSize: 22 }} />}
      </Box>
    </Stack>
  </Card>
)

export default StatCard
