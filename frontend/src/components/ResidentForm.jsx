import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Box,
  Card,
  CardContent,
} from '@mui/material';
import { History } from '@mui/icons-material';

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
      const res = await axios.get(`http://localhost:3001/api/residents/${residentId}/history`);
      setSelectedResidentId(residentId);
      setHistory(res.data.history);
    } catch (err) {
      toast.error('Failed to load history');
    }
  };

  useEffect(() => { fetchResidents(); }, []);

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
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>Register for Raffle</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
            <TextField label="Enter name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required sx={{ mb: 2 }} />
            <Button type="submit" variant="contained" disabled={loading}>{loading ? 'Registering...' : 'Register'}</Button>
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h5" sx={{ mt: 4 }}>Residents</Typography>
      <List>
        {residents.map((r) => (
          <ListItem key={r._id}>
            <ListItemText primary={r.name} />
            <ListItemSecondaryAction>
              <IconButton onClick={() => fetchHistory(r._id)} aria-label={`View history for ${r.name}`}>
                <History />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>

      {history.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5">Assignment History</Typography>
          <List>
            {history.map((raffle) => {
              const assignment = raffle.assignments.find(
                (a) => a.residentId.toString() === selectedResidentId,
              );

              return (
                <ListItem key={raffle._id}>
                  <ListItemText primary={`${new Date(raffle.date).toLocaleDateString()} → Spot ${assignment?.spotLocation || 'N/A'}`} />
                </ListItem>
              );
            })}
          </List>
        </Box>
      )}
    </Container>
  );
}

export default ResidentForm;
