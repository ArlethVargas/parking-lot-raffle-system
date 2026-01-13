import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  IconButton,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Box,
  Grid,
} from '@mui/material';
import {
  Delete,
  Add,
  PlayArrow,
  Search,
} from '@mui/icons-material';
import { toast } from 'react-toastify';

function AdminDashboard() {
  const [residents, setResidents] = useState([]);
  const [filteredResidents, setFilteredResidents] = useState([]);
  const [spots, setSpots] = useState([]);
  const [raffleHistory, setRaffleHistory] = useState([]);
  const [nextRaffle, setNextRaffle] = useState('');
  const [newSpot, setNewSpot] = useState('');
  const [search, setSearch] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null, name: '' });

  const token = localStorage.getItem('token');

  const fetchData = async () => {
    try {
      const [resResidents, resSpots, resHistory, resNext] = await Promise.all([
        axios.get('http://localhost:3001/api/residents', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('http://localhost:3001/api/spots', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('http://localhost:3001/api/raffle/history', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      setResidents(resResidents.data);
      setSpots(resSpots.data);
      setRaffleHistory(resHistory.data);
      setNextRaffle(new Date(resNext.data.nextDate).toLocaleDateString());
    } catch (err) {
      toast.error('Failed to load data');
    }
    return true;
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setFilteredResidents(
      residents.filter((r) => r.name.toLowerCase().includes(search.toLowerCase())),
    );
  }, [residents, search]);

  const deleteResident = async () => {
    try {
      await axios.delete(`http://localhost:3001/api/residents/${deleteDialog.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Resident deleted');
      fetchData();
    } catch {
      toast.error('Delete failed');
    }
    setDeleteDialog({ open: false, id: null, name: '' });
  };

  const addSpot = async () => {
    if (!newSpot) {
      toast.error('Enter spot location');
      return;
    }

    try {
      await axios.post(
        'http://localhost:3001/api/spots',
        { location: newSpot },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      toast.success('Spot added');
      setNewSpot('');
      fetchData();
    } catch {
      toast.error('Add spot failed');
    }
  };

  const triggerRaffle = async () => {
    try {
      await axios.post('http://localhost:3001/api/raffle/run', {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Raffle triggered');
      fetchData();
    } catch {
      toast.error('Raffle failed');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Next Scheduled Raffle</Typography>
              <Chip label={nextRaffle} color="primary" />
              <Button
                variant="contained"
                startIcon={<PlayArrow />}
                onClick={triggerRaffle}
                sx={{ mt: 1 }}
              >
                Trigger Raffle Now
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Add Parking Spot</Typography>
              <TextField
                label="Location"
                value={newSpot}
                onChange={(e) => setNewSpot(e.target.value)}
                fullWidth
                sx={{ mb: 1 }}
                InputProps={{ startAdornment: <Add /> }}
              />
              <Button variant="contained" startIcon={<Add />} onClick={addSpot}>
                Add Spot
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Residents Table */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5">Residents</Typography>
        <TextField
          label="Search Residents"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
          InputProps={{ startAdornment: <Search /> }}
        />
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredResidents.map((r) => (
                <TableRow key={r._id}>
                  <TableCell>{r.name}</TableCell>
                  <TableCell>
                    <IconButton
                      onClick={() => setDeleteDialog({ open: true, id: r._id, name: r.name })}
                      aria-label={`Delete ${r.name}`}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Parking Spots */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5">Parking Spots</Typography>
        <List>
          {spots.map((s) => (
            <ListItem key={s._id}>
              <ListItemText primary={s.location} />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Raffle History */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5">Raffle History</Typography>
        <List>
          {raffleHistory.map((r) => (
            <ListItem key={r._id}>
              <ListItemText
                primary={`${new Date(r.date).toLocaleDateString()} – ${r.assignments.length} assignments`}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, id: null, name: '' })}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>Delete {deleteDialog.name}?</DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, id: null, name: '' })}>Cancel</Button>
          <Button onClick={deleteResident} color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default AdminDashboard;
