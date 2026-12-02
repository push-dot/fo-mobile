import { createElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { palette } from '@/theme/tokens'
import { toPickerUtc } from '@/shared/utils'
import { find, findAll, flat, stubs } from './native-stubs'
import { TEST_COPY } from './constants'

const state = vi.hoisted(() => ({ value: undefined as unknown, set: (() => {}) as (v: unknown) => void }))
vi.mock('react', async (orig) => ({ ...(await orig<typeof import('react')>()), useState: (init: unknown) => [state.value ?? init, state.set], useEffect: () => {}, useId: () => 'id', useRef: (v: unknown) => ({ current: v }) }))
vi.mock('expo-router', () => ({ useNavigation: () => ({ addListener: () => () => {} }) }))
vi.mock('react-native', async () => ({ ...(await import('./native-stubs')).stubs.reactNative, Platform: { OS: 'android' } }))
vi.mock('@expo/ui', () => ({ Host: 'Host' }))
vi.mock('@expo/ui/jetpack-compose', async () => (await import('./native-stubs')).stubs.compose)
vi.mock('@expo/ui/jetpack-compose/modifiers', async () => (await import('./native-stubs')).stubs.composeModifiers)
vi.mock('@/theme', async () => (await import('./native-stubs')).stubs.theme)
vi.mock('@/shared/components/icon', () => ({ default: 'Icon' }))
vi.mock('react-native-safe-area-context', () => ({ initialWindowMetrics: null, useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }) }))
vi.mock('../button', () => ({ default: 'Button' }))
vi.mock('../text', () => ({ default: 'Text' }))

const { default: Switch } = await import('../switch.android')
const { default: SegmentedControl } = await import('../segmented-control.android')
const { default: MenuAnchor } = await import('../menu-anchor')
const { default: NativeHost } = await import('../native-host')
const { default: Menu } = await import('../menu.android')
const { default: ContextMenu } = await import('../context-menu.android')
const { default: DatePicker } = await import('../date-picker.android')
const { default: Sheet } = await import('../sheet')
const { default: WheelPicker } = await import('../wheel-picker.android')

const c = palette.light
const actions = [
  { key: 'share', label: TEST_COPY.share, onPress: vi.fn() },
  { key: 'delete', label: TEST_COPY.delete, destructive: true, onPress: vi.fn() },
  { key: 'latest', label: TEST_COPY.latest, selected: true, onPress: vi.fn() },
]

beforeEach(() => {
  state.value = undefined
  state.set = vi.fn()
})

describe('Switch (Android)', () => {
  it('renders a Material 3 switch in theme colors with a TalkBack label', () => {
    const onValueChange = vi.fn()
    const sw = find(Switch({ value: true, onValueChange, label: TEST_COPY.offers }), stubs.compose.Switch)
    expect(sw.props.value).toBe(true)
    expect(sw.props.colors).toMatchObject({ checkedTrackColor: c.ac, uncheckedTrackColor: c.fill2 })
    expect(sw.props.modifiers).toContainEqual({ name: 'semantics', arg: { contentDescription: TEST_COPY.offers } })
    expect(find(sw, stubs.compose.Switch.ThumbContent)).toBeTruthy()
    ;(sw.props.onCheckedChange as (v: boolean) => void)(false)
    expect(onValueChange).toHaveBeenCalledWith(false)
  })
})

const { default: SegmentThumb } = await import('../segment-thumb')

describe('SegmentedControl (Android)', () => {
  it('draws the boards\' track and raised selected pill, and reports the picked key', () => {
    const onChange = vi.fn()
    const tree = SegmentedControl({ items: [{ key: 'a', label: TEST_COPY.receivedShort }, { key: 'b', label: TEST_COPY.sentShort }], value: 'b', onChange })
    expect(tree.props).toMatchObject({ accessibilityRole: 'tablist', style: { height: 44, backgroundColor: c.fill, borderRadius: 22 } })
    const tabs = findAll(tree, 'Pressable')
    expect(tabs.map((t) => (t.props.accessibilityState as { selected: boolean }).selected)).toEqual([false, true])
    const thumb = find(tree, SegmentThumb)
    expect(thumb.props).toMatchObject({ index: 1, count: 2 })
    expect((flat(thumb.props.style) as { backgroundColor?: string }).backgroundColor).toBe(c.bg)
    expect((flat(tabs[1]!.props.style) as { backgroundColor?: string }).backgroundColor).toBeUndefined()
    ;(tabs[0]!.props.onPress as () => void)()
    expect(onChange).toHaveBeenCalledWith('a')
  })
})

