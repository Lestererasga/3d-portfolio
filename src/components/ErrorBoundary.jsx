import { Component } from 'react';

class ErrorBoundary extends Component {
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
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 text-white p-6 text-center">
          <div>
            <h2 className="text-2xl font-semibold mb-3">Something went wrong.</h2>
            <p className="text-sm opacity-80 mb-4">Unable to render the 3D scene right now.</p>
            <p className="text-xs opacity-70">{this.state.error?.message || 'Please refresh or try again later.'}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
