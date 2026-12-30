import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
  LinearProgress,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined'
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined'
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const sprints = [
  {
    id: 1,
    name: 'Sprint 24',
    project: 'POSITIIVPLUS',
    start: '08 Sep 2026',
    end: '21 Sep 2026',
    tasks: 18,
    completed: 13,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Sprint 23',
    project: 'CRM Application',
    start: '01 Sep 2026',
    end: '07 Sep 2026',
    tasks: 15,
    completed: 15,
    status: 'Completed',
  },
  {
    id: 3,
    name: 'Sprint 25',
    project: 'HR Management',
    start: '22 Sep 2026',
    end: '05 Oct 2026',
    tasks: 20,
    completed: 0,
    status: 'Planned',
  },
]

const getStatusStyles = (status) => {
  switch (status) {
    case 'Completed':
      return {
        backgroundColor: '#eaf8f0',
        color: '#25805a',
        borderColor: '#ccebd9',
      }

    case 'Planned':
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }

    default:
      return {
        backgroundColor: '#edf5ff',
        color: '#3d6f9f',
        borderColor: '#d5e5f7',
      }
  }
}

const Sprints = () => {
  const [filter, setFilter] = useState('All')

  const filteredSprints = useMemo(() => {
    if (filter === 'All') {
      return sprints
    }

    return sprints.filter((sprint) => sprint.status === filter)
  }, [filter])

  const activeSprint = sprints.find(
    (sprint) => sprint.status === 'Active',
  )

  const completedTasks = sprints.reduce(
    (total, sprint) => total + sprint.completed,
    0,
  )

  const totalTasks = sprints.reduce(
    (total, sprint) => total + sprint.tasks,
    0,
  )

  const overallProgress =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0

  const completedSprints = sprints.filter(
    (sprint) => sprint.status === 'Completed',
  ).length

  const handleCreateSprint = () => {
    // Open create sprint dialog
  }

  const handleViewSprint = () => {
    // Open sprint details dialog
  }

  const handleEditSprint = () => {
    // Open edit sprint dialog
  }

  const handleStartSprint = () => {
    // Start planned sprint
  }

  const columns = [
    {
      id: 'name',
      label: 'Sprint',
      width: '17%',
      render: (sprint) => (
        <Box>
          <Typography
            sx={{
              color: '#293b34',
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            {sprint.name}
          </Typography>

          <Typography
            sx={{
              color: '#929f99',
              fontSize: 10.5,
              mt: 0.3,
            }}
          >
            Sprint #{sprint.id + 20}
          </Typography>
        </Box>
      ),
    },

    {
      id: 'project',
      label: 'Project',
      width: '18%',
      cellSx: {
        color: '#53645d',
        fontWeight: 600,
      },
    },

    {
      id: 'start',
      label: 'Start Date',
      width: '13%',
    },

    {
      id: 'end',
      label: 'End Date',
      width: '13%',
    },

    {
      id: 'tasks',
      label: 'Tasks',
      width: '11%',
      render: (sprint) => (
        <Stack direction="row" spacing={0.6} alignItems="center">
          <TaskAltOutlinedIcon
            sx={{
              fontSize: 16,
              color: '#819088',
            }}
          />

          <Typography
            sx={{
              color: '#53645d',
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {sprint.completed} / {sprint.tasks}
          </Typography>
        </Stack>
      ),
    },

    {
      id: 'progress',
      label: 'Progress',
      width: '17%',
      render: (sprint) => {
        const progress =
          sprint.tasks > 0
            ? Math.round(
                (sprint.completed / sprint.tasks) * 100,
              )
            : 0

        return (
          <Box sx={{ minWidth: 130 }}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              mb={0.7}
            >
              <Typography
                sx={{
                  color: '#53645d',
                  fontSize: 10.5,
                }}
              >
                {sprint.completed}/{sprint.tasks}
              </Typography>

              <Typography
                sx={{
                  color: '#2f7e5d',
                  fontSize: 10.5,
                  fontWeight: 800,
                }}
              >
                {progress}%
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 7,
                borderRadius: 5,
                backgroundColor: '#e8efeb',
                '& .MuiLinearProgress-bar': {
                  backgroundColor:
                    progress === 100 ? '#2f7e5d' : '#5a9b7d',
                  borderRadius: 5,
                },
              }}
            />
          </Box>
        )
      },
    },

    {
      id: 'status',
      label: 'Status',
      width: '13%',
      render: (sprint) => {
        const styles = getStatusStyles(sprint.status)

        return (
          <Chip
            label={sprint.status}
            size="small"
            sx={{
              height: 25,
              fontSize: 10,
              fontWeight: 800,
              backgroundColor: styles.backgroundColor,
              color: styles.color,
              border: `1px solid ${styles.borderColor}`,
            }}
          />
        )
      },
    },
  ]

  const filterContent = (
    <FormControl fullWidth size="small">
      <InputLabel>Status</InputLabel>

      <Select
        value={filter}
        label="Status"
        onChange={(event) => setFilter(event.target.value)}
      >
        <MenuItem value="All">All Sprints</MenuItem>
        <MenuItem value="Active">Active</MenuItem>
        <MenuItem value="Planned">Planned</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
      </Select>
    </FormControl>
  )

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      {/* Page Header */}
      <PageHeader
        icon={ScheduleOutlinedIcon}
        title="Sprints"
        subtitle="Track sprint progress and development tasks"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={handleCreateSprint}
            sx={{
              minHeight: 40,
              px: 2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 700,
              backgroundColor: '#2f7e5d',
              boxShadow:
                '0 6px 16px rgba(47, 126, 93, 0.18)',
              '&:hover': {
                backgroundColor: '#26694d',
                boxShadow:
                  '0 8px 20px rgba(47, 126, 93, 0.22)',
              },
            }}
          >
            Create Sprint
          </Button>
        }
      />

      {/* Summary Cards */}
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
        <StatCard
          title="Active Sprint"
          value={activeSprint?.name || 'None'}
          subtitle={
            activeSprint
              ? activeSprint.project
              : 'No active sprint'
          }
          icon={SpeedOutlinedIcon}
        />

        <StatCard
          title="Completed Tasks"
          value={`${completedTasks} / ${totalTasks}`}
          subtitle="Across all sprints"
          icon={TaskAltOutlinedIcon}
        />

        <StatCard
          title="Sprint Progress"
          value={`${overallProgress}%`}
          subtitle="Overall task completion"
          icon={TrendingUpOutlinedIcon}
        />

        <StatCard
          title="Completed Sprints"
          value={completedSprints}
          subtitle={`of ${sprints.length} total sprints`}
          icon={CheckCircleOutlineIcon}
          valueColor="#2f7e5d"
        />
      </Box>

      {/* Sprint List */}
      <CommonDataTable
        title="Sprint List"
        subtitle="Manage sprint timelines, tasks, progress, and status"
        icon={ScheduleOutlinedIcon}
        data={filteredSprints}
        columns={columns}
        filterContent={filterContent}
        activeFilterCount={filter === 'All' ? 0 : 1}
        countLabel={`${filteredSprints.length} of ${sprints.length} sprints`}
        actions={(sprint) => [
          ...(sprint.status === 'Planned'
            ? [
                {
                  label: 'Start sprint',
                  icon: PlayCircleOutlineIcon,
                  onClick: () => handleStartSprint(sprint),
                },
              ]
            : []),
          {
            label: 'View sprint',
            icon: VisibilityOutlinedIcon,
            onClick: () => handleViewSprint(sprint),
          },
          {
            label: 'Edit sprint',
            icon: EditOutlinedIcon,
            onClick: () => handleEditSprint(sprint),
          },
        ]}
        emptyTitle="No sprints found"
        emptyMessage="Try changing your status filter."
        emptyIcon={ScheduleOutlinedIcon}
        minWidth={1100}
      />
    </Box>
  )
}

export default Sprints
