import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import axios from 'axios';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme';
import Login from './Login';

jest.mock('axios');

const renderWithTheme = (component) => render(
  <ThemeProvider theme={theme}>
    {component}
  </ThemeProvider>,
);

test('login works with MUI', async () => {
  axios.post.mockResolvedValueOnce({ data: { token: 'abc123', role: 'admin' } });
  const setUser = jest.fn();
  renderWithTheme(<Login setUser={setUser} />);

  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'admin' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'pass' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  await waitFor(() => expect(setUser).toHaveBeenCalledWith({ role: 'admin' }));
  expect(axios.post).toHaveBeenCalledWith('http://localhost:3001/api/auth/login', { username: 'admin', password: 'pass' });
});
