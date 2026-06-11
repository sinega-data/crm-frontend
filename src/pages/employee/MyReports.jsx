import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
} from "@mui/material";

const mockReports = [
  {
    id: 1,
    date: "2024-01-15",
    workDone: "Completed login module and fixed auth bugs",
    pendingWork: "Dashboard UI pending",
    blockers: "None",
    taskStatus: "done",
  },
  {
    id: 2,
    date: "2024-01-14",
    workDone: "Started working on employee report form",
    pendingWork: "Submit button logic pending",
    blockers: "API not ready from backend",
    taskStatus: "in_progress",
  },
  {
    id: 3,
    date: "2024-01-13",
    workDone: "Project setup and folder structure",
    pendingWork: "Component creation pending",
    blockers: "None",
    taskStatus: "done",
  },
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

const MyReports = () => {
  const [reports] = useState(mockReports);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
        padding: "40px 24px",
      }}
    >
      <Box sx={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#1a237e" }}
          >
            📄 My Reports
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            Your previously submitted daily reports
          </Typography>
        </Box>

        {/* Report Cards */}
        {reports.map((report, index) => (
          <Card
            key={report.id}
            sx={{
              mb: 3,
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.6)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.6)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              animation: `fadeSlideUp 0.4s ease forwards`,
              animationDelay: `${index * 0.1}s`,
              opacity: 0,
              "@keyframes fadeSlideUp": {
                from: { opacity: 0, transform: "translateY(20px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            <CardContent sx={{ padding: "24px" }}>
              {/* Date and Status */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Typography
                  sx={{ fontWeight: 600, color: "#1a237e", fontSize: 15 }}
                >
                  📅 {report.date}
                </Typography>
                <Chip
                  label={statusLabel(report.taskStatus)}
                  color={statusColor(report.taskStatus)}
                  size="small"
                  sx={{ fontWeight: 600, borderRadius: "8px" }}
                />
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Work Done */}
              <Typography
                sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}
              >
                ✅ Work Done
              </Typography>
              <Typography sx={{ fontSize: 15, color: "#263238", mb: 2 }}>
                {report.workDone}
              </Typography>

              {/* Pending Work */}
              <Typography
                sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}
              >
                ⏳ Pending Work
              </Typography>
              <Typography sx={{ fontSize: 15, color: "#263238", mb: 2 }}>
                {report.pendingWork}
              </Typography>

              {/* Blockers */}
              <Typography
                sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}
              >
                🚧 Blockers
              </Typography>
              <Typography sx={{ fontSize: 15, color: "#263238" }}>
                {report.blockers}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default MyReports;