import React, { useMemo, useState } from 'react'
import {
Box,
Chip,
FormControl,
InputLabel,
LinearProgress,
MenuItem,
Select,
Stack,
Typography,
} from '@mui/material'

import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined'

import StatCard from '../CommonUI/StatCard'
import { CommonDataTable, PageHeader } from '../../../UILibrary'

const seoProjects = [
{
id: 1,
project: 'ABC Technologies',
keywords: 42,
ranking: 68,
traffic: '12.4K',
progress: 82,
status: 'On Track',
},
{
id: 2,
project: 'NP Industries',
keywords: 35,
ranking: 54,
traffic: '8.6K',
progress: 68,
status: 'On Track',
},
{
id: 3,
project: 'RM Solutions',
keywords: 50,
ranking: 92,
traffic: '6.2K',
progress: 52,
status: 'Needs Attention',
},
{
id: 4,
project: 'Shah Enterprises',
keywords: 28,
ranking: 41,
traffic: '5.8K',
progress: 76,
status: 'On Track',
},
]

const getStatusStyles = (status) => {
if (status === 'On Track') {
return {
backgroundColor: '#eaf8f0',
color: '#25805a',
borderColor: '#ccebd9',
}
}

return {
backgroundColor: '#fff7e8',
color: '#a36d18',
borderColor: '#f0dfba',
}
}

const SEO = () => {
const [status, setStatus] = useState('All')
const [search, setSearch] = useState('')

const filteredProjects = useMemo(() => {
const searchText = search.trim().toLowerCase()

return seoProjects.filter((item) => {
  const matchesStatus =
    status === 'All' || item.status === status

  const matchesSearch =
    !searchText ||
    item.project.toLowerCase().includes(searchText) ||
    item.status.toLowerCase().includes(searchText)

  return matchesStatus && matchesSearch
})
}, [search, status])

const trackedKeywords = seoProjects.reduce(
(total, item) => total + item.keywords,
0,
)

const topTenKeywords = seoProjects.reduce(
(total, item) => total + item.ranking,
0,
)

const projectsOnTrack = seoProjects.filter(
(item) => item.status === 'On Track',
).length

const organicTraffic = '33K'

const filterContent = ( <FormControl fullWidth size="small"> <InputLabel>Status</InputLabel>
  <Select
    value={status}
    label="Status"
    onChange={(event) => setStatus(event.target.value)}
  >
    <MenuItem value="All">All Projects</MenuItem>
    <MenuItem value="On Track">On Track</MenuItem>
    <MenuItem value="Needs Attention">
      Needs Attention
    </MenuItem>
  </Select>
</FormControl>

)

const columns = [
{
id: 'project',
label: 'Project',
width: 230,
render: (item) => ( <Stack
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
<LanguageOutlinedIcon sx={{ fontSize: 19 }} /> </Box>
      <Box>
        <Typography
          sx={{
            fontSize: 11.5,
            fontWeight: 800,
            color: '#25352f',
          }}
        >
          {item.project}
        </Typography>

        <Typography
          sx={{
            fontSize: 9.5,
            color: '#8a9992',
            mt: 0.25,
          }}
        >
          SEO project
        </Typography>
      </Box>
    </Stack>
  ),
},

{
  id: 'keywords',
  label: 'Keywords',
  width: 120,
  render: (item) => (
    <Typography
      sx={{
        fontSize: 12,
        fontWeight: 700,
        color: '#53635c',
      }}
    >
      {item.keywords}
    </Typography>
  ),
},

{
  id: 'ranking',
  label: 'Top 10',
  width: 110,
  render: (item) => (
    <Stack
      direction="row"
      alignItems="center"
      spacing={0.7}
    >
      <TrendingUpOutlinedIcon
        sx={{
          fontSize: 17,
          color: '#2f7e5d',
        }}
      />

      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 800,
          color: '#25352f',
        }}
      >
        {item.ranking}
      </Typography>
    </Stack>
  ),
},

{
  id: 'traffic',
  label: 'Organic Traffic',
  width: 160,
  render: (item) => (
    <Typography
      sx={{
        fontSize: 12,
        fontWeight: 800,
        color: '#25352f',
      }}
    >
      {item.traffic}
    </Typography>
  ),
},

{
  id: 'progress',
  label: 'Progress',
  width: 220,
  render: (item) => (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1}
    >
      <LinearProgress
        variant="determinate"
        value={item.progress}
        sx={{
          flex: 1,
          height: 7,
          borderRadius: 5,
          backgroundColor: '#e8efeb',
          '& .MuiLinearProgress-bar': {
            backgroundColor: '#2f7e5d',
            borderRadius: 5,
          },
        }}
      />

      <Typography
        sx={{
          minWidth: 34,
          fontSize: 10.5,
          fontWeight: 700,
          color: '#53635c',
          textAlign: 'right',
        }}
      >
        {item.progress}%
      </Typography>
    </Stack>
  ),
},

{
  id: 'status',
  label: 'Status',
  width: 155,
  render: (item) => {
    const styles = getStatusStyles(item.status)

    return (
      <Chip
        label={item.status}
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
     icon={SearchOutlinedIcon}
     title="SEO"
     subtitle="Monitor search engine rankings, keywords and organic traffic"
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
      title="Tracked Keywords"
      value={trackedKeywords}
      subtitle="Keywords monitored"
      icon={SearchOutlinedIcon}
      iconColor="#2f7e5d"
      iconBackground="#edf5f1"
    />

    <StatCard
      title="Top 10 Keywords"
      value={topTenKeywords}
      subtitle="Keywords ranking in top 10"
      icon={TrendingUpOutlinedIcon}
      iconColor="#25805a"
      iconBackground="#eaf8f0"
    />

    <StatCard
      title="Organic Traffic"
      value={organicTraffic}
      subtitle="Total organic visitors"
      icon={VisibilityOutlinedIcon}
      iconColor="#3d6f9f"
      iconBackground="#edf5ff"
    />

    <StatCard
      title="Projects On Track"
      value={projectsOnTrack}
      subtitle="SEO projects progressing well"
      icon={CheckCircleOutlineIcon}
      iconColor="#a36d18"
      iconBackground="#fff7e8"
    />
  </Box>

  {/* SEO Projects Table */}
  <CommonDataTable
    title="SEO Project Overview"
    subtitle="Track rankings, organic traffic and SEO progress"
    icon={SearchOutlinedIcon}
    data={filteredProjects}
    columns={columns}
    searchValue={search}
    onSearchChange={setSearch}
    searchPlaceholder="Search SEO projects..."
    filterContent={filterContent}
    activeFilterCount={status === 'All' ? 0 : 1}
    countLabel={`${filteredProjects.length} of ${seoProjects.length} projects`}
    actions={() => []}
    emptyTitle="No SEO projects found"
    emptyMessage="Try changing your search or status filter."
    emptyIcon={SearchOutlinedIcon}
    minWidth={1050}
  />
</Box>

)
}

export default SEO
