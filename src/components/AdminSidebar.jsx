export default function AdminSidebar() {
  const menuItems = [
    { name: "Dashboard", icon: "dashboard", active: true },
    { name: "Manage Questions", icon: "quiz" },
    { name: "Manage Paragraphs", icon: "group" },
    { name: "Settings", icon: "settings" },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
      <div className="flex h-full flex-col justify-between p-2">
        {/* Logo */}
        <div className="flex flex-col gap-4">
                  <div className="flex h-16 items-center gap-3 border-b border-border-light dark:border-border-dark px-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
          <span className="material-symbols-outlined text-xl">quiz</span>
        </div>
        <h1 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
          QMS Admin
        </h1>
      </div>

          {/* Menu */}
          <nav className="flex flex-col gap-2 mt-4">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  item.active
                    ? "bg-primary/10 dark:bg-primary/20 text-primary"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <p className="text-sm font-medium">{item.name}</p>
              </a>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <div className="flex flex-col gap-1">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium">Logout</p>
          </a>
        </div>
      </div>
    </aside>
  );
}
