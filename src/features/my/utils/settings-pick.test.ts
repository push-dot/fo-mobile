import { describe, expect, it, vi } from 'vitest'
import { applyPick, settingsPickSource } from './settings-pick'
import type { SettingsPickSources } from '../types'

const sources = (device: string, server: string) => {
  const writes = { theme: vi.fn(), locale: vi.fn(), settings: vi.fn() }
  const all: SettingsPickSources = {
    theme: { read: () => 'system', write: writes.theme },
    locale: { read: () => device, write: writes.locale },
    settings: { read: () => server, write: writes.settings },
  }
  return { all, writes }
}

describe('language picker', () => {
  it('switches a device still showing Korean to English, even when the server already says English', () => {
    const { all, writes } = sources('ko', 'en')
    applyPick(settingsPickSource('locale', all), 'en')
    expect(writes.locale).toHaveBeenCalledWith('en')
    expect(writes.settings).not.toHaveBeenCalled()
  })

  it('switches a device showing English back to Korean when the server says English', () => {
    const { all, writes } = sources('en', 'en')
    applyPick(settingsPickSource('locale', all), 'ko')
    expect(writes.locale).toHaveBeenCalledWith('ko')
  })

  it('does nothing when the device already shows the picked language', () => {
    const { all, writes } = sources('en', 'ko')
    applyPick(settingsPickSource('locale', all), 'en')
    expect(writes.locale).not.toHaveBeenCalled()
  })

  it('still compares other settings with the server value', () => {
    const { all, writes } = sources('ko', 'friendly')
    applyPick(settingsPickSource('tone', all), 'friendly')
    expect(writes.settings).not.toHaveBeenCalled()
    applyPick(settingsPickSource('tone', all), 'concise')
    expect(writes.settings).toHaveBeenCalledWith('defaultTone', 'concise')
  })
})
