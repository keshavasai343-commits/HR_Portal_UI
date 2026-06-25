import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [filter, setFilter] = useState("");

  const load = (status = filter) => api.getLeaves(status).then(setLeaves);
  useEffect(() => { load(); }, []);

  const changeFilter = (s) => { setFilter(s); load(s); };

  const handleApprove = async (id) => { await api.approveLeave(id); load(); };
  const handleReject = async (id) => { await api.rejectLeave(id); load(); };

  const filters = [
    { label: "All", value: "", cls: "btn-primary" },
    { label: "Pending", value: "pending", cls: "btn-warning" },
    { label: "Approved", value: "approved", cls: "btn-success" },
    { label: "Rejected", value: "rejected", cls: "btn-danger" },
  ];

  return (
    <>
      <div className="topbar">
        <h1>Leave Requests</h1>
        <Link to="/leaves/apply" className="btn btn-primary">+ Apply for Leave</Link>
      </div>
      <div className="content">
        <div className="card mb-4">
          <div className="card-body">
            <div className="gap-2">
              {filters.map((f) => (
                <button key={f.value} className={`btn btn-sm ${filter === f.value ? f.cls : "btn-outline"}`}
                        onClick={() => changeFilter(f.value)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="table-wrapper">
            {leaves.length ? (
              <table>
                <thead>
                  <tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {leaves.map((l) => (
                    <tr key={l.id}>
                      <td>
                        <strong>{l.emp_code}</strong><br />
                        <span className="text-muted">{l.first_name} {l.last_name}</span>
                      </td>
                      <td>{l.leave_type}</td>
                      <td>{l.start_date}</td>
                      <td>{l.end_date}</td>
                      <td>{l.days}</td>
                      <td>{l.reason || "-"}</td>
                      <td><span className={`badge-status badge-${l.status}`}>{l.status}</span></td>
                      <td>
                        {l.status === "pending" ? (
                          <div className="gap-2">
                            <button className="btn btn-sm btn-success" onClick={() => handleApprove(l.id)}>Approve</button>
                            <button className="btn btn-sm btn-danger" onClick={() => handleReject(l.id)}>Reject</button>
                          </div>
                        ) : <span className="text-muted">-</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <div className="icon">&#128197;</div>
                <p>No leave requests found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
