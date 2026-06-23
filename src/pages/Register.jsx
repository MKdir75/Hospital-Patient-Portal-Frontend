import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient'   // default role
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      alert("Registration successful ✅");
      navigate('/login');   // Register success হলে Login page এ যাবে
    } catch (err) {
      alert("Registration failed ❌");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4 text-center">Register</h2>

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e)=>setForm({...form, name:e.target.value})}
        className="border p-2 mb-2 w-full rounded"
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e)=>setForm({...form, email:e.target.value})}
        className="border p-2 mb-2 w-full rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e)=>setForm({...form, password:e.target.value})}
        className="border p-2 mb-2 w-full rounded"
      />

      {/* 🔑 Role Dropdown */}
      <select
        value={form.role}
        onChange={(e)=>setForm({...form, role:e.target.value})}
        className="border p-2 mb-4 w-full rounded"
      >
        <option value="patient">Patient</option>
        <option value="doctor">Doctor</option>
        <option value="nurse">Nurse</option>
        <option value="receptionist">Receptionist</option>
        <option value="pharmacist">Pharmacist</option>
        <option value="accountant">Accountant</option>
        <option value="admin">Admin</option>
      </select>

      <button type="submit" className="bg-green-600 text-white p-2 w-full rounded">
        Register
      </button>
    </form>
  );
};

export default Register;
