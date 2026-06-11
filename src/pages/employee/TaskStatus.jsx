import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  MenuItem,
  TextField,
  Button,
  Divider,
} from "@mui/material";

const mockTasks = [
  {
    id: 1,
    taskName: "Login Module",
    priority: "high",
    dueDate: "2024-01-15",
    status: "done",
  },
  {
    id: 2,
    taskName: "Dashboard UI",
    priority: "high",
    dueDate: "2024-01-17",
    status: "in_progress",
  },
  {
    id: 3,
    taskName: "Manager Reports Page",
    priority: "medium",
    dueDate: "2024-01-20",
    status: "pending",
  },
  {
    id: 4,
    taskName: "Admin Panel",
    priority: "low",
    dueDate: "2024-01-25",
    status: "pending",
  },
];

const priorityColor = (priority) => {
  if (priority === "high") return "error";
  if (priority === "medium") return "warning";
  return "success";
};

const statusColor = (status) => {
  if (status === "done") return "success";
  if (status === "in_progress") return "warning";
  return "error";
};

const TaskStatus = () => {
  const [tasks, setTasks] = useState(mockTasks);

  const handleStatusChange = (id, newStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  };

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
            ✅ Task Status
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            Update your task progress
          </Typography>
        </Box>

        {/* Task Cards */}
        {tasks.map((task, index) => (
          <Card
            key={task.id}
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
              {/* Task Name and Priority */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Typography
                  sx={{ fontWeight: 600, color: "#1a237e", fontSize: 16 }}
                >
                  {task.taskName}
                </Typography>
                <Chip
                  label={task.priority.toUpperCase()}
                  color={priorityColor(task.priority)}
                  size="small"
                  sx={{ fontWeight: 600, borderRadius: "8px" }}
                />
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Due Date and Status */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Typography sx={{ fontSize: 13, color: "#546e7a" }}>
                  📅 Due: {task.dueDate}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Chip
                    label={task.status.replace("_", " ").toUpperCase()}
                    color={statusColor(task.status)}
                    size="small"
                    sx={{ fontWeight: 600, borderRadius: "8px" }}
                  />
                  <TextField
                    select
                    size="small"
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task.id, e.target.value)
                    }
                    sx={{
                      minWidth: 140,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                        background: "rgba(255,255,255,0.5)",
                      },
                    }}
                  >
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="in_progress">In Progress</MenuItem>
                    <MenuItem value="done">Done</MenuItem>
                  </TextField>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}

        {/* Save Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            borderRadius: "12px",
            padding: "12px",
            background: "linear-gradient(135deg, #26c6da, #66bb6a)",
            fontWeight: 700,
            fontSize: 16,
            textTransform: "none",
            boxShadow: "0 4px 15px rgba(38, 198, 218, 0.4)",
            transition: "transform 0.2s",
            "&:hover": {
              transform: "translateY(-2px)",
              background: "linear-gradient(135deg, #00acc1, #43a047)",
            },
          }}
        >
          Save Changes
        </Button>
      </Box>
    </Box>
  );
};

export default TaskStatus;