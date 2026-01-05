import { useState } from 'react';
import axios from 'axios';

function ResidentForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:3001/api/residents/register',
        { name },
      );

      setMessage(`Registered: ${response.data.resident.name}`);
      setName('');
    } catch (error) {
      setMessage('Error registering');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <button type="submit">
        Register for Raffle
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default ResidentForm;
