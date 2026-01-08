import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function ResidentForm() {
  const [name, setName] = useState('');
  const [residents, setResidents] = useState([]);
  const [selectedResidentId, setSelectedResidentId] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchResidents = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/residents');
      setResidents(res.data);
    } catch (err) {
      toast.error('Failed to load residents');
    }
  };

  const fetchHistory = async (residentId) => {
    try {
      const res = await axios.get(
        `http://localhost:3001/api/residents/${residentId}/history`,
      );
      setSelectedResidentId(residentId);
      setHistory(res.data.history);
    } catch (err) {
      toast.error('Failed to load history');
    }
  };

  useEffect(() => {
    fetchResidents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) {
      toast.error('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        'http://localhost:3001/api/residents/register',
        { name },
      );

      toast.success(`Registered: ${response.data.resident.name}`);
      setName('');
      fetchResidents();
    } catch (err) {
      const msg = err.response.data.message || 'Registration failed';
      toast.error(msg);
    }
    setLoading(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register for Raffle'}
        </button>
      </form>
      <h3>Residents</h3>
      <ul>
        {residents.map((r) => (
          <li key={r._id}>
            {r.name}
            <button type="button" onClick={() => fetchHistory(r._id)}>
              View History
            </button>
          </li>
        ))}
      </ul>

      {history.length > 0 && (
        <>
          <h3>History</h3>
          <ul>
            {history.map((raffle) => {
              const assignment = raffle.assignments.find(
                (a) => a.residentId.toString() === selectedResidentId,
              );

              return (
                <li key={raffle._id}>
                  {raffle.date} → Spot {assignment ? assignment.spotLocation : 'N/A'}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </>
  );
}

export default ResidentForm;
