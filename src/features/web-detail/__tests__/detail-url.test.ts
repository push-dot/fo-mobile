import { describe, expect, it } from 'vitest'
import { bootScript, detailFrom, detailUrl, loadsInWebView, originPattern, textSizeScript } from '../utils'

describe('detail url', () => {
  it('url carries theme and mock', () => {
    expect(detailUrl('https://push.test', '/postings/1', 'dark', true)).toBe('https://push.test/postings/1?theme=dark&mock=1')
  })

  it('url carries theme without mock', () => {
    expect(detailUrl('https://push.test', '/postings/1', 'light', false)).toBe('https://push.test/postings/1?theme=light')
  })

  it('url carries from only for the lists that open a page', () => {
    expect(detailUrl('https://push.test', '/profiles/u2', 'light', false, 'following')).toBe('https://push.test/profiles/u2?theme=light&from=following')
    expect(detailUrl('https://push.test', '/postings/p1', 'light', true, 'bookmark')).toBe('https://push.test/postings/p1?theme=light&mock=1&from=bookmark')
  })

  it('reads from out of route params and drops anything unknown', () => {
    expect(detailFrom('following')).toBe('following')
    expect(detailFrom(['bookmark', 'x'])).toBe('bookmark')
    expect(detailFrom('hub')).toBeUndefined()
    expect(detailFrom(undefined)).toBeUndefined()
  })

  it('text size rule is important so it beats the page body rule', () => {
    expect(textSizeScript(130)).toContain('html,body{-webkit-text-size-adjust:130%!important}')
  })

  it('takes the JobDetailXL sizes from the harness XL size up, and only then', () => {
    expect(textSizeScript(124)).toContain('html.push-xl .frow{font-size:17px;line-height:24px;grid-template-columns:110px minmax(0,1fr) 40px;-webkit-text-size-adjust:100%!important}')
    expect(textSizeScript(124)).toContain("classList.toggle('push-xl',true)")
    expect(textSizeScript(112)).not.toContain('.frow')
    expect(textSizeScript(112)).toContain("classList.toggle('push-xl',false)")
  })
})

describe('bootScript', () => {
  it('never puts the token on the page global', () => {
    const script = bootScript('https://web.test', { token: 'secret-token', theme: 'dark' })
    expect(script).not.toContain('secret-token')
    expect(script).toContain('"theme":"dark"')
  })
})

describe('web view origin whitelist', () => {
  it('matches the web origin and nothing that merely starts with it', () => {
    const pattern = new RegExp(`^${originPattern('https://push.test').replace(/[.]/g, '\\.').replace('*', '.*')}$`)
    expect(originPattern('https://push.test/postings/1')).toBe('https://push.test/*')
    expect(pattern.test('https://push.test/postings/1')).toBe(true)
    expect(pattern.test('https://push.test.evil.com/postings/1')).toBe(false)
    expect(loadsInWebView('https://push.test.evil.com/x', 'https://push.test')).toBe(false)
  })
})
