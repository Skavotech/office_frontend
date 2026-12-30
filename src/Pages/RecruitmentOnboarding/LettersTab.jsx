import { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  Menu,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DescriptionIcon from "@mui/icons-material/Description";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import SendIcon from "@mui/icons-material/Send";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";

const initialLetters = [
  {
    id: 1,
    employee: "Sneha Patel",
    position: "QA Tester",
    letter: "Offer Letter",
    date: "10 Sep 2026",
    status: "Accepted",
  },
  {
    id: 2,
    employee: "Pooja Mehta",
    position: "Digital Marketing Executive",
    letter: "Offer Letter",
    date: "09 Sep 2026",
    status: "Pending",
  },
  {
    id: 3,
    employee: "Aman Shah",
    position: "Sales Executive",
    letter: "Joining Letter",
    date: "08 Sep 2026",
    status: "Completed",
  },
];

const tableSx = {
  minWidth: 850,
  "& .MuiTableHead-root": { backgroundColor: "#f8faf9" },
  "& .MuiTableHead-root .MuiTableCell-root": {
    py: 1.5,
    px: 1.8,
    borderBottom: "1px solid #e6ece8",
    color: "#718079",
    fontSize: 9.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.055em",
  },
  "& .MuiTableBody-root .MuiTableCell-root": {
    py: 1.5,
    px: 1.8,
    borderBottom: "1px solid #f0f3f1",
    color: "#53645d",
    fontSize: 12,
  },
};

const statusColor = (status) =>
  status === "Completed" || status === "Accepted" ? "success" : "warning";

const getLetterContent = (letter) => `Dear ${letter.employee},

This letter confirms your ${letter.letter.toLowerCase()} for the position of ${letter.position}.

Date: ${letter.date}
Status: ${letter.status}

Regards,
HR Department`;

export default function LettersTab() {
  const [letters, setLetters] = useState(initialLetters);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [generateOpen, setGenerateOpen] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [letterForm, setLetterForm] = useState({
    employee: "",
    position: "",
    letter: "Offer Letter",
  });

  const statuses = useMemo(
    () => Array.from(new Set(letters.map((item) => item.status))),
    [letters]
  );
  const filtered = useMemo(
    () =>
      letters.filter(
        (item) =>
          `${item.employee} ${item.position} ${item.letter}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (!status || item.status === status)
      ),
    [letters, search, status]
  );
  const { visibleRows, pagination } = useTablePagination(filtered);

  const handleGenerate = () => {
    if (!letterForm.employee.trim() || !letterForm.position.trim()) return;

    const newLetter = {
      id: Date.now(),
      employee: letterForm.employee.trim(),
      position: letterForm.position.trim(),
      letter: letterForm.letter,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Pending",
    };

    setLetters((current) => [newLetter, ...current]);
    setLetterForm({ employee: "", position: "", letter: "Offer Letter" });
    setGenerateOpen(false);
  };

  const handleDownload = (letter) => {
    const content = getLetterContent(letter);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${letter.employee}-${letter.letter}.txt`
      .replace(/[^a-z0-9.-]+/gi, "-")
      .toLowerCase();
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);
  };

  const handleSend = async (letter) => {
    const content = getLetterContent(letter);
    if (navigator.share) {
      await navigator.share({
        title: `${letter.letter} - ${letter.employee}`,
        text: content,
      });
      return;
    }

    const subject = encodeURIComponent(`${letter.letter} - ${letter.employee}`);
    const body = encodeURIComponent(content);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <Box
      sx={{
        border: "1px solid #e5ece8",
        borderRadius: "16px",
        overflow: "hidden",
        backgroundColor: "#fff",
        boxShadow: "0 8px 30px rgba(36, 58, 48, 0.055)",
      }}
    >
      <Box
        sx={{
          minHeight: 74,
          px: { xs: 2, md: 2.5 },
          py: 1.8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          borderBottom: "1px solid #edf1ef",
        }}
      >
        <Stack direction="row" spacing={1.4} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "11px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#edf7f1",
              color: "#2d7a5f",
            }}
          >
            <DescriptionOutlinedIcon />
          </Box>
          <Box>
            <Typography sx={{ color: "#24362f", fontSize: 15, fontWeight: 700 }}>
              Offer & Joining Letters
            </Typography>
            <Typography sx={{ color: "#899791", fontSize: 11, mt: 0.35 }}>
              Generate and manage employee letters
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: "wrap" }}>
          <TextField
            size="small"
            placeholder="Search letters..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{ width: { xs: "100%", sm: 205 }, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#94a39b", fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearch("")}>
                    <CloseIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />
          <Badge color="success" variant="dot" invisible={!status}>
            <Button
              size="small"
              onClick={(event) => setFilterAnchor(event.currentTarget)}
              startIcon={<FilterListIcon />}
              sx={{ height: 40, textTransform: "none", color: "#2d765c", backgroundColor: "#f1f7f4", border: "1px solid #dfece5", borderRadius: 2 }}
            >
              Filters
            </Button>
          </Badge>
          <Button
            variant="contained"
            size="small"
            startIcon={<DescriptionIcon />}
            onClick={() => setGenerateOpen(true)}
            sx={{ height: 40, borderRadius: 2, textTransform: "none", backgroundColor: "#2f7e5d" }}
          >
            Generate Letter
          </Button>
          <Chip label={`${filtered.length} of ${letters.length}`} size="small" sx={{ height: 30, backgroundColor: "#f1f7f4", color: "#2d765c", fontWeight: 700 }} />
        </Stack>
      </Box>

      <Menu anchorEl={filterAnchor} open={Boolean(filterAnchor)} onClose={() => setFilterAnchor(null)}>
        <Box sx={{ p: 2, width: 250 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select value={status} label="Status" onChange={(event) => setStatus(event.target.value)}>
              <MenuItem value="">All Statuses</MenuItem>
              {statuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </Select>
          </FormControl>
          <Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5 }}>
            <Button size="small" onClick={() => setStatus("")} disabled={!status}>Clear</Button>
            <Button size="small" variant="contained" onClick={() => setFilterAnchor(null)}>Done</Button>
          </Stack>
        </Box>
      </Menu>

      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={tableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Letter Type</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((letter) => (
              <TableRow key={letter.id} hover>
                <TableCell><Typography sx={{ color: "#293a35", fontSize: 12, fontWeight: 800 }}>{letter.employee}</Typography></TableCell>
                <TableCell>{letter.position}</TableCell>
                <TableCell>{letter.letter}</TableCell>
                <TableCell>{letter.date}</TableCell>
                <TableCell><Chip label={letter.status} size="small" color={statusColor(letter.status)} variant="outlined" /></TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.25} alignItems="center">
                    <IconButton
                      size="small"
                      onClick={() => handleDownload(letter)}
                      aria-label={`Download ${letter.letter} for ${letter.employee}`}
                      sx={{ color: "#2d765c" }}
                    >
                      <DownloadIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleSend(letter)}
                      aria-label={`Send ${letter.letter} for ${letter.employee}`}
                      sx={{ color: "#54739a" }}
                    >
                      <SendIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                    <Button
                      size="small"
                      startIcon={<VisibilityIcon />}
                      onClick={() => setSelectedLetter(letter)}
                      sx={{ textTransform: "none" }}
                    >
                      View
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}

      <Dialog open={generateOpen} onClose={() => setGenerateOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ borderBottom: "1px solid #e7ece9", background: "linear-gradient(135deg, #f3faf7 0%, #ffffff 70%)" }}>
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#293a35" }}>Generate Letter</Typography>
          <Typography sx={{ mt: 0.35, fontSize: 11, color: "#899791" }}>Create a new offer or joining letter</Typography>
        </DialogTitle>
        <DialogContent sx={{ py: 2.5 }}>
          <Stack spacing={2}>
            <TextField fullWidth size="small" label="Employee" value={letterForm.employee} onChange={(event) => setLetterForm({ ...letterForm, employee: event.target.value })} />
            <TextField fullWidth size="small" label="Position" value={letterForm.position} onChange={(event) => setLetterForm({ ...letterForm, position: event.target.value })} />
            <FormControl fullWidth size="small">
              <InputLabel>Letter Type</InputLabel>
              <Select value={letterForm.letter} label="Letter Type" onChange={(event) => setLetterForm({ ...letterForm, letter: event.target.value })}>
                <MenuItem value="Offer Letter">Offer Letter</MenuItem>
                <MenuItem value="Joining Letter">Joining Letter</MenuItem>
                <MenuItem value="Experience Letter">Experience Letter</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 1.8, borderTop: "1px solid #e7ece9" }}>
          <Button onClick={() => setGenerateOpen(false)} sx={{ textTransform: "none" }}>Cancel</Button>
          <Button variant="contained" onClick={handleGenerate} disabled={!letterForm.employee.trim() || !letterForm.position.trim()} sx={{ textTransform: "none", backgroundColor: "#2f7e5d" }}>
            Generate Letter
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(selectedLetter)} onClose={() => setSelectedLetter(null)} fullWidth maxWidth="sm">
        {selectedLetter && (
          <>
            <DialogTitle sx={{ borderBottom: "1px solid #e7ece9", background: "linear-gradient(135deg, #f3faf7 0%, #ffffff 70%)" }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#293a35" }}>{selectedLetter.letter}</Typography>
                  <Typography sx={{ mt: 0.35, fontSize: 11, color: "#899791" }}>Letter details</Typography>
                </Box>
                <IconButton size="small" onClick={() => setSelectedLetter(null)}><CloseIcon /></IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent sx={{ py: 2.5 }}>
              <Stack spacing={1.5}>
                <Typography><strong>Employee:</strong> {selectedLetter.employee}</Typography>
                <Typography><strong>Position:</strong> {selectedLetter.position}</Typography>
                <Typography><strong>Letter Type:</strong> {selectedLetter.letter}</Typography>
                <Typography><strong>Date:</strong> {selectedLetter.date}</Typography>
                <Stack direction="row" spacing={1} alignItems="center"><Typography><strong>Status:</strong></Typography><Chip label={selectedLetter.status} size="small" color={statusColor(selectedLetter.status)} variant="outlined" /></Stack>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 1.8, borderTop: "1px solid #e7ece9" }}>
              <Button onClick={() => setSelectedLetter(null)} sx={{ textTransform: "none" }}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
