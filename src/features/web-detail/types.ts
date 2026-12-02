import type { RefObject, ComponentProps } from 'react'
import type { WebView } from 'react-native-webview'
import type { DETAIL_FROMS } from './constants'

export type DetailFrom = (typeof DETAIL_FROMS)[number]

export type DetailSeed = { data: unknown; updatedAt: number }

export type DetailInset = { top: number; bottom: number }

export type OpenedDetails = { opened: Record<string, true>; markOpened: (path: string) => void }

export type BridgeMessage = { type?: string; path?: unknown; url?: unknown; status?: unknown } & Record<string, unknown>

export type DetailWebRef = RefObject<WebView<object> | null>

export type DetailInjectionInput = { path: string; token: string | null; seed?: DetailSeed; applyZoom?: string; inset?: DetailInset }

export type DetailBridgeInput = {
  path: string
  token: string | null
  seedRef: RefObject<DetailSeed | undefined>
  done: () => void
  fail: () => void
  onBridge?: (message: Record<string, unknown>) => void
}

export type DetailWebViewProps = {
  path: string
  token: string | null
  from?: DetailFrom
  seed?: DetailSeed
  onBridge?: (message: Record<string, unknown>) => void
  inset?: DetailInset
  onScroll?: ComponentProps<typeof WebView>['onScroll']
}

export type DetailNavigationRequest = { url: string }
