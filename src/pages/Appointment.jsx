import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ patient_id:'', doctor_name:'', date:'', time:'' });

  useEffect(() => {
    api.get('/appointments').then(res => setAppointments(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/appointments', form);
    const res = await api.get('/appointments');
    setAppointments(res.data);
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="text" placeholder="Patient ID" value={form.patient_id} onChange={(e)=>setForm({...form, patient_id:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="text" placeholder="Doctor Name" value={form.doctor_name} onChange={(e)=>setForm({...form, doctor_name:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="date" value={form.date} onChange={(e)=>setForm({...form, date:e.target.value})} className="border p-2 mb-2 w-full"/>
        <input type="time" value={form.time} onChange={(e)=>setForm({...form, time:e.target.value})} className="border p-2 mb-2 w-full"/>
        <button type="submit" className="bg-blue-600 text-white p-2">Book Appointment</button>
      </form>
      <ul>
        {appointments.map(a => (
          <li key={a.id}>{a.doctor_name} - {a.date} {a.time} ({a.status})</li>
        ))}
      </ul>
    </div>
  );
};

export default Appointment;
