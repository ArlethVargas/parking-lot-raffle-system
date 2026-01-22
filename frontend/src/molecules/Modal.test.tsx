import { render, screen, fireEvent } from '@testing-library/react';
import Modal from './Modal';

describe('Modal', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('does not render when isOpen is false', () => {
    render(<Modal isOpen={false} onClose={mockOnClose} title="Test Modal">Content</Modal>);
    expect(screen.queryByText(/Content/i)).not.toBeInTheDocument();
  });

  it('renders title and children when open', () => {
    render(<Modal isOpen onClose={mockOnClose} title="Test Modal">Hello World</Modal>);
    expect(screen.getByText(/Test Modal/i)).toBeInTheDocument();
    expect(screen.getByText(/Hello World/i)).toBeInTheDocument();
  });

  it('calls onClose when overlay is clicked', () => {
    render(<Modal isOpen onClose={mockOnClose} title="Test Modal">Hello</Modal>);
    const overlay = screen.getByRole('button', { name: /Close modal/i });
    fireEvent.click(overlay);
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('calls onClose when close button is clicked', () => {
    render(<Modal isOpen onClose={mockOnClose} title="Test Modal">Hello</Modal>);
    const closeButton = screen.getByRole('button', { name: '' });
    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalled();
  });
});
