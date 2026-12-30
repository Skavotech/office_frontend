import { useMemo, useState } from "react";
import {
  Badge, Box, Button, Chip, FormControl, IconButton, InputAdornment,
  InputLabel, Menu, MenuItem, Select, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography, Dialog,
  DialogTitle, DialogContent, DialogActions,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";

const documents = [
  { id: 1, candidate: "Sneha Patel", document: "Aadhaar Card", type: "Identity", status: "Verified", uploaded: "12 Sep 2026" },
  { id: 2, candidate: "Sneha Patel", document: "PAN Card", type: "Identity", status: "Verified", uploaded: "12 Sep 2026" },
  { id: 3, candidate: "Pooja Mehta", document: "Education Certificate", type: "Education", status: "Pending", uploaded: "11 Sep 2026" },
  { id: 4, candidate: "Aman Shah", document: "Bank Details", type: "Banking", status: "Pending", uploaded: "10 Sep 2026" },
];

const tableSx = {
  minWidth: 850,
  "& .MuiTableHead-root": { backgroundColor: "#f8faf9" },
  "& .MuiTableHead-root .MuiTableCell-root": { py: 1.5, px: 1.8, borderBottom: "1px solid #e6ece8", color: "#718079", fontSize: 9.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.055em" },
  "& .MuiTableBody-root .MuiTableCell-root": { py: 1.5, px: 1.8, borderBottom: "1px solid #f0f3f1", color: "#53645d", fontSize: 12 },
  "& .MuiTableBody-root .MuiTableRow-root:hover": { backgroundColor: "#fbfdfc" },
};

export default function DocumentsTab() {
  const [documentList, setDocumentList] = useState(documents);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    candidate: "",
    document: "",
    type: "Identity",
    fileName: "",
  });
  const statuses = useMemo(() => Array.from(new Set(documentList.map((item) => item.status))), [documentList]);
  const filtered = useMemo(() => documentList.filter((item) =>
    `${item.candidate} ${item.document} ${item.type}`.toLowerCase().includes(search.toLowerCase()) &&
    (!status || item.status === status)
  ), [documentList, search, status]);
  const activeFilters = status ? 1 : 0;
  const { visibleRows, pagination } = useTablePagination(filtered);
  const getInitials = (name) =>
    name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const handleUpload = () => {
    if (!uploadForm.candidate.trim() || !uploadForm.document.trim() || !uploadForm.fileName) {
      return;
    }
    setDocumentList((current) => [
      {
        id: Date.now(),
        ...uploadForm,
        status: "Pending",
        uploaded: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      },
      ...current,
    ]);
    setUploadForm({ candidate: "", document: "", type: "Identity", fileName: "" });
    setUploadOpen(false);
  };

  return (
    <Box sx={{ border: "1px solid #e5ece8", borderRadius: "16px", overflow: "hidden", backgroundColor: "#fff", boxShadow: "0 8px 30px rgba(36, 58, 48, 0.055)" }}>
      <Box sx={{ minHeight: 74, px: { xs: 2, md: 2.5 }, py: 1.8, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap", borderBottom: "1px solid #edf1ef", background: "linear-gradient(180deg, #fff 0%, #fbfdfc 100%)" }}>
        <Stack direction="row" spacing={1.4} alignItems="center">
          <Box sx={{ width: 40, height: 40, borderRadius: "11px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#edf7f1", color: "#2d7a5f", border: "1px solid #dceee4" }}><DescriptionOutlinedIcon sx={{ fontSize: 21 }} /></Box>
          <Box><Typography sx={{ color: "#24362f", fontSize: 15, fontWeight: 700 }}>Candidate & Employee Documents</Typography><Typography sx={{ color: "#899791", fontSize: 11, mt: 0.35 }}>Manage verification documents</Typography></Box>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: "wrap", justifyContent: "flex-end" }}>
          <TextField size="small" placeholder="Search documents..." value={search} onChange={(e) => setSearch(e.target.value)} sx={{ width: { xs: "100%", sm: 205 }, "& .MuiOutlinedInput-root": { borderRadius: 2 } }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "#94a39b", fontSize: 18 }} /></InputAdornment>, endAdornment: search && <InputAdornment position="end"><IconButton size="small" onClick={() => setSearch("")}><CloseIcon sx={{ fontSize: 14 }} /></IconButton></InputAdornment> }} />
          <Badge color="success" variant="dot" invisible={!activeFilters}><Button size="small" onClick={(e) => setFilterAnchor(e.currentTarget)} startIcon={<FilterListIcon sx={{ fontSize: 17 }} />} sx={{ height: 40, textTransform: "none", fontWeight: 700, color: "#2d765c", backgroundColor: "#f1f7f4", border: "1px solid #dfece5", borderRadius: 2 }}>Filters{activeFilters ? ` (${activeFilters})` : ""}</Button></Badge>
          <Button onClick={() => setUploadOpen(true)} variant="contained" size="small" startIcon={<UploadFileIcon />} sx={{ height: 40, borderRadius: 2, textTransform: "none", fontWeight: 700, backgroundColor: "#2f7e5d" }}>Upload Document</Button>
          <Chip label={`${filtered.length} of ${documentList.length}`} size="small" sx={{ height: 30, borderRadius: "8px", backgroundColor: "#f1f7f4", border: "1px solid #dfece5", color: "#2d765c", fontSize: 10.5, fontWeight: 700 }} />
        </Stack>
      </Box>
      <Menu anchorEl={filterAnchor} open={Boolean(filterAnchor)} onClose={() => setFilterAnchor(null)}>
        <Box sx={{ px: 2, py: 1.6, width: 250 }}><Typography sx={{ mb: 1.4, fontSize: 10.5, fontWeight: 700, color: "#708078", textTransform: "uppercase" }}>Filter Documents</Typography><FormControl fullWidth size="small"><InputLabel>Status</InputLabel><Select value={status} label="Status" onChange={(e) => setStatus(e.target.value)}><MenuItem value="">All Statuses</MenuItem>{statuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select></FormControl><Stack direction="row" justifyContent="space-between" sx={{ mt: 1.6 }}><Button size="small" onClick={() => setStatus("")} disabled={!status} sx={{ textTransform: "none" }}>Clear</Button><Button size="small" variant="contained" onClick={() => setFilterAnchor(null)} sx={{ textTransform: "none", backgroundColor: "#2d765c" }}>Done</Button></Stack></Box>
      </Menu>
      <TableContainer sx={{ overflowX: "auto" }}><Table sx={tableSx}><TableHead><TableRow><TableCell>Candidate / Employee</TableCell><TableCell>Document</TableCell><TableCell>Type</TableCell><TableCell>Uploaded</TableCell><TableCell>Status</TableCell><TableCell>Action</TableCell></TableRow></TableHead><TableBody>{visibleRows.map((doc) => <TableRow key={doc.id} hover><TableCell><Stack direction="row" spacing={1.1} alignItems="center"><Box sx={{ width: 34, height: 34, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #eaf7f0 0%, #dcefe7 100%)", border: "1px solid #cdebd9", color: "#2f7e5d", fontSize: 10, fontWeight: 800, flexShrink: 0 }}>{getInitials(doc.candidate)}</Box><Box sx={{ minWidth: 0 }}><Typography sx={{ color: "#293a35", fontSize: 12, fontWeight: 800, whiteSpace: "nowrap" }}>{doc.candidate}</Typography><Typography sx={{ color: "#899791", fontSize: 10 }}>{doc.type}</Typography></Box></Stack></TableCell><TableCell>{doc.document}</TableCell><TableCell>{doc.type}</TableCell><TableCell>{doc.uploaded}</TableCell><TableCell><Chip label={doc.status} size="small" color={doc.status === "Verified" ? "success" : "warning"} variant="outlined" /></TableCell><TableCell><IconButton size="small"><VisibilityIcon fontSize="small" /></IconButton></TableCell></TableRow>)}</TableBody></Table></TableContainer>
      {pagination}
      <Dialog open={uploadOpen} onClose={() => setUploadOpen(false)} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: 3, border: "1px solid #e5ebe7", boxShadow: "0 24px 70px rgba(36, 57, 49, 0.18)" } }}>
        <DialogTitle sx={{ borderBottom: "1px solid #e7ece9", background: "linear-gradient(135deg, #f3faf7 0%, #ffffff 70%)" }}>
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#293a35" }}>Upload Document</Typography>
          <Typography sx={{ mt: 0.35, fontSize: 11, color: "#899791" }}>Add a candidate or employee verification document</Typography>
        </DialogTitle>
        <DialogContent sx={{ py: 2.5 }}>
          <Stack spacing={2}>
            <TextField fullWidth size="small" label="Candidate / Employee" value={uploadForm.candidate} onChange={(e) => setUploadForm({ ...uploadForm, candidate: e.target.value })} />
            <TextField fullWidth size="small" label="Document Name" value={uploadForm.document} onChange={(e) => setUploadForm({ ...uploadForm, document: e.target.value })} />
            <FormControl fullWidth size="small"><InputLabel>Document Type</InputLabel><Select value={uploadForm.type} label="Document Type" onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })}><MenuItem value="Identity">Identity</MenuItem><MenuItem value="Education">Education</MenuItem><MenuItem value="Banking">Banking</MenuItem><MenuItem value="Employment">Employment</MenuItem></Select></FormControl>
            <Button component="label" variant="outlined" startIcon={<AttachFileIcon />} sx={{ justifyContent: "flex-start", borderColor: "#cfe2d8", color: "#2f7e5d", textTransform: "none" }}>
              {uploadForm.fileName || "Choose file"}
              <input hidden type="file" onChange={(e) => setUploadForm({ ...uploadForm, fileName: e.target.files?.[0]?.name || "" })} />
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 1.8, borderTop: "1px solid #e7ece9" }}>
          <Button onClick={() => setUploadOpen(false)} sx={{ textTransform: "none", color: "#60736a" }}>Cancel</Button>
          <Button variant="contained" onClick={handleUpload} disabled={!uploadForm.candidate.trim() || !uploadForm.document.trim() || !uploadForm.fileName} sx={{ textTransform: "none", backgroundColor: "#2f7e5d" }}>Upload Document</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
