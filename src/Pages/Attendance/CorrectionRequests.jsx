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
import Tooltip from '@mui/material/Tooltip'

import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import SearchIcon from '@mui/icons-material/Search'
import FilterListIcon from '@mui/icons-material/FilterList'
import CloseIcon from '@mui/icons-material/Close'

import { useTablePagination } from '../../UILibrary/data-display/useTablePagination'

const CorrectionRequests = ({
  requests,
  onApprove,
  onReject,
  onEdit,
}) => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [date, setDate] = useState('')
  const [filterAnchor, setFilterAnchor] = useState(null)

  const filterOpen = Boolean(filterAnchor)

  const statuses = useMemo(() => {
    return Array.from(
      new Set(requests.map((request) => request.status).filter(Boolean))
    )
  }, [requests])

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchText = [
        request.employee,
        request.reason,
        request.checkIn,
        request.checkOut,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      const matchesSearch = searchText.includes(search.toLowerCase())
      const matchesStatus = !status || request.status === status
      const requestDate = request.date
        ? new Date(request.date).toISOString().slice(0, 10)
        : ''
      const matchesDate = !date || requestDate === date

      return matchesSearch && matchesStatus && matchesDate
    })
  }, [requests, search, status, date])

  const { visibleRows, pagination } = useTablePagination(filteredRequests)

  const activeFilterCount = [status, date].filter(Boolean).length

  const handleClearFilters = () => {
    setStatus('')
    setDate('')
  }

  const getInitials = (name = '') => {
    return name
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Approved':
        return {
          bg: '#eaf8f0',
          color: '#25805a',
          border: '#ccebd9',
        }

      case 'Pending':
        return {
          bg: '#fff6e6',
          color: '#b66a08',
          border: '#f4dfb7',
        }

      case 'Rejected':
        return {
          bg: '#fff0ef',
          color: '#c94d47',
          border: '#f3d0cd',
        }

      default:
        return {
          bg: '#f3f6f4',
          color: '#60716a',
          border: '#e1e8e4',
        }
    }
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
          background:
            'linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)',
        }}
      >
        <Typography
          sx={{
            color: '#24362f',
            fontSize: 15,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          Attendance Correction Requests
        </Typography>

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
            placeholder="Search requests..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: '100%', sm: 200 },
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: 2,
                '&:focus-within': {
                  boxShadow: '0 0 0 4px rgba(47, 126, 93, 0.08)',
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#94a39b', fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setSearch('')}
                    sx={{ color: '#94a39b' }}
                  >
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
            sx={{
              '& .MuiBadge-dot': {
                right: 6,
                top: 6,
              },
            }}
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
                whiteSpace: 'nowrap',
                '&:hover': {
                  backgroundColor: '#e5f3eb',
                  borderColor: '#cce2d7',
                },
              }}
            >
              Filters
              {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </Button>
          </Badge>

          <Menu
            anchorEl={filterAnchor}
            open={filterOpen}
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
                Filter Requests
              </Typography>

              <Stack spacing={1.6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={status}
                    label="Status"
                    onChange={(event) => setStatus(event.target.value)}
                  >
                    <MenuItem value="">All Status</MenuItem>
                    {statuses.map((item) => (
                      <MenuItem key={item} value={item}>
                        {item}
                      </MenuItem>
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

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Button
                  size="small"
                  onClick={handleClearFilters}
                  disabled={activeFilterCount === 0}
                  sx={{
                    textTransform: 'none',
                    color: '#8a978f',
                    fontWeight: 600,
                  }}
                >
                  Clear
                </Button>

                <Button
                  size="small"
                  variant="contained"
                  onClick={() => setFilterAnchor(null)}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 700,
                    backgroundColor: '#2d765c',
                    boxShadow: 'none',
                    '&:hover': {
                      backgroundColor: '#25604c',
                      boxShadow: 'none',
                    },
                  }}
                >
                  Done
                </Button>
              </Stack>
            </Box>
          </Menu>

          <Chip
            label={`${filteredRequests.length} of ${requests.length} requests`}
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
              whiteSpace: 'nowrap',
            }}
          />
        </Box>
      </Box>

      <TableContainer
        sx={{
          overflowX: 'auto',
          '&::-webkit-scrollbar': {
            height: 6,
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#dce5e0',
            borderRadius: 10,
          },
        }}
      >
        <Table
          sx={{
            minWidth: 1050,
            tableLayout: 'fixed',
          }}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8faf9' }}>
              {[
                ['Employee', '20%'],
                ['Date', '12%'],
                ['Requested Check In', '14%'],
                ['Requested Check Out', '14%'],
                ['Reason', '20%'],
                ['Status', '10%'],
              ].map(([header, width]) => (
                <TableCell
                  key={header}
                  sx={{
                    width,
                    px: header === 'Employee' ? 2.5 : 1.5,
                    py: 1.4,
                    borderBottom: '1px solid #e9efec',
                  }}
                >
                  <Typography
                    sx={{
                      color: '#708078',
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.055em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {header}
                  </Typography>
                </TableCell>
              ))}

              <TableCell
                align="center"
                sx={{
                  width: '10%',
                  px: 2,
                  py: 1.4,
                  borderBottom: '1px solid #e9efec',
                }}
              >
                <Typography
                  sx={{
                    color: '#708078',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.055em',
                    textTransform: 'uppercase',
                  }}
                >
                  Actions
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleRows.map((request) => {
              const statusStyle = getStatusStyles(request.status)

              return (
                <TableRow
                  hover
                  key={request.id}
                  sx={{
                    transition: 'background-color 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#fbfdfc',
                    },
                    '&:last-child td': {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableCell
                    sx={{
                      px: 2.5,
                      py: 1.7,
                      borderBottom: '1px solid #f0f3f1',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.3,
                        minWidth: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '10px',
                          flexShrink: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background:
                            'linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)',
                          border: '1px solid #d5e8df',
                          color: '#2d765c',
                          fontSize: 11,
                          fontWeight: 800,
                        }}
                      >
                        {getInitials(request.employee)}
                      </Box>

                      <Typography
                        sx={{
                          color: '#293b34',
                          fontSize: 12,
                          fontWeight: 700,
                          lineHeight: 1.35,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {request.employee}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell
                    sx={{
                      px: 1.5,
                      py: 1.7,
                      color: '#596a63',
                      fontSize: 11.5,
                      borderBottom: '1px solid #f0f3f1',
                    }}
                  >
                    {request.date}
                  </TableCell>

                  {[request.checkIn, request.checkOut].map((time, index) => (
                    <TableCell
                      key={index}
                      sx={{
                        px: 1.5,
                        py: 1.7,
                        color: '#53645d',
                        fontSize: 11.5,
                        fontWeight: 500,
                        borderBottom: '1px solid #f0f3f1',
                      }}
                    >
                      {time || '-'}
                    </TableCell>
                  ))}

                  <TableCell
                    sx={{
                      px: 1.5,
                      py: 1.7,
                      color: '#596a63',
                      fontSize: 11.5,
                      borderBottom: '1px solid #f0f3f1',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {request.reason || '-'}
                  </TableCell>

                  <TableCell
                    sx={{
                      px: 1.5,
                      py: 1.7,
                      borderBottom: '1px solid #f0f3f1',
                    }}
                  >
                    <Chip
                      label={request.status}
                      size="small"
                      sx={{
                        height: 27,
                        borderRadius: '8px',
                        backgroundColor: statusStyle.bg,
                        border: `1px solid ${statusStyle.border}`,
                        color: statusStyle.color,
                        fontSize: 9.5,
                        fontWeight: 700,
                        '& .MuiChip-label': {
                          px: 1.1,
                        },
                      }}
                    />
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      px: 1,
                      py: 1.7,
                      borderBottom: '1px solid #f0f3f1',
                    }}
                  >
                    {request.status === 'Pending' && (
                      <Stack
                        direction="row"
                        spacing={0.4}
                        justifyContent="center"
                        alignItems="center"
                      >
                        <Tooltip title="Edit Attendance">
                          <IconButton
                            size="small"
                            onClick={() => onEdit(request)}
                            sx={{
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
                            }}
                          >
                            <EditOutlinedIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>

                        <Button
                          size="small"
                          color="error"
                          onClick={() => onReject(request.id)}
                          sx={{
                            textTransform: 'none',
                            fontSize: 10.5,
                            minWidth: 52,
                            px: 0.7,
                          }}
                        >
                          Reject
                        </Button>

                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          onClick={() => onApprove(request.id)}
                          sx={{
                            textTransform: 'none',
                            fontSize: 10.5,
                            minWidth: 62,
                            px: 0.8,
                            boxShadow: 'none',
                          }}
                        >
                          Approve
                        </Button>
                      </Stack>
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}
    </Box>
  )
}

export default CorrectionRequests