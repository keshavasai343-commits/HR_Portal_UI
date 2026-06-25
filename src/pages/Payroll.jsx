import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

const fmt = (n) => Number(n).toLocaleString("en", { minimumFractionDigits: 2 });

export default function Payroll() {
  const [data, setData] = useState({ payrolls: [], summary: [] });

  const load = () => api.getPayroll().then(setData);
  useEffect(() => { load(); }, []);

  const handleProcess = async (id) => {
    await api.processPayroll(id);
    load();
  };

  return (
    <>
      <div className="topbar">
        <h1>Payroll</h1>
        <Link to="/payroll/generate" className="btn btn-primary">+ Generate Payroll</Link>
      </div>
      <div className="content">
        {data.summary.length > 0 && (
          <div className="card mb-4">
            <div className="card-header">Payroll Summary by Period</div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Period</th><th>Count</th><th>Total Gross</th><th>Total Net</th><th>Status</th></tr></thead>
                <tbody>
                  {data.summary.map((s, i) => (
                    <tr key={i}>
                      <td><strong>{s.pay_period}</strong></td>
                      <td>{s.count}</td>
                      <td>${fmt(s.total_gross)}</td>
                      <td><strong>${fmt(s.total_net)}</strong></td>
                      <td><span className={`badge-status badge-${s.status}`}>{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-header">All Payroll Records</div>
          <div className="table-wrapper">
            {data.payrolls.length ? (
              <table>
                <thead>
                  <tr><th>Employee</th><th>Dept</th><th>Period</th><th>Base</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {data.payrolls.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.emp_code}</strong><br />
                        <span className="text-muted">{p.first_name} {p.last_name}</span>
                      </td>
                      <td>{p.department_name || "-"}</td>
                      <td>{p.pay_period}</td>
                      <td>${fmt(p.base_salary)}</td>
                      <td>${fmt(p.gross_salary)}</td>
                      <td>${fmt(p.tax_deduction + p.insurance_deduction + p.other_deductions)}</td>
                      <td><strong>${fmt(p.net_salary)}</strong></td>
                      <td><span className={`badge-status badge-${p.status}`}>{p.status}</span></td>
                      <td>
                        {p.status === "draft" ? (
                          <button className="btn btn-sm btn-success" onClick={() => handleProcess(p.id)}>Process</button>
                        ) : <span className="text-muted">Done</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <div className="icon">&#128176;</div>
                <p>No payroll records yet.</p>
                <Link to="/payroll/generate" className="btn btn-primary mt-2">Generate Payroll</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
