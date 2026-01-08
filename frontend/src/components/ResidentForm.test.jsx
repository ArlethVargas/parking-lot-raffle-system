import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { axe, toHaveNoViolations } from 'jest-axe';
import ResidentForm from './ResidentForm';

expect.extend(toHaveNoViolations);
jest.mock('axios');

test('renders registration form', async () => {
  axios.get.mockResolvedValueOnce({ data: [] });
  render(<ResidentForm />);

  await waitFor(() => {
    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
  });

  expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
});

describe('ResidentForm Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(<ResidentForm />);

    await waitFor(() => {
      expect(screen.getByText(/Residents/i)).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
