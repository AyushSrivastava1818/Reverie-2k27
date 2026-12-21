import React from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';
import { isChunkLoadError } from '../../utils/lazyWithRetry';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary]', this.props.label || 'App', error, errorInfo);
  }

  handleReturnHome = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReturnHome) {
      this.props.onReturnHome();
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  handleRetry = () => {
    if (isChunkLoadError(this.state.error) && typeof window !== 'undefined') {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const isModal = Boolean(this.props.isModal);
      const isChunkError = isChunkLoadError(this.state.error);
      return (
        <div
          role="alert"
          className={
            isModal
              ? 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md'
              : 'min-h-screen w-full flex items-center justify-center p-6 bg-[#080512] text-white'
          }
        >
          <div className="w-full max-w-md rounded-2xl bg-[#120826] border-2 border-rose-500/80 p-6 text-center shadow-2xl space-y-4">
            <div className="mx-auto w-12 h-12 rounded-xl bg-rose-950/80 border border-rose-500/60 flex items-center justify-center text-rose-400">
              <AlertTriangle size={24} />
            </div>
            <h2 className="font-display text-lg font-black text-white uppercase tracking-wider">
              {this.props.label ? `${this.props.label} Unavailable` : 'Something Went Wrong'}
            </h2>
            <p className="font-body text-sm text-slate-300">
              {isChunkError
                ? 'A newer version of the site is available. Reload to load the latest view.'
                : 'An unexpected error occurred while rendering this view. No progress was lost.'}
            </p>
            {this.state.error?.message && (
              <p className="font-mono text-[11px] text-rose-300/80 bg-black/40 border border-rose-500/30 rounded-lg px-3 py-1.5 wrap-break-word">
                {this.state.error.message}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReturnHome}
                className="px-4 py-2.5 min-h-11 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-display text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <Home size={15} />
                <span>Return Home</span>
              </button>
              <button
                type="button"
                onClick={this.handleRetry}
                className="px-4 py-2.5 min-h-11 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-display text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw size={15} />
                <span>{isChunkError ? 'Reload Page' : 'Retry'}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
