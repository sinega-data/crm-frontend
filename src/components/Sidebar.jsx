import React from "react";
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

import AssignmentIcon from "@mui/icons-material/Assignment";
import ListAltIcon from "@mui/icons-material/ListAlt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import GroupIcon from "@mui/icons-material/Group";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import FilterListIcon from "@mui/icons-material/FilterList";
import DownloadIcon from "@mui/icons-material/Download";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import BusinessIcon from "@mui/icons-material/Business";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

const employeeMenu = [
  { label: "Submit Report", icon: <AssignmentIcon />, path: "/submit-report" },
  { label: "My Reports", icon: <ListAltIcon />, path: "/my-reports" },
  { label: "Task Status", icon: <CheckCircleIcon />, path: "/task-status" },
];

const managerMenu = [
  { label: "Team Reports", icon: <GroupIcon />, path: "/team-reports" },
  { label: "Pending Tasks", icon: <HourglassEmptyIcon />, path: "/pending-tasks" },
  { label: "Filter Reports", icon: <FilterListIcon />, path: "/filter-reports" },
  { label: "Export Reports", icon: <DownloadIcon />, path: "/export-reports" },
];

const adminMenu = [
  { label: "Employee List", icon: <PeopleIcon />, path: "/employee-list" },
  { label: "Add Employee", icon: <PersonAddIcon />, path: "/add-employee" },
  { label: "Departments", icon: <BusinessIcon />, path: "/departments" },
  { label: "Assign Roles", icon: <AdminPanelSettingsIcon />, path: "/assign-roles" },
];

const Sidebar = ({ open, onClose, role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  const renderMenu = (title, items) => (
    <Box sx={{ mb: 2 }}>
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 700,
          color: "#90a4ae",
          px: 2,
          py: 1,
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        {title}
      </Typography>
      <List disablePadding>
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: "12px",
                cursor: "pointer",
                background: isActive
                  ? "linear-gradient(135deg, rgba(38,198,218,0.15), rgba(102,187,106,0.15))"
                  : "transparent",
                "&:hover": {
                  background: "rgba(38,198,218,0.1)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive ? "#26c6da" : "#546e7a",
                  minWidth: 36,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#1a237e" : "#546e7a",
                }}
              />
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 260,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid rgba(255,255,255,0.6)",
          pt: 8,
        },
      }}
    >
      <Box sx={{ px: 2, pb: 2 }}>
        <Typography sx={{ fontWeight: 700, color: "#1a237e", fontSize: 16 }}>
          📋 Daily Tracker
        </Typography>
        <Typography sx={{ fontSize: 12, color: "#546e7a", textTransform: "capitalize" }}>
          {role || "Employee"} Panel
        </Typography>
      </Box>

      <Divider sx={{ mb: 1 }} />

      {renderMenu("Employee", employeeMenu)}
      {(role === "manager" || role === "admin") && (
        <>
          <Divider sx={{ my: 1 }} />
          {renderMenu("Manager", managerMenu)}
        </>
      )}
      {role === "admin" && (
        <>
          <Divider sx={{ my: 1 }} />
          {renderMenu("Admin", adminMenu)}
        </>
      )}
    </Drawer>
  );
};

export default Sidebar;