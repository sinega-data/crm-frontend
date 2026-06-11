import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Chip,
  Alert,
} from "@mui/material";

const mockDepartments = [
  { id: 1, name: "Frontend", employeeCount: 4 },
  { id: 2, name: "Backend", employeeCount: 3 },
  { id: 3, name: "DevOps", employeeCount: 2 },
  { id: 4, name: "Design", employeeCount: 2 },
];

const Departments = () => {
  const [departments, setDepartments] = useState(mockDepartments);
  const [newDept, setNewDept] = useState("");
  const [success, setSuccess] = useState(false);

  const handleAdd = () => {
    if (!newDept.trim()) return;
    setDepartments([...departments, { id: Date.now(), name: newDept, employeeCount: 0 }]);
    setNewDept("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleRemove = (id) => {
    setDepartments(departments.filter((d) => d.id !== id));
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)", padding: "40px 24px" }}>
      <Box sx={{ maxWidth: "680px", margin: "0 auto" }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1a237e" }}>🏢 Departments</Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>Manage company departments</Typography>
        </Box>

        {success && <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>Department added successfully!</Alert>}

        {/* Add Department */}
        <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
          <TextField
            fullWidth label="New Department Name" value={newDept}
            onChange={(e) => setNewDept(e.target.value)}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", background: "rgba(255,255,255,0.5)" } }}
          />
          <Button variant="contained" onClick={handleAdd} sx={{ borderRadius: "12px", px: 3, background: "linear-gradient(135deg, #26c6da, #66bb6a)", fontWeight: 700, textTransform: "none", whiteSpace: "nowrap", "&:hover": { background: "linear-gradient(135deg, #00acc1, #43a047)" } }}>
            Add
          </Button>
        </Box>

        {/* Department Cards */}
        {departments.map((dept, index) => (
          <Card key={dept.id} sx={{ mb: 3, borderRadius: "20px", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", animation: `fadeSlideUp 0.4s ease forwards`, animationDelay: `${index * 0.1}s`, opacity: 0, "@keyframes fadeSlideUp": { from: { opacity: 0, transform: "translateY(20px)" }, to: { opacity: 1, transform: "translateY(0)" } } }}>
            <CardContent sx={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Box>
                <Typography sx={{ fontWeight: 600, color: "#1a237e", fontSize: 16 }}>{dept.name}</Typography>
                <Typography sx={{ fontSize: 13, color: "#546e7a" }}>👥 {dept.employeeCount} Employees</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Chip label="Active" color="success" size="small" sx={{ borderRadius: "8px" }} />
                <Button onClick={() => handleRemove(dept.id)} size="small" variant="outlined" color="error" sx={{ borderRadius: "8px", textTransform: "none", fontSize: 12 }}>
                  Remove
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Departments;