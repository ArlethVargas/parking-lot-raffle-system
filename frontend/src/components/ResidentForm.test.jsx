import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import axios from 'axios';
import ResidentForm from './ResidentForm';

jest.mock('axios');
const mockedAxios = axios;

test('renders form and submits successfully', async () => {
  mockedAxios.post.mockResolvedValue({ data: { resident: { name: 'Test' } } });

  render(<ResidentForm />);
  const input = screen.getByPlaceholderText('Enter name');
  const button = screen.getByText('Register for Raffle');

  fireEvent.change(input, { target: { value: 'Test' } });
  fireEvent.click(button);

  await waitFor(() => expect(screen.getByText('Registered: Test')).toBeInTheDocument());
  expect(mockedAxios.post).toHaveBeenCalledWith('http://localhost:3001/api/residents/register', { name: 'Test' });
});

test('handles submission error', async () => {
  mockedAxios.post.mockRejectedValue(new Error('Network error'));

  render(<ResidentForm />);
  const input = screen.getByPlaceholderText('Enter name');
  const button = screen.getByText('Register for Raffle');

  fireEvent.change(input, { target: { value: 'Test' } });
  fireEvent.click(button);

  await waitFor(() => expect(screen.getByText('Error registering')).toBeInTheDocument());
});
