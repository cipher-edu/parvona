import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="min-h-[100dvh] flex items-center justify-center bg-slate-50 px-4">
          <div className="p-2 rounded-[2.25rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10 max-w-md w-full">
            <div className="bg-white rounded-[calc(2.25rem-0.5rem)] shadow-brand-md border border-slate-200/80 p-8 text-center">
              <div className="w-14 h-14 bg-red-50 border border-red-200/70 rounded-2xl flex items-center justify-center mx-auto mb-4 text-red-600">
                <AlertTriangle className="w-7 h-7" strokeWidth={1.75} aria-hidden />
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 mb-2">Xatolik yuz berdi</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {this.state.error?.message || 'Kutilmagan xatolik. Sahifani yangilang.'}
              </p>
              <div className="flex flex-wrap gap-2.5 justify-center">
                <button
                  onClick={this.handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-700 text-white text-sm font-semibold rounded-full hover:bg-brand-800 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden />
                  Qayta urinish
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="px-5 py-2.5 bg-slate-100 text-slate-700 text-sm font-semibold rounded-full hover:bg-slate-200 transition-colors"
                >
                  Sahifani yangilash
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
