import React from 'react';
import { AlertCircle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-container">
            <AlertCircle className="error-icon" />

            <h1 className="error-title">
              Something went wrong
            </h1>

            <p className="error-message">
              We're sorry, but an unexpected error occurred.
            </p>

            <div className="error-actions">
              <button
                onClick={() => window.location.reload()}
                className="error-button primary"
              >
                Reload App
              </button>

              <button
                onClick={() => window.history.back()}
                className="error-button secondary"
              >
                Go Back
              </button>
            </div>

            {this.state.error && (
              <details className="error-details">
                <summary>Technical Details</summary>
                <pre>
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;