// src/pages/Login.jsx
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

//   const handleLogin = (role) => {
//     login(role);
//     navigate(role === "superadmin" ? "/superadmin/dashboard" : "/admin/dashboard");
//   };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg p-8 rounded-xl w-96 text-center">
        <h1 className="text-2xl font-bold mb-6">Login</h1>
        <button
          onClick={() => handleLogin("superadmin")}
          className="w-full bg-blue-500 text-white py-2 rounded-lg mb-3 hover:bg-blue-600"
        >
          Login as Super Admin
        </button>
        <button
          onClick={() => handleLogin("admin")}
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          Login as Admin
        </button>
      </div>
    </div>
  );
}
