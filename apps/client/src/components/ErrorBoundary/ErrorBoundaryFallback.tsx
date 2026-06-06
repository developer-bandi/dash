type ErrorBoundaryFallbackProps = {
  message?: string
}

function ErrorBoundaryFallback({
  message = '오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
}: ErrorBoundaryFallbackProps) {
  return <p className="py-12 text-center text-muted-foreground">{message}</p>
}

export default ErrorBoundaryFallback
