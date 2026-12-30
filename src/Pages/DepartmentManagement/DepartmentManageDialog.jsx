import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    fontSize: 13,
    "&.Mui-focused fieldset": { borderColor: "#2f7e5d" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#2f7e5d" },
};

const departmentWork = {
  Sales: [
    ["Lead conversion campaign", "In progress", 72],
    ["Quarterly revenue target", "In progress", 58],
  ],
  "Digital Marketing": [
    ["Festival campaign", "In progress", 76],
    ["SEO growth plan", "Review", 64],
  ],
  Development: [
    ["E-commerce Website", "In progress", 68],
    ["CRM System", "In progress", 51],
  ],
  QA: [
    ["Release v2.4.0 validation", "In progress", 70],
    ["Regression test cycle", "Pending", 42],
  ],
  HR: [
    ["Onboarding improvement", "In progress", 82],
    ["Annual engagement survey", "Planned", 25],
  ],
};

function Panel({ title, icon, children }) {
  return (
    <Box
      sx={{
        p: 2,
        border: "1px solid #e3ece6",
        borderRadius: 2.5,
        backgroundColor: "#fff",
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
        <Box sx={{ color: "#2f7e5d", display: "grid", placeItems: "center" }}>
          {icon}
        </Box>
        <Typography sx={{ color: "#293a35", fontSize: 13, fontWeight: 800 }}>
          {title}
        </Typography>
      </Stack>
      {children}
    </Box>
  );
}

export default function DepartmentManageDialog({
  open,
  onClose,
  department,
  employees,
}) {
  const [tab, setTab] = useState(0);
  const [assignedIds, setAssignedIds] = useState([]);
  const [manager, setManager] = useState("");
  const [targets, setTargets] = useState({
    monthlyTarget: "85",
    projectTarget: "90",
    taskTarget: "80",
  });

  const departmentEmployees = useMemo(
    () => employees.filter((employee) => employee.department === department?.name),
    [department, employees]
  );
  const availableEmployees = employees.filter(
    (employee) =>
      employee.department !== department?.name &&
      !assignedIds.includes(employee.id)
  );
  const team = [...departmentEmployees, ...employees.filter((employee) => assignedIds.includes(employee.id))];
  const work = departmentWork[department?.name] || [];

  const updateTarget = (field, value) =>
    setTargets((current) => ({ ...current, [field]: value }));

  const removeEmployee = (id) => {
    setAssignedIds((current) => current.filter((employeeId) => employeeId !== id));
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          overflow: "hidden",
          borderRadius: 3,
          border: "1px solid #e5ebe7",
          boxShadow: "0 24px 70px rgba(36, 57, 49, 0.18)",
        },
      }}
    >
      <DialogTitle
        sx={{
          p: 0,
          background: "linear-gradient(135deg, #f2faf6 0%, #ffffff 70%)",
          borderBottom: "1px solid #e7ece9",
        }}
      >
        <Box sx={{ px: { xs: 2, sm: 3 }, py: 2.2, display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ width: 46, height: 46, display: "grid", placeItems: "center", borderRadius: 2.5, color: "#2f7e5d", backgroundColor: "#dcefe7" }}>
            <GroupsOutlinedIcon />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ color: "#293a35", fontSize: 18, fontWeight: 800 }}>
              Manage {department?.name} Department
            </Typography>
            <Typography sx={{ mt: 0.35, color: "#899791", fontSize: 11 }}>
              Manage team operations, goals, work and activity
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small" sx={{ border: "1px solid #dfe7e3", color: "#718079" }}>
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      <Tabs
        value={tab}
        onChange={(_, value) => setTab(value)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          px: { xs: 1, sm: 2 },
          borderBottom: "1px solid #e7ece9",
          "& .MuiTabs-indicator": { height: 3, backgroundColor: "#2f7e5d" },
          "& .MuiTab-root": { minHeight: 50, textTransform: "none", fontSize: 12, fontWeight: 700, color: "#7a8b83" },
          "& .Mui-selected": { color: "#2f7e5d !important" },
        }}
      >
        <Tab label="Team Members" />
        <Tab label="Manager & Targets" />
        <Tab label="Projects & Tasks" />
        <Tab label="Activity" />
      </Tabs>

      <DialogContent sx={{ p: { xs: 2, sm: 3 }, backgroundColor: "#f8fbf9" }}>
        {tab === 0 && (
          <Stack spacing={2}>
            <Panel title="Assigned Team" icon={<GroupsOutlinedIcon fontSize="small" />}>
              <Stack spacing={1}>
                {team.length ? team.map((employee) => (
                  <Stack key={employee.id} direction="row" alignItems="center" spacing={1.2} sx={{ p: 1, borderRadius: 2, backgroundColor: "#f7faf8" }}>
                    <Avatar sx={{ width: 34, height: 34, fontSize: 11, color: "#2f7e5d", backgroundColor: "#e2f2e9" }}>{employee.avatar}</Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontSize: 12, fontWeight: 800 }}>{employee.name}</Typography>
                      <Typography sx={{ color: "#899791", fontSize: 10.5 }}>{employee.designation}</Typography>
                    </Box>
                    <Chip label={`${employee.performance}%`} size="small" color={employee.performance >= 85 ? "success" : "warning"} variant="outlined" />
                    {assignedIds.includes(employee.id) && <Button size="small" onClick={() => removeEmployee(employee.id)} sx={{ color: "#b45f59", textTransform: "none" }}>Remove</Button>}
                  </Stack>
                )) : <Typography sx={{ color: "#899791", fontSize: 12 }}>No employees assigned.</Typography>}
              </Stack>
            </Panel>
            <Panel title="Assign Employee" icon={<GroupsOutlinedIcon fontSize="small" />}>
              <FormControl fullWidth size="small" sx={fieldSx}>
                <InputLabel>Select employee</InputLabel>
                <Select
                  label="Select employee"
                  value=""
                  onChange={(event) => setAssignedIds((current) => [...current, event.target.value])}
                >
                  {availableEmployees.map((employee) => <MenuItem key={employee.id} value={employee.id}>{employee.name} · {employee.designation}</MenuItem>)}
                </Select>
              </FormControl>
            </Panel>
          </Stack>
        )}

        {tab === 1 && (
          <Stack spacing={2}>
            <Panel title="Department Manager" icon={<GroupsOutlinedIcon fontSize="small" />}>
              <FormControl fullWidth size="small" sx={fieldSx}>
                <InputLabel>Manager</InputLabel>
                <Select label="Manager" value={manager} onChange={(event) => setManager(event.target.value)}>
                  <MenuItem value="">Not assigned</MenuItem>
                  {team.map((employee) => <MenuItem key={employee.id} value={employee.id}>{employee.name} · {employee.designation}</MenuItem>)}
                </Select>
              </FormControl>
            </Panel>
            <Panel title="Performance Targets" icon={<TrendingUpIcon fontSize="small" />}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <TextField label="Monthly performance %" type="number" value={targets.monthlyTarget} onChange={(event) => updateTarget("monthlyTarget", event.target.value)} sx={fieldSx} fullWidth />
                <TextField label="Project completion %" type="number" value={targets.projectTarget} onChange={(event) => updateTarget("projectTarget", event.target.value)} sx={fieldSx} fullWidth />
                <TextField label="Task completion %" type="number" value={targets.taskTarget} onChange={(event) => updateTarget("taskTarget", event.target.value)} sx={fieldSx} fullWidth />
              </Stack>
            </Panel>
          </Stack>
        )}

        {tab === 2 && (
          <Panel title="Department Work Overview" icon={<AssignmentOutlinedIcon fontSize="small" />}>
            <Stack spacing={1.2}>
              {work.map(([name, status, progress]) => (
                <Box key={name} sx={{ p: 1.4, border: "1px solid #e5ece8", borderRadius: 2 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: 12, fontWeight: 800 }}>{name}</Typography>
                    <Chip label={status} size="small" variant="outlined" color={status === "In progress" ? "success" : "warning"} />
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                    <Box sx={{ flex: 1 }}><Box sx={{ height: 7, borderRadius: 7, backgroundColor: "#e8f0eb" }}><Box sx={{ width: `${progress}%`, height: "100%", borderRadius: 7, backgroundColor: "#2f7e5d" }} /></Box></Box>
                    <Typography sx={{ color: "#49665a", fontSize: 10, fontWeight: 800 }}>{progress}%</Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Panel>
        )}

        {tab === 3 && (
          <Panel title="Recent Department Activity" icon={<TimelineOutlinedIcon fontSize="small" />}>
            <Stack spacing={1.5}>
              {[
                ["Performance review updated", "Today, 10:30 AM"],
                ["Department dashboard opened", "Yesterday, 04:15 PM"],
                ["Quarterly target reviewed", "12 Sep 2026"],
                ["Team member activity synced", "10 Sep 2026"],
              ].map(([activity, date]) => (
                <Stack key={activity} direction="row" spacing={1.2} alignItems="center">
                  <CheckCircleOutlineIcon sx={{ color: "#2f7e5d", fontSize: 18 }} />
                  <Box sx={{ flex: 1 }}><Typography sx={{ fontSize: 12, fontWeight: 700 }}>{activity}</Typography><Typography sx={{ color: "#899791", fontSize: 10.5 }}>{date}</Typography></Box>
                </Stack>
              ))}
            </Stack>
          </Panel>
        )}
      </DialogContent>

      <Divider />
      <Stack direction="row" justifyContent="flex-end" spacing={1} sx={{ px: 3, py: 1.7, backgroundColor: "#fff" }}>
        <Button onClick={onClose} sx={{ color: "#718079", textTransform: "none" }}>Close</Button>
        <Button onClick={onClose} variant="contained" sx={{ borderRadius: 2, backgroundColor: "#2f7e5d", textTransform: "none", fontWeight: 700, "&:hover": { backgroundColor: "#26694d" } }}>Save Operations</Button>
      </Stack>
    </Dialog>
  );
}
