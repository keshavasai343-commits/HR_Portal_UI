import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function LeaveForm() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    employee_id: "", leave_type: "", start_date: "", end_date: "", reason: "",
  });

  useEffect(() => { api.getEmployees().then(setEmployees); }, []);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.createLeave({ ...form, employee_id: Number(form.employee_id) });
      navigate("/leaves");
    } catch (err) {
      setError(err.message);
    }
  };

  const leaveTypes = ["Casual Leave", "Sick Leave", "Annual Leave", "Maternity Leave", "Paternity Leave", "Unpaid Leave"];

  return (
    <>
      <div className="topbar"><h1>Apply for Leave</h1></div>
      <div className="content">
        <div className="card" style={{ maxWidth: 600 }}>
          <div className="card-body">
            {error && <div className="flash flash-danger">{error}</div>}
            {employees.length ? (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Employee *</label>
                  <select className="form-control" required value={form.employee_id} onChange={set("employee_id")}>
                    <option value="">Select Employee</option>
                    {employees.map((e) => (
                      <option key={e.id} value={e.id}>{e.emp_code} - {e.first_name} {e.last_name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Leave Type *</label>
                  <select className="form-control" required value={form.leave_type} onChange={set("leave_type")}>
                    <option value="">Select Type</option>
                    {leaveTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Start Date *</label>
                    <input type="date" className="form-control" required value={form.start_date} onChange={set("start_date")} />
                  </div>
                  <div className="form-group">
                    <label>End Date *</label>
                    <input type="date" className="form-control" required value={form.end_date} onChange={set("end_date")} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Reason</label>
                  <textarea className="form-control" rows="3" placeholder="Optional reason..." value={form.reason} onChange={set("reason")} />
                </div>
                <div className="gap-2 mt-4">
                  <button type="submit" className="btn btn-primary">Submit Request</button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate("/leaves")}>Cancel</button>
                </div>
              </form>
            ) : <div className="empty-state"><p>No active employees.</p></div>}
          </div>
        </div>
      </div>
    </>
  );
}
