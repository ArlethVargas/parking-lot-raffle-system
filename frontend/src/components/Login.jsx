import React, { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:3001/api/auth/login', { username, password });
    localStorage.setItem('token', res.data.token);
    setUser({ role: res.data.role });
  };

  return (
    <form onSubmit={handleLogin}>
      <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}

Login.propTypes = {
  setUser: PropTypes.func.isRequired,
};

export default Login;
