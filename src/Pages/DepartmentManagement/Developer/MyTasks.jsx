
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
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined'
import SendOutlinedIcon from '@mui/icons-material/SendOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const tasks = [
  {
    id: 1,
    title: 'Implement Employee Dashboard',
    project: 'HR Management',
    priority: 'High',
    status: 'In Progress',
    progress: 70,
    due: '16 Sep 2026',
  },
  {
    id: 2,
    title: 'Fix Authentication API',
    project: 'POSITIIVPLUS',
    priority: 'Critical',
    status: 'In Review',
    progress: 100,
    due: '15 Sep 2026',
  },
  {
    id: 3,
    title: 'Create Leave Management API',
    project: 'HR Management',
    priority: 'Medium',
    status: 'Pending',
    progress: 20,
    due: '20 Sep 2026',
  },
  {
    id: 4,
    title: 'Fix Responsive Sidebar',
    project: 'CRM Application',
    priority: 'Low',
    status: 'Completed',
    progress: 100,
    due: '10 Sep 2026',
  },
  {
    id: 5,
    title: 'Optimize Database Queries',
    project: 'POSITIIVPLUS',
    priority: 'High',
    status: 'Overdue',
    progress: 40,
    due: '08 Sep 2026',
  },
]

const getPriorityStyles = (priority) => {
  switch (priority) {
    case 'Critical':
      return {
        backgroundColor: '#fff0f0',
        color: '#c0392b',
        borderColor: '#f3c9c5',
      }

    case 'High':
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }

    case 'Medium':
      return {
        backgroundColor: '#edf5ff',
        color: '#3d6f9f',
        borderColor: '#d5e5f7',
      }

    default:
      return {
        backgroundColor: '#f1f4f3',
        color: '#718079',
        borderColor: '#dfe6e2',
      }
  }
}

const getStatusStyles = (status) => {
  switch (status) {
    case 'Completed':
      return {
        backgroundColor: '#eaf8f0',
        color: '#25805a',
        borderColor: '#ccebd9',
      }

    case 'Overdue':
      return {
        backgroundColor: '#fff0f0',
        color: '#c0392b',
        borderColor: '#f3c9c5',
      }

    case 'In Review':
      return {
        backgroundColor: '#edf5ff',
        color: '#3d6f9f',
        borderColor: '#d5e5f7',
      }

    case 'In Progress':
      return {
        backgroundColor: '#edf5f1',
        color: '#2f7e5d',
        borderColor: '#d5e8df',
      }

    default:
      return {
        backgroundColor: '#fff7e8',
        color: '#a36d18',
        borderColor: '#f0dfba',
      }
  }
}

