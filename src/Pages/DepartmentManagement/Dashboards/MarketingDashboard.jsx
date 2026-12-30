
import {
  Box,
  Chip ,
  Typography,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Grid,
  Accordion, AccordionDetails, AccordionSummary,
} from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import { campaigns, StatusChip} from './dashboardShared';
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import SearchIcon from "@mui/icons-material/Search";
import WebIcon from "@mui/icons-material/Web";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LinkIcon from "@mui/icons-material/Link";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutlined";
import InstagramIcon from "@mui/icons-material/Instagram"; 
import FacebookIcon from "@mui/icons-material/Facebook"; 
import LinkedInIcon from "@mui/icons-material/LinkedIn"; 
import YouTubeIcon from "@mui/icons-material/YouTube";
import VideoLibraryOutlinedIcon from "@mui/icons-material/VideoLibraryOutlined";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import WebAssetOutlinedIcon from "@mui/icons-material/WebAssetOutlined";
import ArticleIcon from "@mui/icons-material/ArticleOutlined";
import CampaignIcon from "@mui/icons-material/CampaignOutlined";
 function SectionAccordion({ title, subtitle, children }) {
  return (
    <Accordion
      defaultExpanded
      disableGutters
      sx={{
        overflow: "hidden",
        borderRadius: 3,
        border: "1px solid #dcebe3",
        backgroundColor: "#f8fbf9",
        boxShadow: "0 8px 24px rgba(27, 52, 39, .05)",
        "&:before": {
          display: "none",
        },
        "&.Mui-expanded": {
          margin: 0,
        },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreRoundedIcon />}
        sx={{
          minHeight: 62,
          px: { xs: 2, sm: 2.5 },
          background:
            "linear-gradient(135deg, #f2faf6 0%, #ffffff 78%)",

          "&.Mui-expanded": {
            minHeight: 62,
          },

          "& .MuiAccordionSummary-content": {
            my: 1.2,
          },

          "& .MuiAccordionSummary-content.Mui-expanded": {
            my: 1.2,
          },
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#293a35",
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              mt: 0.2,
              color: "#899791",
              fontSize: 10.5,
            }}
          >
            {subtitle}
          </Typography>
        </Box>
      </AccordionSummary>

      <AccordionDetails
        sx={{
          p: { xs: 1.5, sm: 2 },
          backgroundColor: "#fff",
        }}
      >
        {children}
      </AccordionDetails>
    </Accordion>
  );
}


export default function MarketingDashboard() {
  return (
    <Box>
<Stack spacing={2} sx={{ mt: 2 }}>
  {/* Campaign Performance */}
  <SectionAccordion
    title="Campaign Performance"
    subtitle="Current marketing campaigns"
  >
<TableContainer
  sx={{
    border: "1px solid #e3ebe6",
    borderRadius: 2.5,
    overflow: "hidden",
    backgroundColor: "#fff",
  }}
>
  <Table
    sx={{
      minWidth: 720,
      "& .MuiTableCell-root": {
        borderColor: "#edf2ef",
      },
    }}
  >
    <TableHead>
      <TableRow
        sx={{
          background:
            "linear-gradient(135deg, #f2faf6 0%, #f8fbf9 100%)",
        }}
      >
        <TableCell
          sx={{
            py: 1.5,
            px: 2,
            color: "#66776f",
            fontSize: 10.5,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: ".04em",
          }}
        >
          Campaign
        </TableCell>

        <TableCell
          sx={{
            py: 1.5,
            px: 2,
            color: "#66776f",
            fontSize: 10.5,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: ".04em",
          }}
        >
          Platform
        </TableCell>

        <TableCell
          sx={{
            py: 1.5,
            px: 2,
            color: "#66776f",
            fontSize: 10.5,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: ".04em",
          }}
        >
          Status
        </TableCell>

        <TableCell
          sx={{
            py: 1.5,
            px: 2,
            color: "#66776f",
            fontSize: 10.5,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: ".04em",
          }}
        >
          Leads
        </TableCell>

        <TableCell
          sx={{
            py: 1.5,
            px: 2,
            color: "#66776f",
            fontSize: 10.5,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: ".04em",
            minWidth: 190,
          }}
        >
          Performance
        </TableCell>
      </TableRow>
    </TableHead>

    <TableBody>
      {campaigns.map((campaign) => (
        <TableRow
          key={campaign.name}
          hover
          sx={{
            transition: "all .2s ease",
            "&:hover": {
              backgroundColor: "#f8fcfa",
            },
            "&:last-child td": {
              borderBottom: 0,
            },
          }}
        >
          {/* Campaign */}
          <TableCell sx={{ py: 1.7, px: 2 }}>
            <Typography
              sx={{
                color: "#293a35",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {campaign.name}
            </Typography>
          </TableCell>

          {/* Platform */}
          <TableCell sx={{ py: 1.7, px: 2 }}>
            <Chip
              label={campaign.platform}
              size="small"
              sx={{
                height: 26,
                borderRadius: 1.5,
                backgroundColor: "#f1f7f4",
                color: "#4f685d",
                border: "1px solid #dcebe3",
                fontSize: 10.5,
                fontWeight: 700,
                "& .MuiChip-label": {
                  px: 1.2,
                },
              }}
            />
          </TableCell>

          {/* Status */}
          <TableCell sx={{ py: 1.7, px: 2 }}>
            <StatusChip status={campaign.status} />
          </TableCell>

          {/* Leads */}
          <TableCell sx={{ py: 1.7, px: 2 }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 42,
                height: 28,
                px: 1,
                borderRadius: 1.5,
                backgroundColor: "#edf7f2",
                color: "#2f7e5d",
                fontSize: 11.5,
                fontWeight: 800,
              }}
            >
              {campaign.leads}
            </Box>
          </TableCell>

          {/* Performance */}
          <TableCell sx={{ py: 1.7, px: 2 }}>
            <Stack spacing={0.7}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography
                  sx={{
                    fontSize: 10.5,
                    color: "#899791",
                    fontWeight: 600,
                  }}
                >
                  Performance
                </Typography>

                <Typography
                  sx={{
                    fontSize: 11.5,
                    color: "#2f7e5d",
                    fontWeight: 800,
                  }}
                >
                  {campaign.performance}%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={campaign.performance}
                sx={{
                  height: 7,
                  borderRadius: 10,
                  backgroundColor: "#e8f0ec",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 10,
                    background:
                      "linear-gradient(90deg, #5b9f7f 0%, #2f7e5d 100%)",
                  },
                }}
              />
            </Stack>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>


  </SectionAccordion>

  {/* Marketing Overview */}
  <SectionAccordion
    title="Marketing Overview"
    subtitle="Overall marketing performance metrics"
  >
<Stack spacing={1.2}>
  {[
    {
      label: "Marketing Spend",
      value: "₹2.4L",
      icon: <AttachMoneyIcon />,
      iconBg: "#edf7f2",
      iconColor: "#2f7e5d",
    },
    {
      label: "Leads Generated",
      value: "126",
      icon: <PersonAddIcon />,
      iconBg: "#eff6ff",
      iconColor: "#2563eb",
    },
    {
      label: "Cost Per Lead",
      value: "₹1,904",
      icon: <TrendingUpIcon />,
      iconBg: "#fff7ed",
      iconColor: "#ea580c",
    },
    {
      label: "Campaign ROI",
      value: "3.8x",
      icon: <RocketLaunchIcon />,
      iconBg: "#f5f3ff",
      iconColor: "#7c3aed",
    },
    {
      label: "Organic Traffic",
      value: "+28%",
      icon: <TrendingUpIcon />,
      iconBg: "#ecfdf5",
      iconColor: "#059669",
    },
    {
      label: "Engagement Rate",
      value: "7.8%",
      icon: <PeopleIcon />,
      iconBg: "#fdf4ff",
      iconColor: "#a21caf",
    },
  ].map((item) => (
    <Box
      key={item.label}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        p: 1.5,
        borderRadius: 2.5,
        border: "1px solid #e3ebe6",
        background:
          "linear-gradient(135deg, #ffffff 0%, #f8fbf9 100%)",
        transition: "all .2s ease",

        "&:hover": {
          borderColor: "#cfe1d7",
          transform: "translateY(-1px)",
          boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.4}
        sx={{ minWidth: 0 }}
      >
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: item.iconBg,
            color: item.iconColor,

            "& svg": {
              fontSize: 20,
            },
          }}
        >
          {item.icon}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              color: "#7b8c85",
              fontSize: 10.5,
              fontWeight: 600,
              mb: 0.25,
            }}
          >
            {item.label}
          </Typography>

          <Typography
            sx={{
              color: "#293a35",
              fontSize: 14,
              fontWeight: 800,
              lineHeight: 1.2,
            }}
          >
            {item.value}
          </Typography>
        </Box>
      </Stack>

      <Box
        sx={{
          width: 6,
          height: 30,
          borderRadius: 10,
          flexShrink: 0,
          backgroundColor: item.iconColor,
          opacity: 0.8,
        }}
      />
    </Box>
  ))}
</Stack>
  </SectionAccordion>

  {/* SEO Activities */}
  <SectionAccordion
    title="SEO Activities"
    subtitle="Search engine optimization activities"
  >
<Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
    },
    gap: 1.2,
  }}
