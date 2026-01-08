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

beforeEach(() => {
  mockedAxios.get.mockResolvedValue({ data: [] });
});

test('renders form and submits successfully', async () => {
  mockedAxios.post.mockResolvedValue({
    data: { resident: { name: 'Test' } },
  });

  render(<ResidentForm />);

  fireEvent.change(
    screen.getByPlaceholderText('Enter name'),
    { target: { value: 'Test' } },
  );

  fireEvent.click(screen.getByText('Register for Raffle'));

  await waitFor(() => expect(screen.getByText('Registered: Test')).toBeInTheDocument());

  expect(mockedAxios.post).toHaveBeenCalledWith(
    'http://localhost:3001/api/residents/register',
    { name: 'Test' },
  );
});

test('handles submission error', async () => {
  mockedAxios.post.mockRejectedValue(new Error('Network error'));

  render(<ResidentForm />);

  fireEvent.change(
    screen.getByPlaceholderText('Enter name'),
    { target: { value: 'Test' } },
  );

  fireEvent.click(screen.getByText('Register for Raffle'));

  await waitFor(() => expect(screen.getByText('Error registering')).toBeInTheDocument());
});
