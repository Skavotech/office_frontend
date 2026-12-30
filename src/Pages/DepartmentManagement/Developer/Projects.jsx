import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  LinearProgress,
  Stack,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const projects = [
  {
    id: 1,
    name: 'POSITIIVPLUS',
    client: 'Aditya Birla',
    tech: 'React / Node / MySQL',
    tasks: 24,
    completed: 17,
    team: 6,
    deadline: '25 Sep 2026',
    status: 'In Progress',
  },
  {
    id: 2,
    name: 'CRM Application',
    client: 'ABC Solutions',
    tech: 'React / Express / MongoDB',
    tasks: 18,
    completed: 12,
    team: 4,
    deadline: '30 Sep 2026',
    status: 'In Progress',
  },
  {
    id: 3,
    name: 'E-Commerce Platform',
    client: 'TechMart',
    tech: 'MERN Stack',
    tasks: 32,
    completed: 32,
    team: 7,
    deadline: '10 Sep 2026',
    status: 'Completed',
  },
  {
    id: 4,
    name: 'HR Management System',
    client: 'Internal',
    tech: 'React / Node',
    tasks: 20,
    completed: 6,
    team: 5,
    deadline: '15 Oct 2026',
    status: 'Planning',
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

    case 'Planning':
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

const Projects = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filteredProjects = useMemo(() => {
    const searchText = search.toLowerCase().trim()

    return projects.filter((project) => {
      const matchesSearch =
        !searchText ||
        project.name.toLowerCase().includes(searchText) ||
        project.client.toLowerCase().includes(searchText) ||
        project.tech.toLowerCase().includes(searchText)

      const matchesStatus =
        status === 'All' || project.status === status

      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const totalProjects = projects.length

  const activeProjects = projects.filter(
    (project) => project.status === 'In Progress',
  ).length

  const completedProjects = projects.filter(
    (project) => project.status === 'Completed',
  ).length

  const totalTeamMembers = projects.reduce(
    (total, project) => total + project.team,
    0,
  )

  const averageProgress =
    totalProjects > 0
      ? Math.round(
          projects.reduce(
            (total, project) =>
              total + (project.completed / project.tasks) * 100,
            0,
          ) / totalProjects,
        )
      : 0

  const handleCreateProject = () => {
    // Open create project dialog
  }

  const handleViewProject = () => {
    // Open project details dialog
  }

  const handleEditProject = () => {
    // Open edit project dialog
  }

  const columns = [
    {
      id: 'name',
      label: 'Project',
      width: '20%',
      render: (project) => (
        <Box>
          <Typography
            sx={{
              color: '#293b34',
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            {project.name}
          </Typography>

          <Typography
            sx={{
              color: '#929f99',
              fontSize: 10.5,
              mt: 0.3,
            }}
          >
            {project.client}
          </Typography>
        </Box>
      ),
    },

    {
      id: 'tech',
      label: 'Technology',
      width: '19%',
      render: (project) => (
        <Typography
          sx={{
            color: '#53645d',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {project.tech}
        </Typography>
      ),
    },

    {
      id: 'progress',
      label: 'Progress',
      width: '20%',
      render: (project) => {
        const progress = Math.round(
          (project.completed / project.tasks) * 100,
        )

        return (
          <Box sx={{ minWidth: 150 }}>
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
                {project.completed} / {project.tasks} tasks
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
      id: 'team',
      label: 'Team',
      width: '10%',
      render: (project) => (
        <Stack direction="row" alignItems="center" spacing={0.7}>
          <GroupsOutlinedIcon
            sx={{
              fontSize: 17,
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
            {project.team}
          </Typography>
        </Stack>
      ),
    },

    {
      id: 'deadline',
      label: 'Deadline',
      width: '14%',
      cellSx: {
        color: '#53645d',
        fontWeight: 600,
      },
    },

    {
      id: 'status',
      label: 'Status',
      width: '14%',
      render: (project) => {
        const styles = getStatusStyles(project.status)

        return (
          <Chip
            label={project.status}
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
        value={status}
        label="Status"
        onChange={(event) => setStatus(event.target.value)}
      >
        <MenuItem value="All">All Projects</MenuItem>
        <MenuItem value="Planning">Planning</MenuItem>
        <MenuItem value="In Progress">In Progress</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
      </Select>
    </FormControl>
  )

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      {/* Page Header */}
      <PageHeader
        icon={FolderOpenOutlinedIcon}
        title="Projects"
        subtitle="View and manage your assigned development projects"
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
          title="Total Projects"
          value={totalProjects}
          subtitle="Assigned projects"
          icon={FolderOpenOutlinedIcon}
        />

        <StatCard
          title="Active Projects"
          value={activeProjects}
          subtitle="Currently in progress"
          icon={TrendingUpOutlinedIcon}
        />

        <StatCard
          title="Completed Projects"
          value={completedProjects}
          subtitle="Successfully completed"
          icon={TaskAltOutlinedIcon}
          valueColor="#2f7e5d"
        />

        <StatCard
          title="Team Members"
          value={totalTeamMembers}
          subtitle={`Avg. progress ${averageProgress}%`}
          icon={GroupsOutlinedIcon}
        />
      </Box>

      {/* Project Table */}
      <CommonDataTable
        title="Project List"
        subtitle="Manage projects, progress, teams, and deadlines"
        icon={FolderOpenOutlinedIcon}
        data={filteredProjects}
        columns={columns}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search projects..."
        filterContent={filterContent}
        activeFilterCount={status === 'All' ? 0 : 1}
        countLabel={`${filteredProjects.length} of ${projects.length} projects`}
        actions={(project) => [
          {
            label: 'View project',
            icon: VisibilityOutlinedIcon,
            onClick: () => handleViewProject(project),
          },
          {
            label: 'Edit project',
            icon: EditOutlinedIcon,
            onClick: () => handleEditProject(project),
          },
        ]}
        emptyTitle="No projects found"
        emptyMessage="Try changing your search or status filter."
        emptyIcon={FolderOpenOutlinedIcon}
        minWidth={1100}
      />
    </Box>
  )
}

export default Projects