import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
    const isAuthenticated = localStorage.getItem('admin_auth') === 'true';

    return isAuthenticated ? <Outlet /> : <Navigate to="/admin" replace />;
};

export default AdminRoute;
