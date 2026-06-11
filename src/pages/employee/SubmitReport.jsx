import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  CircularProgress,
  Alert,
} from "@mui/material";

const SubmitReport = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    workDone: "",
    pendingWork: "",
    blockers: "",
    taskStatus: "in_progress",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <Box
        sx={{
          background: "rgba(255, 255, 255, 0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.6)",
          borderRadius: "24px",
          padding: "48px 40px",
          width: "100%",
          maxWidth: "560px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
          animation: "fadeSlideUp 0.6s ease forwards",
          "@keyframes fadeSlideUp": {
            from: { opacity: 0, transform: "translateY(40px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#1a237e" }}
          >
            📝 Daily Report
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            Submit your work update for today
          </Typography>
        </Box>

        {/* Success Alert */}
        {success && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>
            Report submitted successfully!
          </Alert>
        )}

        {/* Work Done */}
        <TextField
          fullWidth
          label="Work Done Today"
          name="workDone"
          value={form.workDone}
          onChange={handleChange}
          multiline
          rows={3}
          variant="outlined"
          sx={{
            mb: 2.5,
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              background: "rgba(255,255,255,0.5)",
              "&:hover fieldset": { borderColor: "#26c6da" },
              "&.Mui-focused fieldset": { borderColor: "#26c6da" },
            },
          }}
        />

        {/* Pending Work */}
        <TextField
          fullWidth
          label="Pending Work"
          name="pendingWork"
          value={form.pendingWork}
          onChange={handleChange}
          multiline
          rows={3}
          variant="outlined"
          sx={{
            mb: 2.5,
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              background: "rgba(255,255,255,0.5)",
              "&:hover fieldset": { borderColor: "#26c6da" },
              "&.Mui-focused fieldset": { borderColor: "#26c6da" },
            },
          }}
        />

        {/* Blockers */}
        <TextField
          fullWidth
          label="Blockers / Issues"
          name="blockers"
          value={form.blockers}
          onChange={handleChange}
          multiline
          rows={2}
          variant="outlined"
          sx={{
            mb: 2.5,
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              background: "rgba(255,255,255,0.5)",
              "&:hover fieldset": { borderColor: "#26c6da" },
              "&.Mui-focused fieldset": { borderColor: "#26c6da" },
            },
          }}
        />

        {/* Task Status */}
        <TextField
          fullWidth
          select
          label="Task Status"
          name="taskStatus"
          value={form.taskStatus}
          onChange={handleChange}
          variant="outlined"
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              background: "rgba(255,255,255,0.5)",
              "&:hover fieldset": { borderColor: "#26c6da" },
              "&.Mui-focused fieldset": { borderColor: "#26c6da" },
            },
          }}
        >
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="in_progress">In Progress</MenuItem>
          <MenuItem value="done">Done</MenuItem>
        </TextField>

        {/* Submit Button */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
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
          {loading ? (
            <CircularProgress size={24} sx={{ color: "#fff" }} />
          ) : (
            "Submit Report"
          )}
        </Button>
      </Box>
    </Box>
  );
};

export default SubmitReport;