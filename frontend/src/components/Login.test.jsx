import { render, screen, fireEvent } from '@testing-library/react';
import axios from 'axios';
import Login from './Login';

jest.mock('axios');

test('login works', async () => {
  axios.post.mockResolvedValueOnce({ data: { token: 'abc123', role: 'admin' } });
  const setUser = jest.fn();
  render(<Login setUser={setUser} />);

  fireEvent.change(screen.getByPlaceholderText(/username/i), { target: { value: 'admin' } });
  fireEvent.change(screen.getByPlaceholderText(/password/i), { target: { value: 'pass' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  await screen.findByRole('button');
  expect(setUser).toHaveBeenCalledWith({ role: 'admin' });
});
