import React, { useMemo, useState } from 'react'
import {
Box,
Chip,
FormControl,
InputLabel,
MenuItem,
Select,
Stack,
Typography,
Card
} from '@mui/material'

import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import CommitOutlinedIcon from '@mui/icons-material/CommitOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const repositories = [
{
name: 'positiivplus-frontend',
project: 'POSITIIVPLUS',
branch: 'feature/employee-module',
commits: 124,
lastCommit: '15 mins ago',
status: 'Active',
},
{
name: 'positiivplus-backend',
project: 'POSITIIVPLUS',
branch: 'development',
commits: 98,
lastCommit: '1 hour ago',
status: 'Active',
},
{
name: 'crm-application',
project: 'CRM Application',
branch: 'feature/leads',
commits: 76,
lastCommit: '3 hours ago',
status: 'Active',
},
{
name: 'hr-management',
project: 'HR Management',
branch: 'main',
commits: 54,
lastCommit: 'Yesterday',
status: 'Archived',
},
]

const commits = [
['Implement employee permissions', 'Rahul Sharma', '10 mins ago'],
['Fix attendance API', 'Amit Patil', '35 mins ago'],
['Update leave validation', 'Rahul Sharma', '1 hour ago'],
['Improve dashboard performance', 'Sneha Joshi', '2 hours ago'],
]

const getStatusStyles = (status) => {
if (status === 'Active') {
return {
backgroundColor: '#eaf8f0',
color: '#25805a',
borderColor: '#ccebd9',
}
}

return {
backgroundColor: '#f1f4f3',
color: '#718079',
borderColor: '#dfe6e2',
}
}

