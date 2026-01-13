import React, { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
} from '@mui/material';
import { toast } from 'react-toastify';

function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      setUser({ role: res.data.role });
      toast.success('Logged in');
    } catch (err) {
      toast.error('Login failed');
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{
        mt: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
      >
        <Typography variant="h4">Login</Typography>
        <Box component="form" onSubmit={handleLogin} sx={{ mt: 1 }}>
          <TextField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} fullWidth required sx={{ mb: 2 }} />
          <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth required sx={{ mb: 2 }} />
          <Button type="submit" variant="contained" fullWidth disabled={loading}>{loading ? 'Logging in...' : 'Login'}</Button>
        </Box>
      </Box>
    </Container>
  );
}

Login.propTypes = { setUser: PropTypes.func.isRequired };
export default Login;
