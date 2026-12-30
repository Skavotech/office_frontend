/* eslint-disable no-unused-vars, react-refresh/only-export-components */
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Avatar,
  AvatarGroup,
  LinearProgress,
  Stack,
  Tooltip,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CampaignIcon from "@mui/icons-material/Campaign";
import CodeIcon from "@mui/icons-material/Code";
import BugReportIcon from "@mui/icons-material/BugReport";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const employees = [
  {
    id: 1,
    name: "Rahul Sharma12",
    department: "Development",
    designation: "Senior Developer",
    avatar: "RS",
  },
  {
    id: 2,
    name: "Neha Verma",
    department: "Development",
    designation: "Frontend Developer",
    avatar: "NV",
  },
  {
    id: 3,
    name: "Sneha Joshi",
    department: "QA",
    designation: "QA Tester",
    avatar: "SJ",
  },
  {
    id: 4,
    name: "Priya Singh",
    department: "Digital Marketing",
    designation: "Marketing Executive",
    avatar: "PS",
  },
  {
    id: 5,
    name: "Amit Patil",
    department: "Sales",
    designation: "Sales Executive",
    avatar: "AP",
  },
  {
    id: 6,
    name: "Rohit Mehta",
    department: "Sales",
    designation: "Sales Manager",
    avatar: "RM",
  },
  {
    id: 7,
    name: "Pooja Shah",
    department: "HR",
    designation: "HR Executive",
    avatar: "PS",
  },
  {
    id: 8,
    name: "Anjali Mishra",
    department: "Digital Marketing",
    designation: "SEO Executive",
    avatar: "AM",
  },
];

const departments = [
  {
    id: "sales",
    name: "Sales",
    description: "Lead, opportunity, proposal and revenue management",
    employees: 12,
    icon: <TrendingUpIcon />,
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    description: "Campaign, SEO, social media and advertising",
    employees: 8,
    icon: <CampaignIcon />,
  },
  {
    id: "development",
    name: "Development",
    description: "Projects, sprints, development and code reviews",
    employees: 12,
    icon: <CodeIcon />,
  },
  {
    id: "qa",
    name: "QA",
    description: "Testing, bugs, regression and release management",
    employees: 5,
    icon: <BugReportIcon />,
  },
  {
    id: "hr",
    name: "HR",
    description: "Employees, attendance, leave, hiring and onboarding",
    employees: 5,
    icon: <PeopleIcon />,
  },
];

const salesFunnel = [
  { name: "New Leads", value: 248 },
  { name: "Contact", value: 186 },
  { name: "Interested", value: 124 },
  { name: "Proposal", value: 76 },
  { name: "Negotiation", value: 42 },
  { name: "Won", value: 18 },
];

const salesTracker = [
  {
    name: "Amit Patil",
    leads: 62,
    followups: 18,
    opportunities: 12,
    won: 5,
    revenue: "â‚¹3.2L",
  },
  {
    name: "Rohit Mehta",
    leads: 54,
    followups: 12,
    opportunities: 10,
    won: 4,
    revenue: "â‚¹2.8L",
  },
  {
    name: "Priya Shah",
    leads: 71,
    followups: 16,
    opportunities: 15,
    won: 6,
    revenue: "â‚¹4.1L",
  },
  {
    name: "Neha Kapoor",
    leads: 61,
    followups: 11,
    opportunities: 9,
    won: 3,
    revenue: "â‚¹2.3L",
  },
];

const campaigns = [
  {
    name: "Google Search Campaign",
    platform: "Google Ads",
    status: "Active",
    leads: 42,
    performance: 88,
  },
  {
    name: "Festival Campaign",
    platform: "Instagram",
    status: "Active",
    leads: 28,
    performance: 76,
  },
  {
    name: "SEO Growth Campaign",
    platform: "Website",
    status: "Active",
    leads: 31,
    performance: 92,
  },
  {
    name: "B2B Lead Campaign",
    platform: "LinkedIn",
    status: "Pending Approval",
    leads: 25,
    performance: 69,
  },
];

const developmentProjects = [
  {
    project: "E-commerce Website",
    progress: 68,
    tasks: 42,
    completed: 29,
    status: "Active",
  },
  {
    project: "CRM System",
    progress: 51,
    tasks: 36,
    completed: 18,
    status: "Active",
  },
  {
    project: "Mobile Application",
    progress: 84,
    tasks: 28,
    completed: 24,
    status: "Active",
  },
  {
    project: "Internal HR System",
    progress: 92,
    tasks: 18,
    completed: 17,
    status: "Active",
  },
];

const codeReviews = [
  {
    developer: "Rahul Sharma",
    pending: 4,
    approved: 10,
    changes: 3,
  },
  {
    developer: "Neha Verma",
    pending: 2,
    approved: 15,
    changes: 1,
  },
  {
    developer: "Rohit Mehta",
    pending: 3,
    approved: 9,
    changes: 2,
  },
];

const delayedTasks = [
  {
    task: "Payment API",
    developer: "Amit Patil",
    dueDate: "10 Sep 2026",
    delay: "3 days",
  },
  {
    task: "Checkout UI",
    developer: "Neha Verma",
    dueDate: "11 Sep 2026",
    delay: "2 days",
  },
  {
    task: "CRM Integration",
    developer: "Rohit Mehta",
    dueDate: "09 Sep 2026",
    delay: "4 days",
  },
];

