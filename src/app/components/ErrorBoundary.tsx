import React, { Component, ErrorInfo, ReactNode } from "react";
import { motion } from "motion/react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    // In production, send to error reporting service (e.g., Sentry)
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex items-center justify-center bg-[#0B0B0C] text-white px-6"
          >
            <div className="text-center max-w-md">
              <h1
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "'Clash Display', sans-serif" }}
              >
                Something went wrong
              </h1>
              <p className="text-white/70 mb-6">
                {this.state.error?.message || "An unexpected error occurred"}
              </p>
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.href = "/";
                }}
                className="px-6 py-3 rounded-xl font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)",
                }}
              >
                Return Home
              </button>
            </div>
          </motion.div>
        )
      );
    }

    return this.props.children;
  }
}
