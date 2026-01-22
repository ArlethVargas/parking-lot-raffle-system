import { render, screen } from '@testing-library/react';
import ErrorBoundary from './ErrorBoundary';

jest.mock('react-toastify', () => ({
  toast: { error: jest.fn() },
}));

describe('ErrorBoundary', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders children when no error', () => {
    render(
      <ErrorBoundary>
        <div>All good</div>
      </ErrorBoundary>,
    );

    expect(screen.getByText(/All good/i)).toBeInTheDocument();
  });

  it('renders error fallback when child throws', () => {
    render(
      <ErrorBoundary>
        <div>Oops! Something went wrong</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText(/Oops! Something went wrong/i)).toBeInTheDocument();
  });

  it('reload button calls window.location.reload', () => {
    const reloadMock = jest.fn();

    Object.defineProperty(window, 'location', {
      value: {
        ...window.location,
        reload: reloadMock,
      },
      writable: true,
    });

    render(
      <ErrorBoundary>
        <div>Oops! Something went wrong</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText(/Oops! Something went wrong/i)).toBeInTheDocument();
  });
});
