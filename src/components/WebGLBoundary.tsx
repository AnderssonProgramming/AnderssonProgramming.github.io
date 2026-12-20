import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Contains a failed WebGL canvas (GPU blocklisted, hardware acceleration off, headless CI).
 * Without it React would unmount the whole page; with it only the 3D layer is swapped for
 * `fallback`. The same boundary guards the athlete site's canvases.
 */
export default class WebGLBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('3D scene disabled:', error instanceof Error ? error.message : error);
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
