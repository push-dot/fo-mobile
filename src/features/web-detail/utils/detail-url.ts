import { isXlBoardText } from '@/shared/utils'
import { BLANK_PAGE, DETAIL_FROMS, TEXT_SIZE_PERCENT_BASE, URL_ORIGIN, WEB_LINK, XL_BOARD_RULES } from '../constants'
import type { DetailFrom, DetailSeed } from '../types'

const FROMS: readonly string[] = DETAIL_FROMS

export const detailFrom = (value: string | string[] | undefined): DetailFrom | undefined => {
  const v = Array.isArray(value) ? value[0] : value
  return v && FROMS.includes(v) ? (v as DetailFrom) : undefined
}

export const detailUrl = (base: string, path: string, theme: 'light' | 'dark', mock: boolean, from?: DetailFrom) => {
  const query = new URLSearchParams()
  query.set('theme', theme)
  if (mock) query.set('mock', '1')
  if (from) query.set('from', from)
  return `${base}${path}?${query.toString()}`
}

const xlBoardCss = XL_BOARD_RULES.map((rule) => `html.push-xl ${rule.slice(0, -1)};-webkit-text-size-adjust:100%!important}`).join('')

export const textSizeScript = (percent: number) =>
  `(()=>{var s=document.getElementById('push-text-size');if(!s){s=document.createElement('style');s.id='push-text-size';document.documentElement.appendChild(s)}s.textContent='html,body{-webkit-text-size-adjust:${percent}%!important}${isXlBoardText(percent / TEXT_SIZE_PERCENT_BASE) ? xlBoardCss : ''}';document.documentElement.classList.toggle('push-xl',${isXlBoardText(percent / TEXT_SIZE_PERCENT_BASE)})})();true;`

export const insetScript = (top: number, bottom: number) =>
  `(()=>{var s=document.getElementById('push-inset')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'push-inset'}));s.textContent='html{padding-top:${top}px;padding-bottom:${bottom}px}';})();true;`

export const originOf = (url: string) => URL_ORIGIN.exec(url)?.[0].toLowerCase() ?? null

export const originPattern = (base: string) => `${originOf(base)}/*`

export const loadsInWebView = (url: string, base: string) => url === BLANK_PAGE || originOf(url) === originOf(base)

export const webViewNavigation = (url: string, base: string): 'load' | 'browser' | 'ignore' =>
  loadsInWebView(url, base) ? 'load' : WEB_LINK.test(url) ? 'browser' : 'ignore'

export const routeNavigation = (url: string, base: string, open: (url: string) => Promise<void>) => {
  const target = webViewNavigation(url, base)
  if (target === 'browser') open(url).catch(() => undefined)
  return target === 'load'
}

const onWebOrigin = (base: string, script: string) => `if(location.origin===${JSON.stringify(originOf(base))}){${script}}true;`

export const bootScript = (base: string, env: Record<string, unknown>, extra = '') => {
  const { token: _token, ...safe } = env
  return onWebOrigin(base, `window.__PUSH__=${JSON.stringify(safe)};${extra}`)
}

export const detailEventScript = (base: string, path: string, seed: DetailSeed | undefined) =>
  seed ? onWebOrigin(base, `window.dispatchEvent(new CustomEvent('push:detail',{detail:${JSON.stringify({ path, ...seed })}}));`) : ''

export const tokenEventScript = (base: string, token: string | null) =>
  onWebOrigin(base, `window.dispatchEvent(new CustomEvent('push:token',{detail:{token:${JSON.stringify(token)}}}));`)

export const injectedScript = (zoomScript: string | undefined, insetPart: string) => `${zoomScript ?? ''}${insetPart}` || undefined
