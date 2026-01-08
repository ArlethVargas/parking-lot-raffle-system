import { render, screen } from '@testing-library/react';
import App from './App';

test('renders welcome text', () => {
  render(<App />);
  const welcomeElement = screen.getByText(/Parking Lot Allocation System/i);
  expect(welcomeElement).toBeInTheDocument();
});
