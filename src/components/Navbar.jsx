import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onMenuClick, role }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleProfile = () => {
    handleClose();
    alert(`Logged in as: ${role}`);
  };

  const handleLogout = () => {
    handleClose();
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const getInitial = () => {
    const email = localStorage.getItem("role") || "E";
    return email.charAt(0).toUpperCase();
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.6)",
        zIndex: 1201,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Left — Menu Icon + Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={onMenuClick} sx={{ color: "#1a237e" }}>
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#1a237e", fontSize: 18 }}
          >
            📋 Daily Report Tracker
          </Typography>
        </Box>

        {/* Right — Role + Avatar */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            sx={{
              fontSize: 13,
              color: "#546e7a",
              textTransform: "capitalize",
              fontWeight: 500,
            }}
          >
            {role || "Employee"}
          </Typography>
          <IconButton onClick={handleMenu}>
            <Avatar
              sx={{
                background: "linear-gradient(135deg, #26c6da, #66bb6a)",
                width: 36,
                height: 36,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {getInitial()}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            PaperProps={{
              sx: {
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                mt: 1,
                minWidth: 180,
              },
            }}
          >
            <Box sx={{ px: 2, py: 1 }}>
              <Typography sx={{ fontWeight: 600, color: "#1a237e", fontSize: 14 }}>
                {role ? role.charAt(0).toUpperCase() + role.slice(1) : "User"}
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#546e7a" }}>
                {role}@test.com
              </Typography>
            </Box>
            <Divider />
            <MenuItem onClick={handleProfile} sx={{ gap: 1.5, py: 1.2 }}>
              <AccountCircleIcon fontSize="small" sx={{ color: "#546e7a" }} />
              <Typography sx={{ fontSize: 14 }}>Profile</Typography>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ gap: 1.5, py: 1.2 }}>
              <LogoutIcon fontSize="small" sx={{ color: "#c62828" }} />
              <Typography sx={{ fontSize: 14, color: "#c62828" }}>Logout</Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;