import React, { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  name?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`Uncaught error in ${this.props.name || 'Component'}:`, error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="w-full py-20 px-6 flex flex-col items-center justify-center bg-black border border-red-600/20 rounded-lg text-center">
          <div className="w-16 h-16 bg-red-600/10 flex items-center justify-center rounded-full mb-6 text-red-600">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h3 className="font-['Bebas_Neue'] text-3xl tracking-[2px] text-white mb-3">MODULE_FAILURE</h3>
          <p className="text-[12px] text-white/30 font-['JetBrains_Mono'] tracking-[1px] max-w-[300px] mb-8 leading-relaxed uppercase">
            Critical error detected in {this.props.name || 'subsystem'}. Data stream corrupted.
          </p>
          <button 
            onClick={() => this.setState({ hasError: false })}
            className="flex items-center gap-2.5 bg-red-600 hover:bg-red-500 text-white px-6 py-3 text-[10px] font-bold tracking-[2px] uppercase transition-all clip-skew-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Re-initialize Subsystem
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
