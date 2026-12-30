import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import {
  Alert,
  Avatar,
  Box,
  Card,
  InputAdornment,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import CallOutlinedIcon from '@mui/icons-material/CallOutlined'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import { API_URL } from '../../config/api'

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'NA'

const Coworkers = () => {
  const [coworkers, setCoworkers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const loadCoworkers = async () => {
      try {
        const token = localStorage.getItem('officeflow_token')
        const response = await axios.get(`${API_URL}/employee/coworkers`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (isMounted) {
          setCoworkers(response.data?.coworkers || [])
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              'Unable to load the coworker directory. Please try again.'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadCoworkers()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredCoworkers = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return coworkers

    return coworkers.filter((coworker) =>
      [
        coworker.name,
        coworker.designation,
        coworker.department,
        coworker.employeeId,
        coworker.phone,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    )
  }, [coworkers, search])

  return (
    <Box sx={{ maxWidth: 1180, mx: 'auto', p: { xs: 1, sm: 2 } }}>
      <Card sx={{ overflow: 'hidden', borderRadius: 3 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            p: { xs: 2, sm: 3 },
            borderBottom: '1px solid #edf1ef',
            background: 'linear-gradient(135deg, #f8fcf9 0%, #ffffff 100%)',
          }}
        >
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <GroupsOutlinedIcon sx={{ color: '#2f7e5d' }} />
              <Typography variant="h5" sx={{ color: '#293a35', fontWeight: 700 }}>
                Coworker directory
              </Typography>
            </Stack>
            <Typography sx={{ mt: 0.6, color: '#7d8c85', fontSize: 13 }}>
              Find your colleagues, their roles, and contact numbers.
            </Typography>
          </Box>

          <TextField
            size="small"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search coworkers"
            aria-label="Search coworkers"
            sx={{ width: { xs: '100%', sm: 280 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ color: '#84938b' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {loading ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} variant="rounded" height={104} />
              ))}
            </Box>
          ) : filteredCoworkers.length ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              {filteredCoworkers.map((coworker) => (
                <Card
                  key={coworker.id}
                  variant="outlined"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.8,
                    p: 2,
                    borderRadius: 2.5,
                    borderColor: '#e7eeea',
                  }}
                >
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      color: '#2f7e5d',
                      backgroundColor: '#e9f4ee',
                      fontWeight: 700,
                    }}
                  >
                    {getInitials(coworker.name)}
                  </Avatar>

                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography sx={{ color: '#293a35', fontWeight: 700 }}>
                      {coworker.name}
                    </Typography>
                    <Typography sx={{ mt: 0.15, color: '#9aa69f', fontSize: 12 }}>
                      {coworker.department || 'Department not provided'}
                      {coworker.employeeId ? ` · ${coworker.employeeId}` : ''}
                    </Typography>
                  </Box>

                  {coworker.phone ? (
                    <Box
                      component="a"
                      href={`tel:${coworker.phone}`}
                      aria-label={`Call ${coworker.name} at ${coworker.phone}`}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.7,
                        flexShrink: 0,
                        color: '#2f7e5d',
                        fontSize: 13,
                        fontWeight: 600,
                        textDecoration: 'none',
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      <CallOutlinedIcon fontSize="small" />
                      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                        {coworker.phone}
                      </Box>
                    </Box>
                  ) : (
                    <Typography sx={{ flexShrink: 0, color: '#a0aaa5', fontSize: 12 }}>
                      No phone listed
                    </Typography>
                  )}
                </Card>
              ))}
            </Box>
          ) : (
            <Box sx={{ py: 6, textAlign: 'center' }}>
              <Typography sx={{ color: '#52645b', fontWeight: 700 }}>
                {search ? 'No coworkers match your search' : 'No coworkers to display'}
              </Typography>
              <Typography sx={{ mt: 0.5, color: '#899791', fontSize: 13 }}>
                {search
                  ? 'Try a different name, designation, department, or phone number.'
                  : 'Active employee profiles will appear here.'}
              </Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  )
}

export default Coworkers
