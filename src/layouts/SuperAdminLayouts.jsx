import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function SuperAdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* ✅ Fixed Sidebar */}
      <Sidebar role="superadmin" />

      {/* ✅ Main Section */}
      <div className="flex flex-col min-h-screen pl-64">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto bg-background-light dark:bg-background-dark">
          {children}
        </main>
      </div>
    </div>
  );
}
