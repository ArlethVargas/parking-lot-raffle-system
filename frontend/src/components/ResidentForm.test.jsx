import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import ResidentForm from './ResidentForm';

jest.mock('axios');

test('renders registration form', async () => {
  axios.get.mockResolvedValueOnce({ data: [] });
  render(<ResidentForm />);

  await waitFor(() => {
    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
  });

  expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
});
