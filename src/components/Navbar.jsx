import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthProvider';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold tracking-wide">
          🏥 Hospital Portal
        </h1>

        {/* Navigation Links */}
        <div className="space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-white text-indigo-700 shadow"
                  : "text-white hover:bg-indigo-500 hover:text-gray-100"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/patients"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-white text-pink-700 shadow"
                  : "text-white hover:bg-pink-500 hover:text-gray-100"
              }`
            }
          >
            Patients
          </NavLink>

          <NavLink
            to="/appointments"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-white text-green-700 shadow"
                  : "text-white hover:bg-green-500 hover:text-gray-100"
              }`
            }
          >
            Appointments
          </NavLink>

          <NavLink
            to="/prescriptions"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-white text-purple-700 shadow"
                  : "text-white hover:bg-purple-500 hover:text-gray-100"
              }`
            }
          >
            Prescriptions
          </NavLink>

          <NavLink
            to="/billings"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-white text-yellow-700 shadow"
                  : "text-white hover:bg-yellow-500 hover:text-gray-100"
              }`
            }
          >
            Billing
          </NavLink>

          {!user ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition ${
                    isActive
                      ? "bg-white text-blue-700 shadow"
                      : "text-white hover:bg-blue-500 hover:text-gray-100"
                  }`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition ${
                    isActive
                      ? "bg-white text-red-700 shadow"
                      : "text-white hover:bg-red-500 hover:text-gray-100"
                  }`
                }
              >
                Register
              </NavLink>
            </>
          ) : (
            <button
              onClick={logout}
              className="px-3 py-2 rounded-md text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
