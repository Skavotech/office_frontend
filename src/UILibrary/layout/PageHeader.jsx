import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

/**
 * Shared page header used across modules.
 * Pass any React content to `rightContent` for buttons, filters, menus, or status chips.
 */
const PageHeader = ({
  icon: Icon,
  title,
  subtitle,
  rightContent,
  sx = {},
}) => (
  <Card
    sx={{
      width: '100%',
      mb: 2.5,
      p: { xs: 2, sm: 2.5 },
      borderRadius: 3,
      border: '1px solid #e3ebe6',
      background: 'linear-gradient(135deg, #ffffff 0%, #f7fbf9 100%)',
      boxShadow: '0 8px 30px rgba(42, 67, 56, 0.05)',
      ...sx,
    }}
  >
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap',
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        {Icon && (
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#e9f5ef',
              color: '#2f7e5d',
              flexShrink: 0,
            }}
          >
            <Icon sx={{ fontSize: 25 }} />
          </Box>
        )}

        <Box>
          <Typography component="h1" sx={{ color: '#1d2f2a', fontSize: { xs: 21, sm: 25 }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
            {title}
          </Typography>
          {subtitle && <Typography sx={{ color: '#7f8e89', fontSize: 12.5, mt: 0.5, lineHeight: 1.5 }}>{subtitle}</Typography>}
        </Box>
      </Stack>

      {rightContent && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>{rightContent}</Box>}
    </Box>
  </Card>
)

export default PageHeader
