import type {
  Settings,
} from '@push/api-client'
import { ME_SETTINGS_COPY, MOCK_ME_NAME } from './constants'
import { MOCK_USER_ID, mock } from './server'
import { on } from './me-base'
import type { MockDeviceBody, MockSettingsState, MockTextBody } from './types'

const state: MockSettingsState = {
  settings: {
    notifyDeadline: true,
    notifyOffer: true,
    notifyComment: false,
    notifyAiDone: true,
    notifyApplicationStage: true,
    locale: 'ko',
    profilePublic: true,
    careerStatusVisibility: 'everyone',
    hideFromCurrentCompany: true,
    contactVisibility: 'accepted',
    defaultTone: 'as_is',
    chatRetentionDays: 30,
    allowAiReadMyFiles: true,
    aiAccessMode: 'AUTO',
    defaultEffort: 'MEDIUM',
    confirmBeforeEdit: true,
  },
  memories: [
    { id: 'mem-remote', text: ME_SETTINGS_COPY.memories['mem-remote'], createdAt: on(11, 24, 9), updatedAt: on(11, 24, 9) },
    { id: 'mem-stack', text: ME_SETTINGS_COPY.memories['mem-stack'], createdAt: on(11, 18, 14), updatedAt: on(11, 21, 10) },
    { id: 'mem-size', text: ME_SETTINGS_COPY.memories['mem-size'], createdAt: on(11, 12, 20), updatedAt: on(11, 12, 20) },
  ],
}
export const readsMyFiles = () => state.settings.allowAiReadMyFiles
mock('DELETE', 'me', () => null)
mock('GET', 'auth/me', () => ({
  data: {
    id: MOCK_USER_ID,
    displayName: MOCK_ME_NAME,
    locale: 'ko',
    createdAt: on(1, 5),
    accountType: 'PERSONAL',
    companyId: null,
    companyRole: null,
    email: 'seojun.kim@gmail.com',
    provider: 'google',
  },
}))
mock('GET', 'me/settings', () => ({ data: state.settings }))
mock('PATCH', 'me/settings', ({ body }) => {
  state.settings = { ...state.settings, ...(body as Partial<Settings>) }
  return { data: state.settings }
})

const MEMORY_MAX = 300
mock('GET', 'me/memories', () => ({ data: [...state.memories].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) }))
mock('PATCH', 'me/memories/:id', ({ params, body }) => {
  const raw = (body as MockTextBody | null)?.text
  const text = typeof raw === 'string' ? raw.trim() : ''
  if (!text || text.length > MEMORY_MAX) return { status: 400, body: { error: { code: 'VALIDATION_ERROR', message: 'mock: bad memory text', details: { field: 'text' } } } }
  const row = state.memories.find((m) => m.id === params.id)
  if (!row) return { status: 404, body: { error: { code: 'NOT_FOUND', message: 'mock: memory' } } }
  const next = { ...row, text, updatedAt: new Date().toISOString() }
  state.memories = state.memories.map((m) => (m.id === next.id ? next : m))
  return { data: next }
})
mock('DELETE', 'me/memories/:id', ({ params }) => {
  state.memories = state.memories.filter((m) => m.id !== params.id)
})
mock('DELETE', 'me/memories', () => {
  state.memories = []
})

const devices = new Map<string, 'ios' | 'android'>()

mock('POST', 'me/devices', ({ body }) => {
  const row = body as MockDeviceBody
  const token = row.token
  const platform = row.platform
  if (typeof token !== 'string' || token.length === 0 || (platform !== 'ios' && platform !== 'android')) {
    return { status: 422, body: { error: { code: 'UNPROCESSABLE', message: 'mock: bad device' } } }
  }
  devices.set(token, platform)
  return { status: 201, body: { data: { token, platform } } }
})

mock('DELETE', 'me/devices/:id', ({ params }) => {
  devices.delete(params.id ?? '')
})
