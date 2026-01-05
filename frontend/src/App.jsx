import { useState } from 'react';
import axios from 'axios';
import ResidentForm from './components/ResidentForm';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [raffleResult, setRaffleResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const triggerRaffle = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:3001/api/raffle/run');
      setRaffleResult(response.data);
    } catch (error) {
      setRaffleResult({ success: false, message: 'Error triggering raffle' });
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Parking Lot Allocation System</h1>
        <button onClick={() => setIsAdmin(!isAdmin)} type="button">
          {isAdmin ? 'Switch to Resident View' : 'Switch to Admin View'}
        </button>
        {isAdmin ? (
          <AdminDashboard />
        ) : (
          <>
            <ResidentForm />
            <button onClick={triggerRaffle} disabled={loading} type="button">
              {loading ? 'Running Raffle...' : 'Trigger Raffle'}
            </button>
            {raffleResult && (
              <div>
                <h2>Raffle Result</h2>
                <p>{raffleResult.message}</p>
                {raffleResult.assignments && (
                  <ul>
                    {raffleResult.assignments.map((assignment, index) => (
                      <li key={index}>
                        {assignment.residentName} → Spot {assignment.spotLocation}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </>
        )}
      </header>
    </div>
  );
}

export default App;
