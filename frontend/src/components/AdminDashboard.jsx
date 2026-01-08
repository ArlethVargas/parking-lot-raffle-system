import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [residents, setResidents] = useState([]);
  const [spots, setSpots] = useState([]);
  const [newSpot, setNewSpot] = useState('');
  const [raffleHistory, setRaffleHistory] = useState([]);

  const fetchResidents = async () => {
    const res = await axios.get('http://localhost:3001/api/residents', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    setResidents(res.data);
  };

  const fetchSpots = async () => {
    const res = await axios.get('http://localhost:3001/api/spots', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    setSpots(res.data);
  };

  const fetchRaffleHistory = async () => {
    const res = await axios.get('http://localhost:3001/api/raffle/history', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    setRaffleHistory(res.data);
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
    try {
      const res = await axios.post(
        'http://localhost:3001/api/raffle/run',
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        },
      );
      console.log('Raffle triggered:', res.data);
      fetchRaffleHistory();
    } catch (err) {
      console.error('Error triggering raffle:', err.response.data || err.message);
    }
  };

  useEffect(() => {
    fetchResidents();
    fetchSpots();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button type="button" onClick={triggerRaffle}>Trigger Raffle</button>

      <h3>Residents</h3>
      <ul>
        {residents.map((r) => (
          <li key={r._id}>
            {r.name}
            <button onClick={() => deleteResident(r._id)} type="button">Delete</button>
          </li>
        ))}
      </ul>

      <h3>Spots</h3>
      <ul>
        {spots.map((s) => (
          <li key={s._id}>{s.location}</li>
        ))}
      </ul>

      <input
        value={newSpot}
        onChange={(e) => setNewSpot(e.target.value)}
        placeholder="New spot location"
      />
      <button type="button" onClick={addSpot}>Add Spot</button>

      <button onClick={fetchRaffleHistory} type="button">View Raffle History</button>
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
