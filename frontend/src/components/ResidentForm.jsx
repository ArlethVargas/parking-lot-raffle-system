import { useState, useEffect } from 'react';
import axios from 'axios';

function ResidentForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [residents, setResidents] = useState([]);
  const [selectedResidentId, setSelectedResidentId] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');

  const fetchResidents = async () => {
    const res = await axios.get('http://localhost:3001/api/residents');
    setResidents(res.data);
  };

  const fetchHistory = async (residentId) => {
    const res = await axios.get(
      `http://localhost:3001/api/residents/${residentId}/history`,
    );

    setSelectedResidentId(residentId);
    setHistory(res.data.history);
  };

  useEffect(() => {
    fetchResidents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) {
      setError('Please fill all fields');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:3001/api/residents/register',
        { name },
      );

      setMessage(`Registered: ${response.data.resident.name}`);
      setName('');
      fetchResidents();
    } catch (errorMessage) {
      setMessage('Error registering');
    }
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

        <button type="submit">Register for Raffle</button>
      </form>
      {error && <p>{error}</p>}

      {message && <p>{message}</p>}

      <h3>Residents</h3>
      <ul>
        {residents.map((r) => (
          <li key={r._id}>
            {r.name}
            <button
              type="button"
              onClick={() => fetchHistory(r._id)}
            >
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
