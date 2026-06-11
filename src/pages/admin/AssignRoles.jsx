import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  Divider,
  Alert,
} from "@mui/material";

const mockEmployees = [
  { id: 1, name: "Arun Kumar", email: "arun@company.com", role: "employee" },
  { id: 2, name: "Priya Sharma", email: "priya@company.com", role: "employee" },
  { id: 3, name: "Karthik Raja", email: "karthik@company.com", role: "manager" },
  { id: 4, name: "Divya Menon", email: "divya@company.com", role: "employee" },
];

const roles = ["employee", "manager", "admin"];

const roleColor = (role) => {
  if (role === "admin") return "error";
  if (role === "manager") return "warning";
  return "success";
};

const AssignRoles = () => {
  const [employees, setEmployees] = useState(mockEmployees);
  const [saved, setSaved] = useState(false);

  const handleRoleChange = (id, newRole) => {
    setEmployees(employees.map((e) => e.id === id ? { ...e, role: newRole } : e));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)", padding: "40px 24px" }}>
      <Box sx={{ maxWidth: "720px", margin: "0 auto" }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1a237e" }}>🔑 Assign Roles</Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>Set roles for each team member</Typography>
        </Box>

        {saved && <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>Roles saved successfully!</Alert>}

        {employees.map((emp, index) => (
          <Card key={emp.id} sx={{ mb: 3, borderRadius: "20px", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", animation: `fadeSlideUp 0.4s ease forwards`, animationDelay: `${index * 0.1}s`, opacity: 0, "@keyframes fadeSlideUp": { from: { opacity: 0, transform: "translateY(20px)" }, to: { opacity: 1, transform: "translateY(0)" } } }}>
            <CardContent sx={{ padding: "24px" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Avatar sx={{ background: "linear-gradient(135deg, #26c6da, #66bb6a)", width: 40, height: 40, fontSize: 15, fontWeight: 700 }}>
                    {emp.name.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 600, color: "#1a237e", fontSize: 15 }}>{emp.name}</Typography>
                    <Typography sx={{ fontSize: 12, color: "#546e7a" }}>{emp.email}</Typography>
                  </Box>
                </Box>
                <Chip label={emp.role.toUpperCase()} color={roleColor(emp.role)} size="small" sx={{ fontWeight: 600, borderRadius: "8px" }} />
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: "flex", gap: 1 }}>
                {roles.map((role) => (
                  <Button
                    key={role}
                    size="small"
                    variant={emp.role === role ? "contained" : "outlined"}
                    onClick={() => handleRoleChange(emp.id, role)}
                    sx={{
                      borderRadius: "8px",
                      textTransform: "none",
                      fontSize: 12,
                      fontWeight: 600,
                      background: emp.role === role ? "linear-gradient(135deg, #26c6da, #66bb6a)" : "transparent",
                      "&:hover": { background: emp.role === role ? "linear-gradient(135deg, #00acc1, #43a047)" : "rgba(38,198,218,0.1)" },
                    }}
                  >
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </Button>
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}

        <Button fullWidth variant="contained" onClick={handleSave} sx={{ borderRadius: "12px", padding: "12px", background: "linear-gradient(135deg, #26c6da, #66bb6a)", fontWeight: 700, fontSize: 16, textTransform: "none", boxShadow: "0 4px 15px rgba(38,198,218,0.4)", "&:hover": { transform: "translateY(-2px)", background: "linear-gradient(135deg, #00acc1, #43a047)" } }}>
          Save Roles
        </Button>
      </Box>
    </Box>
  );
};

export default AssignRoles;