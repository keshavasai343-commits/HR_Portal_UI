import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    emp_code: "", first_name: "", last_name: "", email: "", phone: "",
    department_id: "", designation: "", date_of_joining: "", date_of_birth: "",
    gender: "", address: "", base_salary: 0,
  });

  useEffect(() => {
    api.getDepartments().then(setDepartments);
    if (isEdit) {
      api.getEmployee(id).then((e) => setForm({
        emp_code: e.emp_code, first_name: e.first_name, last_name: e.last_name,
        email: e.email, phone: e.phone || "", department_id: e.department_id || "",
        designation: e.designation || "", date_of_joining: e.date_of_joining,
        date_of_birth: e.date_of_birth || "", gender: e.gender || "",
        address: e.address || "", base_salary: e.base_salary,
      }));
    } else {
      api.getNextCode().then((r) => setForm((f) => ({ ...f, emp_code: r.code })));
    }
  }, [id]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      ...form,
      department_id: form.department_id ? Number(form.department_id) : null,
      base_salary: Number(form.base_salary),
    };
    try {
      if (isEdit) await api.updateEmployee(id, payload);
      else await api.createEmployee(payload);
      navigate("/employees");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div className="topbar"><h1>{isEdit ? "Edit" : "Add"} Employee</h1></div>
      <div className="content">
        <div className="card" style={{ maxWidth: 800 }}>
          <div className="card-body">
            {error && <div className="flash flash-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Employee Code *</label>
                  <input className="form-control" required value={form.emp_code}
                         onChange={set("emp_code")} readOnly={isEdit} />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" className="form-control" required value={form.email} onChange={set("email")} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input className="form-control" required value={form.first_name} onChange={set("first_name")} />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input className="form-control" required value={form.last_name} onChange={set("last_name")} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input className="form-control" value={form.phone} onChange={set("phone")} />
                </div>
                <div className="form-group">
                  <label>Gender</label>
                  <select className="form-control" value={form.gender} onChange={set("gender")}>
                    <option value="">Select</option>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Department</label>
                  <select className="form-control" value={form.department_id} onChange={set("department_id")}>
                    <option value="">Select Department</option>
                    {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Designation</label>
                  <input className="form-control" value={form.designation} onChange={set("designation")} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date of Joining *</label>
                  <input type="date" className="form-control" required value={form.date_of_joining} onChange={set("date_of_joining")} />
                </div>
                <div className="form-group">
                  <label>Date of Birth</label>
                  <input type="date" className="form-control" value={form.date_of_birth} onChange={set("date_of_birth")} />
                </div>
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea className="form-control" rows="2" value={form.address} onChange={set("address")} />
              </div>
              <div className="form-group">
                <label>Base Monthly Salary ($) *</label>
                <input type="number" className="form-control" min="0" step="0.01" required
                       value={form.base_salary} onChange={set("base_salary")} />
              </div>
              <div className="gap-2 mt-4">
                <button type="submit" className="btn btn-primary">{isEdit ? "Update" : "Add"} Employee</button>
                <button type="button" className="btn btn-outline" onClick={() => navigate("/employees")}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
