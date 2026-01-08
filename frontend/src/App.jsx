import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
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
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        },
      );
      setRaffleResult(response.data);
      toast.success('Raffle triggered successfully!');
    } catch (error) {
      const message = error.response.data.message || 'Error triggering raffle';
      toast.error(message);
      setRaffleResult({ success: false, message });
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.info('Logged out successfully');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Parking Lot Allocation System</h1>

        <button type="button" onClick={handleLogout}>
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
              aria-busy={loading}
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
      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
}

export default App;
