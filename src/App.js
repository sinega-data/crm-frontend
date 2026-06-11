import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import LoginPage from "./pages/auth/LoginPage";
import SubmitReport from "./pages/employee/SubmitReport";
import MyReports from "./pages/employee/MyReports";
import TaskStatus from "./pages/employee/TaskStatus";
import TeamReports from "./pages/manager/TeamReports";
import PendingTasks from "./pages/manager/PendingTasks";
import FilterReports from "./pages/manager/FilterReports";
import ExportReports from "./pages/manager/ExportReports";
import EmployeeList from "./pages/admin/EmployeeList";
import AddEmployee from "./pages/admin/AddEmployee";
import Departments from "./pages/admin/Departments";
import AssignRoles from "./pages/admin/AssignRoles";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const role = localStorage.getItem("role") || "employee";

  return (
    <Box>
      <Navbar
        onMenuClick={() => setSidebarOpen(true)}
        role={role}
      />
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        role={role}
      />
      <Box>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/submit-report" element={<Layout><SubmitReport /></Layout>} />
        <Route path="/my-reports" element={<Layout><MyReports /></Layout>} />
        <Route path="/task-status" element={<Layout><TaskStatus /></Layout>} />
        <Route path="/team-reports" element={<Layout><TeamReports /></Layout>} />
        <Route path="/pending-tasks" element={<Layout><PendingTasks /></Layout>} />
        <Route path="/filter-reports" element={<Layout><FilterReports /></Layout>} />
        <Route path="/export-reports" element={<Layout><ExportReports /></Layout>} />
        <Route path="/employee-list" element={<Layout><EmployeeList /></Layout>} />
        <Route path="/add-employee" element={<Layout><AddEmployee /></Layout>} />
        <Route path="/departments" element={<Layout><Departments /></Layout>} />
        <Route path="/assign-roles" element={<Layout><AssignRoles /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;