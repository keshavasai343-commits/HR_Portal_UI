import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function PayrollGenerate() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [extras, setExtras] = useState({});
  const [payPeriod, setPayPeriod] = useState(new Date().toISOString().slice(0, 7));

  useEffect(() => { api.getEmployees().then(setEmployees); }, []);

  const toggleAll = (e) => {
    setSelected(e.target.checked ? new Set(employees.map((emp) => emp.id)) : new Set());
  };

  const toggle = (id) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const setExtra = (id, field, val) => {
    setExtras({ ...extras, [id]: { ...extras[id], [field]: val } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const items = [...selected].map((id) => ({
      employee_id: id,
      pay_period: payPeriod,
      bonus: Number(extras[id]?.bonus || 0),
      overtime_hours: Number(extras[id]?.ot_hours || 0),
      other_deductions: Number(extras[id]?.deductions || 0),
    }));
    await api.generatePayroll(items);
    navigate("/payroll");
  };

  return (
    <>
      <div className="topbar"><h1>Generate Payroll</h1></div>
      <div className="content">
        <div className="card">
          <div className="card-body">
            {employees.length ? (
              <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ maxWidth: 300 }}>
                  <label>Pay Period *</label>
                  <input type="month" className="form-control" value={payPeriod}
                         onChange={(e) => setPayPeriod(e.target.value)} required />
                </div>
                <div className="table-wrapper mt-4">
                  <table>
                    <thead>
                      <tr>
                        <th><input type="checkbox" onChange={toggleAll} checked={selected.size === employees.length} /></th>
                        <th>Code</th><th>Name</th><th>Department</th><th>Base Salary</th>
                        <th>Bonus ($)</th><th>OT Hours</th><th>Deductions ($)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((emp) => (
                        <tr key={emp.id}>
                          <td><input type="checkbox" checked={selected.has(emp.id)} onChange={() => toggle(emp.id)} /></td>
                          <td>{emp.emp_code}</td>
                          <td>{emp.first_name} {emp.last_name}</td>
                          <td>{emp.department_name || "-"}</td>
                          <td>${Number(emp.base_salary).toLocaleString("en", { minimumFractionDigits: 2 })}</td>
                          <td><input type="number" className="form-control" min="0" step="0.01" defaultValue="0"
                                     style={{ width: 100 }} onChange={(e) => setExtra(emp.id, "bonus", e.target.value)} /></td>
                          <td><input type="number" className="form-control" min="0" step="0.5" defaultValue="0"
                                     style={{ width: 80 }} onChange={(e) => setExtra(emp.id, "ot_hours", e.target.value)} /></td>
                          <td><input type="number" className="form-control" min="0" step="0.01" defaultValue="0"
                                     style={{ width: 100 }} onChange={(e) => setExtra(emp.id, "deductions", e.target.value)} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="gap-2 mt-4">
                  <button type="submit" className="btn btn-primary" disabled={!selected.size}>
                    Generate Payroll ({selected.size} selected)
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate("/payroll")}>Cancel</button>
                </div>
              </form>
            ) : (
              <div className="empty-state"><p>No active employees. Add employees first.</p></div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
