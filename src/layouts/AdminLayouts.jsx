import Sidebar from "../components/AdminSidebar";
import Header from "../components/AdminHeader";
import Footer from "../components/Footer";

export default function AdminLayouts({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="p-6">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
