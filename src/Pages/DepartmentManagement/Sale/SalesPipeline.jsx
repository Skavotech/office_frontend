import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'

import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import CurrencyRupeeOutlinedIcon from '@mui/icons-material/CurrencyRupeeOutlined'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'

import StatCard from '../CommonUI/StatCard'
import { PageHeader } from '../../../UILibrary'

const pipeline = [
  {
    title: 'New',
    color: '#1976d2',
    background: '#edf5ff',
    deals: [
      {
        id: 1,
        name: 'ABC Technologies',
        value: 120000,
        valueLabel: '₹1.20L',
        owner: 'Amit Verma',
      },
      {
        id: 2,
        name: 'Singh Digital',
        value: 95000,
        valueLabel: '₹95K',
        owner: 'Rahul Sharma',
      },
    ],
  },
  {
    title: 'Qualified',
    color: '#2e7d32',
    background: '#edf8f0',
    deals: [
      {
        id: 3,
        name: 'NP Industries',
        value: 160000,
        valueLabel: '₹1.60L',
        owner: 'Neha Patel',
      },
      {
        id: 4,
        name: 'Shah Enterprises',
        value: 85000,
        valueLabel: '₹85K',
        owner: 'Priya Shah',
      },
    ],
  },
  {
    title: 'Proposal',
    color: '#ed6c02',
    background: '#fff5e9',
    deals: [
      {
        id: 5,
        name: 'Global Tech',
        value: 210000,
        valueLabel: '₹2.10L',
        owner: 'Amit Verma',
      },
      {
        id: 6,
        name: 'Prime Solutions',
        value: 140000,
        valueLabel: '₹1.40L',
        owner: 'Rahul Sharma',
      },
    ],
  },
  {
    title: 'Negotiation',
    color: '#7b1fa2',
    background: '#f7effa',
    deals: [
      {
        id: 7,
        name: 'RM Solutions',
        value: 240000,
        valueLabel: '₹2.40L',
        owner: 'Rahul Mehta',
      },
    ],
  },
  {
    title: 'Won',
    color: '#2f7e5d',
    background: '#edf7f2',
    deals: [
      {
        id: 8,
        name: 'TechWorld',
        value: 180000,
        valueLabel: '₹1.80L',
        owner: 'Neha Patel',
      },
    ],
  },
]

const formatCurrency = (value) => {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)}L`
  }

  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(0)}K`
  }

  return `₹${value}`
}

const getStageValue = (stage) =>
  stage.deals.reduce((total, deal) => total + deal.value, 0)

