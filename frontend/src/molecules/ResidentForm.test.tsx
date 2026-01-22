import { render, screen, fireEvent } from '@testing-library/react';
import ResidentForm from './ResidentForm';

describe('ResidentForm component', () => {
  const onSave = jest.fn();
  const onCancel = jest.fn();

  beforeEach(() => {
    onSave.mockClear();
    onCancel.mockClear();
  });

  it('renders all input fields', () => {
    render(<ResidentForm isEditing={false} onSave={onSave} onCancel={onCancel} />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/unit number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it('calls onSave with correct data on submit', () => {
    render(<ResidentForm isEditing={false} onSave={onSave} onCancel={onCancel} />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/unit number/i), { target: { value: 'A-101' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByText(/save/i));
    expect(onSave).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
      unit: 'A-101',
      password: '123456',
    });
  });

  it('calls onCancel when cancel button clicked', () => {
    render(<ResidentForm isEditing={false} onSave={onSave} onCancel={onCancel} />);
    fireEvent.click(screen.getByText(/cancel/i));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
