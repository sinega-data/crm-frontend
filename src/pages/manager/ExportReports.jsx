import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Divider,
  Chip,
} from "@mui/material";

const mockReports = [
  { id: 1, employeeName: "Arun Kumar", date: "2024-01-15", workDone: "Completed login module", pendingWork: "Dashboard UI", blockers: "None", taskStatus: "done" },
  { id: 2, employeeName: "Priya Sharma", date: "2024-01-15", workDone: "Report form UI", pendingWork: "Submit logic", blockers: "API not ready", taskStatus: "in_progress" },
  { id: 3, employeeName: "Karthik Raja", date: "2024-01-14", workDone: "Database schema", pendingWork: "API development", blockers: "None", taskStatus: "done" },
  { id: 4, employeeName: "Divya Menon", date: "2024-01-14", workDone: "Nothing completed", pendingWork: "All tasks pending", blockers: "System access issue", taskStatus: "pending" },
];

const statusColor = (status) => {
  if (status === "done") return "success";
  if (status === "in_progress") return "warning";
  return "error";
};

const statusLabel = (status) => {
  if (status === "done") return "Done";
  if (status === "in_progress") return "In Progress";
  return "Pending";
};

const ExportReports = () => {
  const [exported, setExported] = useState(false);

  const handleExportCSV = () => {
    const headers = ["Employee", "Date", "Work Done", "Pending Work", "Blockers", "Status"];
    const rows = mockReports.map((r) => [r.employeeName, r.date, r.workDone, r.pendingWork, r.blockers, statusLabel(r.taskStatus)]);
    const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "team_reports.csv";
    a.click();
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)", padding: "40px 24px" }}>
      <Box sx={{ maxWidth: "760px", margin: "0 auto" }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1a237e" }}>📤 Export Reports</Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>Download team reports as CSV</Typography>
        </Box>

        {/* Export Button */}
        <Button
          fullWidth variant="contained"
          onClick={handleExportCSV}
          sx={{ borderRadius: "12px", padding: "14px", background: "linear-gradient(135deg, #26c6da, #66bb6a)", fontWeight: 700, fontSize: 16, textTransform: "none", mb: 4, boxShadow: "0 4px 15px rgba(38,198,218,0.4)", "&:hover": { transform: "translateY(-2px)", background: "linear-gradient(135deg, #00acc1, #43a047)" } }}
        >
          {exported ? "✅ Exported!" : "⬇️ Export as CSV"}
        </Button>

        {/* Preview */}
        <Typography sx={{ fontWeight: 600, color: "#1a237e", mb: 2 }}>Preview</Typography>
        {mockReports.map((report, index) => (
          <Card key={report.id} sx={{ mb: 3, borderRadius: "20px", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", animation: `fadeSlideUp 0.4s ease forwards`, animationDelay: `${index * 0.1}s`, opacity: 0, "@keyframes fadeSlideUp": { from: { opacity: 0, transform: "translateY(20px)" }, to: { opacity: 1, transform: "translateY(0)" } } }}>
            <CardContent sx={{ padding: "20px" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Typography sx={{ fontWeight: 600, color: "#1a237e", fontSize: 15 }}>{report.employeeName}</Typography>
                <Chip label={statusLabel(report.taskStatus)} color={statusColor(report.taskStatus)} size="small" sx={{ fontWeight: 600, borderRadius: "8px" }} />
              </Box>
              <Divider sx={{ mb: 1.5 }} />
              <Typography sx={{ fontSize: 13, color: "#546e7a" }}>📅 {report.date}</Typography>
              <Typography sx={{ fontSize: 14, color: "#263238", mt: 0.5 }}>✅ {report.workDone}</Typography>
              <Typography sx={{ fontSize: 14, color: "#263238", mt: 0.5 }}>⏳ {report.pendingWork}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default ExportReports;