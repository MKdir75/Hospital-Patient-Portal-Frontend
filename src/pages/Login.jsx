import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token);
      alert("Login successful ✅");
      navigate('/');   // 🔑 Login success হলে Home page এ যাবে
    } catch (err) {
      alert("Login failed ❌ Please check your credentials.");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="border p-2 mb-2 w-full"/>
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} className="border p-2 mb-2 w-full"/>
      <button type="submit" className="bg-blue-600 text-white p-2">Login</button>
    </form>
  );
};

export default Login;

