import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getDashboard().then(setData);
  }, []);

  if (!data) return <div className="content"><p>Loading...</p></div>;

  return (
    <>
      <div className="topbar">
        <h1>Dashboard</h1>
      </div>
      <div className="content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">&#128101;</div>
            <div>
              <div className="stat-value">{data.total_employees}</div>
              <div className="stat-label">Active Employees</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">&#127970;</div>
            <div>
              <div className="stat-value">{data.total_departments}</div>
              <div className="stat-label">Departments</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yellow">&#128197;</div>
            <div>
              <div className="stat-value">{data.pending_leaves}</div>
              <div className="stat-label">Pending Leaves</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon red">&#128176;</div>
            <div>
              <div className="stat-value">${data.total_payroll.toLocaleString("en", { minimumFractionDigits: 2 })}</div>
              <div className="stat-label">Total Payroll Processed</div>
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <span>Recent Employees</span>
              <Link to="/employees" className="btn btn-sm btn-outline">View All</Link>
            </div>
            <div className="table-wrapper">
              {data.recent_employees.length ? (
                <table>
                  <thead>
                    <tr><th>Code</th><th>Name</th><th>Department</th><th>Joined</th></tr>
                  </thead>
                  <tbody>
                    {data.recent_employees.map((e) => (
                      <tr key={e.id}>
                        <td><Link to={`/employees/${e.id}`}>{e.emp_code}</Link></td>
                        <td>{e.first_name} {e.last_name}</td>
                        <td>{e.department_name || "-"}</td>
                        <td>{e.date_of_joining}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state">
                  <p>No employees yet. <Link to="/employees/add">Add your first employee</Link></p>
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span>Recent Leave Requests</span>
              <Link to="/leaves" className="btn btn-sm btn-outline">View All</Link>
            </div>
            <div className="table-wrapper">
              {data.recent_leaves.length ? (
                <table>
                  <thead>
                    <tr><th>Employee</th><th>Type</th><th>Days</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {data.recent_leaves.map((l) => (
                      <tr key={l.id}>
                        <td>{l.first_name} {l.last_name}</td>
                        <td>{l.leave_type}</td>
                        <td>{l.days}</td>
                        <td><span className={`badge-status badge-${l.status}`}>{l.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state"><p className="text-muted">No leave requests yet.</p></div>
              )}
            </div>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">Department Distribution</div>
          <div className="card-body">
            {data.dept_counts.length ? (
              data.dept_counts.map((d) => {
                const maxCount = Math.max(data.dept_counts[0].count, 1);
                return (
                  <div key={d.name} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 14 }}>{d.name}</span>
                      <span className="text-muted" style={{ fontSize: 14 }}>{d.count} employees</span>
                    </div>
                    <div style={{ background: "var(--gray-200)", borderRadius: 4, height: 8, overflow: "hidden" }}>
                      <div style={{ background: "var(--primary)", height: "100%", width: `${(d.count / maxCount) * 100}%`, borderRadius: 4 }} />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-muted">Add employees to see department distribution.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
