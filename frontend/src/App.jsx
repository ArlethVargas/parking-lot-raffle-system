import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import {
  Container,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Box,
  CircularProgress,
} from '@mui/material';
import { Logout } from '@mui/icons-material';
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
      const message = error.response?.data?.message || 'Error triggering raffle';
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
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Parking Lot Allocation System
          </Typography>
          <Button color="inherit" startIcon={<Logout />} onClick={handleLogout} aria-label="Logout">
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {user.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <>
            <ResidentForm />
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Button
                variant="contained"
                onClick={triggerRaffle}
                disabled={loading}
                aria-busy={loading}
                startIcon={loading ? <CircularProgress size={20} /> : null}
              >
                {loading ? 'Running Raffle...' : 'Trigger Raffle'}
              </Button>
              {raffleResult && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6">Raffle Result</Typography>
                  <Typography>{raffleResult.message}</Typography>
                </Box>
              )}
            </Box>
          </>
        )}
      </Container>
      <ToastContainer position="top-right" autoClose={5000} />
    </Box>
  );
}

export default App;
