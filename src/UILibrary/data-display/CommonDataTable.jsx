import { useState } from 'react'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Menu from '@mui/material/Menu'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import CloseIcon from '@mui/icons-material/Close'
import FilterListIcon from '@mui/icons-material/FilterList'
import SearchIcon from '@mui/icons-material/Search'
import { useTablePagination } from './useTablePagination'

const baseActionSx = {
  width: 31,
  height: 31,
  borderRadius: '8px',
  backgroundColor: '#f1f8f4',
  border: '1px solid #deebe4',
  color: '#2d7a5f',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: '#e5f3eb',
    borderColor: '#cce2d7',
    transform: 'translateY(-1px)',
  },
}

/**
 * Shared data-table shell matching the Attendance table design.
 *
 * `columns`: [{ id, label, width, align, render: (row) => ReactNode }]
 * `actions`: (row) => [{ label, icon: Icon, onClick, disabled, sx }]
 * `filterContent`: content rendered inside the standard Filters popover.
 */
const CommonDataTable = ({
  title,
  subtitle,
  icon: HeaderIcon,
  data = [],
  columns = [],
  getRowId = (row) => row.id,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filterContent,
  activeFilterCount = 0,
  filterLabel = 'Filters',
  countLabel,
  actions,
  emptyTitle = 'No records found',
  emptyMessage = 'Try changing your search or filter criteria.',
  emptyIcon: EmptyIcon,
  minWidth = 900,
}) => {
  const [filterAnchor, setFilterAnchor] = useState(null)
  const { visibleRows, pagination } = useTablePagination(data)
  const hasSearch = typeof onSearchChange === 'function'
  const hasFilter = Boolean(filterContent)
  const hasActions = typeof actions === 'function'
  const columnCount = columns.length + (hasActions ? 1 : 0)

  return (
    <Box sx={{ backgroundColor: '#fff', border: '1px solid #e5ece8', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(36, 58, 48, 0.055)' }}>
      {(title || hasSearch || hasFilter || countLabel) && (
        <Box sx={{ minHeight: 74, px: { xs: 2, md: 2.5 }, py: 1.8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', borderBottom: '1px solid #edf1ef', background: 'linear-gradient(180deg, #fff 0%, #fbfdfc 100%)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
            {HeaderIcon && <Box sx={{ width: 40, height: 40, borderRadius: '11px', display: 'grid', placeItems: 'center', backgroundColor: '#edf7f1', color: '#2d7a5f', border: '1px solid #dceee4', flexShrink: 0 }}><HeaderIcon sx={{ fontSize: 21 }} /></Box>}
            {title && <Box><Typography sx={{ color: '#24362f', fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{title}</Typography>{subtitle && <Typography sx={{ color: '#899791', fontSize: 11, mt: 0.35 }}>{subtitle}</Typography>}</Box>}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {hasSearch && <TextField size="small" placeholder={searchPlaceholder} value={searchValue ?? ''} onChange={(event) => onSearchChange(event.target.value)} sx={{ width: { xs: '100%', sm: 200 }, '& .MuiOutlinedInput-root': { backgroundColor: '#fff', borderRadius: 2, transition: 'all 0.2s ease', '&:hover': { boxShadow: '0 8px 16px rgba(38, 54, 48, 0.05)' }, '&.Mui-focused': { boxShadow: '0 0 0 4px rgba(47, 126, 93, 0.08)' } } }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#94a39b', fontSize: 18 }} /></InputAdornment>, endAdornment: searchValue ? <InputAdornment position="end"><IconButton size="small" aria-label="Clear search" onClick={() => onSearchChange('')} sx={{ color: '#94a39b' }}><CloseIcon sx={{ fontSize: 14 }} /></IconButton></InputAdornment> : null }} />}

            {hasFilter && <Badge color="success" variant="dot" invisible={!activeFilterCount} sx={{ '& .MuiBadge-dot': { right: 6, top: 6 } }}><Button size="small" onClick={(event) => setFilterAnchor(event.currentTarget)} startIcon={<FilterListIcon sx={{ fontSize: 17 }} />} sx={{ textTransform: 'none', fontWeight: 700, fontSize: 12.5, color: '#2d765c', backgroundColor: '#f1f7f4', border: '1px solid #dfece5', borderRadius: 2, px: 1.6, height: 40, whiteSpace: 'nowrap', '&:hover': { backgroundColor: '#e5f3eb', borderColor: '#cce2d7' } }}>{filterLabel}{activeFilterCount ? ` (${activeFilterCount})` : ''}</Button></Badge>}
            {countLabel && <Chip label={countLabel} size="small" sx={{ height: 30, px: 0.6, borderRadius: '8px', backgroundColor: '#f1f7f4', border: '1px solid #dfece5', color: '#2d765c', fontSize: 10.5, fontWeight: 700, whiteSpace: 'nowrap' }} />}
          </Box>
        </Box>
      )}

      {hasFilter && <Menu anchorEl={filterAnchor} open={Boolean(filterAnchor)} onClose={() => setFilterAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}><Box sx={{ px: 2, py: 1.6, minWidth: 270 }}>{typeof filterContent === 'function' ? filterContent({ close: () => setFilterAnchor(null) }) : filterContent}</Box></Menu>}

      <TableContainer sx={{ overflowX: 'auto', '&::-webkit-scrollbar': { height: 6 }, '&::-webkit-scrollbar-thumb': { backgroundColor: '#dce5e0', borderRadius: 10 } }}>
        <Table sx={{ minWidth, tableLayout: 'fixed' }}>
          <TableHead><TableRow sx={{ backgroundColor: '#f8faf9' }}>
            {columns.map((column, index) => <TableCell key={column.id || column.label} align={column.align || 'left'} sx={{ width: column.width, px: index === 0 ? 2.5 : 1.5, py: 1.4, borderBottom: '1px solid #e9efec' }}><Typography sx={{ color: '#708078', fontSize: 10, fontWeight: 700, letterSpacing: '0.055em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{column.label}</Typography></TableCell>)}
            {hasActions && <TableCell align="right" sx={{ width: '11%', px: 2, py: 1.4, borderBottom: '1px solid #e9efec' }}><Typography sx={{ color: '#708078', fontSize: 10, fontWeight: 700, letterSpacing: '0.055em', textTransform: 'uppercase' }}>Actions</Typography></TableCell>}
          </TableRow></TableHead>
          <TableBody>
            {data.length ? visibleRows.map((row) => <TableRow key={getRowId(row)} hover sx={{ transition: 'background-color 0.2s ease', '&:hover': { backgroundColor: '#fbfdfc' }, '&:last-child td': { borderBottom: 0 } }}>
              {columns.map((column, index) => <TableCell key={column.id || column.label} align={column.align || 'left'} sx={{ px: index === 0 ? 2.5 : 1.5, py: 1.7, color: '#596a63', fontSize: 11.5, borderBottom: '1px solid #f0f3f1', ...column.cellSx }}>{column.render ? column.render(row) : row[column.id]}</TableCell>)}
              {hasActions && <TableCell align="right" sx={{ px: 2, py: 1.7, borderBottom: '1px solid #f0f3f1' }}><Stack direction="row" spacing={0.6} justifyContent="flex-end">{actions(row).map(({ label, icon: ActionIcon, onClick, disabled, sx = {} }) => <Tooltip key={label} title={label}><span><IconButton aria-label={label} size="small" disabled={disabled} onClick={onClick} sx={{ ...baseActionSx, ...sx }}><ActionIcon sx={{ fontSize: 16 }} /></IconButton></span></Tooltip>)}</Stack></TableCell>}
            </TableRow>) : <TableRow><TableCell colSpan={columnCount} sx={{ py: 7, borderBottom: 0 }}><Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>{EmptyIcon && <Box sx={{ width: 48, height: 48, borderRadius: '14px', display: 'grid', placeItems: 'center', backgroundColor: '#f2f6f4', color: '#83918b', mb: 1.5 }}><EmptyIcon /></Box>}<Typography sx={{ color: '#45574f', fontSize: 13, fontWeight: 700 }}>{emptyTitle}</Typography><Typography sx={{ color: '#98a39e', fontSize: 11, mt: 0.5 }}>{emptyMessage}</Typography></Box></TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>
      {data.length > 5 && pagination}
    </Box>
  )
}

export default CommonDataTable
