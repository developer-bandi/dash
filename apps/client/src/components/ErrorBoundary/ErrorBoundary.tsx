import { Component, type ReactNode } from 'react'
import ErrorBoundaryFallback from './ErrorBoundaryFallback'

interface Props {
  fallback?: ReactNode
  children: ReactNode
}

interface State {
  hasError: boolean
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <ErrorBoundaryFallback />
    }
    return this.props.children
  }
}

export default ErrorBoundary
