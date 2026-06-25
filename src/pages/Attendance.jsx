import { useState, useEffect } from "react";
import { api } from "../api";

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [today, setToday] = useState("");
  const [selectedEmp, setSelectedEmp] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });

  const load = () => {
    api.getEmployees().then(setEmployees);
    api.getAttendance().then((d) => { setRecords(d.records); setToday(d.date); });
  };

  useEffect(() => { load(); }, []);

  const handleAction = async (action) => {
    if (!selectedEmp) return;
    setMsg({ text: "", type: "" });
    try {
      const res = await api.markAttendance({ employee_id: Number(selectedEmp), action });
      setMsg({ text: res.message, type: "success" });
      load();
    } catch (err) {
      setMsg({ text: err.message, type: "danger" });
    }
  };

  const checkedOut = records.filter((r) => r.check_out).length;

  return (
    <>
      <div className="topbar"><h1>Attendance - {today}</h1></div>
      <div className="content">
        {msg.text && <div className={`flash flash-${msg.type}`}>{msg.text}</div>}

        <div className="grid-2">
          <div className="card">
            <div className="card-header">Mark Attendance</div>
            <div className="card-body">
              {employees.length ? (
                <>
                  <div className="form-group">
                    <label>Employee *</label>
                    <select className="form-control" value={selectedEmp} onChange={(e) => setSelectedEmp(e.target.value)}>
                      <option value="">Select Employee</option>
                      {employees.map((e) => (
                        <option key={e.id} value={e.id}>{e.emp_code} - {e.first_name} {e.last_name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="gap-2">
                    <button className="btn btn-success" onClick={() => handleAction("check_in")}>Check In</button>
                    <button className="btn btn-warning" onClick={() => handleAction("check_out")}>Check Out</button>
                  </div>
                </>
              ) : <p className="text-muted">No active employees.</p>}
            </div>
          </div>

          <div className="card">
            <div className="card-header">Today's Summary</div>
            <div className="card-body">
              <div className="stats-grid">
                <div className="stat-card" style={{ boxShadow: "none", padding: 12, border: "1px solid var(--gray-200)" }}>
                  <div>
                    <div className="stat-value">{records.length}</div>
                    <div className="stat-label">Checked In</div>
                  </div>
                </div>
                <div className="stat-card" style={{ boxShadow: "none", padding: 12, border: "1px solid var(--gray-200)" }}>
                  <div>
                    <div className="stat-value">{checkedOut}</div>
                    <div className="stat-label">Checked Out</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">Today's Attendance Log</div>
          <div className="table-wrapper">
            {records.length ? (
              <table>
                <thead><tr><th>Code</th><th>Name</th><th>Check In</th><th>Check Out</th><th>Status</th></tr></thead>
                <tbody>
                  {records.map((a) => (
                    <tr key={a.id}>
                      <td><strong>{a.emp_code}</strong></td>
                      <td>{a.first_name} {a.last_name}</td>
                      <td>{a.check_in || "-"}</td>
                      <td>{a.check_out || "-"}</td>
                      <td><span className={`badge-status badge-${a.status}`}>{a.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <div className="empty-state"><p className="text-muted">No attendance records for today.</p></div>}
          </div>
        </div>
      </div>
    </>
  );
}
