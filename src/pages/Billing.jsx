import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Billing = () => {
  const [billings, setBillings] = useState([]);
  const [form, setForm] = useState({ patient_id:'', amount:'', status:'unpaid' });

  useEffect(() => {
    api.get('/billings').then(res => setBillings(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/billings', form);
    const res = await api.get('/billings');
    setBillings(res.data);
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="text" placeholder="Patient ID" value={form.patient_id} onChange={(e)=>setForm({...form, patient_id:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="number" placeholder="Amount" value={form.amount} onChange={(e)=>setForm({...form, amount:e.target.value})} className="border p-2 mb-2 w-full"/>
        <select value={form.status} onChange={(e)=>setForm({...form, status:e.target.value})} className="border p-2 mb-2 w-full">
          <option value="unpaid">Unpaid</option>
          <option value="paid">Paid</option>
        </select>
        <button type="submit" className="bg-green-600 text-white p-2">Add Billing</button>
      </form>
      <ul>
        {billings.map(b => (
          <li key={b.id}>Patient {b.patient_id} - ${b.amount} ({b.status})</li>
        ))}
      </ul>
    </div>
  );
};

export default Billing;
