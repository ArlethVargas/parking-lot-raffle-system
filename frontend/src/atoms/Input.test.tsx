import { render, screen, fireEvent } from '@testing-library/react';
import Input from './Input';

describe('Input component', () => {
  it('renders label if provided', () => {
    render(<Input label="Name" />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
  });

  it('renders error message', () => {
    render(<Input error="Required field" />);
    expect(screen.getByText(/required field/i)).toBeInTheDocument();
  });

  it('updates value on change', () => {
    const handleChange = jest.fn();
    render(<Input value="" onChange={handleChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'John' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