describe('MenuAnchor (Android)', () => {
  it('anchors a Material dropdown over the trigger without taking its touches', () => {
    const onClose = vi.fn()
    const tree = MenuAnchor({ actions, open: true, onClose, children: createElement('View') })
    expect(find(tree, NativeHost).props.pointerEvents).toBe('none')
    const menu = findAll(tree, stubs.compose.DropdownMenu)[0]!
    expect(menu.props).toMatchObject({ expanded: true, onDismissRequest: onClose })
  })

  it('closes and runs the action when an item is picked, coloring delete', () => {
    const onClose = vi.fn()
    const items = findAll(MenuAnchor({ actions, open: true, onClose, children: createElement('View') }), stubs.compose.DropdownMenuItem)
    expect(items.map((i) => (i.props.elementColors as { textColor: string }).textColor)).toEqual([c.t1, c.red, c.t1])
    ;(items[1]!.props.onClick as () => void)()
    expect(onClose).toHaveBeenCalled()
    expect(actions[1]!.onPress).toHaveBeenCalled()
  })

  it('marks the current pick with a leading check in t1 and leaves an empty slot on the others', () => {
    const choices = [
      { key: 'latest', label: TEST_COPY.latest, selected: true, onPress: vi.fn() },
      { key: 'old', label: TEST_COPY.oldest, selected: false, onPress: vi.fn() },
    ]
    const items = findAll(MenuAnchor({ actions: choices, open: true, onClose: vi.fn(), children: createElement('View') }), stubs.compose.DropdownMenuItem)
    const slots = items.map((i) => findAll(i, stubs.compose.DropdownMenuItem.LeadingIcon))
    expect(slots.map((s) => s.length)).toEqual([1, 1])
    expect(findAll(slots[0]!, 'Icon').map((i) => [i.props.name, i.props.color])).toEqual([['check', 't1']])
    expect(findAll(slots[1]!, 'Icon')).toHaveLength(0)
    expect(findAll(items[0]!, stubs.compose.DropdownMenuItem.TrailingIcon)).toHaveLength(0)
    expect(findAll(items[0]!, stubs.compose.Text).map((t) => t.props.style)).toEqual([undefined])
    expect(items.map((i) => (i.props.modifiers as { arg: unknown }[])[0]!.arg)).toEqual([true, false])
  })

  it('draws a trailing acText check and a bold label when the section asks for it', () => {
    const section = [{ key: 'view', title: TEST_COPY.view, check: 'trailing' as const, actions: [{ key: 'a', label: TEST_COPY.mine, selected: true, onPress: vi.fn() }, { key: 'b', label: TEST_COPY.commented, selected: false, onPress: vi.fn() }] }]
    const items = findAll(MenuAnchor({ actions: section, open: true, onClose: vi.fn(), children: createElement('View') }), stubs.compose.DropdownMenuItem)
    expect(items.map((i) => findAll(i, stubs.compose.DropdownMenuItem.TrailingIcon).length)).toEqual([1, 0])
    expect(findAll(items[0]!, 'Icon').map((i) => [i.props.name, i.props.color])).toEqual([['check', 'acText']])
    expect(items.flatMap((i) => findAll(i, stubs.compose.DropdownMenuItem.LeadingIcon))).toHaveLength(0)
    expect(findAll(items[0]!, stubs.compose.Text).map((t) => t.props.style)).toEqual([{ fontWeight: 'bold' }])
  })

  it('draws no leading slot in a menu with nothing to choose', () => {
    const items = findAll(MenuAnchor({ actions: [actions[0]!, actions[1]!], open: true, onClose: vi.fn(), children: createElement('View') }), stubs.compose.DropdownMenuItem)
    expect(items.flatMap((i) => findAll(i, stubs.compose.DropdownMenuItem.LeadingIcon))).toHaveLength(0)
  })

  it('separates the destructive item and draws a design icon as the leading icon', () => {
    const withIcon = [{ ...actions[0]!, icon: 'share' as const }, actions[1]!]
    const tree = MenuAnchor({ actions: withIcon, open: true, onClose: vi.fn(), children: createElement('View') })
    expect(findAll(tree, stubs.compose.HorizontalDivider)).toHaveLength(1)
    expect(findAll(tree, stubs.compose.DropdownMenuItem.LeadingIcon)).toHaveLength(1)
  })
})

