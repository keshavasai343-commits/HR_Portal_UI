import { useState, useEffect } from "react";
import { api } from "../api";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const load = () => api.getDepartments().then(setDepartments);
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.createDepartment({ name, description });
      setName("");
      setDescription("");
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this department?")) return;
    try {
      await api.deleteDepartment(id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div className="topbar"><h1>Departments</h1></div>
      <div className="content">
        {error && <div className="flash flash-danger">{error}</div>}
        <div className="grid-2">
          <div className="card">
            <div className="card-header">All Departments</div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Name</th><th>Description</th><th>Employees</th><th>Actions</th></tr></thead>
                <tbody>
                  {departments.map((d) => (
                    <tr key={d.id}>
                      <td><strong>{d.name}</strong></td>
                      <td>{d.description || "-"}</td>
                      <td>{d.employee_count}</td>
                      <td>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(d.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <div className="card-header">Add Department</div>
            <div className="card-body">
              <form onSubmit={handleAdd}>
                <div className="form-group">
                  <label>Department Name *</label>
                  <input className="form-control" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary">Add Department</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
