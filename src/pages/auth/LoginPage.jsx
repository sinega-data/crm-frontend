import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = () => {
    if (!form.email || !form.password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    // Mock login — replace with real API call when backend ready
    setTimeout(() => {
      setLoading(false);

      // Mock role detection based on email
      let role = "employee";
      if (form.email.includes("manager")) role = "manager";
      if (form.email.includes("admin")) role = "admin";

      // Save to localStorage
      localStorage.setItem("token", "mock-token-123");
      localStorage.setItem("role", role);

      // Role-based redirect
      if (role === "admin") {
        navigate("/employee-list");
      } else if (role === "manager") {
        navigate("/team-reports");
      } else {
        navigate("/submit-report");
      }
    }, 1500);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <Box
        sx={{
          background: "rgba(255, 255, 255, 0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          borderRadius: "24px",
          padding: "48px 40px",
          width: "100%",
          maxWidth: "420px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          animation: "fadeSlideUp 0.6s ease forwards",
          "@keyframes fadeSlideUp": {
            from: { opacity: 0, transform: "translateY(40px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* Logo / Title */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #26c6da, #66bb6a)",
              margin: "0 auto 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "pulse 2s infinite",
              "@keyframes pulse": {
                "0%, 100%": { transform: "scale(1)" },
                "50%": { transform: "scale(1.08)" },
              },
            }}
          >
            <Typography sx={{ fontSize: 28 }}>📋</Typography>
          </Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#1a237e", letterSpacing: 1 }}
          >
            Daily Report Tracker
          </Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>
            Sign in to your account
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: "12px" }}>
            {error}
          </Alert>
        )}

        {/* Email Field */}
        <TextField
          fullWidth
          label="Email Address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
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

        {/* Password Field */}
        <TextField
          fullWidth
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={form.password}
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
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Login Button */}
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
            "Sign In"
          )}
        </Button>

        {/* Test Hint */}
        <Box sx={{ mt: 3, p: 2, background: "rgba(38,198,218,0.08)", borderRadius: "12px" }}>
          <Typography sx={{ fontSize: 12, color: "#546e7a", textAlign: "center" }}>
            Test logins:
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#546e7a", textAlign: "center" }}>
            employee@test.com → Employee
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#546e7a", textAlign: "center" }}>
            manager@test.com → Manager
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#546e7a", textAlign: "center" }}>
            admin@test.com → Admin
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;