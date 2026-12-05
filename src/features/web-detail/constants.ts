import { localized } from '@/shared/i18n'
export const DETAIL_FROMS = ['following', 'bookmark'] as const

export const APP_PATH = /^\/(?!\/)/
export const WEB_LINK = /^https?:\/\//i
export const EXTERNAL_LINK = /^https?:\/\//
export const URL_ORIGIN = /^[a-z][a-z0-9+.-]*:\/\/[^/?#]*/i
export const BLANK_PAGE = 'about:blank'

export const LOADING_MAX_MS = 6000
export const WARM_PATH = '/__warm'

export const DETAIL_FAILED = localized({ ko: '불러오지 못했어요', en: 'Couldn’t load' })
export const DETAIL_RETRY = localized({ ko: '다시 시도', en: 'Try again' })

export const FONTS_READY_SCRIPT = `(()=>{var done=false;var post=()=>{if(done)return;done=true;window.ReactNativeWebView.postMessage(JSON.stringify({type:'fonts-ready'}))};setTimeout(post,2500);var frames=(n,f)=>{if(n===0)return f();requestAnimationFrame(()=>{frames(n-1,f)})};var settle=()=>{frames(3,()=>{if(document.fonts.status==='loading'){document.fonts.ready.then(settle)}else{post()}})};settle()})();true;`

export const XL_BOARD_RULES = [
  '.h1{font-size:34px;line-height:44px}',
  '.h2{font-size:26px;line-height:34px}',
  '.h3{font-size:22px;line-height:30px}',
  '.b1{font-size:21px;line-height:30px}',
  '.b2{font-size:20px;line-height:28px}',
  '.c1{font-size:17px;line-height:24px}',
  '.c2{font-size:16px;line-height:22px}',
  '.btn{height:auto;min-height:56px;padding:12px 20px;font-size:22px;line-height:30px}',
  '.btn.sm{min-height:44px;font-size:18px}',
  '.chip{height:auto;min-height:40px;padding:8px 16px;font-size:18px;line-height:24px}',
  '.badge{height:auto;min-height:26px;padding:2px 8px;font-size:15px;line-height:22px}',
  '.frow{font-size:17px;line-height:24px;grid-template-columns:110px minmax(0,1fr) 40px}',
] as const
export const ZOOM_PERCENT = 100

export const TEXT_SIZE_PERCENT_BASE = 100
