import { render, screen, fireEvent } from '@testing-library/react';
import ParkingSpotForm from './ParkingSpotForm';

describe('ParkingSpotForm', () => {
  const mockOnSave = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders inputs and buttons correctly', () => {
    render(<ParkingSpotForm onSave={mockOnSave} onCancel={mockOnCancel} />);

    expect(screen.getByLabelText(/Spot Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Location/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Save/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
  });

  it('pre-fills inputs if initialData is provided', () => {
    render(
      <ParkingSpotForm
        initialData={{ spotNumber: '01', location: 'Level 1, Zone A' }}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />,
    );

    expect(screen.getByLabelText(/Spot Number/i)).toHaveValue('01');
    expect(screen.getByLabelText(/Location/i)).toHaveValue('Level 1, Zone A');
  });

  it('calls onSave with form data when submitting', () => {
    render(<ParkingSpotForm onSave={mockOnSave} onCancel={mockOnCancel} />);

    fireEvent.change(screen.getByLabelText(/Spot Number/i), { target: { value: '02' } });
    fireEvent.change(screen.getByLabelText(/Location/i), { target: { value: 'Level 2, Zone B' } });

    fireEvent.click(screen.getByRole('button', { name: /Save/i }));

    expect(mockOnSave).toHaveBeenCalledWith({
      spotNumber: '02',
      location: 'Level 2, Zone B',
    });
  });

  it('calls onCancel when cancel button is clicked', () => {
    render(<ParkingSpotForm onSave={mockOnSave} onCancel={mockOnCancel} />);

    fireEvent.click(screen.getByRole('button', { name: /Cancel/i }));
    expect(mockOnCancel).toHaveBeenCalled();
  });
});
