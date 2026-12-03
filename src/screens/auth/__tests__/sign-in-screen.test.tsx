import { fireEvent, render, screen } from '@testing-library/react'
import { violationsOf } from '@/shared/__tests__/axe'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { GOOGLE_START, PHONE_START, SIGN_IN_TITLE } from '@/features/auth'
import SignInScreen from '../sign-in-screen'

const startPhone = vi.fn()
const run = vi.fn()

vi.mock('@/features/auth', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/auth')>()),
  useAppleSignIn: () => false,
  useProviderSignIn: () => ({ busy: false, run, startPhone, devSignIn: undefined }),
}))

describe('SignInScreen', () => {
  beforeEach(() => vi.clearAllMocks())

  it('exposes the title as a heading and every sign-in option as a named button', () => {
    render(<SignInScreen />)
    expect(screen.getByRole('heading', { name: SIGN_IN_TITLE })).toBeTruthy()
    expect(screen.getByRole('button', { name: GOOGLE_START })).toBeTruthy()
    expect(screen.getByRole('button', { name: PHONE_START })).toBeTruthy()
  })

  it('starts the chosen sign-in flow', () => {
    render(<SignInScreen />)
    fireEvent.click(screen.getByRole('button', { name: GOOGLE_START }))
    expect(run).toHaveBeenCalledWith('google')
    fireEvent.click(screen.getByRole('button', { name: PHONE_START }))
    expect(startPhone).toHaveBeenCalledOnce()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<SignInScreen />)
    expect(await violationsOf(container)).toEqual([])
  })
})
