import { router, type Href } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { Platform, useWindowDimensions } from 'react-native'
import type { WebViewMessageEvent } from 'react-native-webview'
import { API_BASE_URL, API_MOCK, WEB_BASE_URL, devOverrides, openBrowser } from '@/shared/infrastructure'
import { useThemeMode } from '@/theme'
import { APP_PATH, EXTERNAL_LINK, FONTS_READY_SCRIPT, LOADING_MAX_MS, ZOOM_PERCENT } from './constants'
import { useOpenedDetails } from './stores'
import type { BridgeMessage, DetailBridgeInput, DetailInjectionInput, DetailNavigationRequest, DetailWebRef } from './types'
import { bootScript, detailEventScript, injectedScript, insetScript, routeNavigation, textSizeScript, tokenEventScript } from './utils'

export const useDetailBoot = () => {
  const mode = useThemeMode()
  const zoom = Math.round(useWindowDimensions().fontScale * ZOOM_PERCENT)
  const applyZoom = Platform.OS === 'ios' ? textSizeScript(zoom) : undefined
  const dev = devOverrides()
  const boot = bootScript(WEB_BASE_URL, { apiBaseUrl: API_BASE_URL, mock: API_MOCK, ...dev.webEnv(), theme: mode }, `${applyZoom ?? ''}${dev.webScript()}`)
  return { mode, zoom, applyZoom, boot }
}

export const useDetailInjections = (ref: DetailWebRef, { path, token, seed, applyZoom, inset }: DetailInjectionInput) => {
  const seedRef = useRef(seed)
  const seedAt = seed?.updatedAt
  useEffect(() => {
    seedRef.current = seed
  })
  useEffect(() => {
    if (seedAt !== undefined) ref.current?.injectJavaScript(detailEventScript(WEB_BASE_URL, path, seedRef.current))
  }, [ref, seedAt, path])
  useEffect(() => {
    ref.current?.injectJavaScript(tokenEventScript(WEB_BASE_URL, token))
  }, [ref, token])
  useEffect(() => {
    if (applyZoom) ref.current?.injectJavaScript(applyZoom)
  }, [ref, applyZoom])
  const insetTop = inset?.top ?? 0
  const insetBottom = inset?.bottom ?? 0
  const hasInset = inset !== undefined
  useEffect(() => {
    if (hasInset) ref.current?.injectJavaScript(insetScript(insetTop, insetBottom))
  }, [ref, hasInset, insetTop, insetBottom])
  return { seedRef, injected: injectedScript(applyZoom, inset ? insetScript(insetTop, insetBottom) : '') }
}

export const useDetailLoading = (path: string) => {
  const markOpened = useOpenedDetails((s) => s.markOpened)
  const [loading, setLoading] = useState(() => !useOpenedDetails.getState().opened[path])
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      markOpened(path)
      setLoading(false)
    }, LOADING_MAX_MS)
    return () => clearTimeout(t)
  }, [path, markOpened])
  const done = () => {
    markOpened(path)
    setLoading(false)
  }
  const fail = () => {
    setFailed(true)
    setLoading(false)
  }
  const retry = () => {
    setFailed(false)
    setAttempt((n) => n + 1)
  }
  return { loading, failed, attempt, done, fail, retry }
}

export const useDetailNavigation = () => ({ url }: DetailNavigationRequest) => routeNavigation(url, WEB_BASE_URL, openBrowser)

export const useDetailBridge = (ref: DetailWebRef, { path, token, seedRef, done, fail, onBridge }: DetailBridgeInput) => (e: WebViewMessageEvent) => {
  let m: BridgeMessage
  try {
    m = JSON.parse(e.nativeEvent.data)
  } catch {
    return
  }
  if (m.type === 'title') return void ref.current?.injectJavaScript(FONTS_READY_SCRIPT)
  if (m.type === 'fonts-ready') return done()
  if (m.type === 'ready') return void ref.current?.injectJavaScript(`${detailEventScript(WEB_BASE_URL, path, seedRef.current)}${tokenEventScript(WEB_BASE_URL, token)}`)
  if (m.type === 'open' && typeof m.path === 'string' && APP_PATH.test(m.path)) router.push(m.path as Href)
  else if (m.type === 'external' && typeof m.url === 'string' && EXTERNAL_LINK.test(m.url)) void openBrowser(m.url)
  else if (m.type === 'error') fail()
  else onBridge?.(m)
}
