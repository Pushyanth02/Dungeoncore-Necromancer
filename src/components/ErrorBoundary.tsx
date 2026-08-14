"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

/**
 * ErrorBoundary — catches render-time errors in the component subtree and
 * shows a graceful fallback instead of a white screen. The user can reload
 * the page to recover. State is intentionally minimal — no retry button,
 * because the error is almost always in persisted data or a code path that
 * would throw again on re-render.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || "Unknown error" };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            padding: "32px",
            background: "#15120E",
            color: "#EAE0CC",
            fontFamily: "Georgia, serif",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "14px", letterSpacing: "0.2em", color: "#A99B82" }}>
            THE ARCHIVE STUTTERED
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 700, margin: 0 }}>
            Something broke in the dark.
          </h1>
          <p style={{ fontSize: "14px", color: "#A99B82", maxWidth: "420px", lineHeight: 1.6 }}>
            The cycle hit an error it could not recover from. Reload the page to
            begin again from the first eye.
          </p>
          <pre
            style={{
              fontSize: "11px",
              fontFamily: "monospace",
              color: "#6E6350",
              maxWidth: "500px",
              overflow: "auto",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {this.state.message}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: "8px",
              padding: "8px 20px",
              background: "transparent",
              border: "1px solid #4A3A28",
              color: "#C9A961",
              fontFamily: "monospace",
              fontSize: "11px",
              letterSpacing: "0.12em",
              cursor: "pointer",
              borderRadius: "4px",
            }}
          >
            RELOAD THE ARCHIVE
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
