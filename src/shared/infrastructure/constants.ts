import { localized } from '@/shared/i18n'
export const SESSION_STORAGE_KEY = 'push-session'
export const SESSION_REFRESH_MARGIN_MS = 60_000

export const WEB_URL = /^https?:\/\//i
export const OPENABLE_URL = /^(https?:\/\/|mailto:)/i
export const NOTIFICATION_CHANNEL = { id: 'default', name: localized({ ko: '알림', en: 'Notifications' }) } as const
export const SHARE_DIR = 'share'
export const PKCE_BYTES = 32

export const IGNORED_LOGS = ['Require cycle', '(ADVICE) View'] as const

export const INVALID_REFRESH_CODES = new Set(['TOKEN_EXPIRED', 'UNAUTHENTICATED', 'INVALID_TOKEN', 'INVALID_REFRESH_TOKEN'])

export const HAPTIC_NOTIFY = { success: 'Success', warning: 'Warning' } as const
