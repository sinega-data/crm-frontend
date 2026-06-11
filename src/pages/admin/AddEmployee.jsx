import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { addEmployee } from "../../store/slices/userSlice";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    role: "employee",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.department) {
      alert("Please fill all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      dispatch(addEmployee(form));
      setLoading(false);
      setSuccess(true);
      setForm({ name: "", email: "", department: "", role: "employee" });
      setTimeout(() => {
        setSuccess(false);
        navigate("/employee-list");
      }, 1500);
    }, 1000);
  };

  const fieldStyle = {
    mb: 2.5,
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      background: "rgba(255,255,255,0.5)",
      "&:hover fieldset": { borderColor: "#26c6da" },
      "&.Mui-focused fieldset": { borderColor: "#26c6da" },
    },
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <Box sx={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.6)", borderRadius: "24px", padding: "48px 40px", width: "100%", maxWidth: "480px", boxShadow: "0 8px 32px rgba(0,0,0,0.08)", animation: "fadeSlideUp 0.6s ease forwards", "@keyframes fadeSlideUp": { from: { opacity: 0, transform: "translateY(40px)" }, to: { opacity: 1, transform: "translateY(0)" } } }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1a237e" }}>➕ Add Employee</Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>Add a new member to your team</Typography>
        </Box>

        {success && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>
            Employee added! Redirecting to list...
          </Alert>
        )}

        <TextField fullWidth label="Full Name" name="name" value={form.name} onChange={handleChange} variant="outlined" sx={fieldStyle} />
        <TextField fullWidth label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} variant="outlined" sx={fieldStyle} />
        <TextField fullWidth label="Department" name="department" value={form.department} onChange={handleChange} variant="outlined" sx={fieldStyle} />
        <TextField fullWidth select label="Role" name="role" value={form.role} onChange={handleChange} variant="outlined" sx={{ ...fieldStyle, mb: 3 }}>
          <MenuItem value="employee">Employee</MenuItem>
          <MenuItem value="manager">Manager</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </TextField>

        <Button fullWidth variant="contained" onClick={handleSubmit} disabled={loading} sx={{ borderRadius: "12px", padding: "12px", background: "linear-gradient(135deg, #26c6da, #66bb6a)", fontWeight: 700, fontSize: 16, textTransform: "none", boxShadow: "0 4px 15px rgba(38,198,218,0.4)", "&:hover": { transform: "translateY(-2px)", background: "linear-gradient(135deg, #00acc1, #43a047)" } }}>
          {loading ? "Adding..." : "Add Employee"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddEmployee;