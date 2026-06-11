import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { removeEmployee } from "../../store/slices/userSlice";
import { useNavigate } from "react-router-dom";

const roleColor = (role) => {
  if (role === "admin") return "error";
  if (role === "manager") return "warning";
  return "success";
};

const EmployeeList = () => {
  const employees = useSelector((state) => state.users.employees);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeEmployee(id));
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)", padding: "40px 24px" }}>
      <Box sx={{ maxWidth: "760px", margin: "0 auto" }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1a237e" }}>👨‍💼 Employee List</Typography>
          <Typography sx={{ color: "#546e7a", fontSize: 14, mt: 0.5 }}>Manage all employees</Typography>
        </Box>

        {/* Add Button */}
        <Button
          variant="contained"
          onClick={() => navigate("/add-employee")}
          sx={{ mb: 3, borderRadius: "12px", padding: "10px 24px", background: "linear-gradient(135deg, #26c6da, #66bb6a)", fontWeight: 700, textTransform: "none", "&:hover": { background: "linear-gradient(135deg, #00acc1, #43a047)" } }}
        >
          ➕ Add New Employee
        </Button>

        {employees.length === 0 ? (
          <Typography sx={{ textAlign: "center", color: "#546e7a", mt: 4 }}>
            No employees found.
          </Typography>
        ) : (
          employees.map((emp, index) => (
            <Card key={emp.id} sx={{ mb: 3, borderRadius: "20px", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", animation: `fadeSlideUp 0.4s ease forwards`, animationDelay: `${index * 0.1}s`, opacity: 0, "@keyframes fadeSlideUp": { from: { opacity: 0, transform: "translateY(20px)" }, to: { opacity: 1, transform: "translateY(0)" } } }}>
              <CardContent sx={{ padding: "24px" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar sx={{ background: "linear-gradient(135deg, #26c6da, #66bb6a)", width: 44, height: 44, fontSize: 16, fontWeight: 700 }}>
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
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography sx={{ fontSize: 13, color: "#546e7a" }}>🏢 {emp.department}</Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Chip label={emp.status} color={emp.status === "active" ? "success" : "default"} size="small" sx={{ borderRadius: "8px" }} />
                    <Button onClick={() => handleRemove(emp.id)} size="small" variant="outlined" color="error" sx={{ borderRadius: "8px", textTransform: "none", fontSize: 12 }}>
                      Remove
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))
        )}
      </Box>
    </Box>
  );
};

export default EmployeeList;