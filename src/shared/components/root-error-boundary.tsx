import { useEffect } from 'react'
import type { ErrorBoundaryProps } from 'expo-router'
import { reportError } from '@/shared/infrastructure/error-reporting'
import ErrorFallback from './error-fallback'

const RootErrorBoundary = ({ error, retry }: ErrorBoundaryProps) => {
  useEffect(() => {
    reportError(error)
  }, [error])

  return <ErrorFallback onRetry={() => void retry()} />
}

export default RootErrorBoundary
