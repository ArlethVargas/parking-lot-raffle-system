import { render, screen, fireEvent } from '@testing-library/react';
import ResidentsSection from './ResidentsSection';

describe('ResidentsSection', () => {
  const residents = [
    {
      _id: '1',
      name: 'Alice',
      email: 'alice@test.com',
      unit: '101',
      registeredForRaffle: true,
    },
    {
      _id: '2',
      name: 'Bob',
      email: 'bob@test.com',
      unit: '102',
      registeredForRaffle: false,
    },
  ];

  const onSave = jest.fn();
  const onDelete = jest.fn();

  it('renders counters correctly', () => {
    render(<ResidentsSection residents={residents} onSave={onSave} onDelete={onDelete} />);
    expect(screen.getByText('Total Residents').nextSibling?.textContent).toBe('2');
    const registeredCounters = screen.getAllByText('Registered');
    expect(registeredCounters[0].nextSibling?.textContent).toBe('1');
  });

  it('opens Add Resident modal', () => {
    render(<ResidentsSection residents={residents} onSave={onSave} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: /Add Resident/i }));
    const modalTitle = screen.getAllByText('Add Resident').find((el) => el.tagName === 'H3');
    expect(modalTitle).toBeInTheDocument();
  });

  it('opens Edit Resident modal', () => {
    render(<ResidentsSection residents={residents} onSave={onSave} onDelete={onDelete} />);
    fireEvent.click(screen.getByLabelText('Edit Alice'));
    expect(screen.getByText('Edit Resident')).toBeInTheDocument();
  });

  it('opens delete confirmation', () => {
    render(<ResidentsSection residents={residents} onSave={onSave} onDelete={onDelete} />);
    fireEvent.click(screen.getByLabelText('Delete Alice'));
    expect(screen.getByText(/Delete Resident/i)).toBeInTheDocument();
  });
});
