import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  LinearProgress,
  MenuItem,
  Snackbar,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PersonSearchRoundedIcon from "@mui/icons-material/PersonSearchRounded";
import AddCandidateDialog from "./AddCandidateDialog";
import CandidateDetailsDialog from "./CandidateDetailsDialog";
import CandidatesTab from "./CandidatesTab";
import CreateJobDialog from "./CreateJobDialog";
import InterviewsTab from "./InterviewsTab";
import JobsTab from "./JobsTab";
import OnboardingTab from "./OnboardingTab";
import ScheduleInterviewDialog from "./ScheduleInterviewDialog";
import { API_URL } from "../../config/api";

const api = axios.create({ baseURL: `${API_URL}/recruitment` });

const emptyCandidate = {
  name: "",
  email: "",
  phone: "",
  position: "",
  department: "",
  experience: "",
  source: "",
  jobId: "",
};

const emptyJob = {
  title: "",
  department: "",
  type: "Full Time",
  location: "Hybrid",
  openings: 1,
  description: "",
};

const emptyInterview = {
  candidateId: "",
  round: "Technical Round",
  interviewer: "",
  date: "",
  time: "",
  mode: "Google Meet",
};

const emptyOnboarding = {
  candidateId: "",
  joiningDate: "",
};

const requestConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("officeflow_token")}`,
  },
});

const messageFromError = (error) =>
  error.response?.data?.message ||
  error.message ||
  "The request could not be completed";

const displayDepartment = (department) => ({
  developer: "Development",
  tester: "QA",
  sales: "Sales",
  marketing: "Digital Marketing",
  designer: "Design",
}[String(department || "").toLowerCase()] || department || "-");

const departmentCode = (department) => ({
  development: "developer",
  developer: "developer",
  qa: "tester",
  tester: "tester",
  sales: "sales",
  "digital marketing": "marketing",
  marketing: "marketing",
  design: "designer",
  designer: "designer",
}[String(department || "").trim().toLowerCase()] || String(department || "").trim().toLowerCase());

const candidateStatusForStage = (stage) => ({
  Screening: "Screening",
  Shortlisted: "Shortlisted",
  Interview: "Interview Scheduled",
  Selected: "Selected",
  Rejected: "Rejected",
  Hired: "Hired",
}[stage] || stage);

const MetricCard = ({ label, value, detail, icon: Icon, color }) => (
  <Card sx={{ height: "100%", borderRadius: 2.5 }}>
    <CardContent sx={{ p: 2.2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography sx={{ color: "#899791", fontSize: 10, fontWeight: 700, letterSpacing: 0.45, textTransform: "uppercase" }}>
            {label}
          </Typography>
          <Typography sx={{ mt: 0.6, color: "#293a35", fontSize: 28, fontWeight: 800 }}>
            {value}
          </Typography>
          <Typography sx={{ mt: 0.3, color: "#899791", fontSize: 10.5 }}>
            {detail}
          </Typography>
        </Box>
        <Box sx={{ width: 40, height: 40, display: "grid", placeItems: "center", color, bgcolor: `${color}18`, borderRadius: 2 }}>
          <Icon />
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

export default function RecruitmentOnboarding() {
  const [activeTab, setActiveTab] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [onboarding, setOnboarding] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState("");
  const [candidateSearch, setCandidateSearch] = useState("");
  const [notice, setNotice] = useState({ open: false, message: "", severity: "success" });

  const [candidateDialogOpen, setCandidateDialogOpen] = useState(false);
  const [jobDialogOpen, setJobDialogOpen] = useState(false);
  const [interviewDialogOpen, setInterviewDialogOpen] = useState(false);
  const [onboardingDialogOpen, setOnboardingDialogOpen] = useState(false);
  const [candidateDetails, setCandidateDetails] = useState(null);
  const [editingCandidateId, setEditingCandidateId] = useState(null);
  const [editingJobId, setEditingJobId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [candidateForm, setCandidateForm] = useState(emptyCandidate);
  const [jobForm, setJobForm] = useState(emptyJob);
  const [interviewForm, setInterviewForm] = useState(emptyInterview);
  const [onboardingForm, setOnboardingForm] = useState(emptyOnboarding);
  const [createdEmployee, setCreatedEmployee] = useState(null);

  const loadWorkspace = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setPageError("");
    try {
      const response = await api.get("/", requestConfig());
      const data = response.data || {};
      setJobs(
        (data.jobs || []).map((job) => ({
          ...job,
          type: job.employmentType,
          department: displayDepartment(job.department),
        }))
      );
      setCandidates(
        (data.candidates || []).map((candidate) => ({
          ...candidate,
          department: displayDepartment(candidate.department),
        }))
      );
      setInterviews(data.interviews || []);
      setOnboarding(
        (data.onboarding || []).map((item) => ({
          ...item,
          department: displayDepartment(item.department),
        }))
      );
    } catch (error) {
      setPageError(messageFromError(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      void loadWorkspace();
    }, 0);
    return () => window.clearTimeout(loadTimer);
  }, [loadWorkspace]);

  const runAction = useCallback(
    async (action, successMessage) => {
      setSaving(true);
      try {
        const result = await action();
        if (successMessage) {
          setNotice({ open: true, message: successMessage, severity: "success" });
        }
        await loadWorkspace(false);
        return result;
      } catch (error) {
        setNotice({
          open: true,
          message: messageFromError(error),
          severity: "error",
        });
        return null;
      } finally {
        setSaving(false);
      }
    },
    [loadWorkspace]
  );

  const summary = useMemo(
    () => ({
      openJobs: jobs.filter((job) => job.status === "Open").length,
      activeCandidates: candidates.filter(
        (candidate) => !["Rejected", "Hired"].includes(candidate.stage)
      ).length,
      upcomingInterviews: interviews.filter(
        (interview) => interview.status === "Scheduled"
      ).length,
      onboardingInProgress: onboarding.filter(
        (item) => item.status !== "Completed"
      ).length,
    }),
    [jobs, candidates, interviews, onboarding]
  );

  const addCandidate = async () => {
    if (
      !candidateForm.name.trim() ||
      !candidateForm.email.trim() ||
      !candidateForm.jobId &&
        (!candidateForm.position.trim() || !candidateForm.department)
    ) {
      setNotice({
        open: true,
        message: "Enter candidate details and either link an open job or select a position and department.",
        severity: "error",
      });
      return;
    }
    const candidatePayload = {
      ...candidateForm,
      jobId: candidateForm.jobId || null,
      department: departmentCode(candidateForm.department),
    };
    const result = await runAction(
      () =>
        editingCandidateId
          ? api.patch(
              `/candidates/${editingCandidateId}`,
              candidatePayload,
              requestConfig()
            )
          : api.post("/candidates", candidatePayload, requestConfig()),
      editingCandidateId
        ? "Candidate details updated"
        : "Candidate added to the pipeline"
    );
    if (result) {
      setCandidateDialogOpen(false);
      setCandidateForm(emptyCandidate);
      setEditingCandidateId(null);
    }
  };

  const addJob = async () => {
    if (!jobForm.title.trim() || !jobForm.department || !Number(jobForm.openings)) {
      setNotice({ open: true, message: "Complete the required job-opening fields.", severity: "error" });
      return;
    }
    const jobPayload = {
      title: jobForm.title,
      department: departmentCode(jobForm.department),
      employmentType: jobForm.type,
      location: jobForm.location,
      openings: jobForm.openings,
      description: jobForm.description,
    };
    const result = await runAction(
      () =>
        editingJobId
          ? api.patch(`/jobs/${editingJobId}`, jobPayload, requestConfig())
          : api.post("/jobs", jobPayload, requestConfig()),
      editingJobId ? "Job opening updated" : "Job opening created"
    );
    if (result) {
      setJobDialogOpen(false);
      setJobForm(emptyJob);
      setEditingJobId(null);
    }
  };

  const openJobEditor = (job) => {
    setEditingJobId(job.id);
    setJobForm({
      title: job.title,
      department: departmentCode(job.department),
      type: job.type || job.employmentType || "Full Time",
      location: job.location || "Hybrid",
      openings: Number(job.openings) || 1,
      description: job.description || "",
    });
    setJobDialogOpen(true);
  };

  const openCandidateEditor = (candidate) => {
    setEditingCandidateId(candidate.id);
    setCandidateForm({
      name: candidate.name || "",
      email: candidate.email || "",
      phone: candidate.phone || "",
      position: candidate.position || "",
      department: departmentCode(candidate.department),
      experience: candidate.experience || "",
      source: candidate.source || "",
      jobId: candidate.jobId || "",
    });
    setCandidateDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const endpoint = deleteTarget.type === "job"
      ? `/jobs/${deleteTarget.item.id}`
      : `/candidates/${deleteTarget.item.id}`;
    const result = await runAction(
      () => api.delete(endpoint, requestConfig()),
      deleteTarget.type === "job"
        ? "Job opening deleted; candidate records were preserved"
        : "Candidate deleted"
    );
    if (result) {
      if (
        deleteTarget.type === "candidate" &&
        candidateDetails?.id === deleteTarget.item.id
      ) {
        setCandidateDetails(null);
      }
      setDeleteTarget(null);
    }
  };

  const openCreateJob = () => {
    setEditingJobId(null);
    setJobForm(emptyJob);
    setJobDialogOpen(true);
  };

  const openCreateCandidate = () => {
    setEditingCandidateId(null);
    setCandidateForm(emptyCandidate);
    setCandidateDialogOpen(true);
  };

  const scheduleInterview = async () => {
    const result = await runAction(
      () => api.post("/interviews", interviewForm, requestConfig()),
      "Interview scheduled"
    );
    if (result) {
      setInterviewDialogOpen(false);
      setInterviewForm(emptyInterview);
    }
  };

  const startOnboarding = async () => {
    const result = await runAction(
      () => api.post("/onboarding", onboardingForm, requestConfig()),
      "Onboarding started with tasks and required documents"
    );
    if (result) {
      setOnboardingDialogOpen(false);
      setOnboardingForm(emptyOnboarding);
      setActiveTab(4);
    }
  };

  const updateCandidate = async (updated) => {
    const result = await runAction(
      () =>
        api.patch(
          `/candidates/${updated.id}`,
          {
            stage: updated.stage,
            score: updated.score,
            notes: updated.notes,
            name: updated.name,
            email: updated.email,
            phone: updated.phone,
            position: updated.position,
            department: updated.department,
            experience: updated.experience,
            source: updated.source,
          },
          requestConfig()
        ),
      "Candidate information updated"
    );
    if (result) {
      setCandidateDetails((current) =>
        current?.id === updated.id
          ? {
              ...current,
              ...updated,
              status: candidateStatusForStage(updated.stage),
            }
          : current
      );
    }
    return result;
  };

  const updateCandidateStage = async (candidate, stage) => {
    const result = await runAction(
      () =>
        api.patch(
          `/candidates/${candidate.id}`,
          { stage, score: candidate.score },
          requestConfig()
        ),
      `Candidate moved to ${stage}`
    );
    if (result && candidateDetails?.id === candidate.id) {
      setCandidateDetails((current) => ({
        ...current,
        stage,
        status: candidateStatusForStage(stage),
      }));
    }
  };

  const updateJobStatus = async (jobId, status) =>
    runAction(
      () => api.patch(`/jobs/${jobId}`, { status }, requestConfig()),
      `Job status changed to ${status}`
    );

  const updateInterviewStatus = async (interviewId, status) =>
    runAction(
      () =>
        api.patch(
          `/interviews/${interviewId}`,
          { status },
          requestConfig()
        ),
      `Interview marked ${status.toLowerCase()}`
    );

  const updateTask = async (taskId, completed) =>
    runAction(
      () =>
        api.patch(
          `/onboarding/tasks/${taskId}`,
          { completed },
          requestConfig()
        ),
      completed ? "Onboarding task completed" : "Onboarding task reopened"
    );

  const saveDocumentLink = async (documentId, documentUrl) =>
    runAction(
      () =>
        api.patch(
          `/onboarding/documents/${documentId}/link`,
          { documentUrl },
          requestConfig()
        ),
      "Document link saved and awaiting review"
    );

  const reviewDocument = async (documentId, status, reviewNote) =>
    runAction(
      () =>
        api.patch(
          `/onboarding/documents/${documentId}/review`,
          { status, reviewNote },
          requestConfig()
        ),
      `Document ${status.toLowerCase()}`
    );

  const downloadDocument = async (documentId, fileName) => {
    await runAction(async () => {
      const response = await api.get(
        `/onboarding/documents/${documentId}/download`,
        { ...requestConfig(), responseType: "blob" }
      );
      const objectUrl = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    });
  };

  const completeOnboarding = async (onboardingId) => {
    const result = await runAction(
      () =>
        api.post(
          `/onboarding/${onboardingId}/complete`,
          {},
          requestConfig()
        ),
      "Onboarding completed and employee account created"
    );
    if (result?.data?.employee) {
      setCreatedEmployee(result.data.employee);
    }
  };

  const selectedCandidates = candidates.filter(
    (candidate) =>
      candidate.stage === "Selected" &&
      !candidate.onboardingId &&
      candidate.status !== "Hired"
  );
  const scheduleableCandidates = candidates.filter(
    (candidate) => !["Hired", "Rejected"].includes(candidate.stage)
  );

  const openStartOnboarding = () => {
    setOnboardingForm(emptyOnboarding);
    setOnboardingDialogOpen(true);
  };

  const renderDashboard = () => (
    <Box>
      <Grid container spacing={1.8}>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard label="Open jobs" value={summary.openJobs} detail="Active hiring requests" icon={BusinessCenterRoundedIcon} color="#2f7e5d" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard label="Active candidates" value={summary.activeCandidates} detail="In screening, interviews, or selected" icon={PersonSearchRoundedIcon} color="#7660a8" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard label="Scheduled interviews" value={summary.upcomingInterviews} detail="Awaiting completion or feedback" icon={EventAvailableRoundedIcon} color="#36889a" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard label="Onboarding in progress" value={summary.onboardingInProgress} detail="Tasks or documents still outstanding" icon={GroupsRoundedIcon} color="#c78327" />
        </Grid>
        <Grid item xs={12} lg={7}>
          <Card sx={{ height: "100%", borderRadius: 2.5 }}>
            <CardContent>
              <Typography sx={{ fontWeight: 700, color: "#293a35" }}>Hiring pipeline</Typography>
              <Typography sx={{ mt: 0.4, color: "#899791", fontSize: 11 }}>
                Live candidate totals by current stage
              </Typography>
              <Stack direction="row" useFlexGap flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
                {["Screening", "Shortlisted", "Interview", "Selected", "Hired", "Rejected"].map((stage) => (
                  <Chip
                    key={stage}
                    label={`${stage}: ${candidates.filter((candidate) => candidate.stage === stage).length}`}
                    color={stage === "Hired" ? "success" : stage === "Rejected" ? "default" : "primary"}
                    variant="outlined"
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={5}>
          <Card sx={{ height: "100%", borderRadius: 2.5 }}>
            <CardContent>
              <Typography sx={{ fontWeight: 700, color: "#293a35" }}>Needs attention</Typography>
              <Stack spacing={1.3} sx={{ mt: 1.5 }}>
                <Typography sx={{ color: "#66776f", fontSize: 12 }}>
                  {candidates.filter((candidate) => candidate.stage === "Selected" && !candidate.onboardingId).length} selected candidate(s) ready for onboarding
                </Typography>
                <Typography sx={{ color: "#66776f", fontSize: 12 }}>
                  {onboarding.filter((item) => item.documentSummary?.verified < item.documentSummary?.total).length} onboarding record(s) with documents to verify
                </Typography>
                <Typography sx={{ color: "#66776f", fontSize: 12 }}>
                  {onboarding.filter((item) => item.taskSummary?.completed < item.taskSummary?.total).length} onboarding record(s) with open tasks
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderTab = () => {
    switch (activeTab) {
      case 0:
        return renderDashboard();
      case 1:
        return (
          <JobsTab
            jobs={jobs}
            onCreate={openCreateJob}
            onStatusChange={updateJobStatus}
            onEdit={openJobEditor}
            onDelete={(job) => setDeleteTarget({ type: "job", item: job })}
          />
        );
      case 2:
        return (
          <CandidatesTab
            candidates={candidates}
            search={candidateSearch}
            setSearch={setCandidateSearch}
            onCandidateClick={setCandidateDetails}
            onEdit={openCandidateEditor}
            onDelete={(candidate) =>
              setDeleteTarget({ type: "candidate", item: candidate })
            }
          />
        );
      case 3:
        return (
          <InterviewsTab
            interviews={interviews}
            onSchedule={() => setInterviewDialogOpen(true)}
            onStatusChange={updateInterviewStatus}
          />
        );
      case 4:
        return (
          <OnboardingTab
            onboarding={onboarding}
            loading={saving}
            onCreate={openStartOnboarding}
            onTaskChange={updateTask}
            onDocumentLinkSave={saveDocumentLink}
            onDocumentReview={reviewDocument}
            onDocumentDownload={downloadDocument}
            onComplete={completeOnboarding}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ pb: 3 }}>
      <Card sx={{ mb: 2, p: { xs: 2, sm: 2.5 }, borderRadius: 3 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
        >
          <Box>
            <Typography component="h1" sx={{ color: "#1d2f2a", fontSize: { xs: 21, sm: 25 }, fontWeight: 800 }}>
              Recruitment & Onboarding
            </Typography>
            <Typography sx={{ color: "#7f8e89", fontSize: 12, mt: 0.5 }}>
              Manage hiring decisions, interviews, and verified employee onboarding from one workflow.
            </Typography>
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Button variant="outlined" startIcon={<PersonSearchRoundedIcon />} onClick={openCreateCandidate}>
              Add Candidate
            </Button>
            <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={openCreateJob}>
              Create Job
            </Button>
          </Stack>
        </Stack>
      </Card>

      {pageError && (
        <Alert severity="error" sx={{ mb: 2 }} action={<Button color="inherit" size="small" onClick={() => loadWorkspace()}>Retry</Button>}>
          {pageError}
        </Alert>
      )}
      {loading && <LinearProgress sx={{ mb: 1.5 }} />}

      <Card sx={{ mb: 2, borderRadius: 2.5 }}>
        <Tabs
          value={activeTab}
          onChange={(_event, value) => setActiveTab(value)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Overview" />
          <Tab label="Job openings" />
          <Tab label="Candidates" />
          <Tab label="Interviews" />
          <Tab label="Onboarding & documents" />
        </Tabs>
      </Card>

      {renderTab()}

      <AddCandidateDialog
        open={candidateDialogOpen}
        onClose={() => {
          setCandidateDialogOpen(false);
          setEditingCandidateId(null);
        }}
        newCandidate={candidateForm}
        setNewCandidate={setCandidateForm}
        addCandidate={addCandidate}
        jobs={jobs}
        editing={Boolean(editingCandidateId)}
      />
      <CreateJobDialog
        open={jobDialogOpen}
        onClose={() => {
          setJobDialogOpen(false);
          setEditingJobId(null);
        }}
        newJob={jobForm}
        setNewJob={setJobForm}
        onSave={addJob}
        editing={Boolean(editingJobId)}
      />
      <ScheduleInterviewDialog
        open={interviewDialogOpen}
        onClose={() => setInterviewDialogOpen(false)}
        newInterview={interviewForm}
        setNewInterview={setInterviewForm}
        candidates={scheduleableCandidates}
        onSave={scheduleInterview}
      />

      <Dialog
        open={onboardingDialogOpen}
        onClose={() => setOnboardingDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Start onboarding for selected candidate</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              select
              required
              label="Selected candidate"
              value={onboardingForm.candidateId}
              onChange={(event) =>
                setOnboardingForm((current) => ({
                  ...current,
                  candidateId: event.target.value,
                }))
              }
            >
              {selectedCandidates.map((candidate) => (
                <MenuItem key={candidate.id} value={candidate.id}>
                  {candidate.name} · {candidate.position}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              required
              label="Joining date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={onboardingForm.joiningDate}
              onChange={(event) =>
                setOnboardingForm((current) => ({
                  ...current,
                  joiningDate: event.target.value,
                }))
              }
            />
            {!selectedCandidates.length && (
              <Alert severity="info">
                Move a candidate to Selected in the candidate profile before starting onboarding.
              </Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOnboardingDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={saving || !onboardingForm.candidateId || !onboardingForm.joiningDate}
            onClick={startOnboarding}
          >
            Create checklist
          </Button>
        </DialogActions>
      </Dialog>

      <CandidateDetailsDialog
        key={candidateDetails?.id || "candidate-details"}
        open={Boolean(candidateDetails)}
        candidate={candidateDetails}
        onClose={() => setCandidateDetails(null)}
        onSave={updateCandidate}
        onMoveToNextStage={(candidate) => {
          const nextStage = {
            Screening: "Shortlisted",
            Shortlisted: "Interview",
            Interview: "Selected",
          }[candidate.stage];
          if (nextStage) updateCandidateStage(candidate, nextStage);
        }}
      />

      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          Delete {deleteTarget?.type === "job" ? "job opening" : "candidate"}?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#66776f", fontSize: 13 }}>
            {deleteTarget?.type === "job"
              ? `“${deleteTarget?.item.title}” will be removed. Existing candidates will remain in the pipeline but will no longer be linked to this job.`
              : `“${deleteTarget?.item.name}” and their interview records will be permanently removed. Candidates with onboarding records cannot be deleted.`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} disabled={saving}>
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={confirmDelete}
            disabled={saving}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(createdEmployee)} onClose={() => setCreatedEmployee(null)} fullWidth maxWidth="sm">
        <DialogTitle>Employee account created</DialogTitle>
        <DialogContent>
          {createdEmployee && (
            <Stack spacing={1.5} sx={{ mt: 1 }}>
              <Alert severity="success">
                {createdEmployee.name} has been added to the employee list. Share these one-time credentials securely.
              </Alert>
              <TextField label="Employee ID" value={createdEmployee.employeeId} InputProps={{ readOnly: true }} />
              <TextField label="Username" value={createdEmployee.username} InputProps={{ readOnly: true }} />
              <TextField
                label="Temporary password"
                value={createdEmployee.temporaryPassword}
                InputProps={{ readOnly: true }}
                helperText="The employee will be required to change this password at first login."
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(createdEmployee?.temporaryPassword || "");
                setNotice({ open: true, message: "Temporary password copied.", severity: "success" });
              } catch {
                setNotice({ open: true, message: "Unable to copy the temporary password.", severity: "error" });
              }
            }}
          >
            Copy password
          </Button>
          <Button variant="contained" onClick={() => setCreatedEmployee(null)}>Done</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={notice.open}
        autoHideDuration={6000}
        onClose={() => setNotice((current) => ({ ...current, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={notice.severity}
          onClose={() => setNotice((current) => ({ ...current, open: false }))}
          sx={{ width: "100%" }}
        >
          {notice.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