const qaStats = {
  testCases: 486,
  executed: 342,
  passed: 286,
  failed: 38,
  blocked: 18,
  openBugs: 27,
  criticalBugs: 4,
};

const qaBugs = [
  {
    id: 1,
    title: "Login validation issue",
    severity: "Critical",
    assigned: "Rahul Sharma",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Checkout payment failure",
    severity: "High",
    assigned: "Neha Verma",
    status: "QA Testing",
  },
  {
    id: 3,
    title: "Mobile responsive issue",
    severity: "Medium",
    assigned: "Rahul Sharma",
    status: "Open",
  },
  {
    id: 4,
    title: "Incorrect profile message",
    severity: "Low",
    assigned: "Neha Verma",
    status: "Fixed",
  },
];

const hrRecruitment = [
  {
    role: "Senior Developer",
    applications: 24,
    shortlisted: 8,
    interviews: 3,
    selected: 1,
  },
  {
    role: "Sales Executive",
    applications: 31,
    shortlisted: 12,
    interviews: 4,
    selected: 2,
  },
  {
    role: "Digital Marketing Executive",
    applications: 18,
    shortlisted: 6,
    interviews: 2,
    selected: 1,
  },
];
const cardSx = {
  borderRadius: 2,
  border: "1px solid",
  borderColor: "divider",
  boxShadow: "none",
};

function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconBg = "#edf7f1",
  iconColor = "#2f7e5d",
}) {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid #e3ebe6",
        background: "linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)",
        boxShadow: "0 8px 22px rgba(27, 52, 39, 0.05)",
        transition: "all 0.2s ease",
        "&:hover": {
          transform: "translateY(-3px)",
          borderColor: "#cdebd9",
          boxShadow: "0 14px 30px rgba(27, 52, 39, 0.1)",
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1}>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: 10, fontWeight: 800, color: "#819088", textTransform: "uppercase", letterSpacing: ".05em" }}>
              {title}
            </Typography>
            <Typography sx={{ mt: 0.7, fontSize: 26, lineHeight: 1.1, fontWeight: 800, color: "#293a35" }}>
              {value}
            </Typography>
            <Typography sx={{ mt: 0.6, fontSize: 10.5, color: "#899791" }}>
              {subtitle}
            </Typography>
          </Box>
          <Box sx={{ width: 42, height: 42, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: 2, backgroundColor: iconBg, color: iconColor }}>
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}



function SectionHeader({ title, subtitle, action }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", sm: "center" }}
      spacing={1}
      sx={{ mb: 2 }}
    >
      <Box>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>

        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>

      {action}
    </Stack>
  );
}

function StatusChip({ status }) {
  const colors = {
    Active: "success",
    Completed: "success",
    Won: "success",
    "In Progress": "warning",
    "QA Testing": "warning",
    "Pending Approval": "warning",
    Open: "info",
    Fixed: "success",
    Critical: "error",
    High: "error",
    Medium: "warning",
    Low: "default",
    "On Hold": "default",
    Ready: "success",
    "Not Ready": "error",
  };

  return (
    <Chip
      label={status}
      size="small"
      color={colors[status] || "default"}
      variant="outlined"
    />
  );
}

function EmployeeAvatars({ count = 4 }) {
  return (
    <AvatarGroup
      max={4}
      sx={{
        "& .MuiAvatar-root": {
          width: 30,
          height: 30,
          fontSize: 12,
        },
      }}
    >
      {employees.slice(0, count).map((employee) => (
        <Tooltip key={employee.id} title={employee.name}>
          <Avatar>{employee.avatar}</Avatar>
        </Tooltip>
      ))}
    </AvatarGroup>
  );
}

function MetricRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center">
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography fontWeight={700}>{value}</Typography>
    </Stack>
  );
}

function MiniStat({ label, value }) {
  return (
    <Box sx={{ p: 1.5, border: "1px solid", borderColor: "divider", borderRadius: 1.5, textAlign: "center" }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography variant="h6" fontWeight={700}>{value}</Typography>
    </Box>
  );
}

function InfoListCard({ title, items }) {
  return (
    <Card sx={cardSx}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>{title}</Typography>
        <Stack spacing={1.5}>
          {items.map(([label, value]) => (
            <Stack key={label} direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" color="text.secondary">{label}</Typography>
              <Typography fontWeight={700}>{value}</Typography>
            </Stack>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

function ProgressRow({ label, value, total }) {
  const percentage = Math.round((value / total) * 100);
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.7 }}>
        <Typography variant="body2" fontWeight={600}>{label}</Typography>
        <Typography variant="body2">{value} ({percentage}%)</Typography>
      </Stack>
      <LinearProgress variant="determinate" value={percentage} sx={{ height: 8, borderRadius: 8 }} />
    </Box>
  );
}

function ReleaseCheck({ label, completed }) {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      {completed ? <CheckCircleIcon fontSize="small" color="success" /> : <WarningAmberIcon fontSize="small" color="warning" />}
      <Typography variant="body2">{label}</Typography>
    </Stack>
  );
}

export { employees, salesFunnel, salesTracker, campaigns, developmentProjects, codeReviews, delayedTasks, qaStats, qaBugs, hrRecruitment, cardSx, MetricCard, SectionHeader, StatusChip, EmployeeAvatars, MetricRow, MiniStat, InfoListCard, ProgressRow, ReleaseCheck };
