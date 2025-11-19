import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/superAdmin/Login';
import Register from '../pages/superAdmin/Register';
import SuperAdminDashboard  from '../pages/superAdmin/SuperAdminDashboard';
import AdminDashboard from '../pages/admin/adminDashboard';
import AdminLogin from '../pages/admin/adminLogin';

const routes = () => {
  return (
    <BrowserRouter>
        <Routes>

        {/*ADMIN ROUTES START*/}
          <Route path="/" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        {/*ADMIN ROUTES END*/}
        

        {/* SUPER ADMIN ROUTES START*/}
          <Route path="/superadmin" element={<Login />} />
          <Route path="/superadmin-register" element={<Register />} />
          <Route path="/superadmin-dashboard" element={<SuperAdminDashboard />} />
        {/* SUPER ADMIN ROUTES End*/}
        </Routes>
      </BrowserRouter>
  )
}

export default routes