import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { to: "/", label: "Dashboard", section: "Main" },
    { to: "/employees", label: "Employees", section: "People" },
    { to: "/departments", label: "Departments", section: "People" },
    { to: "/payroll", label: "Payroll", section: "Finance" },
    { to: "/leaves", label: "Leave Requests", section: "Time" },
    { to: "/attendance", label: "Attendance", section: "Time" },
  ];

  let currentSection = "";

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">HR</div>
        <span>HR / Payroll</span>
      </div>
      <nav>
        {links.map((link) => {
          const showSection = link.section !== currentSection;
          if (showSection) currentSection = link.section;
          return (
            <div key={link.to}>
              {showSection && <div className="nav-section">{link.section}</div>}
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              >
                {link.label}
              </NavLink>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
