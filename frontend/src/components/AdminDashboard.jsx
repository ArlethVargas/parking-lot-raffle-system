import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [residents, setResidents] = useState([]);
  const [spots, setSpots] = useState([]);
  const [raffleHistory, setRaffleHistory] = useState([]);
  const [nextRaffle, setNextRaffle] = useState('');
  const [newSpot, setNewSpot] = useState('');

  const token = localStorage.getItem('token');

  const fetchResidents = async () => {
    const res = await axios.get('http://localhost:3001/api/residents', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setResidents(res.data);
  };

  const fetchSpots = async () => {
    const res = await axios.get('http://localhost:3001/api/spots', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setSpots(res.data);
  };

  const fetchRaffleHistory = async () => {
    const res = await axios.get('http://localhost:3001/api/raffle/history', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRaffleHistory(res.data);
  };

  const fetchNextRaffle = async () => {
    const res = await axios.get('http://localhost:3001/api/raffle/next', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNextRaffle(new Date(res.data.nextDate).toLocaleDateString());
  };

  const deleteResident = async (id) => {
    await axios.delete(`http://localhost:3001/api/residents/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchResidents();
  };

  const addSpot = async () => {
    await axios.post('http://localhost:3001/api/spots', { location: newSpot }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNewSpot('');
    fetchSpots();
  };

  const triggerRaffle = async () => {
    await axios.post('http://localhost:3001/api/raffle/run', {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchRaffleHistory();
  };

  // Inicializa datos y actualiza cada 10 segundos
  useEffect(() => {
    fetchResidents();
    fetchSpots();
    fetchRaffleHistory();
    fetchNextRaffle();

    const interval = setInterval(() => {
      fetchRaffleHistory();
      fetchNextRaffle();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Next Scheduled Raffle: {nextRaffle}</p>
      <button type="button" onClick={triggerRaffle}>Trigger Raffle Now</button>

      <h3>Residents</h3>
      <ul>
        {residents.map((r) => (
          <li key={r._id}>
            {r.name}
            <button onClick={() => deleteResident(r._id)} type="button">Delete</button>
          </li>
        ))}
      </ul>

      <h3>Parking Spots</h3>
      <ul>
        {spots.map((s) => (
          <li key={s._id}>{s.location}</li>
        ))}
      </ul>
      <input value={newSpot} onChange={(e) => setNewSpot(e.target.value)} placeholder="New spot" />
      <button type="button" onClick={addSpot}>Add Spot</button>

      <h3>Raffle History</h3>
      <ul>
        {raffleHistory.map((r) => (
          <li key={r._id}>
            {new Date(r.date).toLocaleDateString()} – {r.assignments.length} assignments
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;
