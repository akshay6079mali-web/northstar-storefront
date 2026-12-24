import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Hook a monitoring service in here. The demo intentionally avoids console noise.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas px-6">
          <div className="max-w-md text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 1.5c.45 6.37 4.13 10.05 10.5 10.5-6.37.45-10.05 4.13-10.5 10.5C11.55 16.13 7.87 12.45 1.5 12 7.87 11.55 11.55 7.87 12 1.5Z" />
              </svg>
            </span>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Something went wrong
            </p>
            <h1 className="mt-3 text-3xl font-medium tracking-tight">
              We lost the thread for a moment.
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              An unexpected error interrupted this page. Reloading usually puts things right.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-7 inline-flex h-11 items-center justify-center rounded bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Reload the page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
