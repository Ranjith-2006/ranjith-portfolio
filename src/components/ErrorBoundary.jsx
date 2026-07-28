import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col items-center justify-center p-6 text-center">
          <h2 className="text-2xl font-bold text-indigo-400 mb-2">Something went wrong</h2>
          <p className="text-slate-400 text-sm mb-4 max-w-md">
            The page encountered a render error:
          </p>
          <pre className="bg-slate-900 border border-slate-700 text-red-400 p-4 rounded-xl text-xs max-w-xl text-left overflow-auto mb-6">
            {this.state.error ? this.state.error.toString() : "Unknown Error"}
          </pre>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors shadow-lg"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
