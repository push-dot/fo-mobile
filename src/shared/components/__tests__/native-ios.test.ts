import { createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { palette } from '@/theme/tokens'
import { find, findAll, flat } from './native-stubs'
import { TEST_COPY } from './constants'

vi.mock('react-native', async () => (await import('./native-stubs')).stubs.reactNative)
vi.mock('@expo/ui', () => ({ Host: 'Host' }))
vi.mock('@expo/ui/swift-ui', async () => (await import('./native-stubs')).stubs.swiftUI)
vi.mock('@expo/ui/swift-ui/modifiers', async () => (await import('./native-stubs')).stubs.swiftUIModifiers)
vi.mock('@/theme', async () => (await import('./native-stubs')).stubs.theme)
const a11y = vi.hoisted(() => ({ reduceTransparency: false }))
vi.mock('../glass', () => ({ default: 'Glass' }))
vi.mock('@/shared/hooks/use-reduce-motion', () => ({ useReduceMotion: () => false, useReduceTransparency: () => a11y.reduceTransparency }))
vi.mock('../menu', async () => import('../menu.ios'))
vi.mock('../text', () => ({ default: 'Text' }))

const { default: SegmentedControl } = await import('../segmented-control.ios')
const { default: SegmentThumb } = await import('../segment-thumb')
const { default: MenuButtons } = await import('../menu-buttons')
const { default: Menu } = await import('../menu.ios')
const { default: ContextMenu } = await import('../context-menu.ios')
const { default: DatePicker } = await import('../date-picker.ios')

const actions = [
  { key: 'share', label: TEST_COPY.share, systemImage: 'square.and.arrow.up' as const, onPress: vi.fn() },
  { key: 'delete', label: TEST_COPY.delete, destructive: true, onPress: vi.fn() },
  { key: 'latest', label: TEST_COPY.latest, selected: true, onPress: vi.fn() },
]

describe('SegmentedControl (iOS)', () => {
  const items = [
    { key: 'received', label: TEST_COPY.received },
    { key: 'sent', label: TEST_COPY.sent },
  ]
  const segments = (tree: ReturnType<typeof SegmentedControl>) => findAll(tree, 'Pressable')

  it('draws the boards\' .ios .seg: a 44pt glass track whose selected segment is filled', () => {
    const tree = SegmentedControl({ items, value: 'received', onChange: vi.fn() })
    expect(find(tree, 'Glass').props.style).toContainEqual({ height: 44, width: undefined, borderRadius: 22 })
    const style = (s: { props: Record<string, unknown> }) => flat(s.props.style) as { backgroundColor?: string; boxShadow?: string }
    expect(find(tree, 'View').props.accessibilityRole).toBe('tablist')
    expect(segments(tree).map((s) => [s.props.accessibilityRole, s.props.accessibilityState, style(s).backgroundColor])).toEqual([
      ['tab', { selected: true }, undefined],
      ['tab', { selected: false }, undefined],
    ])
    const thumb = find(tree, SegmentThumb)
    expect(thumb.props).toMatchObject({ index: 0, count: 2, size: 36 })
    expect([style(thumb).backgroundColor, style(thumb).boxShadow]).toEqual([palette.light.fill, '0 2px 8px rgba(0,0,0,.08)'])
    expect(findAll(tree, 'Text').map((t) => [t.props.children, t.props.v, t.props.color])).toEqual([
      [TEST_COPY.received, 'segLabel', 't1'],
      [TEST_COPY.sent, 'segLabel', 't3'],
    ])
  })

  it('draws the boards\' plain .seg under Reduce Transparency, so the selected segment stays visible on the opaque track', () => {
    a11y.reduceTransparency = true
    try {
      const tree = SegmentedControl({ items, value: 'received', onChange: vi.fn() })
      expect(find(tree, 'Glass').props.style).toContainEqual({ backgroundColor: palette.light.fill })
      expect((flat(find(tree, SegmentThumb).props.style) as { backgroundColor?: string }).backgroundColor).toBe(palette.light.bg)
    } finally {
      a11y.reduceTransparency = false
    }
  })

  it('reports the pressed segment', () => {
    const onChange = vi.fn()
    const [, sent] = segments(SegmentedControl({ items, value: 'received', onChange }))
    ;(sent!.props.onPress as () => void)()
    expect(onChange).toHaveBeenCalledWith('sent')
  })

  it('draws the 196 x 34 compact control of the theme row as a radio group, as Settings marks it', () => {
    const tree = SegmentedControl({ items, value: 'sent', onChange: vi.fn(), compact: true })
    expect(find(tree, 'Glass').props.style).toContainEqual({ width: 196, height: 34, borderRadius: 17 })
    expect(find(tree, 'View').props.accessibilityRole).toBe('radiogroup')
    expect(segments(tree).map((s) => [s.props.accessibilityRole, s.props.accessibilityState])).toEqual([
      ['radio', { checked: false }],
      ['radio', { checked: true }],
    ])
  })
})

describe('menu items (iOS)', () => {
  it('maps actions to UIMenu buttons with role and check mark', () => {
    const buttons = findAll(MenuButtons({ actions }), 'SButton')
    expect(buttons.map((b) => [b.props.label, b.props.systemImage, b.props.role])).toEqual([
      [TEST_COPY.share, 'square.and.arrow.up', undefined],
      [TEST_COPY.delete, undefined, 'destructive'],
      [TEST_COPY.latest, 'checkmark', undefined],
    ])
    expect(buttons.map((b) => b.props.modifiers)).toEqual([undefined, [{ name: 'tint', arg: palette.light.red }], undefined])
    ;(buttons[1]!.props.onPress as () => void)()
    expect(actions[1]!.onPress).toHaveBeenCalled()
  })
})

describe('menu sections (iOS)', () => {
  it('wraps each section in a titled UIMenu section', () => {
    const tree = MenuButtons({ actions: [{ key: 'view', title: TEST_COPY.view, actions: [actions[2]!] }, { key: 'more', actions: [actions[0]!] }] })
    expect(findAll(tree, 'SSection').map((s) => s.props.title)).toEqual([TEST_COPY.view, undefined])
    expect(findAll(tree, 'SButton').map((b) => b.props.label)).toEqual([TEST_COPY.latest, TEST_COPY.share])
  })
})

describe('Menu (iOS)', () => {
  it('opens a pull-down menu from the React Native trigger', () => {
    const trigger = createElement('View')
    const tree = Menu({ actions, accessibilityLabel: TEST_COPY.sort, children: trigger })
    const menu = find(tree, 'SMenu')
    expect(menu.props.modifiers).toContainEqual({ name: 'accessibilityLabel', arg: TEST_COPY.sort })
    expect(find(menu.props.label as never, 'RNHostView').props.children).toBe(trigger)
    expect(find(tree, MenuButtons).props.actions).toBe(actions)
  })
})

describe('ContextMenu (iOS)', () => {
  it('keeps tap on the row and adds the long-press menu with a preview', () => {
    const onPress = vi.fn()
    const preview = createElement('View', { testID: 'preview' })
    const tree = ContextMenu({ actions, onPress, accessibilityLabel: TEST_COPY.chat, preview, children: createElement('View') })
    const row = find(find(tree, 'ContextMenu.Trigger'), 'Pressable')
    expect(row.props.onPress).toBe(onPress)
    expect(row.props.accessibilityLabel).toBe(TEST_COPY.chat)
    expect(row.props.style).toEqual({ maxWidth: 402 })
    expect(find(find(tree, 'ContextMenu.Items'), MenuButtons).props.actions).toBe(actions)
    expect(find(find(tree, 'ContextMenu.Preview'), 'RNHostView').props.children).toBe(preview)
  })

  it('leaves the preview to the system when none is given', () => {
    const tree = ContextMenu({ actions, accessibilityLabel: TEST_COPY.chat, children: createElement('View') })
    expect(findAll(tree, 'ContextMenu.Preview')).toEqual([])
  })
})

describe('DatePicker (iOS)', () => {
  it('uses the compact SwiftUI date picker for days', () => {
    const onChange = vi.fn()
    const value = new Date(2026, 9, 23)
    const min = new Date(2026, 0, 1)
    const picker = find(DatePicker({ value, onChange, label: TEST_COPY.date, min }), 'SDatePicker')
    expect(picker.props).toMatchObject({ selection: value, displayedComponents: ['date'], range: { start: min, end: undefined } })
    expect(picker.props.modifiers).toEqual(
      expect.arrayContaining([{ name: 'datePickerStyle', arg: 'compact' }, { name: 'labelsHidden', arg: undefined }, { name: 'accessibilityLabel', arg: TEST_COPY.date }]),
    )
    const picked = new Date(2026, 9, 30)
    ;(picker.props.onDateChange as (d: Date) => void)(picked)
    expect(onChange).toHaveBeenCalledWith(picked)
  })

  it('shows only hour and minute in time mode', () => {
    const picker = find(DatePicker({ value: new Date(), onChange: vi.fn(), label: TEST_COPY.time, mode: 'time' }), 'SDatePicker')
    expect(picker.props.displayedComponents).toEqual(['hourAndMinute'])
  })

  it('picks a month with year and month menus', () => {
    const onChange = vi.fn()
    const tree = DatePicker({ value: new Date(2022, 2, 1), onChange, label: TEST_COPY.start, mode: 'month', min: new Date(2020, 0, 1), max: new Date(2023, 5, 10) })
    const [year, month] = findAll(tree, Menu)
    expect(JSON.stringify(year!.props.children)).toContain(TEST_COPY.y2022)
    expect(JSON.stringify(month!.props.children)).toContain(TEST_COPY.mar)
    const years = year!.props.actions as { label: string; selected?: boolean; onPress: () => void }[]
    expect(years.map((y) => y.label)).toEqual([TEST_COPY.y2023, TEST_COPY.y2022, TEST_COPY.y2021, TEST_COPY.y2020])
    expect(years.find((y) => y.selected)?.label).toBe(TEST_COPY.y2022)
    years[3]!.onPress()
    expect(onChange).toHaveBeenLastCalledWith(new Date(2020, 2, 1))
  })

  it('shows the label until a year is picked when no month is set', () => {
    const onChange = vi.fn()
    const tree = DatePicker({ value: null, onChange, label: TEST_COPY.end, mode: 'month', min: new Date(2020, 0, 1), max: new Date(2021, 5, 1) })
    expect(findAll(tree, 'Picker')).toEqual([])
    const menu = find(tree, Menu)
    expect(JSON.stringify(menu.props.children)).toContain(TEST_COPY.end)
    const years = menu.props.actions as { label: string; onPress: () => void }[]
    expect(years.map((y) => y.label)).toEqual([TEST_COPY.y2021, TEST_COPY.y2020])
    years[1]!.onPress()
    expect((onChange.mock.calls[0]![0] as Date).getFullYear()).toBe(2020)
  })

  it('keeps a picked month inside the allowed range', () => {
    const onChange = vi.fn()
    const tree = DatePicker({ value: new Date(2023, 2, 1), onChange, label: TEST_COPY.end, mode: 'month', max: new Date(2023, 5, 10) })
    const months = findAll(tree, Menu)[1]!.props.actions as { label: string; onPress: () => void }[]
    months.find((m) => m.label === TEST_COPY.dec)!.onPress()
    expect(onChange).toHaveBeenLastCalledWith(new Date(2023, 5, 1))
  })
})
