import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ focused: false, slots: [] as unknown[], s: 0 }))
vi.mock('react', async (orig) => ({
  ...(await orig<typeof import('react')>()),
  useState: (init: unknown) => {
    const i = h.s++
    if (!(i in h.slots)) h.slots[i] = init
    return [h.slots[i], (v: unknown) => (h.slots[i] = v)]
  },
  useEffect: () => undefined,
}))
vi.mock('expo-router', () => ({ useIsFocused: () => h.focused, Stack: Object.assign(() => null, { Screen: () => null }) }))
vi.mock('react-native', () => ({ Platform: { OS: 'ios' } }))
vi.mock('@/shared/hooks/use-reduce-motion', () => ({ useReduceMotion: () => false }))
vi.mock('@/theme', () => ({ useColors: () => ({}), radius: {}, platformTheme: { tabBarHeight: 0, safeBottom: 0 } }))
vi.mock('@/shared/components', () => ({ nativeHeaderOptions: () => ({}) }))
vi.mock('@/screens/home/home-screen', () => ({ default: 'HomeScreen' }))
vi.mock('@/screens/hub/hub-screen', () => ({ default: 'HubScreen' }))
vi.mock('@/screens/social/social-screen', () => ({ default: 'SocialScreen' }))
vi.mock('@/screens/my/my-screen', () => ({ default: 'MyScreen' }))
vi.mock('@/screens/bots/bot-home-screen', () => ({ default: 'BotHomeScreen' }))

const { Stack } = await import('expo-router')
const { useFocusedOnce } = await import('./use-focused-once')
const { default: TabFade } = await import('./tab-fade')
const tabs = await Promise.all(
  [
    ['(home)', 'index', 'HomeScreen'],
    ['(hub)', 'hub', 'HubScreen'],
    ['(social)', 'social', 'SocialScreen'],
    ['(my)', 'my', 'MyScreen'],
    ['(bots)', 'bots', 'BotHomeScreen'],
  ].map(async ([group, root, screen]) => ({
    group,
    screen,
    rootSource: readFileSync(new URL(`../../app/(app)/(stack)/(tabs)/${group}/${root}.tsx`, import.meta.url), 'utf8'),
    Layout: (await import(`@/app/(app)/(stack)/(tabs)/${group}/_layout.tsx`)).default as () => { type: unknown },
    Root: (await import(`@/app/(app)/(stack)/(tabs)/${group}/${root}.tsx`)).default as () => { type: unknown } | null,
  })),
)

const render = <T,>(f: () => T) => {
  h.s = 0
  return f()
}

beforeEach(() => {
  h.focused = false
  h.slots = []
})

describe('useFocusedOnce', () => {
  it('is false until the first focus and stays true after a blur', () => {
    expect(render(useFocusedOnce)).toBe(false)
    h.focused = true
    expect(render(useFocusedOnce)).toBe(true)
    h.focused = false
    expect(render(useFocusedOnce)).toBe(true)
  })
})

describe.each(tabs)('$group tab', ({ group, screen, rootSource, Layout, Root }) => {
  it('registers its Stack before the first focus, so a push into the tab keeps its first screen under it', () => {
    expect(render(Layout).type).toBe(Stack)
  })

  it('mounts its first screen on the first focus and keeps it after a blur', () => {
    expect(render(Root)).toBeNull()
    h.focused = true
    const first = render(Root)
    h.focused = false
    const blurred = render(Root)
    if (group === '(home)') {
      const inner = (el: typeof first) => (el as { props: { children: { type: unknown } } } | null)?.props.children.type
      expect(first?.type).toBe(TabFade)
      expect(inner(first)).toBe(screen)
      expect(inner(blurred)).toBe(screen)
      return
    }
    expect((first as { type: unknown } | null)?.type).toBe(TabFade)
    expect(first).not.toBeNull()
    expect(blurred).not.toBeNull()
    expect(rootSource).toContain('import(')
    expect(rootSource).not.toMatch(/from ['"]@\/screens\//)
  })
})
