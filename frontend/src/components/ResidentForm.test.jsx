import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { axe, toHaveNoViolations } from 'jest-axe';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme';
import ResidentForm from './ResidentForm';

expect.extend(toHaveNoViolations);
jest.mock('axios');

const renderWithTheme = (component) => render(
  <ThemeProvider theme={theme}>
    {component}
  </ThemeProvider>,
);

test('renders registration form with MUI', async () => {
  axios.get.mockResolvedValueOnce({ data: [] });
  renderWithTheme(<ResidentForm />);

  await waitFor(() => {
    expect(screen.getByLabelText(/enter name/i)).toBeInTheDocument();
  });

  expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
});

describe('ResidentForm Accessibility', () => {
  it('should have no accessibility violations', async () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    const { container } = renderWithTheme(<ResidentForm />);

    await waitFor(() => {
      expect(screen.getByText(/residents/i)).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
