import { Component, ErrorInfo, ReactNode } from 'react';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('AppErrorBoundary caught an error:', error, info);
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen items-center justify-center bg-[#FAF9F6] p-6 text-stone-900"
        >
          <div className="w-full max-w-md space-y-4 rounded-3xl border border-stone-200 bg-white p-6 text-center shadow-sm">
            <h1 className="font-display text-2xl font-semibold text-stone-900">
              Wystąpił nieoczekiwany błąd
            </h1>
            <p className="text-sm leading-relaxed text-stone-600">
              Przepraszamy, coś poszło nie tak podczas wyświetlania aplikacji. Twoje zapisane
              postępy pozostają na urządzeniu. Odśwież stronę, aby kontynuować.
            </p>
            {import.meta.env.DEV && this.state.errorMessage && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-left font-mono text-xs text-rose-900 break-words">
                {this.state.errorMessage}
              </p>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Odśwież stronę
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
