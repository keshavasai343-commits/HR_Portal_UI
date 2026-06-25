import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

const fmt = (n) => Number(n).toLocaleString("en", { minimumFractionDigits: 2 });

export default function EmployeeView() {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);

  useEffect(() => { api.getEmployee(id).then(setEmp); }, [id]);

  if (!emp) return <div className="content"><p>Loading...</p></div>;

  return (
    <>
      <div className="topbar">
        <h1>{emp.first_name} {emp.last_name}</h1>
        <div className="gap-2">
          <Link to={`/employees/${id}/edit`} className="btn btn-primary">Edit</Link>
          <Link to="/employees" className="btn btn-outline">Back</Link>
        </div>
      </div>
      <div className="content">
        <div className="grid-2 mb-4">
          <div className="card">
            <div className="card-header">Personal Information</div>
            <div className="card-body">
              <table style={{ width: "100%" }}>
                <tbody>
                  {[
                    ["Employee Code", <strong>{emp.emp_code}</strong>],
                    ["Email", emp.email],
                    ["Phone", emp.phone || "-"],
                    ["Gender", emp.gender || "-"],
                    ["Date of Birth", emp.date_of_birth || "-"],
                    ["Address", emp.address || "-"],
                  ].map(([label, val]) => (
                    <tr key={label}>
                      <td style={{ width: "40%", color: "var(--gray-500)", padding: "6px 0" }}>{label}</td>
                      <td style={{ padding: "6px 0" }}>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <div className="card-header">Employment Details</div>
            <div className="card-body">
              <table style={{ width: "100%" }}>
                <tbody>
                  {[
                    ["Department", emp.department_name || "-"],
                    ["Designation", emp.designation || "-"],
                    ["Date of Joining", emp.date_of_joining],
                    ["Base Salary", <strong>${fmt(emp.base_salary)}</strong>],
                    ["Status", <span className={`badge-status badge-${emp.is_active ? "approved" : "rejected"}`}>{emp.is_active ? "Active" : "Inactive"}</span>],
                  ].map(([label, val]) => (
                    <tr key={label}>
                      <td style={{ width: "40%", color: "var(--gray-500)", padding: "6px 0" }}>{label}</td>
                      <td style={{ padding: "6px 0" }}>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-header">Payroll History</div>
          <div className="table-wrapper">
            {emp.payrolls.length ? (
              <table>
                <thead><tr><th>Period</th><th>Base</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Status</th></tr></thead>
                <tbody>
                  {emp.payrolls.map((p) => (
                    <tr key={p.id}>
                      <td>{p.pay_period}</td>
                      <td>${fmt(p.base_salary)}</td>
                      <td>${fmt(p.gross_salary)}</td>
                      <td>${fmt(p.tax_deduction + p.insurance_deduction + p.other_deductions)}</td>
                      <td><strong>${fmt(p.net_salary)}</strong></td>
                      <td><span className={`badge-status badge-${p.status}`}>{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <div className="empty-state"><p className="text-muted">No payroll records.</p></div>}
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-header">Leave History</div>
            <div className="table-wrapper">
              {emp.leaves.length ? (
                <table>
                  <thead><tr><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th></tr></thead>
                  <tbody>
                    {emp.leaves.map((l) => (
                      <tr key={l.id}>
                        <td>{l.leave_type}</td><td>{l.start_date}</td><td>{l.end_date}</td>
                        <td>{l.days}</td>
                        <td><span className={`badge-status badge-${l.status}`}>{l.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : <div className="empty-state"><p className="text-muted">No leave records.</p></div>}
            </div>
          </div>
          <div className="card">
            <div className="card-header">Recent Attendance</div>
            <div className="table-wrapper">
              {emp.attendance.length ? (
                <table>
                  <thead><tr><th>Date</th><th>In</th><th>Out</th><th>Status</th></tr></thead>
                  <tbody>
                    {emp.attendance.map((a) => (
                      <tr key={a.id}>
                        <td>{a.date}</td><td>{a.check_in || "-"}</td><td>{a.check_out || "-"}</td>
                        <td><span className={`badge-status badge-${a.status}`}>{a.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : <div className="empty-state"><p className="text-muted">No attendance records.</p></div>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