export default function GitCode() {
const [search, setSearch] = useState('')
const [filter, setFilter] = useState('All')

const filteredRepositories = useMemo(() => {
const searchText = search.trim().toLowerCase()
return repositories.filter((repo) => {
  const matchesStatus =
    filter === 'All' || repo.status === filter

  const matchesSearch =
    !searchText ||
    repo.name.toLowerCase().includes(searchText) ||
    repo.project.toLowerCase().includes(searchText) ||
    repo.branch.toLowerCase().includes(searchText) ||
    repo.status.toLowerCase().includes(searchText)

  return matchesStatus && matchesSearch
})


}, [search, filter])

const totalRepositories = repositories.length

const activeBranches = repositories.filter(
(repo) => repo.status === 'Active',
).length

const totalCommits = repositories.reduce(
(total, repo) => total + repo.commits,
0,
)

const myCommits = 46

const handleViewRepository = () => undefined

const filterContent = ( <FormControl fullWidth size="small"> <InputLabel>Status</InputLabel>
  <Select
    value={filter}
    label="Status"
    onChange={(event) => setFilter(event.target.value)}
  >
    <MenuItem value="All">All Repositories</MenuItem>
    <MenuItem value="Active">Active</MenuItem>
    <MenuItem value="Archived">Archived</MenuItem>
  </Select>
</FormControl>

)

const columns = [
{
id: 'name',
label: 'Repository',
width: 260,
render: (repo) => ( <Stack
       direction="row"
       alignItems="center"
       spacing={1.2}
     >
<Box
sx={{
width: 34,
height: 34,
borderRadius: 1.8,
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
backgroundColor: '#edf5f1',
color: '#2f7e5d',
flexShrink: 0,
}}
>
<CodeOutlinedIcon sx={{ fontSize: 19 }} /> </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11.5,
            fontWeight: 800,
            color: '#25352f',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {repo.name}
        </Typography>

        <Typography
          sx={{
            fontSize: 9.5,
            color: '#8a9992',
            mt: 0.2,
          }}
        >
          Git repository
        </Typography>
      </Box>
    </Stack>
  ),
},

{
  id: 'project',
  label: 'Project',
  width: 170,
  render: (repo) => (
    <Typography
      sx={{
        fontSize: 11.5,
        fontWeight: 600,
        color: '#53635c',
      }}
    >
      {repo.project}
    </Typography>
  ),
},

{
  id: 'branch',
  label: 'Current Branch',
  width: 220,
  render: (repo) => (
    <Chip
      label={repo.branch}
      size="small"
      sx={{
        height: 26,
        maxWidth: 205,
        borderRadius: 1.5,
        backgroundColor: '#f4f7f5',
        color: '#53635c',
        border: '1px solid #dfe7e2',
        fontSize: 10,
        fontWeight: 600,
        '& .MuiChip-label': {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        },
      }}
    />
  ),
},

{
  id: 'commits',
  label: 'Commits',
  width: 110,
  render: (repo) => (
    <Stack
      direction="row"
      alignItems="center"
      spacing={0.7}
    >
      <CommitOutlinedIcon
        sx={{
          fontSize: 17,
          color: '#2f7e5d',
        }}
      />

      <Typography
        sx={{
          fontSize: 11.5,
          fontWeight: 700,
          color: '#25352f',
        }}
      >
        {repo.commits}
      </Typography>
    </Stack>
  ),
},

{
  id: 'lastCommit',
  label: 'Last Commit',
  width: 145,
  render: (repo) => (
    <Typography
      sx={{
        fontSize: 10.5,
        color: '#718079',
      }}
    >
      {repo.lastCommit}
    </Typography>
  ),
},

{
  id: 'status',
  label: 'Status',
  width: 120,
  render: (repo) => {
    const styles = getStatusStyles(repo.status)

    return (
      <Chip
        label={repo.status}
        size="small"
        sx={{
          height: 25,
          px: 0.3,
          borderRadius: 1.5,
          fontSize: 10,
          fontWeight: 700,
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
<Box sx={{ p: 0, minHeight: '100vh' }}> <PageHeader
     icon={CodeOutlinedIcon}
     title="Git / Code"
     subtitle="Manage repositories, branches and recent code activity"
   />

  {/* Summary Cards */}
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
      title="Repositories"
      value={totalRepositories}
      subtitle="Accessible repositories"
      icon={GitHubIcon}
      iconColor="#2f7e5d"
      iconBackground="#edf5f1"
    />

    <StatCard
      title="Active Branches"
      value={activeBranches}
      subtitle="Currently active repositories"
      icon={AccountTreeOutlinedIcon}
      iconColor="#3d6f9f"
      iconBackground="#edf5ff"
    />

    <StatCard
      title="Total Commits"
      value={totalCommits}
      subtitle="Across repositories"
      icon={CommitOutlinedIcon}
      iconColor="#a36d18"
      iconBackground="#fff7e8"
    />

    <StatCard
      title="My Commits"
      value={myCommits}
      subtitle="Your recent contribution"
      icon={CodeOutlinedIcon}
      iconColor="#25805a"
      iconBackground="#eaf8f0"
    />
  </Box>

  {/* Repository Table */}
  <CommonDataTable
    title="Repositories"
    subtitle="View repositories, branches and code activity"
    icon={GitHubIcon}
    data={filteredRepositories}
    columns={columns}
    searchValue={search}
    onSearchChange={setSearch}
    searchPlaceholder="Search repositories..."
    filterContent={filterContent}
    activeFilterCount={filter === 'All' ? 0 : 1}
    countLabel={`${filteredRepositories.length} of ${repositories.length} repositories`}
    actions={(repo) => [
      {
        label: 'View repository',
        icon: VisibilityOutlinedIcon,
        onClick: () => handleViewRepository(repo),
      },
    ]}
    emptyTitle="No repositories found"
    emptyMessage="Try changing your search or status filter."
    emptyIcon={GitHubIcon}
    minWidth={1100}
  />

  {/* Recent Commits */}
  <Card
    sx={{
      mt: 3,
      border: '1px solid #e3ebe6',
      boxShadow: '0 10px 24px rgba(27, 52, 39, 0.05)',
      borderRadius: 3,
      background:
        'linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)',
    }}
  >
    <Box sx={{ p: 2 }}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.2}
        mb={2}
      >
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 1.8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#edf5f1',
            color: '#2f7e5d',
          }}
        >
          <CommitOutlinedIcon sx={{ fontSize: 19 }} />
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 800,
              color: '#25352f',
            }}
          >
            Recent Commits
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: '#8a9992',
              mt: 0.2,
            }}
          >
            Latest code changes across your development repositories
          </Typography>
        </Box>
      </Stack>

      <Stack spacing={1}>
        {commits.map(([message, author, time]) => (
          <Box
            key={message}
            sx={{
              p: 1.5,
              border: '1px solid #e8efeb',
              borderRadius: 2,
              backgroundColor: '#ffffff',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: '#d5e4dc',
                backgroundColor: '#fbfdfc',
              },
            }}
          >
            <Stack
              direction={{
                xs: 'column',
                sm: 'row',
              }}
              justifyContent="space-between"
              alignItems={{
                xs: 'flex-start',
                sm: 'center',
              }}
              spacing={1}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.2}
              >
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#edf5f1',
                    color: '#2f7e5d',
                    flexShrink: 0,
                  }}
                >
                  <CommitOutlinedIcon sx={{ fontSize: 16 }} />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: '#25352f',
                    }}
                  >
                    {message}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 9.5,
                      color: '#8a9992',
                      mt: 0.25,
                    }}
                  >
                    {author}
                  </Typography>
                </Box>
              </Stack>

              <Typography
                sx={{
                  fontSize: 10,
                  color: '#8a9992',
                  whiteSpace: 'nowrap',
                }}
              >
                {time}
              </Typography>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  </Card>
</Box>
)
}
