import { useState } from 'react';
import axios from 'axios';
import ResidentForm from './components/ResidentForm';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';

function App() {
  const [raffleResult, setRaffleResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  const triggerRaffle = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'http://localhost:3001/api/raffle/run',
        {}, // body vacío
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        },
      );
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

        <button
          type="button"
          onClick={() => {
            localStorage.removeItem('token');
            setUser(null);
          }}
        >
          Logout
        </button>

        {user.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <>
            <ResidentForm />
            <button
              onClick={triggerRaffle}
              disabled={loading}
              type="button"
            >
              {loading ? 'Running Raffle...' : 'Trigger Raffle'}
            </button>

            {raffleResult && (
              <div>
                <h2>Raffle Result</h2>
                <p>{raffleResult.message}</p>
              </div>
            )}
          </>
        )}
      </header>
    </div>
  );
}

export default App;
