import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import { toast } from 'react-toastify';
import { login } from '../services/adminService';
import Login from './Login';

jest.mock('react-toastify', () => ({
  toast: { success: jest.fn(), error: jest.fn() },
}));

jest.mock('../services/adminService', () => ({
  login: jest.fn(),
  getResidents: jest.fn(),
  deleteResident: jest.fn(),
  getSpots: jest.fn(),
  getRaffleHistory: jest.fn(),
  registerResident: jest.fn(),
  updateResident: jest.fn(),
  runRaffle: jest.fn(),
}));

describe('Login component', () => {
  const setUser = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders email and password inputs', () => {
    render(<Login setUser={setUser} />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it('calls login API and sets user on success', async () => {
    (login as jest.Mock).mockResolvedValue({
      data: {
        token: 'abc123',
        id: '1',
        name: 'Admin',
        role: 'admin',
      },
    });

    render(<Login setUser={setUser} />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'admin@test.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(setUser).toHaveBeenCalledWith({
        id: '1',
        name: 'Admin',
        role: 'admin',
      });
      expect(toast.success).toHaveBeenCalled();
    });
  });

  it('shows error toast on failed login', async () => {
    (login as jest.Mock).mockRejectedValue(new Error('Login failed'));

    render(<Login setUser={setUser} />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'fail@test.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalled();
    });
  });
});
