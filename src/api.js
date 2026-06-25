const API = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Request failed");
  return data;
}

export const api = {
  getDashboard: () => request("/api/dashboard"),

  getDepartments: () => request("/api/departments"),
  createDepartment: (d) => request("/api/departments", { method: "POST", body: JSON.stringify(d) }),
  deleteDepartment: (id) => request(`/api/departments/${id}`, { method: "DELETE" }),

  getEmployees: (params = "") => request(`/api/employees${params ? "?" + params : ""}`),
  getEmployee: (id) => request(`/api/employees/${id}`),
  getNextCode: () => request("/api/employees/next-code"),
  createEmployee: (e) => request("/api/employees", { method: "POST", body: JSON.stringify(e) }),
  updateEmployee: (id, e) => request(`/api/employees/${id}`, { method: "PUT", body: JSON.stringify(e) }),
  deleteEmployee: (id) => request(`/api/employees/${id}`, { method: "DELETE" }),

  getPayroll: () => request("/api/payroll"),
  generatePayroll: (items) => request("/api/payroll/generate", { method: "POST", body: JSON.stringify(items) }),
  processPayroll: (id) => request(`/api/payroll/${id}/process`, { method: "POST" }),

  getLeaves: (status = "") => request(`/api/leaves${status ? "?status=" + status : ""}`),
  createLeave: (l) => request("/api/leaves", { method: "POST", body: JSON.stringify(l) }),
  approveLeave: (id) => request(`/api/leaves/${id}/approve`, { method: "POST" }),
  rejectLeave: (id) => request(`/api/leaves/${id}/reject`, { method: "POST" }),

  getAttendance: () => request("/api/attendance"),
  markAttendance: (d) => request("/api/attendance", { method: "POST", body: JSON.stringify(d) }),
};
