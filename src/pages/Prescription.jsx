import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Prescription = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [form, setForm] = useState({ patient_id:'', doctor_name:'', file_path:'' });

  useEffect(() => {
    api.get('/prescriptions').then(res => setPrescriptions(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/prescriptions', form);
    const res = await api.get('/prescriptions');
    setPrescriptions(res.data);
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="text" placeholder="Patient ID" value={form.patient_id} onChange={(e)=>setForm({...form, patient_id:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="text" placeholder="Doctor Name" value={form.doctor_name} onChange={(e)=>setForm({...form, doctor_name:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="text" placeholder="File Path" value={form.file_path} onChange={(e)=>setForm({...form, file_path:e.target.value})} className="border p-2 mb-2 w-full"/>
        <button type="submit" className="bg-purple-600 text-white p-2">Upload Prescription</button>
      </form>
      <ul>
        {prescriptions.map(p => (
          <li key={p.id}>{p.doctor_name} - {p.file_path}</li>
        ))}
      </ul>
    </div>
  );
};

export default Prescription;