>
  {[
    {
      label: "Keyword Research",
      value: "8",
      icon: <SearchIcon />,
      iconBg: "#eff6ff",
      iconColor: "#2563eb",
    },
    {
      label: "On-Page SEO",
      value: "7",
      icon: <WebIcon />,
      iconBg: "#edf7f2",
      iconColor: "#2f7e5d",
    },
    {
      label: "Technical SEO",
      value: "5",
      icon: <SettingsOutlinedIcon />,
      iconBg: "#f5f3ff",
      iconColor: "#7c3aed",
    },
    {
      label: "Backlinks",
      value: "6",
      icon: <LinkIcon />,
      iconBg: "#fff7ed",
      iconColor: "#ea580c",
    },
    {
      label: "Website Audit",
      value: "3",
      icon: <FactCheckOutlinedIcon />,
      iconBg: "#ecfdf5",
      iconColor: "#059669",
    },
    {
      label: "Competitor Analysis",
      value: "3",
      icon: <PeopleOutlineIcon />,
      iconBg: "#fdf4ff",
      iconColor: "#a21caf",
    },
  ].map((item) => (
    <Box
      key={item.label}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.5,
        p: 1.4,
        borderRadius: 2.5,
        border: "1px solid #e3ebe6",
        background:
          "linear-gradient(135deg, #ffffff 0%, #f8fbf9 100%)",
        transition: "all .2s ease",
        "&:hover": {
          borderColor: "#cfe1d7",
          transform: "translateY(-1px)",
          boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.2}
        sx={{ minWidth: 0 }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: item.iconBg,
            color: item.iconColor,
            "& svg": {
              fontSize: 19,
            },
          }}
        >
          {item.icon}
        </Box>

        <Typography
          sx={{
            color: "#53655e",
            fontSize: 11,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {item.label}
        </Typography>
      </Stack>

      <Box
        sx={{
          minWidth: 34,
          height: 30,
          px: 1,
          borderRadius: 1.8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: item.iconBg,
          color: item.iconColor,
          fontSize: 14,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        {item.value}
      </Box>
    </Box>
  ))}
</Box>
  </SectionAccordion>

  {/* Social Media Activities */}
  <SectionAccordion
    title="Social Media Activities"
    subtitle="Social media content and engagement activities"
  >
<Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
    },
    gap: 1.2,
  }}
