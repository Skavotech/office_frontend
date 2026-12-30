import { useMemo, useState } from 'react'

import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import InputAdornment from '@mui/material/InputAdornment'
import InputLabel from '@mui/material/InputLabel'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'

import SearchIcon from '@mui/icons-material/Search'
import FilterListIcon from '@mui/icons-material/FilterList'
import CloseIcon from '@mui/icons-material/Close'

import { useTablePagination } from '../../UILibrary/data-display/useTablePagination'

const formatLateDuration = (value) => {
  if (value === undefined || value === null || value === '') return '-'

  const match = String(value).trim().match(/^(\d+(?:\.\d+)?)\s*(?:min|minutes?)?$/i)
  if (!match) return String(value)

  const totalMinutes = Math.max(0, Math.floor(Number(match[1])))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours && minutes) return `${hours}h ${minutes}m`
  if (hours) return `${hours}h`
  return `${minutes} min`
}

const LateArrivals = ({ employees }) => {
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [date, setDate] = useState('')
  const [filterAnchor, setFilterAnchor] = useState(null)

  const departments = useMemo(
    () =>
      Array.from(
        new Set(employees.map((employee) => employee.department).filter(Boolean))
      ),
    [employees]
  )

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchText = `${employee.name} ${employee.employeeId || ''} ${employee.department}`
        .toLowerCase()
      const matchesSearch = searchText.includes(search.toLowerCase())
      const matchesDepartment =
        !department || employee.department === department
      const matchesDate = !date || employee.date === date

      return matchesSearch && matchesDepartment && matchesDate
    })
  }, [employees, search, department, date])

  const { visibleRows, pagination } = useTablePagination(filteredEmployees)

  const activeFilterCount = [department, date].filter(Boolean).length

  const getInitials = (name = '') =>
    name
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase()

  const clearFilters = () => {
    setDepartment('')
    setDate('')
  }

  return (
    <Box
      sx={{
        backgroundColor: '#ffffff',
        border: '1px solid #e5ece8',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 30px rgba(36, 58, 48, 0.055)',
      }}
    >
      <Box
        sx={{
          minHeight: 74,
          px: { xs: 2, md: 2.5 },
          py: 1.8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
          borderBottom: '1px solid #edf1ef',
          background: 'linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)',
        }}
      >
        <Box>
          <Typography sx={{ color: '#24362f', fontSize: 15, fontWeight: 700 }}>
            Late Arrivals
          </Typography>
          <Typography sx={{ color: '#899791', fontSize: 11, mt: 0.35 }}>
            Employees who arrived after scheduled time
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.1,
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          <TextField
            size="small"
            placeholder="Search employee..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: '100%', sm: 200 },
              '& .MuiOutlinedInput-root': { borderRadius: 2 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#94a39b', fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearch('')}>
                    <CloseIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />

          <Badge
            color="success"
            variant="dot"
            invisible={activeFilterCount === 0}
            sx={{ '& .MuiBadge-dot': { right: 6, top: 6 } }}
          >
            <Button
              size="small"
              onClick={(event) => setFilterAnchor(event.currentTarget)}
              startIcon={<FilterListIcon sx={{ fontSize: 17 }} />}
              sx={{
                textTransform: 'none',
                fontWeight: 700,
                fontSize: 12.5,
                color: '#2d765c',
                backgroundColor: '#f1f7f4',
                border: '1px solid #dfece5',
                borderRadius: 2,
                px: 1.6,
                height: 40,
              }}
            >
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </Button>
          </Badge>

          <Menu
            anchorEl={filterAnchor}
            open={Boolean(filterAnchor)}
            onClose={() => setFilterAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <Box sx={{ px: 2, py: 1.6, width: 270 }}>
              <Typography
                sx={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: '#708078',
                  letterSpacing: '0.055em',
                  textTransform: 'uppercase',
                  mb: 1.4,
                }}
              >
                Filter Late Arrivals
              </Typography>
              <Stack spacing={1.6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={department}
                    label="Department"
                    onChange={(event) => setDepartment(event.target.value)}
                  >
                    <MenuItem value="">All Departments</MenuItem>
                    {departments.map((item) => (
                      <MenuItem key={item} value={item}>{item}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="Date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Divider sx={{ my: 1.6 }} />
              <Stack direction="row" justifyContent="space-between">
                <Button
                  size="small"
                  onClick={clearFilters}
                  disabled={activeFilterCount === 0}
                  sx={{ textTransform: 'none', color: '#8a978f' }}
                >
                  Clear
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => setFilterAnchor(null)}
                  sx={{ textTransform: 'none', backgroundColor: '#2d765c', boxShadow: 'none' }}
                >
                  Done
                </Button>
              </Stack>
            </Box>
          </Menu>

          <Chip
            label={`${filteredEmployees.length} of ${employees.length} employees`}
            size="small"
            sx={{
              height: 30,
              px: 0.6,
              borderRadius: '8px',
              backgroundColor: '#f1f7f4',
              border: '1px solid #dfece5',
              color: '#2d765c',
              fontSize: 10.5,
              fontWeight: 700,
            }}
          />
        </Box>
      </Box>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 850, tableLayout: 'fixed' }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8faf9' }}>
              {['Employee', 'Department', 'Expected Time', 'Actual Time', 'Late By'].map(
                (header) => (
                  <TableCell
                    key={header}
                    sx={{ px: header === 'Employee' ? 2.5 : 1.5, py: 1.4, borderBottom: '1px solid #e9efec' }}
                  >
                    <Typography sx={{ color: '#708078', fontSize: 10, fontWeight: 700, letterSpacing: '0.055em', textTransform: 'uppercase' }}>
                      {header}
                    </Typography>
                  </TableCell>
                )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees.length > 0 ? visibleRows.map((employee) => (
              <TableRow key={employee.id} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
                <TableCell sx={{ px: 2.5, py: 1.7, borderBottom: '1px solid #f0f3f1' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}>
                    <Box sx={{ width: 36, height: 36, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)', border: '1px solid #d5e8df', color: '#2d765c', fontSize: 11, fontWeight: 800 }}>
                      {getInitials(employee.name)}
                    </Box>
                    <Typography sx={{ color: '#293b34', fontSize: 12, fontWeight: 700 }}>
                      {employee.name}
                    </Typography>
                  </Box>
                </TableCell>
                {[employee.department, '10:30 AM', employee.checkIn || '-'].map((value, index) => (
                  <TableCell key={index} sx={{ px: 1.5, py: 1.7, color: '#53645d', fontSize: 11.5, borderBottom: '1px solid #f0f3f1' }}>
                    {value}
                  </TableCell>
                ))}
                <TableCell sx={{ px: 1.5, py: 1.7, borderBottom: '1px solid #f0f3f1' }}>
                  <Chip label={formatLateDuration(employee.lateBy)} size="small" sx={{ height: 27, borderRadius: '8px', backgroundColor: '#fff6e6', border: '1px solid #f4dfb7', color: '#b66a08', fontSize: 9.5, fontWeight: 700 }} />
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={5} sx={{ py: 6, textAlign: 'center', color: '#899791', borderBottom: 0 }}>
                  No late arrivals found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}
    </Box>
  )
}

export default LateArrivals
