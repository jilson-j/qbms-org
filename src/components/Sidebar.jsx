// src/components/Sidebar.jsx
import { Logout } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
// import { logout } from "../utils/auth";

export default function Sidebar({ active }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // logout();
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", icon: "dashboard", href: "/superadmin/dashboard" },
    { name: "User Management", icon: "group" },
    { name: "Question Bank", icon: "help_center" },
    { name: "Sections & Topics", icon: "topic" },
    { name: "System Settings", icon: "settings" },
    { name: "Reports", icon: "assessment" },
  ];

  return (
    <aside className="flex w-64 flex-col border-r border-border-light dark:border-border-dark bg-container-light dark:bg-container-dark fixed top-0 left-0 h-screen w-100">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border-light dark:border-border-dark px-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
          <span className="material-symbols-outlined text-xl">quiz</span>
        </div>
        <h1 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
          QMS Admin
        </h1>
      </div>

      {/* Menu */}
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href || "#"}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium leading-normal ${
                active === item.name
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary"
              }`}
            >
              <span
                className={`material-symbols-outlined ${
                  active === item.name ? "fill" : ""
                }`}
              >
                {item.icon}
              </span>
              {item.name}
            </a>
          ))}
        </div>

        {/* Logout */}
        <div
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary cursor-pointer"
        >
          <Logout fontSize="small" />
          <p className="text-sm font-medium leading-normal">Logout</p>
        </div>
      </div>
    </aside>
  );
}
