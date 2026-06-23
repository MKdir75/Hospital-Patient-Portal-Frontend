import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthProvider';

import Login from './pages/Login';
import Register from './pages/Register';
import Patient from './pages/Patient';
import Appointment from './pages/Appointment';
import Prescription from './pages/Prescription';
import Billing from './pages/Billing';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes with role-based access */}
          <Route
            path="/patients"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Patient />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointments"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <Appointment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/prescriptions"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <Prescription />
              </ProtectedRoute>
            }
          />

          <Route
            path="/billings"
            element={
              <ProtectedRoute allowedRoles={['accountant']}>
                <Billing />
              </ProtectedRoute>
            }
          />

          {/* Default home */}
          <Route
            path="/"
            element={<h1 className="p-4 text-xl">🏥 Welcome to Hospital Patient Portal</h1>}
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
