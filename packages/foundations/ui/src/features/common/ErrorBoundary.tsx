import { Component, ErrorInfo, ReactNode } from 'react'
import { Button, Badge } from '../../index'
import { Icons } from '@nexus/icons'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Error is already captured in state and displayed to user
  }
  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="max-w-md w-full space-y-6">
              {/* Error Icon */}
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
                  <Icons.AlertTriangle className="w-8 h-8 text-destructive" />
                </div>
              </div>

              {/* Error Content */}
              <div className="text-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-2xl font-semibold text-foreground">Something went wrong</h1>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    An unexpected error occurred in the application. Please try refreshing the page or contact support
                    if the problem persists.
                  </p>
                </div>

                {/* Error Details */}
                {this.state.error && (
                  <details className="group">
                    <summary className="cursor-pointer list-none">
                      <Badge variant="outline" className="hover:bg-accent border-border/50">
                        <Icons.ChevronDown className="w-4 h-4 mr-1 transition-transform group-open:rotate-180" />
                        Error Details
                      </Badge>
                    </summary>
                    <div className="mt-3 p-4 bg-muted/50 rounded-lg border border-border/50 text-left">
                      <div className="space-y-2">
                        <div>
                          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                            Error Message
                          </span>
                          <pre className="mt-1 text-sm text-foreground bg-background p-2 rounded border border-border/50 overflow-x-auto">
                            {this.state.error.message}
                          </pre>
                        </div>
                        {this.state.error.stack && (
                          <div>
                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                              Stack Trace
                            </span>
                            <pre className="mt-1 text-xs text-muted-foreground bg-background p-2 rounded border border-border/50 overflow-x-auto max-h-32">
                              {this.state.error.stack}
                            </pre>
                          </div>
                        )}
                      </div>
                    </div>
                  </details>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 justify-center pt-2">
                  <Button variant="outline" className="gap-2" onClick={() => window.location.reload()}>
                    <Icons.RefreshCw className="w-4 h-4" />
                    Refresh Page
                  </Button>
                  <Button className="gap-2" onClick={() => (window.location.href = '/')}>
                    <Icons.Home className="w-4 h-4" />
                    Back to Home
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}
