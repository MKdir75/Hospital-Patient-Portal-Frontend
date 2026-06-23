import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthProvider';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  // যদি user না থাকে → login এ redirect
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // যদি allowedRoles দেওয়া থাকে আর user.role match না করে → home এ redirect
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // অন্যথায় children render হবে
  return children;
};

export default ProtectedRoute;
