import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employees: [
    { id: 1, name: "Arun Kumar", email: "arun@company.com", department: "Frontend", role: "employee", status: "active" },
    { id: 2, name: "Priya Sharma", email: "priya@company.com", department: "Backend", role: "employee", status: "active" },
    { id: 3, name: "Karthik Raja", email: "karthik@company.com", department: "Backend", role: "manager", status: "active" },
    { id: 4, name: "Divya Menon", email: "divya@company.com", department: "Frontend", role: "employee", status: "inactive" },
  ],
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.employees.push({
        id: Date.now(),
        ...action.payload,
        status: "active",
      });
    },
    removeEmployee: (state, action) => {
      state.employees = state.employees.filter((e) => e.id !== action.payload);
    },
    updateRole: (state, action) => {
      const { id, role } = action.payload;
      const emp = state.employees.find((e) => e.id === id);
      if (emp) emp.role = role;
    },
  },
});

export const { addEmployee, removeEmployee, updateRole } = userSlice.actions;
export default userSlice.reducer;