describe('Menu and ContextMenu (Android)', () => {
  it('draws sections with a divider between them and the title as a heading outside the items', () => {
    const sections = [
      { key: 'view', title: TEST_COPY.view, actions: [actions[2]!] },
      { key: 'sort', title: TEST_COPY.sort, actions: [actions[0]!] },
    ]
    const tree = MenuAnchor({ actions: sections, open: true, onClose: vi.fn(), children: createElement('View') })
    expect(findAll(tree, stubs.compose.HorizontalDivider)).toHaveLength(1)
    expect(findAll(tree, stubs.compose.DropdownMenuItem)).toHaveLength(2)
    expect(findAll(tree, 'Text').filter((t) => t.props.accessibilityRole === 'header').map((t) => t.props.children)).toEqual([TEST_COPY.view, TEST_COPY.sort])
  })

  it('draws a divider only between two sections when the second holds the destructive item', () => {
    const sections = [
      { key: 'doc', actions: [actions[0]!] },
      { key: 'danger', actions: [actions[1]!] },
    ]
    const tree = MenuAnchor({ actions: sections, open: true, onClose: vi.fn(), children: createElement('View') })
    expect(findAll(tree, stubs.compose.HorizontalDivider)).toHaveLength(1)
  })

  it('Menu opens on tap', () => {
    const anchor = Menu({ actions, accessibilityLabel: TEST_COPY.sort, children: createElement('View') })
    const trigger = find(anchor, 'Pressable')
    expect(trigger.props).toMatchObject({ accessibilityRole: 'button', accessibilityLabel: TEST_COPY.sort })
    ;(trigger.props.onPress as () => void)()
    expect(state.set).toHaveBeenCalledWith(true)
  })

  it('ContextMenu keeps tap for the row and opens on long press', () => {
    const onPress = vi.fn()
    const row = find(ContextMenu({ actions, onPress, accessibilityLabel: TEST_COPY.chat, children: createElement('View') }), 'Pressable')
    expect(row.props.onPress).toBe(onPress)
    ;(row.props.onLongPress as () => void)()
    expect(state.set).toHaveBeenCalledWith(true)
  })
})

describe('Sheet (Android)', () => {
  it('paints the drag handle with deco, the colour the canvas keeps for a grabber', () => {
    const handle = findAll(Sheet({ children: TEST_COPY.body }), 'View').find((view) => {
      const style = view.props.style as { backgroundColor?: string } | undefined
      return style?.backgroundColor != null
    })
    expect(handle?.props.style).toMatchObject({ backgroundColor: c.deco })
    expect(c.deco).not.toBe(c.t4)
  })
})

describe('DatePicker (Android)', () => {
  it('shows the label as a placeholder and opens the Material dialog on tap', () => {
    const tree = DatePicker({ value: null, onChange: vi.fn(), label: TEST_COPY.startDate, mode: 'month' })
    expect(findAll(tree, 'DatePickerDialog')).toEqual([])
    expect(JSON.stringify(tree)).toContain(TEST_COPY.startDate)
    ;(find(tree, 'Pressable').props.onPress as () => void)()
    expect(state.set).toHaveBeenCalledWith(true)
  })

  it('shows the picked month as text', () => {
    expect(JSON.stringify(DatePicker({ value: new Date(2022, 2, 1), onChange: vi.fn(), label: TEST_COPY.start, mode: 'month' }))).toContain(TEST_COPY.y2022Mar)
  })

  it('round-trips the day through Material UTC and trims month values', () => {
    state.value = true
    const onChange = vi.fn()
    const value = new Date(2022, 2, 1)
    const dialog = find(DatePicker({ value, onChange, label: TEST_COPY.start, mode: 'month' }), 'DatePickerDialog')
    expect(dialog.props.initialDate).toBe(toPickerUtc(value))
    ;(dialog.props.onDateSelected as (d: Date) => void)(new Date(Date.UTC(2021, 6, 19)))
    expect(onChange).toHaveBeenCalledWith(new Date(2021, 6, 1))
    expect(state.set).toHaveBeenCalledWith(false)
  })

  it('keeps the day and takes the picked time in time mode', () => {
    state.value = true
    const onChange = vi.fn()
    const dialog = find(DatePicker({ value: new Date(2026, 9, 23, 9, 0), onChange, label: TEST_COPY.time, mode: 'time' }), 'TimePickerDialog')
    ;(dialog.props.onDateSelected as (d: Date) => void)(new Date(2000, 0, 1, 14, 30))
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 9, 23, 14, 30))
  })
})

describe('WheelPicker columns (Android)', () => {
  it('is one adjustable control that TalkBack can step through', () => {
    const onChange = vi.fn()
    const items = [{ key: '1', label: TEST_COPY.jan }, { key: '2', label: TEST_COPY.feb }, { key: '3', label: TEST_COPY.mar }]
    const picker = WheelPicker({ items, value: '2', onChange, accessibilityLabel: TEST_COPY.month, columns: true })
    const wheel = (picker.type as typeof WheelPicker)(picker.props as Parameters<typeof WheelPicker>[0])
    expect(wheel.props).toMatchObject({ accessible: true, accessibilityRole: 'adjustable', accessibilityLabel: TEST_COPY.month, accessibilityValue: { text: TEST_COPY.feb } })
    const act = (actionName: string) => (wheel.props.onAccessibilityAction as (e: unknown) => void)({ nativeEvent: { actionName } })
    act('increment')
    act('decrement')
    expect(onChange.mock.calls).toEqual([['3'], ['1']])
  })
})
