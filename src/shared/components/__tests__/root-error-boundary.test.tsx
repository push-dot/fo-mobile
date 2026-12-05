import { fireEvent, render, screen } from '@testing-library/react'
import { violationsOf } from '@/shared/__tests__/axe'
import { describe, expect, it, vi } from 'vitest'
import { reportError } from '@/shared/infrastructure/error-reporting'
import { RETRY_LABEL, SCREEN_FAILED } from '../constants'
import RootErrorBoundary from '../root-error-boundary'

vi.mock('@/shared/infrastructure/error-reporting', () => ({ reportError: vi.fn() }))
vi.mock('@/shared/infrastructure', () => ({ hideSplash: vi.fn() }))

describe('RootErrorBoundary', () => {
  it('reports the error once and offers a retry button', () => {
    const error = new Error('boom')
    const retry = vi.fn()
    render(<RootErrorBoundary error={error} retry={retry} />)
    expect(reportError).toHaveBeenCalledExactlyOnceWith(error)
    expect(screen.getByText(SCREEN_FAILED)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: RETRY_LABEL }))
    expect(retry).toHaveBeenCalledOnce()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<RootErrorBoundary error={new Error('boom')} retry={vi.fn()} />)
    expect(await violationsOf(container)).toEqual([])
  })
})
