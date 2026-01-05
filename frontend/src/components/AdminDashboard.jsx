import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [residents, setResidents] = useState([]);
  const [spots, setSpots] = useState([]);
  const [newSpot, setNewSpot] = useState('');

  useEffect(() => {
    fetchResidents();
    fetchSpots();
  }, []);

  const fetchResidents = async () => {
    const res = await axios.get('http://localhost:3001/api/residents');
    setResidents(res.data);
  };

  const fetchSpots = async () => {
    const res = await axios.get('http://localhost:3001/api/spots');
    setSpots(res.data);
  };

  const deleteResident = async (id) => {
    await axios.delete(`http://localhost:3001/api/residents/${id}`);
    fetchResidents();
  };

  const addSpot = async () => {
    await axios.post('http://localhost:3001/api/spots', { location: newSpot });
    setNewSpot('');
    fetchSpots();
  };

  const triggerRaffle = async () => {
    await axios.post('http://localhost:3001/api/raffle/run');
    alert('Raffle triggered');
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button onClick={triggerRaffle}>Trigger Raffle</button>
      <h3>Residents</h3>
      <ul>
        {residents.map(r => (
          <li key={r._id}>{r.name} <button onClick={() => deleteResident(r._id)}>Delete</button></li>
        ))}
      </ul>
      <h3>Spots</h3>
      <ul>
        {spots.map(s => <li key={s._id}>{s.location}</li>)}
      </ul>
      <input value={newSpot} onChange={(e) => setNewSpot(e.target.value)} placeholder="New spot location" />
      <button onClick={addSpot}>Add Spot</button>
    </div>
  );
};

export default AdminDashboard;
