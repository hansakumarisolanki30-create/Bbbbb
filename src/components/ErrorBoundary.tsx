import React from 'react';
import { RefreshCw } from 'lucide-react';
import { BrandMark, BrandWordmark } from './BrandLogo';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught error:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-stone-200 shadow-sm p-6 text-center space-y-4">
            <div className="flex flex-col items-center gap-2.5">
              <BrandMark size={44} className="drop-shadow-sm" />
              <h1 className="text-lg">
                <BrandWordmark size="md" suffix="Current Affairs" />
              </h1>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              કંઈક તકનીકી સમસ્યા આવી છે. કૃપા કરીને પેજ રીલોડ કરો. / Something went wrong while loading this section.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>પેજ રીલોડ કરો / Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
