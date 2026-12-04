import { fireEvent, render, screen } from '@testing-library/react'
import { violationsOf } from '@/shared/__tests__/axe'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PHONE_INPUT_LABEL, PHONE_TITLE, SEND_CODE } from '@/features/auth'
import PhoneScreen from '../phone-screen'

const phone = { display: '', onChange: vi.fn(), canSend: false, send: vi.fn(), error: null as string | null }

vi.mock('@/features/auth', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/auth')>()),
  usePhoneEntry: () => phone,
}))

describe('PhoneScreen', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    Object.assign(phone, { display: '', canSend: false, error: null })
  })

  it('labels the heading, the number field and the send button', () => {
    render(<PhoneScreen />)
    expect(screen.getByRole('heading', { name: PHONE_TITLE })).toBeTruthy()
    expect(screen.getByLabelText(PHONE_INPUT_LABEL)).toBeTruthy()
    expect(screen.getByRole('button', { name: SEND_CODE })).toBeTruthy()
  })

  it('sends only when a number is ready and shows the failure as an alert', () => {
    render(<PhoneScreen />)
    fireEvent.click(screen.getByRole('button', { name: SEND_CODE }))
    expect(phone.send).not.toHaveBeenCalled()
    Object.assign(phone, { canSend: true, error: '번호를 확인해 주세요' })
    render(<PhoneScreen />)
    expect(screen.getByRole('alert').textContent).toBe('번호를 확인해 주세요')
    fireEvent.click(screen.getAllByRole('button', { name: SEND_CODE })[1]!)
    expect(phone.send).toHaveBeenCalledOnce()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<PhoneScreen />)
    expect(await violationsOf(container)).toEqual([])
  })
})
