import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

const statusColor = {
  "In Progress": "warning",
  Completed: "success",
  Pending: "warning",
  Verified: "success",
  Rejected: "error",
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "NA";

export default function OnboardingTab({
  onboarding,
  loading,
  onCreate,
  onTaskChange,
  onDocumentLinkSave,
  onDocumentReview,
  onDocumentDownload,
  onComplete,
}) {
  const [search, setSearch] = useState("");
  const [reviewNotes, setReviewNotes] = useState({});
  const [documentLinks, setDocumentLinks] = useState({});

  const visibleOnboarding = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return onboarding;
    return onboarding.filter((item) =>
      `${item.employee} ${item.position} ${item.department} ${item.email}`
        .toLowerCase()
        .includes(query)
    );
  }, [onboarding, search]);

  return (
    <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          p: { xs: 2, sm: 2.5 },
          borderBottom: "1px solid #edf1ef",
        }}
      >
        <Box>
          <Typography sx={{ color: "#293a35", fontWeight: 700, fontSize: 15 }}>
            Employee onboarding
          </Typography>
          <Typography sx={{ mt: 0.4, color: "#899791", fontSize: 11 }}>
            Track tasks and review each new hire’s documents in their onboarding record.
          </Typography>
        </Box>
        <TextField
          size="small"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search onboarding"
          inputProps={{ "aria-label": "Search onboarding" }}
          sx={{ width: { xs: "100%", sm: 260 } }}
        />
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={onCreate}
          disabled={loading}
          sx={{ whiteSpace: "nowrap" }}
        >
          Start onboarding
        </Button>
      </Box>

      <Box sx={{ p: { xs: 1.5, sm: 2.5 } }}>
        {loading && <LinearProgress sx={{ mb: 2 }} />}
        {visibleOnboarding.length ? (
          <Grid container spacing={2}>
            {visibleOnboarding.map((item) => {
              const isCompleted = item.status === "Completed";
              const canComplete =
                item.candidateStage === "Selected" &&
                item.taskSummary?.completed === item.taskSummary?.total &&
                item.documentSummary?.verified === item.documentSummary?.total;

              return (
                <Grid item xs={12} key={item.id}>
                  <Card variant="outlined" sx={{ borderRadius: 2.5 }}>
                    <CardContent sx={{ p: { xs: 1.8, sm: 2.5 } }}>
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems={{ xs: "stretch", sm: "flex-start" }}
                        spacing={2}
                      >
                        <Stack direction="row" spacing={1.4} alignItems="center">
                          <Avatar sx={{ bgcolor: "#e9f5ef", color: "#2f7e5d", fontWeight: 700 }}>
                            {getInitials(item.employee)}
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: "#293a35", fontWeight: 700 }}>
                              {item.employee}
                            </Typography>
                            <Typography sx={{ color: "#718078", fontSize: 12 }}>
                              {item.position} · {item.department}
                            </Typography>
                            <Typography sx={{ color: "#899791", fontSize: 11 }}>
                              Joining date: {item.joiningDate} · {item.email}
                            </Typography>
                          </Box>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip
                            label={item.status}
                            color={statusColor[item.status] || "default"}
                            size="small"
                            variant="outlined"
                          />
                          {isCompleted && item.employeeUserId && (
                            <Chip
                              label="Employee account created"
                              color="success"
                              size="small"
                              icon={<VerifiedUserOutlinedIcon />}
                            />
                          )}
                        </Stack>
                      </Stack>

                      <Box sx={{ mt: 2 }}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.6 }}>
                          <Typography sx={{ fontSize: 11, color: "#718078", fontWeight: 600 }}>
                            Completion
                          </Typography>
                          <Typography sx={{ fontSize: 11, color: "#2f7e5d", fontWeight: 700 }}>
                            {item.progress}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={item.progress}
                          sx={{
                            height: 7,
                            borderRadius: 5,
                            bgcolor: "#eaf1ed",
                            "& .MuiLinearProgress-bar": { bgcolor: "#2f7e5d" },
                          }}
                        />
                      </Box>

                      <Grid container spacing={2} sx={{ mt: 0.5 }}>
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 1.8, border: "1px solid #e7eeea", borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                              <Stack direction="row" spacing={0.8} alignItems="center">
                                <FactCheckOutlinedIcon sx={{ color: "#2f7e5d", fontSize: 19 }} />
                                <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#35463f" }}>
                                  Onboarding tasks
                                </Typography>
                              </Stack>
                              <Chip
                                size="small"
                                label={`${item.taskSummary?.completed || 0}/${item.taskSummary?.total || 0}`}
                              />
                            </Stack>
                            <Stack spacing={0.4}>
                              {item.tasks.map((task) => (
                                <Stack
                                  key={task.id}
                                  direction="row"
                                  alignItems="center"
                                  sx={{ minHeight: 34 }}
                                >
                                  <Checkbox
                                    size="small"
                                    checked={Boolean(task.completed)}
                                    disabled={loading || isCompleted}
                                    onChange={(event) =>
                                      onTaskChange(task.id, event.target.checked)
                                    }
                                    inputProps={{ "aria-label": task.task }}
                                  />
                                  <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography
                                      sx={{
                                        fontSize: 11,
                                        color: task.completed ? "#899791" : "#35463f",
                                        textDecoration: task.completed ? "line-through" : "none",
                                      }}
                                    >
                                      {task.task}
                                    </Typography>
                                    <Typography sx={{ color: "#9aa69f", fontSize: 10 }}>
                                      {task.category} · {task.responsible}
                                    </Typography>
                                  </Box>
                                  {task.completed && (
                                    <CheckCircleOutlineRoundedIcon
                                      sx={{ color: "#2f7e5d", fontSize: 17 }}
                                    />
                                  )}
                                </Stack>
                              ))}
                            </Stack>
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 1.8, border: "1px solid #e7eeea", borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                              <Stack direction="row" spacing={0.8} alignItems="center">
                                <VerifiedUserOutlinedIcon sx={{ color: "#2f7e5d", fontSize: 19 }} />
                                <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#35463f" }}>
                                  Employee documents 
                                </Typography>
                              </Stack>
                              <Chip
                                size="small"
                                label={`${item.documentSummary?.verified || 0}/${item.documentSummary?.total || 0} verified`}
                              />
                            </Stack>
                            <Stack spacing={1.3}>
                              {item.documents.map((document) => {
                                const documentUrl =
                                  documentLinks[document.id] ??
                                  document.documentUrl ??
                                  "";
                                const hasDocument = Boolean(
                                  document.documentUrl || document.fileName
                                );
                                const isWebLink = /^https?:\/\//i.test(documentUrl);

                                return (
                                  <Box
                                    key={document.id}
                                    sx={{ p: 1.2, borderRadius: 1.6, bgcolor: "#fafcfb", border: "1px solid #edf1ef" }}
                                  >
                                    <Stack
                                      direction={{ xs: "column", sm: "row" }}
                                      justifyContent="space-between"
                                      alignItems={{ xs: "stretch", sm: "center" }}
                                      spacing={0.7}
                                    >
                                      <Box sx={{ minWidth: 0 }}>
                                        <Stack direction="row" spacing={0.8} alignItems="center" flexWrap="wrap">
                                          <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#35463f" }}>
                                            {document.documentType}
                                          </Typography>
                                          <Chip
                                            size="small"
                                            label={hasDocument ? document.status : "Missing"}
                                            color={statusColor[document.status] || "default"}
                                            variant="outlined"
                                          />
                                        </Stack>
                                        <Typography
                                          title={document.documentUrl || document.fileName || ""}
                                          sx={{
                                            mt: 0.35,
                                            color: document.status === "Rejected" ? "#c62828" : "#899791",
                                            fontSize: 10,
                                            overflowWrap: "anywhere",
                                          }}
                                        >
                                          {document.reviewNote || document.documentUrl || document.fileName || "No link added"}
                                        </Typography>
                                      </Box>
                                      <Stack direction="row" spacing={0.5} alignItems="center" flexWrap="wrap">
                                        {isWebLink && (
                                          <Button
                                            size="small"
                                            component="a"
                                            href={documentUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            startIcon={<LinkRoundedIcon />}
                                          >
                                            Open link
                                          </Button>
                                        )}
                                        {!document.documentUrl && document.fileName && (
                                          <Button
                                            size="small"
                                            onClick={() =>
                                              onDocumentDownload(document.id, document.fileName)
                                            }
                                            startIcon={<DownloadOutlinedIcon />}
                                            disabled={loading}
                                          >
                                            View existing file
                                          </Button>
                                        )}
                                      </Stack>
                                    </Stack>
                                    {!isCompleted && (
                                      <Stack spacing={0.8} sx={{ mt: 0.8 }}>
                                        <TextField
                                          size="small"
                                          type="url"
                                          label="Document link"
                                          placeholder="https://drive.google.com/..."
                                          value={documentUrl}
                                          onChange={(event) =>
                                            setDocumentLinks((current) => ({
                                              ...current,
                                              [document.id]: event.target.value,
                                            }))
                                          }
                                          helperText="Paste a shareable Google Drive or other HTTPS link. Check that reviewers have access."
                                          fullWidth
                                        />
                                        <Stack
                                          direction={{ xs: "column", sm: "row" }}
                                          spacing={0.8}
                                        >
                                          <Button
                                            size="small"
                                            variant="outlined"
                                            startIcon={<LinkRoundedIcon />}
                                            disabled={loading || !documentUrl.trim()}
                                            onClick={() =>
                                              onDocumentLinkSave(
                                                document.id,
                                                documentUrl.trim()
                                              )
                                            }
                                          >
                                            {document.documentUrl ? "Update link" : "Save link"}
                                          </Button>
                                          <TextField
                                            size="small"
                                            value={reviewNotes[document.id] ?? document.reviewNote ?? ""}
                                            onChange={(event) =>
                                              setReviewNotes((current) => ({
                                                ...current,
                                                [document.id]: event.target.value,
                                              }))
                                            }
                                            placeholder="Reviewer note (optional)"
                                            sx={{ flex: 1 }}
                                          />
                                          <Button
                                            size="small"
                                            color="error"
                                            disabled={loading || !hasDocument}
                                            onClick={() =>
                                              onDocumentReview(
                                                document.id,
                                                "Rejected",
                                                reviewNotes[document.id] || ""
                                              )
                                            }
                                          >
                                            Reject
                                          </Button>
                                          <Button
                                            size="small"
                                            variant="contained"
                                            disabled={loading || !hasDocument}
                                            onClick={() =>
                                              onDocumentReview(
                                                document.id,
                                                "Verified",
                                                reviewNotes[document.id] || ""
                                              )
                                            }
                                          >
                                            Verify
                                          </Button>
                                        </Stack>
                                      </Stack>
                                    )}
                                  </Box>
                                );
                              })}
                            </Stack>
                          </Box>
                        </Grid>
                      </Grid>

                      {!isCompleted && (
                        <>
                          <Divider sx={{ my: 2 }} />
                          <Stack
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            alignItems={{ xs: "stretch", sm: "center" }}
                            spacing={1}
                          >
                            <Typography sx={{ color: "#718078", fontSize: 11 }}>
                              Hire action creates an active employee account with a one-time temporary password.
                            </Typography>
                            <Button
                              variant="contained"
                              startIcon={<PersonAddAlt1OutlinedIcon />}
                              disabled={loading || !canComplete}
                              onClick={() => onComplete(item.id)}
                              sx={{ flexShrink: 0 }}
                            >
                              Complete & add employee
                            </Button>
                          </Stack>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <Box sx={{ py: 7, textAlign: "center" }}>
            <Typography sx={{ color: "#35463f", fontSize: 14, fontWeight: 700 }}>
              {search ? "No onboarding records match your search" : "No onboarding started"}
            </Typography>
            <Typography sx={{ mt: 0.5, color: "#899791", fontSize: 12 }}>
              Select a candidate first, then start their onboarding from the candidate pipeline.
            </Typography>
          </Box>
        )}
      </Box>
    </Card>
  );
}
