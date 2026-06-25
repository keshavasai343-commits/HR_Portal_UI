import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("");

  const load = (s = search, d = dept) => {
    const params = new URLSearchParams();
    if (s) params.set("search", s);
    if (d) params.set("department", d);
    api.getEmployees(params.toString()).then(setEmployees);
  };

  useEffect(() => {
    load();
    api.getDepartments().then(setDepartments);
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Deactivate this employee?")) return;
    await api.deleteEmployee(id);
    load();
  };

  return (
    <>
      <div className="topbar">
        <h1>Employees</h1>
        <Link to="/employees/add" className="btn btn-primary">+ Add Employee</Link>
      </div>
      <div className="content">
        <div className="card mb-4">
          <div className="card-body">
            <form className="gap-2" style={{ flexWrap: "wrap" }} onSubmit={(e) => { e.preventDefault(); load(); }}>
              <input
                type="text" className="form-control" placeholder="Search by name, code, or email..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ maxWidth: 300 }}
              />
              <select className="form-control" value={dept} onChange={(e) => { setDept(e.target.value); load(search, e.target.value); }} style={{ maxWidth: 200 }}>
                <option value="">All Departments</option>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              <button type="submit" className="btn btn-primary">Search</button>
              {(search || dept) && <button type="button" className="btn btn-outline" onClick={() => { setSearch(""); setDept(""); load("", ""); }}>Clear</button>}
            </form>
          </div>
        </div>

        <div className="card">
          <div className="table-wrapper">
            {employees.length ? (
              <table>
                <thead>
                  <tr>
                    <th>Code</th><th>Name</th><th>Email</th><th>Department</th>
                    <th>Designation</th><th>Joined</th><th>Salary</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((e) => (
                    <tr key={e.id}>
                      <td><strong>{e.emp_code}</strong></td>
                      <td><Link to={`/employees/${e.id}`}>{e.first_name} {e.last_name}</Link></td>
                      <td>{e.email}</td>
                      <td>{e.department_name || "-"}</td>
                      <td>{e.designation || "-"}</td>
                      <td>{e.date_of_joining}</td>
                      <td>${Number(e.base_salary).toLocaleString("en", { minimumFractionDigits: 2 })}</td>
                      <td>
                        <div className="gap-2">
                          <Link to={`/employees/${e.id}/edit`} className="btn btn-sm btn-outline">Edit</Link>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(e.id)}>Deactivate</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <div className="icon">&#128101;</div>
                <p>No employees found.</p>
                <Link to="/employees/add" className="btn btn-primary mt-2">Add Employee</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
