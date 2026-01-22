import React, { ReactNode } from 'react';
import { toast } from 'react-toastify';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    const { NODE_ENV } = process.env;

    if (NODE_ENV === 'development') {
      toast.error('Something went wrong! Check console.');
    } else {
      toast.error('Something went wrong!');
    }
  }

  static handleReload(): void {
    window.location.reload();
  }

  render() {
    const { hasError } = this.state;
    const { children } = this.props;

    if (hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-4">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
            Oops! Something went wrong.
          </h1>
          <button
            type="button"
            onClick={ErrorBoundary.handleReload}
            className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition-colors"
          >
            Reload
          </button>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