>
  {[
    {
      label: "Instagram",
      value: "18",
      icon: <InstagramIcon />,
      iconBg: "#fdf2f8",
      iconColor: "#db2777",
    },
    {
      label: "Facebook",
      value: "11",
      icon: <FacebookIcon />,
      iconBg: "#eff6ff",
      iconColor: "#2563eb",
    },
    {
      label: "LinkedIn",
      value: "9",
      icon: <LinkedInIcon />,
      iconBg: "#eef6ff",
      iconColor: "#0a66c2",
    },
    {
      label: "YouTube",
      value: "5",
      icon: <YouTubeIcon />,
      iconBg: "#fef2f2",
      iconColor: "#dc2626",
    },
    {
      label: "Stories / Reels",
      value: "14",
      icon: <VideoLibraryOutlinedIcon />,
      iconBg: "#f5f3ff",
      iconColor: "#7c3aed",
    },
    {
      label: "Pending Posts",
      value: "4",
      icon: <PendingActionsIcon />,
      iconBg: "#fff7ed",
      iconColor: "#ea580c",
    },
  ].map((item) => (
    <Box
      key={item.label}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.5,
        p: 1.4,
        borderRadius: 2.5,
        border: "1px solid #e3ebe6",
        background:
          "linear-gradient(135deg, #ffffff 0%, #f8fbf9 100%)",
        transition: "all .2s ease",
        "&:hover": {
          borderColor: "#cfe1d7",
          transform: "translateY(-1px)",
          boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.2}
        sx={{ minWidth: 0 }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: item.iconBg,
            color: item.iconColor,
            "& svg": {
              fontSize: 19,
            },
          }}
        >
          {item.icon}
        </Box>

        <Typography
          sx={{
            color: "#53655e",
            fontSize: 11,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {item.label}
        </Typography>
      </Stack>

      <Box
        sx={{
          minWidth: 34,
          height: 30,
          px: 1,
          borderRadius: 1.8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: item.iconBg,
          color: item.iconColor,
          fontSize: 14,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        {item.value}
      </Box>
    </Box>
  ))}
</Box>

  </SectionAccordion>

  {/* Content Activities */}
  <SectionAccordion
    title="Content Activities"
    subtitle="Content creation and publishing activities"
  >
<Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
    },
    gap: 1.2,
  }}
