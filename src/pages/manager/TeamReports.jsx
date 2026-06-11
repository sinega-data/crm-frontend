import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  TextField,
  MenuItem,
  Avatar,
} from "@mui/material";

const mockTeamReports = [
  {
    id: 1,
    employeeName: "Arun Kumar",
    date: "2024-01-15",
    workDone: "Completed login module and fixed auth bugs",
    pendingWork: "Dashboard UI pending",
    blockers: "None",
    taskStatus: "done",
  },
  {
    id: 2,
    employeeName: "Priya Sharma",
    date: "2024-01-15",
    workDone: "Started working on employee report form",
    pendingWork: "Submit button logic pending",
    blockers: "API not ready from backend",
    taskStatus: "in_progress",
  },
  {
    id: 3,
    employeeName: "Karthik Raja",
    date: "2024-01-15",
    workDone: "Database schema design",
    pendingWork: "API development pending",
    blockers: "None",
    taskStatus: "done",
  },
  {
    id: 4,
    employeeName: "Divya Menon",
    date: "2024-01-15",
    workDone: "Nothing completed today",
    pendingWork: "All tasks pending",
    blockers: "System access issue",
    taskStatus: "pending",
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

const TeamReports = () => {
  const [filter, setFilter] = useState("all");
  const [reports] = useState(mockTeamReports);

  const filtered =
    filter === "all"
      ? reports
      : reports.filter((r) => r.taskStatus === filter);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
        padding: "40px 24px",
      }}
    >
      <Box sx={{ maxWidth: "760px", margin: "0 auto" }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#1a237e" }}
          >
            👥 Team Reports
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            View your team's daily work updates
          </Typography>
        </Box>

        {/* Filter */}
        <TextField
          select
          fullWidth
          label="Filter by Status"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              background: "rgba(255,255,255,0.5)",
            },
          }}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="done">Done</MenuItem>
          <MenuItem value="in_progress">In Progress</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
        </TextField>

        {/* Report Cards */}
        {filtered.map((report, index) => (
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
              {/* Employee Name and Status */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Avatar
                    sx={{
                      background:
                        "linear-gradient(135deg, #26c6da, #66bb6a)",
                      width: 36,
                      height: 36,
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {report.employeeName.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography
                      sx={{ fontWeight: 600, color: "#1a237e", fontSize: 15 }}
                    >
                      {report.employeeName}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#546e7a" }}>
                      📅 {report.date}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={statusLabel(report.taskStatus)}
                  color={statusColor(report.taskStatus)}
                  size="small"
                  sx={{ fontWeight: 600, borderRadius: "8px" }}
                />
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Work Done */}
              <Typography sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}>
                ✅ Work Done
              </Typography>
              <Typography sx={{ fontSize: 15, color: "#263238", mb: 2 }}>
                {report.workDone}
              </Typography>

              {/* Pending Work */}
              <Typography sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}>
                ⏳ Pending Work
              </Typography>
              <Typography sx={{ fontSize: 15, color: "#263238", mb: 2 }}>
                {report.pendingWork}
              </Typography>

              {/* Blockers */}
              <Typography sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}>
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

export default TeamReports;