export default function MyTasks() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [taskList, setTaskList] = useState(tasks)

  const filteredTasks = useMemo(() => {
    return taskList.filter((task) => {
      const matchesStatus =
        filter === 'All' || task.status === filter

      const searchText = search.trim().toLowerCase()

      const matchesSearch =
        !searchText ||
        task.title.toLowerCase().includes(searchText) ||
        task.project.toLowerCase().includes(searchText) ||
        task.priority.toLowerCase().includes(searchText) ||
        task.status.toLowerCase().includes(searchText)

      return matchesStatus && matchesSearch
    })
  }, [taskList, filter, search])

  const totalTasks = taskList.length

  const inProgressTasks = taskList.filter(
    (task) => task.status === 'In Progress',
  ).length

  const completedTasks = taskList.filter(
    (task) => task.status === 'Completed',
  ).length

  const overdueTasks = taskList.filter(
    (task) => task.status === 'Overdue',
  ).length

  const handleCreateTask = () => undefined

  const handleViewTask = () => undefined

  const handleEditTask = () => undefined

  const handleStartTask = (task) => {
    setTaskList((previousTasks) =>
      previousTasks.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: 'In Progress',
              progress: item.progress === 0 ? 10 : item.progress,
            }
          : item,
      ),
    )
  }

  const handleSubmitTask = (task) => {
    setTaskList((previousTasks) =>
      previousTasks.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: 'In Review',
              progress: 100,
            }
          : item,
      ),
    )
  }

  const filterContent = (
    <FormControl fullWidth size="small">
      <InputLabel>Status</InputLabel>

      <Select
        value={filter}
        label="Status"
        onChange={(event) => setFilter(event.target.value)}
      >
        <MenuItem value="All">All Tasks</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="In Progress">In Progress</MenuItem>
        <MenuItem value="In Review">In Review</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
        <MenuItem value="Overdue">Overdue</MenuItem>
      </Select>
    </FormControl>
  )

  /*
   * IMPORTANT:
   * CommonDataTable expects:
   * id
   * label
   * width
   * render
   *
   * NOT:
   * field
   * headerName
   * renderCell
   */
  const columns = [
    {
      id: 'title',
      label: 'Task',
      width: 280,
      render: (task) => (
        <Box>
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#25352f',
            }}
          >
            {task.title}
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: '#8a9992',
              mt: 0.3,
            }}
          >
            Task #{task.id}
          </Typography>
        </Box>
      ),
    },

    {
      id: 'project',
      label: 'Project',
      width: 170,
      render: (task) => (
        <Typography
          sx={{
            fontSize: 11.5,
            color: '#53635c',
            fontWeight: 600,
          }}
        >
          {task.project}
        </Typography>
      ),
    },

    {
      id: 'priority',
      label: 'Priority',
      width: 120,
      render: (task) => {
        const styles = getPriorityStyles(task.priority)

        return (
          <Chip
            label={task.priority}
            size="small"
            sx={{
              height: 25,
              fontSize: 10,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: styles.backgroundColor,
              color: styles.color,
              border: `1px solid ${styles.borderColor}`,
            }}
          />
        )
      },
    },

    {
      id: 'progress',
      label: 'Progress',
      width: 180,
      render: (task) => (
        <Box sx={{ width: '100%' }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            sx={{ mb: 0.6 }}
          >
            <Typography
              sx={{
                fontSize: 10,
                color: '#819088',
              }}
            >
              Completion
            </Typography>

            <Typography
              sx={{
                fontSize: 10.5,
                fontWeight: 700,
                color: '#2f7e5d',
              }}
            >
              {task.progress}%
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={task.progress}
            sx={{
              height: 6,
              borderRadius: 5,
              backgroundColor: '#edf2ef',
              '& .MuiLinearProgress-bar': {
                borderRadius: 5,
                backgroundColor:
                  task.status === 'Overdue'
                    ? '#c0392b'
                    : '#2f7e5d',
              },
            }}
          />
        </Box>
      ),
    },

    {
      id: 'due',
      label: 'Due Date',
      width: 140,
      render: (task) => (
        <Typography
          sx={{
            fontSize: 11,
            color:
              task.status === 'Overdue'
                ? '#c0392b'
                : '#53635c',
            fontWeight:
              task.status === 'Overdue' ? 700 : 500,
          }}
        >
          {task.due}
        </Typography>
      ),
    },

    {
      id: 'status',
      label: 'Status',
      width: 135,
      render: (task) => {
        const styles = getStatusStyles(task.status)

        return (
          <Chip
            label={task.status}
            size="small"
            sx={{
              height: 25,
              fontSize: 10,
              fontWeight: 700,
              borderRadius: 1.5,
              backgroundColor: styles.backgroundColor,
              color: styles.color,
              border: `1px solid ${styles.borderColor}`,
            }}
          />
        )
      },
    },
  ]

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      <PageHeader
        icon={TaskAltOutlinedIcon}
        title="My Tasks"
        subtitle="Manage your assigned development tasks"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={handleCreateTask}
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
            Create Task
          </Button>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          subtitle="Assigned to you"
          icon={TaskAltOutlinedIcon}
          iconColor="#2f7e5d"
          iconBackground="#edf5f1"
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          subtitle="Currently working"
          icon={PendingActionsOutlinedIcon}
          iconColor="#3d6f9f"
          iconBackground="#edf5ff"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          subtitle="Successfully completed"
          icon={CheckCircleOutlineIcon}
          iconColor="#25805a"
          iconBackground="#eaf8f0"
        />

        <StatCard
          title="Overdue"
          value={overdueTasks}
          subtitle="Needs attention"
          icon={WarningAmberOutlinedIcon}
          valueColor="#c0392b"
          iconColor="#c0392b"
          iconBackground="#fff0f0"
        />
      </Box>

      <CommonDataTable
        title="Assigned Tasks"
        subtitle="View and manage your assigned development tasks"
        icon={TaskAltOutlinedIcon}
        data={filteredTasks}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search tasks..."
        filterContent={filterContent}
        activeFilterCount={filter === 'All' ? 0 : 1}
        countLabel={`${filteredTasks.length} of ${taskList.length} tasks`}
        actions={(task) => [
          ...(task.status === 'Pending'
            ? [
                {
                  label: 'Start task',
                  icon: PlayArrowOutlinedIcon,
                  onClick: () => handleStartTask(task),
                },
              ]
            : []),

          ...(task.status === 'In Progress'
            ? [
                {
                  label: 'Submit for review',
                  icon: SendOutlinedIcon,
                  onClick: () => handleSubmitTask(task),
                },
              ]
            : []),

          {
            label: 'View task',
            icon: VisibilityOutlinedIcon,
            onClick: () => handleViewTask(task),
          },

          {
            label: 'Edit task',
            icon: EditOutlinedIcon,
            onClick: () => handleEditTask(task),
          },
        ]}
        emptyTitle="No tasks found"
        emptyMessage="Try changing your search or status filter."
        emptyIcon={TaskAltOutlinedIcon}
        minWidth={1100}
      />
    </Box>
  )
}
