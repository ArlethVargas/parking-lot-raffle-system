import { render, screen, fireEvent } from '@testing-library/react';
import ConfirmDangerModal from './ConfirmDangerModal';

describe('ConfirmDangerModal', () => {
  const mockOnConfirm = jest.fn();
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders nothing if isOpen is false', () => {
    render(
      <ConfirmDangerModal
        isOpen={false}
        title="Danger!"
        description="Delete this item?"
        onConfirm={mockOnConfirm}
        onClose={mockOnClose}
      />,
    );
    expect(screen.queryByText(/Delete this item/i)).not.toBeInTheDocument();
  });

  it('renders correctly when open', () => {
    render(
      <ConfirmDangerModal
        isOpen
        title="Danger!"
        description="Delete this item?"
        confirmText="Yes"
        cancelText="No"
        onConfirm={mockOnConfirm}
        onClose={mockOnClose}
      />,
    );

    expect(screen.getByText(/Delete this item\?/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Yes/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /No/i })).toBeInTheDocument();
  });

  it('calls onConfirm when confirm button is clicked', () => {
    render(
      <ConfirmDangerModal
        isOpen
        title="Danger!"
        description="Delete this item?"
        onConfirm={mockOnConfirm}
        onClose={mockOnClose}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Confirm/i }));
    expect(mockOnConfirm).toHaveBeenCalled();
  });

  it('calls onClose when cancel button is clicked', () => {
    render(
      <ConfirmDangerModal
        isOpen
        title="Danger!"
        description="Delete this item?"
        onConfirm={mockOnConfirm}
        onClose={mockOnClose}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Cancel/i }));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('disables buttons and shows processing text when loading', () => {
    render(
      <ConfirmDangerModal
        isOpen
        title="Danger!"
        description="Delete this item?"
        onConfirm={mockOnConfirm}
        onClose={mockOnClose}
        loading
      />,
    );

    const confirmButton = screen.getByRole('button', { name: /Processing/i });
    const cancelButton = screen.getByRole('button', { name: /Cancel/i });

    expect(confirmButton).toBeDisabled();
    expect(cancelButton).toBeDisabled();
  });
});
