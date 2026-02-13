import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { isAuthed } from '../lib/auth';

function ProtectedRoute({ children }) {
    const location = useLocation();

    if (!isAuthed()) {
        return <Navigate to="/adminlogin" state={{ from: location.pathname }} replace />;
    }

    return children;
}

export default ProtectedRoute;
