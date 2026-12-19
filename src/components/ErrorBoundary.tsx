import {Component, type ErrorInfo, type ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B0D] px-6 text-center text-[#F5F3EF]">
          <p className="font-display text-sm tracking-[0.16em] text-[#C9A45C]">MK</p>
          <h1 className="mt-4 font-display text-3xl font-medium md:text-4xl">
            Something went wrong
          </h1>
          <p className="mt-3 max-w-md text-sm leading-[1.7] text-[#A1A1AA]">
            An unexpected error interrupted rendering. Please reload the page to try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 inline-flex min-h-[44px] items-center rounded-sm bg-[#C9A45C] px-6 py-2.5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E2C686] cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
