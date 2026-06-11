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

const mockPendingTasks = [
  {
    id: 1,
    employeeName: "Divya Menon",
    taskName: "Complete API Integration",
    dueDate: "2024-01-13",
    priority: "high",
    daysOverdue: 2,
  },
  {
    id: 2,
    employeeName: "Priya Sharma",
    taskName: "Submit Report Form UI",
    dueDate: "2024-01-14",
    priority: "high",
    daysOverdue: 1,
  },
  {
    id: 3,
    employeeName: "Arun Kumar",
    taskName: "Dashboard UI Design",
    dueDate: "2024-01-15",
    priority: "medium",
    daysOverdue: 0,
  },
  {
    id: 4,
    employeeName: "Karthik Raja",
    taskName: "Database Optimization",
    dueDate: "2024-01-16",
    priority: "low",
    daysOverdue: 0,
  },
];

const priorityColor = (priority) => {
  if (priority === "high") return "error";
  if (priority === "medium") return "warning";
  return "success";
};

const PendingTasks = () => {
  const [tasks] = useState(mockPendingTasks);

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
            ⏳ Pending Tasks
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            Track overdue and pending work across your team
          </Typography>
        </Box>

        {/* Summary Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 2,
            mb: 4,
          }}
        >
          {[
            { label: "Total Pending", value: tasks.length, color: "#1a237e" },
            {
              label: "Overdue",
              value: tasks.filter((t) => t.daysOverdue > 0).length,
              color: "#c62828",
            },
            {
              label: "Due Today",
              value: tasks.filter((t) => t.daysOverdue === 0).length,
              color: "#e65100",
            },
          ].map((stat, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: "16px",
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.6)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                textAlign: "center",
                padding: "16px",
              }}
            >
              <Typography
                sx={{ fontSize: 28, fontWeight: 700, color: stat.color }}
              >
                {stat.value}
              </Typography>
              <Typography sx={{ fontSize: 13, color: "#546e7a" }}>
                {stat.label}
              </Typography>
            </Card>
          ))}
        </Box>

        {/* Pending Task Cards */}
        {tasks.map((task, index) => (
          <Card
            key={task.id}
            sx={{
              mb: 3,
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.6)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: task.daysOverdue > 0
                ? "1px solid rgba(198, 40, 40, 0.3)"
                : "1px solid rgba(255,255,255,0.6)",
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
              {/* Employee and Priority */}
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
                    {task.employeeName.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography
                      sx={{ fontWeight: 600, color: "#1a237e", fontSize: 15 }}
                    >
                      {task.employeeName}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#546e7a" }}>
                      {task.taskName}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={task.priority.toUpperCase()}
                  color={priorityColor(task.priority)}
                  size="small"
                  sx={{ fontWeight: 600, borderRadius: "8px" }}
                />
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Due Date and Overdue */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography sx={{ fontSize: 13, color: "#546e7a" }}>
                  📅 Due: {task.dueDate}
                </Typography>
                {task.daysOverdue > 0 ? (
                  <Chip
                    label={`${task.daysOverdue} day(s) overdue`}
                    color="error"
                    size="small"
                    sx={{ fontWeight: 600, borderRadius: "8px" }}
                  />
                ) : (
                  <Chip
                    label="Due Today"
                    color="warning"
                    size="small"
                    sx={{ fontWeight: 600, borderRadius: "8px" }}
                  />
                )}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default PendingTasks;