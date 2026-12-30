import { useMemo, useState } from "react";

import {
  Box,
  Paper,
  Card,
  Typography,
  Button,
  IconButton,
  Tabs,
  Tab,
  Divider,
  Stack,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CampaignIcon from "@mui/icons-material/Campaign";
import CodeIcon from "@mui/icons-material/Code";
import BugReportIcon from "@mui/icons-material/BugReport";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import EditIcon from "@mui/icons-material/Edit";
import DepartmentMetrics from "./DepartmentMetrics";
import AddDepartmentDialog from "./AddDepartmentDialog";
import DesignerView from "./Designer";
import DeveloperView from "./Developer";
import MarketingView from "./Marketing";
import SaleView from "./Sale";
import TesterView from "./Tester";
import DepartmentCard from "./DepartmentCard";
import DepartmentManageDialog from "./DepartmentManageDialog";
import DepartmentEmployeesDialog from "./DepartmentEmployeesDialog";
import ArrowBack from "@mui/icons-material/ArrowBack";
const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    department: "Development",
    designation: "Senior Developer",
    avatar: "RS",
    performance: 92,
  },
  {
    id: 2,
    name: "Neha Verma",
    department: "Development",
    designation: "Frontend Developer",
    avatar: "NV",
    performance: 86,
  },
  {
    id: 3,
    name: "Sneha Joshi",
    department: "QA",
    designation: "QA Tester",
    avatar: "SJ",
    performance: 88,
  },
  {
    id: 4,
    name: "Priya Singh",
    department: "Digital Marketing",
    designation: "Marketing Executive",
    avatar: "PS",
    performance: 81,
  },
  {
    id: 5,
    name: "Amit Patil",
    department: "Sales",
    designation: "Sales Executive",
    avatar: "AP",
    performance: 89,
  },
  {
    id: 6,
    name: "Rohit Mehta",
    department: "Sales",
    designation: "Sales Manager",
    avatar: "RM",
    performance: 94,
  },
  {
    id: 7,
    name: "Pooja Shah",
    department: "HR",
    designation: "HR Executive",
    avatar: "PS",
    performance: 91,
  },
  {
    id: 8,
    name: "Anjali Mishra",
    department: "Digital Marketing",
    designation: "SEO Executive",
    avatar: "AM",
    performance: 84,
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

export default function DepartmentManagement() {
  const [selectedDepartment, setSelectedDepartment] =  useState("overview");
  const [search] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [openManage, setOpenManage] = useState(false);
  const [openEmployees, setOpenEmployees] = useState(false);
  const [newDepartment, setNewDepartment] = useState({
    name: "",
    description: "",
    manager: "",
  });
  const [departmentList, setDepartmentList] = useState(departments);
  const filteredDepartments = useMemo(() => {
    return departmentList.filter((department) =>
      department.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [departmentList, search]);

  const handleCreateDepartment = () => {
    if (!newDepartment.name.trim()) return;

    const newItem = {
      id: newDepartment.name
        .toLowerCase()
        .replace(/\s+/g, "-"),
      name: newDepartment.name,
      description:
        newDepartment.description ||
        "Department management and activities",
      employees: 0,
      icon: <BusinessIcon />,
    };

    setDepartmentList((prev) => [...prev, newItem]);

    setNewDepartment({
      name: "",
      description: "",
      manager: "",
    });

    setOpenCreate(false);
  };

  const renderDashboard = () => {
    switch (selectedDepartment) {
      case "sales":
        return <SaleView employees={employees.filter((employee) => employee.department === "Sales")} />;

      case "marketing":
        return <MarketingView employees={employees.filter((employee) => employee.department === "Digital Marketing")} />;

      case "development":
        return <DeveloperView employees={employees.filter((employee) => employee.department === "Development")} />;

      case "qa":
        return <TesterView employees={employees.filter((employee) => employee.department === "QA")} />;

      case "hr":
        return <DesignerView employees={employees.filter((employee) => employee.department === "HR")} />;

      default:
        return null;
    }

  };

  const currentDepartment = departmentList.find(
    (department) => department.id === selectedDepartment
  );

  const openDepartmentManager = () => {
    if (currentDepartment) setOpenManage(true);
  };

  return (
    <Box sx={{ p: 0, minHeight: "100vh" }}>
      {/* HEADER */}
         <Card
                     sx={{
                       mb: 2.5,
                       p: {
                         xs: 2,
                         sm: 2.5,
                       },
                       borderRadius: 3,
                       border: '1px solid #e3ebe6',
                       background:
                         'linear-gradient(135deg, #ffffff 0%, #f7fbf9 100%)',
                       boxShadow:
                         '0 8px 30px rgba(42, 67, 56, 0.05)',
                     }}
                   >
                     <Box
                       sx={{
                         display: 'flex',
                         alignItems: {
                           xs: 'flex-start',
                           sm: 'center',
                         },
                         justifyContent: 'space-between',
                         gap: 2,
                         flexWrap: 'wrap',
                       }}
                     >
                       <Stack
                         direction="row"
                         spacing={1.5}
                         alignItems="center"
                       >
                         <Box
                           sx={{
                             width: 48,
                             height: 48,
                             borderRadius: 2,
                             display: 'flex',
                             alignItems: 'center',
                             justifyContent: 'center',
                             backgroundColor: '#e9f5ef',
                             color: '#2f7e5d',
                             flexShrink: 0,
                           }}
                         >
                           <GroupsOutlinedIcon sx={{ fontSize: 25 }} />
                         </Box>
             
                         <Box>
                           <Typography
                             component="h3"
                             sx={{
                               color: '#1d2f2a',
                               fontSize: {
                                 xs: 21,
                                 sm: 25,
                               },
                               fontWeight: 800,
                               letterSpacing: '-0.03em',
                               lineHeight: 1.2,
                             }}
                           >
                           Department Management
                           </Typography>
             
                           <Typography
                             sx={{
                               color: '#7f8e89',
                               fontSize: 12.5,
                               mt: 0.5,
                               lineHeight: 1.5,
                             }}
                           >
Manage departments, employees and department performance                           </Typography>
                         </Box>
                       </Stack>
             
                       <Button
                         variant="contained"
                         startIcon={<AddIcon />}
                         sx={{
                           minHeight: 40,
                           px: 2,
                           borderRadius: 2,
                           backgroundColor: '#2f7e5d',
                           textTransform: 'none',
                           fontSize: 12,
                           fontWeight: 700,
                           boxShadow:
                             '0 6px 16px rgba(47, 126, 93, 0.18)',
                           '&:hover': {
                             backgroundColor: '#26694d',
                             boxShadow:
                               '0 8px 20px rgba(47, 126, 93, 0.22)',
                           },
                         }}
                            onClick={() => setOpenCreate(true)}
                       >
                       Add Department
                       </Button>
                     </Box>
                   </Card>
    

      {/* TOP SUMMARY */}

      {selectedDepartment === "overview" && (
        <>
         <DepartmentMetrics departmentList={departmentList} totalEmployees={42} activeProjects={18} pendingTasks={27} />

          {/* DEPARTMENT CARDS */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2,
              width: "100%",
              alignItems: "stretch",
            }}
          >
            {filteredDepartments.map((department) => (
              <Box key={department.id} sx={{ minWidth: 0, width: "100%", display: "flex" }}>
                <DepartmentCard
                  department={department}
                  onOpen={setSelectedDepartment}
                />
              </Box>
            ))}
          </Box>
        </>
      )}

      {/* DEPARTMENT DASHBOARD */}
      {selectedDepartment !== "overview" && (
        <>
          <Paper
            sx={{
              mb: 2,
              overflow: "hidden",
              borderRadius: 3,
              border: "1px solid #dcebe3",
              background:
                "linear-gradient(135deg, #ffffff 0%, #f3faf6 100%)",
              boxShadow: "0 10px 28px rgba(42, 67, 56, 0.07)",
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", md: "center" }}
              spacing={2}
              sx={{
                p: { xs: 2, sm: 2.5 },
                background:
                  "linear-gradient(110deg, rgba(47,126,93,.1), rgba(255,255,255,.4) 55%, rgba(226,244,235,.55))",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <IconButton
                  onClick={() => setSelectedDepartment("overview")}
                  sx={{
                    width: 40,
                    height: 40,
                    color: "#49665a",
                    border: "1px solid #d2e2d9",
                    backgroundColor: "rgba(255,255,255,.8)",
                    "&:hover": {
                      color: "#2f7e5d",
                      backgroundColor: "#e9f5ef",
                    },
                  }}
                >
                  <ArrowBack fontSize="small" />
                </IconButton>

                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                    borderRadius: 2.5,
                    color: "#2f7e5d",
                    backgroundColor: "#e2f2e9",
                    boxShadow: "inset 0 0 0 1px rgba(47,126,93,.08)",
                  }}
                >
                  {currentDepartment?.icon}
                </Box>

              </Stack>

<Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    width: "100%",
  }}
>
  {/* LEFT CONTENT */}
  <Box sx={{ minWidth: 0 }}>
    <Typography
      variant="h6"
      fontWeight={800}
      sx={{
        color: "#1d2f2a",
        letterSpacing: "-.02em",
      }}
    >
      {currentDepartment?.name} Dashboard
    </Typography>

    <Typography
      variant="body2"
      sx={{
        mt: 0.35,
        color: "#71857b",
      }}
    >
      Department performance and activities
    </Typography>
  </Box>

  {/* RIGHT BUTTONS */}
  <Stack
    direction="row"
    spacing={1}
    alignItems="center"
    sx={{
      flexShrink: 0,
      ml: "auto",
    }}
  >
    <Button
      variant="outlined"
      startIcon={<PeopleIcon />}
      onClick={() => setOpenEmployees(true)}
      sx={{
        minHeight: 38,
        px: 1.6,
        borderRadius: 2,
        color: "#35614d",
        borderColor: "#bdd8c8",
        backgroundColor: "rgba(255,255,255,.7)",
        textTransform: "none",
        fontWeight: 700,
        "&:hover": {
          borderColor: "#2f7e5d",
          backgroundColor: "#edf8f1",
        },
      }}
    >
      Employees
    </Button>

    <Button
      variant="contained"
      startIcon={<EditIcon />}
      onClick={openDepartmentManager}
      sx={{
        minHeight: 38,
        px: 1.8,
        borderRadius: 2,
        backgroundColor: "#2f7e5d",
        textTransform: "none",
        fontWeight: 700,
        boxShadow: "0 6px 14px rgba(47,126,93,.2)",
        "&:hover": {
          backgroundColor: "#26694d",
          boxShadow: "0 8px 18px rgba(47,126,93,.25)",
        },
      }}
    >
      Manage
    </Button>
  </Stack>
</Box>

            </Stack>

            <Divider />

            <Tabs
              value={selectedDepartment}
              onChange={(_, value) => setSelectedDepartment(value)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                minHeight: 52,
                px: { xs: 1, sm: 2 },
                "& .MuiTabs-indicator": {
                  height: 3,
                  borderRadius: "3px 3px 0 0",
                  backgroundColor: "#2f7e5d",
                },
                "& .MuiTab-root": {
                  minHeight: 52,
                  px: { xs: 1.5, sm: 2 },
                  color: "#7a8b83",
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "none",
                  "&.Mui-selected": {
                    color: "#2f7e5d",
                  },
                },
              }}
            >
              <Tab label="Sales" value="sales" />
              <Tab label="Digital Marketing" value="marketing" />
              <Tab label="Development" value="development" />
              <Tab label="QA" value="qa" />
              <Tab label="HR" value="hr" />
            </Tabs>
          </Paper>

          {renderDashboard()}
        </>
      )}

      {/* CREATE DEPARTMENT DIALOG */}

      <AddDepartmentDialog
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        newDepartment={newDepartment}
        setNewDepartment={setNewDepartment}
        employees={employees}
        handleCreateDepartment={handleCreateDepartment}
      />

      <DepartmentManageDialog
        open={openManage}
        onClose={() => setOpenManage(false)}
        department={currentDepartment}
        employees={employees}
      />

      <DepartmentEmployeesDialog
        open={openEmployees}
        onClose={() => setOpenEmployees(false)}
        department={currentDepartment}
        employees={employees}
      />
    </Box>
  );
}
