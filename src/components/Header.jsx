import { useState, useEffect, useRef } from "react";

export default function Header() {
  const [selectedOrg, setSelectedOrg] = useState("NHM-UP");
  const [isOpen, setIsOpen] = useState(false);
  const orgs = ["NHM-UP", "NHM-Kerala", "NHM-TN", "NHM-MP"];

  const dropdownRef = useRef(null);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (org) => {
    setSelectedOrg(org);
    setIsOpen(false);
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark bg-container-light dark:bg-container-dark px-8 sticky top-0 z-10">
      {/* Title */}
      <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">
        Dashboard
      </h2>

      <div className="flex flex-1 items-center justify-end gap-6">
        {/* ✅ Inline Label + Custom Dropdown */}
        <div className="flex items-center gap-2" ref={dropdownRef}>
          <label
            htmlFor="org"
            className="text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark"
          >
            Select Organization:
          </label>

          <div className="relative">
            <button
              id="org"
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-between gap-2 w-56 h-10 px-3 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-sm text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary hover:bg-primary/5 transition"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-primary">
                  domain
                </span>
                <span className="font-medium">{selectedOrg}</span>
              </div>
              <span className="material-symbols-outlined text-sm">
                {isOpen ? "expand_less" : "expand_more"}
              </span>
            </button>

            {/* Dropdown List */}
            <div
              className={`absolute right-0 mt-2 w-56 rounded-lg border border-border-light dark:border-border-dark bg-container-light dark:bg-container-dark shadow-lg transition-all duration-200 ease-in-out origin-top ${
                isOpen
                  ? "scale-100 opacity-100 visible"
                  : "scale-95 opacity-0 invisible"
              }`}
            >
              {orgs.map((org) => (
                <div
                  key={org}
                  onClick={() => handleSelect(org)}
                  className={`px-4 py-2 text-sm cursor-pointer transition-colors duration-150 ${
                    selectedOrg === org
                      ? "bg-primary text-white"
                      : "text-text-primary-light dark:text-text-primary-dark hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {org}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark hover:bg-primary/10 transition">
          <span className="material-symbols-outlined text-xl">
            notifications
          </span>
        </button>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/a-/AOh14GhZx5Z_N8M3Y4uN29fDNm6G3TkJZ2Rz5XExi78n=s96-c")',
            }}
          ></div>
          <div className="hidden flex-col text-sm md:flex">
            <h3 className="font-medium text-text-primary-light dark:text-text-primary-dark">
              Super Admin
            </h3>
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
              admin@system.com
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
