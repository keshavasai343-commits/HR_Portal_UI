import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeForm from "./pages/EmployeeForm";
import EmployeeView from "./pages/EmployeeView";
import Departments from "./pages/Departments";
import Payroll from "./pages/Payroll";
import PayrollGenerate from "./pages/PayrollGenerate";
import Leaves from "./pages/Leaves";
import LeaveForm from "./pages/LeaveForm";
import Attendance from "./pages/Attendance";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/add" element={<EmployeeForm />} />
          <Route path="/employees/:id/edit" element={<EmployeeForm />} />
          <Route path="/employees/:id" element={<EmployeeView />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/payroll/generate" element={<PayrollGenerate />} />
          <Route path="/leaves" element={<Leaves />} />
          <Route path="/leaves/apply" element={<LeaveForm />} />
          <Route path="/attendance" element={<Attendance />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
