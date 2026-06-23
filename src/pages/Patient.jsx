import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Patient = () => {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name:'', age:'', gender:'', address:'', phone:'', email:'' });

  useEffect(()=>{ api.get('/patients').then(res=>setPatients(res.data)); },[]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/patients', form);
    const res = await api.get('/patients');
    setPatients(res.data);
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="number" placeholder="Age" value={form.age} onChange={(e)=>setForm({...form, age:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="text" placeholder="Gender" value={form.gender} onChange={(e)=>setForm({...form, gender:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="text" placeholder="Address" value={form.address} onChange={(e)=>setForm({...form, address:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="text" placeholder="Phone" value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="email" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} className="border p-2 mb-2 w-full"/>
        <button type="submit" className="bg-blue-600 text-white p-2">Add Patient</button>
      </form>
      <ul>
        {patients.map(p=><li key={p.id}>{p.name} - {p.email}</li>)}
      </ul>
    </div>
  );
};

export default Patient;
