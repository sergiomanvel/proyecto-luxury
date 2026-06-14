"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback: ReactNode };
type State = { hasError: boolean };

/** Captura cualquier error de render del Canvas y muestra el fallback. */
export default class ShowroomErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // No rompemos la página; el fallback ya cubre la experiencia.
    if (process.env.NODE_ENV !== "production") {
      console.error("Showroom 3D error:", error);
    }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
