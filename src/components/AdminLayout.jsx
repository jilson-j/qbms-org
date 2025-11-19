import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* ✅ Fixed Sidebar */}
      <AdminSidebar />

      {/* ✅ Main Area */}
      <div className="flex flex-col min-h-screen pl-64">
        <AdminHeader />
        <main className="flex-1 p-6 lg:p-10 overflow-y-auto bg-background-light dark:bg-background-dark">
          {children}
        </main>
      </div>
    </div>
  );
}
