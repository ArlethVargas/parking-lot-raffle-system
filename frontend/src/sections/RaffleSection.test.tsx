import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import RaffleSection from './RaffleSection';

describe('RaffleSection', () => {
  it('opens confirm modal', () => {
    render(<RaffleSection onRunRaffle={jest.fn()} />);
    fireEvent.click(screen.getByText(/Run Raffle Now/i));
    expect(screen.getByText(/Confirm Raffle Execution/i)).toBeInTheDocument();
  });

  it('runs raffle and disables button while running', async () => {
    const onRunRaffle = jest.fn(() => Promise.resolve());
    render(<RaffleSection onRunRaffle={onRunRaffle} />);
    fireEvent.click(screen.getByText(/Run Raffle Now/i));
    const confirmButton = screen.getByLabelText('Confirm raffle');
    fireEvent.click(confirmButton);
    expect(confirmButton).toBeDisabled();
    await waitFor(() => expect(onRunRaffle).toHaveBeenCalled());
  });
});
