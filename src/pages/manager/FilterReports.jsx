import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  Avatar,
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

const FilterReports = () => {
  const [employee, setEmployee] = useState("all");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = mockReports.filter((r) => {
    const matchEmployee = employee === "all" || r.employeeName === employee;
    const matchDate = date === "" || r.date === date;
    const matchStatus = status === "all" || r.taskStatus === status;
    return matchEmployee && matchDate && matchStatus;
  });

  const employees = [...new Set(mockReports.map((r) => r.employeeName))];

  const filterStyle = {
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    background: "rgba(255,255,255,0.5)",
    fontSize: "15px",
    color: "#263238",
    outline: "none",
    cursor: "pointer",
    width: "100%",
    boxSizing: "border-box",
  };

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
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1a237e" }}>
            🔍 Filter Reports
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            Filter reports by employee, date and status
          </Typography>
        </Box>

        {/* Filters */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 2,
            mb: 3,
          }}
        >
          {/* Employee Filter */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography sx={{ fontSize: 13, color: "#546e7a", ml: 0.5 }}>
              Employee
            </Typography>
            <select
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              style={filterStyle}
            >
              <option value="all">All Employees</option>
              {employees.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </Box>

          {/* Date Filter */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography sx={{ fontSize: 13, color: "#546e7a", ml: 0.5 }}>
              Date
            </Typography>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={filterStyle}
            />
          </Box>

          {/* Status Filter */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography sx={{ fontSize: 13, color: "#546e7a", ml: 0.5 }}>
              Status
            </Typography>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={filterStyle}
            >
              <option value="all">All</option>
              <option value="done">Done</option>
              <option value="in_progress">In Progress</option>
              <option value="pending">Pending</option>
            </select>
          </Box>
        </Box>

        {/* Results */}
        {filtered.length === 0 ? (
          <Typography sx={{ textAlign: "center", color: "#546e7a", mt: 4 }}>
            No reports found.
          </Typography>
        ) : (
          filtered.map((report, index) => (
            <Card
              key={report.id}
              sx={{
                mb: 3,
                borderRadius: "20px",
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(20px)",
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
                        background: "linear-gradient(135deg, #26c6da, #66bb6a)",
                        width: 36,
                        height: 36,
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {report.employeeName.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography sx={{ fontWeight: 600, color: "#1a237e", fontSize: 15 }}>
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

                <Typography sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}>
                  ✅ Work Done
                </Typography>
                <Typography sx={{ fontSize: 15, color: "#263238", mb: 2 }}>
                  {report.workDone}
                </Typography>

                <Typography sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}>
                  ⏳ Pending Work
                </Typography>
                <Typography sx={{ fontSize: 15, color: "#263238", mb: 2 }}>
                  {report.pendingWork}
                </Typography>

                <Typography sx={{ fontSize: 13, color: "#546e7a", mb: 0.5 }}>
                  🚧 Blockers
                </Typography>
                <Typography sx={{ fontSize: 15, color: "#263238" }}>
                  {report.blockers}
                </Typography>
              </CardContent>
            </Card>
          ))
        )}
      </Box>
    </Box>
  );
};

export default FilterReports;