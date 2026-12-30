import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';

import {
  PeopleAltOutlined,
  AccessTimeOutlined,
  EventAvailableOutlined,
  ArrowForward,
  CheckCircleOutlined,
  PersonOffOutlined,
} from '@mui/icons-material';

import { API_URL } from '../../../config/api';

const getLocalDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const request = async (path, token) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Unable to load dashboard data');
  }

  return data;
};

const isPresentStatus = (status) =>
  ['present', 'late', 'wfh'].includes(String(status || '').toLowerCase());

const parseLeaveDate = (value) => {
  if (!value) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : getLocalDateString(date);
};

const getWeekDays = (currentDate) => {
  const monday = new Date(currentDate);
  const offset = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - offset);
  monday.setHours(0, 0, 0, 0);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return {
      date,
      key: getLocalDateString(date),
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
    };
  });
};

function StatCard({ item }) {
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid #E7EAF0',
        borderRadius: '18px',
        height: '100%',
        transition: 'all .2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 10px 30px rgba(30, 41, 59, 0.08)',
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 13,
                color: '#7A8495',
                fontWeight: 500,
                mb: 1,
              }}
            >
              {item.title}
            </Typography>

            <Typography
              sx={{
                fontSize: 30,
                fontWeight: 700,
                color: '#172033',
                lineHeight: 1.2,
              }}
            >
              {item.value}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#F1F7F8',
              color: '#2f7e5d',
            }}
          >
            {item.icon}
          </Box>
        </Box>

        <Stack direction="row" spacing={0.7} alignItems="center" mt={2}>
          <Typography sx={{ fontSize: 12, color: '#9AA3B2' }}>
            {item.subtitle}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  const [today, setToday] = useState(() => new Date());
  const [dashboardData, setDashboardData] = useState({
    employees: [],
    todayAttendance: [],
    attendanceRecords: [],
    leaveRequests: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;

    const loadDashboard = async () => {
      setToday(new Date());
      setLoading(true);
      setError('');

      try {
        const todayKey = getLocalDateString(new Date());
        const year = new Date().getFullYear();
        const [usersData, attendanceData, recordsData, leaveData] =
          await Promise.all([
            request('/users?role=employee', token),
            request(`/attendance/today?date=${todayKey}`, token),
            request(`/attendance/records?month=${todayKey.slice(0, 7)}`, token),
            request(`/leaves?year=${year}`, token),
          ]);

        setDashboardData({
          employees: (usersData.users || []).filter(
            (employee) => employee.is_active === 1 || employee.is_active === true
          ),
          todayAttendance: attendanceData.employees || [],
          attendanceRecords: recordsData.records || [],
          leaveRequests: leaveData.requests || [],
        });
      } catch (loadError) {
        setError(loadError.message || 'Unable to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    void loadDashboard();
    const refreshInterval = window.setInterval(() => {
      void loadDashboard();
    }, 60_000);
    return () => window.clearInterval(refreshInterval);
  }, [token]);

  const currentDateKey = getLocalDateString(today);
  const dashboardLoading = Boolean(token) && loading;
  const dashboardError =
    error || (!token ? 'Your session has expired. Please sign in again.' : '');
  const totalEmployees = dashboardData.employees.length;
  const presentToday = dashboardData.todayAttendance.filter((record) =>
    isPresentStatus(record.status)
  ).length;
  const absentToday = dashboardData.todayAttendance.filter(
    (record) => String(record.status || '').toLowerCase() === 'absent'
  ).length;
  const onLeaveToday = dashboardData.leaveRequests.filter((leave) => {
    if (String(leave.status || '').toLowerCase() !== 'approved') return false;
    const fromDate = parseLeaveDate(leave.fromDate);
    const toDate = parseLeaveDate(leave.toDate);
    return fromDate && toDate && fromDate <= currentDateKey && toDate >= currentDateKey;
  }).length;
  const pendingLeaveRequests = dashboardData.leaveRequests.filter(
    (leave) => String(leave.status || '').toLowerCase() === 'pending'
  ).length;
  const attendanceRate = totalEmployees
    ? Math.round((presentToday / totalEmployees) * 100)
    : 0;
  const weekDays = useMemo(() => getWeekDays(today), [today]);
  const weeklyAttendance = weekDays.map(({ key }) => {
    const count = dashboardData.attendanceRecords.filter(
      (record) => record.date === key && isPresentStatus(record.status)
    ).length;
    return totalEmployees ? Math.round((count / totalEmployees) * 100) : 0;
  });
  const stats = [
    {
      title: 'Total Employees',
      value: dashboardLoading ? '—' : totalEmployees,
      subtitle: 'Active employees',
      icon: <PeopleAltOutlined />,
    },
    {
      title: 'Present Today',
      value: dashboardLoading ? '—' : presentToday,
      subtitle: `${attendanceRate}% of active employees`,
      icon: <AccessTimeOutlined />,
    },
    {
      title: 'Absent Today',
      value: dashboardLoading ? '—' : absentToday,
      subtitle: 'Active employees not checked in',
      icon: <PersonOffOutlined />,
    },
    {
      title: 'On Leave Today',
      value: dashboardLoading ? '—' : onLeaveToday,
      subtitle: 'Approved leave requests',
      icon: <EventAvailableOutlined />,
    },
  ];
  const greeting =
    today.getHours() < 12
      ? 'Good morning'
      : today.getHours() < 18
        ? 'Good afternoon'
        : 'Good evening';

  return (
    <Box
      sx={{
        p: {
          xs: 2,
          md: 3,
          lg: 0,
        },
      }}
    >
      {dashboardError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {dashboardError}
        </Alert>
      )}

      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: {
                xs: 22,
                md: 27,
              },
              fontWeight: 700,
              color: '#172033',
            }}
          >
            {greeting}, {user?.name?.split(/\s+/)[0] || 'Admin'} 👋
          </Typography>

          <Typography
            sx={{
              mt: 0.5,
              fontSize: 14,
              color: '#7A8495',
            }}
          >
            Here's what's happening in your organization today.
          </Typography>
        </Box>
      </Box>

      {/* Stats */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        {stats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '1.5fr 1fr',
          },
          gap: 2,
          mb: 3,
        }}
      >
        {/* Attendance */}
        <Card
          elevation={0}
          sx={{
            border: '1px solid #E7EAF0',
            borderRadius: '18px',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: '#172033',
                  }}
                >
                  Attendance Overview
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: '#8A94A6',
                    mt: 0.5,
                  }}
                >
                  Employee attendance this week
                </Typography>
              </Box>

              <Button
                onClick={() => navigate('/attendance')}
                endIcon={<ArrowForward />}
                sx={{
                  textTransform: 'none',
                  color: '#61A9B5',
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                View report
              </Button>
            </Box>

            <Box
              sx={{
                height: 230,
                display: 'flex',
                alignItems: 'flex-end',
                gap: {
                  xs: 1,
                  md: 2,
                },
                px: 1,
              }}
            >
              {dashboardLoading ? (
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    pb: 3,
                  }}
                >
                  <CircularProgress size={28} />
                </Box>
              ) : (
                weeklyAttendance.map((percentage, index) => (
                <Box
                  key={weekDays[index].key}
                  title={`${percentage}% attendance`}
                  sx={{
                    flex: 1,
                    height: `${Math.max(percentage, 3)}%`,
                    borderRadius: '8px 8px 3px 3px',
                    background:
                      'linear-gradient(180deg, #2f7e5d 0%, #c0d9d1 100%)',
                    minWidth: 15,
                    transition: 'all .2s ease',
                    opacity: weekDays[index].date > today ? 0.35 : 1,
                    '&:hover': {
                      opacity: 0.8,
                    },
                  }}
                />
                ))
              )}
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 1.5,
                px: 1,
              }}
            >
              {weekDays.map(
                ({ key, label }, index) => (
                  <Typography
                    key={key}
                    sx={{
                      fontSize: 11,
                      color: '#98A2B3',
                      flex: 1,
                      textAlign: 'center',
                    }}
                  >
                    {label}
                    {!dashboardLoading && (
                      <Box component="span" sx={{ display: 'block', fontSize: 9 }}>
                        {weeklyAttendance[index]}%
                      </Box>
                    )}
                  </Typography>
                )
              )}
            </Box>
          </CardContent>
        </Card>
        
        {/* Today's Summary */}
        <Card
          elevation={0}
          sx={{
            border: '1px solid #E7EAF0',
            borderRadius: '18px',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 1,
                mb: 2.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#172033',
                }}
              >
                Today's Summary
              </Typography>

              <Button
                onClick={() => navigate('/leave')}
                size="small"
                endIcon={<ArrowForward />}
                sx={{
                  textTransform: 'none',
                  color: '#61A9B5',
                  fontWeight: 600,
                  fontSize: 12,
                  whiteSpace: 'nowrap',
                }}
              >
                Leave details
              </Button>
            </Box>

            <Stack spacing={1.5}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: '14px',
                  backgroundColor: '#F7FAFA',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                }}
              >
                <CheckCircleOutlined
                  sx={{
                    color: '#27AE61',
                    fontSize: 22,
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#344054',
                    }}
                  >
                    Attendance completed
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 11,
                      color: '#98A2B3',
                    }}
                  >
                    {dashboardLoading
                      ? 'Loading attendance...'
                      : `${presentToday} of ${totalEmployees} active employees marked present · ${absentToday} absent`}
                  </Typography>
                </Box>

                <Chip
                  label={dashboardLoading ? '—' : `${attendanceRate}%`}
                  size="small"
                  sx={{
                    backgroundColor: '#E8F6ED',
                    color: '#27AE61',
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                />
              </Box>

              <Box
                sx={{
                  p: 2,
                  borderRadius: '14px',
                  backgroundColor: '#F5F7FF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                }}
              >
                <EventAvailableOutlined
                  sx={{
                    color: '#2C5BFD',
                    fontSize: 22,
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#344054',
                    }}
                  >
                    Leave requests
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 11,
                      color: '#98A2B3',
                    }}
                  >
                    {dashboardLoading
                      ? 'Loading leave requests...'
                      : `${pendingLeaveRequests} requests waiting for approval`}
                  </Typography>
                </Box>

                <Chip
                  label={dashboardLoading ? '—' : String(pendingLeaveRequests)}
                  size="small"
                  sx={{
                    backgroundColor: '#E9EDFF',
                    color: '#2C5BFD',
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                />
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}