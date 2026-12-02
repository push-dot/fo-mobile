import { useEffect } from 'react'
import type { ErrorBoundaryProps } from 'expo-router'
import ErrorFallback from './error-fallback'

const RootErrorBoundary = ({ error, retry }: ErrorBoundaryProps) => {
  useEffect(() => {
    console.error(error)
  }, [error])

  return <ErrorFallback onRetry={() => void retry()} />
}

export default RootErrorBoundary