const SalesPipeline = () => {
  const [pipelineData, setPipelineData] = useState(pipeline)

  const totalOpportunities = pipelineData.reduce(
    (total, stage) => total + stage.deals.length,
    0,
  )

  const totalPipelineValue = pipelineData.reduce(
    (total, stage) => total + getStageValue(stage),
    0,
  )

  const wonStage = pipelineData.find(
    (stage) => stage.title === 'Won',
  )

  const wonOpportunities = wonStage?.deals.length || 0

  const openOpportunities = totalOpportunities - wonOpportunities

  const openPipelineValue = pipelineData
    .filter((stage) => stage.title !== 'Won')
    .reduce(
      (total, stage) => total + getStageValue(stage),
      0,
    )

  const handleViewOpportunity = () => undefined

  const handleEditOpportunity = () => undefined

  const handleAddOpportunity = () => undefined

  return (
    <Box sx={{ p: 0, minHeight: '100vh' }}>
      {/* Header */}
      <PageHeader
        icon={TrendingUpOutlinedIcon}
        title="Sales Pipeline"
        subtitle="Track and manage opportunities across your sales process"
        rightContent={
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={handleAddOpportunity}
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
            Add Opportunity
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
          title="Total Pipeline"
          value={formatCurrency(totalPipelineValue)}
          icon={CurrencyRupeeOutlinedIcon}
        />

        <StatCard
          title="Opportunities"
          value={totalOpportunities}
          icon={BusinessCenterOutlinedIcon}
        />

        <StatCard
          title="Open Opportunities"
          value={openOpportunities}
          subtitle={formatCurrency(openPipelineValue)}
          icon={PendingActionsOutlinedIcon}
        />

        <StatCard
          title="Won Opportunities"
          value={wonOpportunities}
          icon={CheckCircleOutlineIcon}
        />
      </Box>

      {/* Pipeline Container */}
      <Card
        sx={{
          border: '1px solid #e3ebe6',
          boxShadow:
            '0 8px 24px rgba(27, 52, 39, 0.04)',
          borderRadius: 3,
          overflow: 'hidden',
          backgroundColor: '#fff',
        }}
      >
        {/* Pipeline Header */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: '1px solid #edf1ee',
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.2}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#edf5f1',
                  color: '#2f7e5d',
                  flexShrink: 0,
                }}
              >
                <TrendingUpOutlinedIcon
                  sx={{ fontSize: 20 }}
                />
              </Box>

              <Box>
                <Typography
                  sx={{
                    color: '#293b34',
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  Opportunity Pipeline
                </Typography>

                <Typography
                  sx={{
                    color: '#8a9891',
                    fontSize: 10.5,
                    mt: 0.2,
                  }}
                >
                  Move opportunities through each sales stage
                </Typography>
              </Box>
            </Stack>

            <Chip
              label={`${totalOpportunities} Opportunities`}
              size="small"
              sx={{
                height: 28,
                borderRadius: 1.5,
                backgroundColor: '#f3f7f5',
                color: '#53645d',
                fontSize: 10,
                fontWeight: 700,
              }}
            />
          </Stack>
        </Box>

        {/* Pipeline Stages */}
        <Box
          sx={{
            p: 2,
            overflowX: 'auto',
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(5, 280px)',
                lg: 'repeat(5, minmax(200px, 1fr))',
              },
              gap: 1.5,
              minWidth: {
                xs: 1420,
                lg: 'auto',
              },
              alignItems: 'start',
            }}
          >
            {pipelineData.map((stage) => {
              const stageValue = getStageValue(stage)

              return (
                <Box
                  key={stage.title}
                  sx={{
                    minWidth: 0,
                    backgroundColor: '#f8faf9',
                    border: '1px solid #e6ece8',
                    borderRadius: 2.5,
                    overflow: 'hidden',
                  }}
                >
                  {/* Stage Header */}
                  <Box
                    sx={{
                      px: 1.5,
                      py: 1.4,
                      backgroundColor: '#fff',
                      borderBottom: '1px solid #e8eee9',
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                      >
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: stage.color,
                            boxShadow: `0 0 0 4px ${stage.background}`,
                          }}
                        />

                        <Typography
                          sx={{
                            color: '#293b34',
                            fontSize: 12,
                            fontWeight: 800,
                          }}
                        >
                          {stage.title}
                        </Typography>
                      </Stack>

                      <Chip
                        label={stage.deals.length}
                        size="small"
                        sx={{
                          height: 23,
                          minWidth: 26,
                          backgroundColor: stage.background,
                          color: stage.color,
                          fontSize: 10,
                          fontWeight: 800,
                        }}
                      />
                    </Stack>

                    <Typography
                      sx={{
                        color: '#7d8c84',
                        fontSize: 10,
                        mt: 1,
                        fontWeight: 600,
                      }}
                    >
                      {formatCurrency(stageValue)} pipeline value
                    </Typography>
                  </Box>

                  {/* Deals */}
                  <Stack
                    spacing={1}
                    sx={{
                      p: 1.2,
                      minHeight: 230,
                    }}
                  >
                    {stage.deals.length > 0 ? (
                      stage.deals.map((deal) => (
                        <Card
                          key={deal.id}
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            border:
                              '1px solid #e2e9e4',
                            boxShadow:
                              '0 3px 10px rgba(27, 52, 39, 0.035)',
                            transition:
                              'all 0.2s ease',
                            cursor: 'pointer',
                            '&:hover': {
                              transform:
                                'translateY(-2px)',
                              boxShadow:
                                '0 7px 18px rgba(27, 52, 39, 0.08)',
                              borderColor:
                                '#cfdcd5',
                            },
                          }}
                        >
                          <Stack spacing={1.2}>
                            {/* Deal Name */}
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="flex-start"
                              spacing={1}
                            >
                              <Box sx={{ minWidth: 0 }}>
                                <Typography
                                  sx={{
                                    color: '#293b34',
                                    fontSize: 12,
                                    fontWeight: 800,
                                    lineHeight: 1.4,
                                  }}
                                >
                                  {deal.name}
                                </Typography>

                                <Typography
                                  sx={{
                                    color: '#98a49f',
                                    fontSize: 9.5,
                                    mt: 0.3,
                                  }}
                                >
                                  Opportunity #{deal.id}
                                </Typography>
                              </Box>

                              <Chip
                                label={stage.title}
                                size="small"
                                sx={{
                                  height: 21,
                                  flexShrink: 0,
                                  backgroundColor:
                                    stage.background,
                                  color: stage.color,
                                  fontSize: 8.5,
                                  fontWeight: 800,
                                }}
                              />
                            </Stack>

                            <Divider />

                            {/* Value */}
                            <Box>
                              <Typography
                                sx={{
                                  color: '#8a9791',
                                  fontSize: 9,
                                  fontWeight: 600,
                                }}
                              >
                                Deal Value
                              </Typography>

                              <Typography
                                sx={{
                                  color: '#2f7e5d',
                                  fontSize: 15,
                                  fontWeight: 800,
                                  mt: 0.2,
                                }}
                              >
                                {deal.valueLabel}
                              </Typography>
                            </Box>

                            {/* Owner */}
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="center"
                            >
                              <Box>
                                <Typography
                                  sx={{
                                    color: '#929e98',
                                    fontSize: 8.5,
                                  }}
                                >
                                  Owner
                                </Typography>

                                <Typography
                                  sx={{
                                    color: '#53645d',
                                    fontSize: 10,
                                    fontWeight: 700,
                                    mt: 0.2,
                                  }}
                                >
                                  {deal.owner}
                                </Typography>
                              </Box>

                              {/* Actions */}
                              <Stack
                                direction="row"
                                spacing={0.3}
                              >
                                <Tooltip title="View opportunity">
                                  <IconButton
                                    size="small"
                                    onClick={() =>
                                      handleViewOpportunity(
                                        deal,
                                      )
                                    }
                                    sx={{
                                      width: 28,
                                      height: 28,
                                      color: '#718079',
                                      '&:hover': {
                                        backgroundColor:
                                          '#edf5f1',
                                        color:
                                          '#2f7e5d',
                                      },
                                    }}
                                  >
                                    <VisibilityOutlinedIcon
                                      sx={{
                                        fontSize: 16,
                                      }}
                                    />
                                  </IconButton>
                                </Tooltip>

                                <Tooltip title="Edit opportunity">
                                  <IconButton
                                    size="small"
                                    onClick={() =>
                                      handleEditOpportunity(
                                        deal,
                                      )
                                    }
                                    sx={{
                                      width: 28,
                                      height: 28,
                                      color: '#718079',
                                      '&:hover': {
                                        backgroundColor:
                                          '#edf5f1',
                                        color:
                                          '#2f7e5d',
                                      },
                                    }}
                                  >
                                    <EditOutlinedIcon
                                      sx={{
                                        fontSize: 16,
                                      }}
                                    />
                                  </IconButton>
                                </Tooltip>
                              </Stack>
                            </Stack>
                          </Stack>
                        </Card>
                      ))
                    ) : (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minHeight: 150,
                          border:
                            '1px dashed #dce5df',
                          borderRadius: 2,
                        }}
                      >
                        <Typography
                          sx={{
                            color: '#9aa6a0',
                            fontSize: 10,
                          }}
                        >
                          No opportunities
                        </Typography>
                      </Box>
                    )}
                  </Stack>
                </Box>
              )
            })}
          </Box>
        </Box>
      </Card>
    </Box>
  )
}

export default SalesPipeline