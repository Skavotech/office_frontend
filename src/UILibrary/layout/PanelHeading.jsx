import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

export function PanelHeading({ title, subtitle, action }) {
  return <Box className="panel-heading"><Box><Typography variant="h6" component="h2">{title}</Typography><Typography>{subtitle}</Typography></Box>{action && <Button size="small">{action} →</Button>}</Box>
}