>
  {[
    {
      label: "Blog",
      value: "8",
      icon: <ArticleIcon />,
      iconBg: "#eff6ff",
      iconColor: "#2563eb",
    },
    {
      label: "Website Content",
      value: "5",
      icon: <WebIcon />,
      iconBg: "#edf7f2",
      iconColor: "#2f7e5d",
    },
    {
      label: "Social Posts",
      value: "7",
      icon: <CampaignIcon />,
      iconBg: "#fdf2f8",
      iconColor: "#db2777",
    },
    {
      label: "Graphics",
      value: "4",
      icon: <ImageOutlinedIcon />,
      iconBg: "#f5f3ff",
      iconColor: "#7c3aed",
    },
    {
      label: "Landing Pages",
      value: "2",
      icon: <WebAssetOutlinedIcon />,
      iconBg: "#ecfdf5",
      iconColor: "#059669",
    },
    {
      label: "Pending Approval",
      value: "3",
      icon: <PendingActionsIcon />,
      iconBg: "#fff7ed",
      iconColor: "#ea580c",
    },
  ].map((item) => (
    <Box
      key={item.label}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.5,
        p: 1.4,
        borderRadius: 2.5,
        border: "1px solid #e3ebe6",
        background:
          "linear-gradient(135deg, #ffffff 0%, #f8fbf9 100%)",
        transition: "all .2s ease",
        "&:hover": {
          borderColor: "#cfe1d7",
          transform: "translateY(-1px)",
          boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.2}
        sx={{ minWidth: 0 }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: item.iconBg,
            color: item.iconColor,
            "& svg": {
              fontSize: 19,
            },
          }}
        >
          {item.icon}
        </Box>

        <Typography
          sx={{
            color: "#53655e",
            fontSize: 11,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {item.label}
        </Typography>
      </Stack>

      <Box
        sx={{
          minWidth: 34,
          height: 30,
          px: 1,
          borderRadius: 1.8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: item.iconBg,
          color: item.iconColor,
          fontSize: 14,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        {item.value}
      </Box>
    </Box>
  ))}
</Box>
  </SectionAccordion>
</Stack>
    </Box>
  );
}
