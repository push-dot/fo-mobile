import { describe, expect, it } from 'vitest'
import { notificationHref, notificationHrefFromPush } from './href'

describe('notificationHref', () => {
  it('opens the screen named by the target', () => {
    expect(notificationHref({ target: { kind: 'posting', id: 'p1' } })).toBe('/postings/p1')
    expect(notificationHref({ target: { kind: 'offer', id: 'o1' } })).toBe('/offers/o1')
    expect(notificationHref({ target: { kind: 'post', id: 'po1' } })).toBe('/posts/po1')
    expect(notificationHref({ target: { kind: 'conversation', id: 'c1' } })).toBe('/(app)/(stack)/(tabs)/(bots)/bots')
  })

  it('opens the terms and privacy policy for an operator notice, from the list and from a push', () => {
    expect(notificationHref({ target: { kind: 'notice', id: 'terms-1.1' } })).toBe('/settings/legal')
    expect(notificationHrefFromPush({ kind: 'notice', id: 'terms-1.1', url: 'https://push.example/terms' })).toBe('/settings/legal')
  })

  it('opens my activity for calendar reminders and application stages', () => {
    expect(notificationHref({ target: { kind: 'calendar', id: 'e1' } })).toEqual({
      pathname: '/(app)/(stack)/(tabs)/(my)/my',
      params: { tab: 'activity', sub: 'calendar' },
    })
    expect(notificationHref({ target: { kind: 'activity', id: 'a1' } })).toEqual({
      pathname: '/(app)/(stack)/(tabs)/(my)/my',
      params: { tab: 'activity', sub: 'applications' },
    })
  })

  it('opens that bot when the notification target is a bot', () => {
    expect(notificationHref({ target: { kind: 'bot', id: 'b-moa' } })).toBe('/bots/b-moa')
  })

  it('opens that bot when a push tap carries the bot target', () => {
    expect(notificationHrefFromPush({ kind: 'bot', id: 'b-moa' })).toBe('/bots/b-moa')
    expect(notificationHrefFromPush(null)).toBeNull()
    expect(notificationHrefFromPush({ kind: 'bot' })).toBeNull()
  })

  it('returns null for an unknown target', () => {
    expect(notificationHref({ target: { kind: 'unknown' as never, id: 'x' } })).toBeNull()
  })
})
