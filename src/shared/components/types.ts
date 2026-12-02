import type { ButtonProps as SwiftButtonProps } from '@expo/ui/swift-ui'
import type { NativeStackHeaderItem } from 'expo-router'
import type { Icon3DName, IconName } from '@push/design-system'
import type {
  ColorValue,
  DimensionValue,
  PressableProps,
  StyleProp,
  TextInputProps,
  TextProps as RNTextProps,
  ViewProps,
  ViewStyle,
} from 'react-native'
import type { ReactElement, ReactNode } from 'react'
import type { Colors, TypeName, Weight } from '@/theme'
import type { APP_ICONS } from './icon-paths'

export type AppIconName = keyof typeof APP_ICONS

export type MenuAction = {
  key: string
  label: string
  onPress: () => void
  systemImage?: SwiftButtonProps['systemImage']
  icon?: IconName | AppIconName
  destructive?: boolean
  selected?: boolean
}

export type MenuSection = { key: string; title?: string; actions: MenuAction[]; check?: 'trailing' }

export type MenuProps = {
  actions: MenuAction[] | MenuSection[]
  accessibilityLabel: string
  children: ReactElement
  stretch?: boolean
  hitSlop?: PressableProps['hitSlop']
}

export type ContextMenuProps = MenuProps & { onPress?: () => void; preview?: ReactElement }

export type GlassAction = {
  icon: IconName | AppIconName
  label: string
  onPress?: () => void
  menu?: MenuProps['actions']
  active?: boolean
  color?: keyof Colors
  badge?: number
  disabled?: boolean
}

export type WheelPickerProps = {
  items: readonly { key: string; label: string }[]
  value: string
  onChange: (key: string) => void
  accessibilityLabel: string
  columns?: boolean
  short?: boolean
}

export type SegmentedControlProps<K extends string> = {
  items: { key: K; label: string }[]
  value: K | null
  from?: K | null
  onChange: (k: K) => void
  compact?: boolean
  slim?: boolean
}

export type DateSurface = 'fill' | 'bg' | 'bg2'

export type DatePickerProps = {
  value: Date | null
  onChange: (date: Date) => void
  label: string
  mode?: 'date' | 'time' | 'month'
  min?: Date
  max?: Date
  surface?: DateSurface
  minHeight?: number
}

export type BadgeGlyph = { char: string; gap: number }

export type SkeletonRowsShape = {
  count: number
  lead?: { size: number; radius: number }
  lines: readonly { width: DimensionValue; height: number }[]
}

export type ScreenBarScroll = {
  topInset: number
}

export type TopBarVariant = 'default' | 'tall'

export type SheetLayout = { topGap?: number; actionGap?: number; secondaryGap?: number; bottomExtra?: number; slimAction?: boolean }

export type SheetProps = {
  title?: string
  description?: string
  children?: ReactNode
  action?: { label: string; onPress: () => void; disabled?: boolean; pending?: boolean }
  secondary?: { label: string; onPress: () => void; fill?: string }
  gap?: number
  layout?: SheetLayout
  onLayout?: ViewProps['onLayout']
  full?: boolean
}

export type ButtonSize = 'lg' | 'md' | 'pill' | 'sm'

export type ButtonVariant = 'primary' | 'secondary' | 'danger'

export type ButtonSizeSpec = { minHeight: number; radius: 'buttonRadius' | 'buttonSmRadius' | number; paddingHorizontal: number; text: TypeName; fontSize: number; icon: number }

export type ButtonVariantSpec = { fill: keyof Colors; pressedFill?: keyof Colors; ink: 'accent' | 't1' }

export type SFSymbol = NonNullable<SwiftButtonProps['systemImage']>

export type SymbolMap = Partial<Record<GlassAction['icon'], SFSymbol>>

export type ChipTrail = 'chev' | 'menu' | 'remove'

export type ErrorFallbackProps = { onRetry: () => void }

export type AvatarProps = { initial: string; url?: string | null; size: number; square?: boolean }

export type ButtonProps = {
  label: string
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: IconName
  paddingX?: number
  weight?: '600' | '700'
  disabled?: boolean
  pending?: boolean
  glass?: boolean
  style?: StyleProp<ViewStyle>
}

export type ChipProps = {
  label: string
  on?: boolean
  onPress?: () => void
  onLongPress?: () => void
  check?: boolean | 'end'
  trail?: ChipTrail
  lead?: ReactNode
  icon?: IconName
  sheet?: boolean
  fit?: { padding: number; height: number }
}

export type FilterGroupProps = { title?: string; caption?: boolean; children: ReactNode }

export type GlassPressableProps = Omit<PressableProps, 'style' | 'children'> & {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  contentStyle?: StyleProp<ViewStyle>
  glass?: boolean
  tint?: ColorValue
  fill?: keyof Colors | null
  pressedFill?: keyof Colors
  dimOpacity?: number
}

export type GlassProps = {
  children?: ReactNode
  style?: StyleProp<ViewStyle>
  surface?: 'glass' | 'sheet'
  interactive?: boolean
  tint?: ColorValue
}

export type IconProps = { name: IconName | AppIconName; size?: number; color?: keyof Colors | (string & {}); filled?: boolean }

export type MenuAnchorProps = { actions: MenuAction[] | MenuSection[]; open: boolean; onClose: () => void; children: ReactElement }

export type NativeTopBarProps = {
  title?: string
  onBack?: () => void
  left?: ReactElement
  right?: ReactNode
  actions?: GlassAction[]
  items?: NativeStackHeaderItem[]
  separate?: boolean
  titleView?: ReactElement
  transparent?: boolean
}

export type RecentListProps<T> = {
  items: readonly T[]
  keyOf: (item: T) => string
  renderItem: (item: T) => ReactNode
  onSeeAll?: () => void
  limit?: number
  gap?: number
  moreGap?: number
}

export type SettingsRowProps = {
  label: string
  sub?: string
  value?: string
  onPress?: () => void
  right?: ReactNode
  danger?: boolean
  chevron?: boolean
  mutedChevron?: boolean
  picker?: boolean
  xl?: boolean
}

export type SkeletonProps = { width: DimensionValue; height: number; radius?: number }

export type StatusNoteProps = {
  lines: readonly string[]
  action?: { label: string; onPress: () => void }
  style?: StyleProp<ViewStyle>
  anchored?: boolean
}

export type TextFieldProps = TextInputProps & { icon?: IconName; label?: string; max?: number; variant?: 'field' | 'search'; compact?: boolean; slim?: boolean; trailing?: ReactNode; minHeight?: number }

export type TextProps = RNTextProps & {
  v?: TypeName
  color?: keyof Colors
  weight?: '400' | '500' | '600' | '700' | '800'
}

export type TopBarProps = {
  title?: string
  left?: ReactNode
  onBack?: () => void
  back?: { icon?: 'menu'; label?: string; circle?: boolean }
  reserveBack?: boolean
  right?: ReactNode
  safeTop?: boolean
  sheet?: boolean
  backdrop?: 'translucent' | 'transparent'
  variant?: TopBarVariant
  pillRight?: boolean
}

export type WordClampTextProps = Omit<TextProps, 'children' | 'numberOfLines' | 'onTextLayout'> & {
  children: string
  lines: number
  ellipsis: 'hang' | 'inline' | 'line'
  wrapperStyle?: StyleProp<ViewStyle>
}

export type BadgeProps = { label: string; solid?: boolean; verified?: boolean; minWidth?: number; glyph?: BadgeGlyph }

export type BlurProps = { intensity: number; style?: StyleProp<ViewStyle> }

export type ChipRowProps = { children: ReactNode; paddingTop?: number; paddingBottom?: number }

export type CtaBarProps = { children: ReactNode; light?: boolean; lift?: number }

export type EmptyAreaProps = { children: ReactNode; style?: StyleProp<ViewStyle> }

export type FilterSheetNavProps = { title: string; onReset: () => void }

export type FloatingHeaderProps = { scrolled: boolean; onHeight: (height: number) => void; children: ReactNode }

export type FlowStateProviderProps = { children: ReactNode }

export type GlassActionButtonProps = { a: GlassAction; width: number; iconSize?: number; filled?: boolean }

export type GlassButtonProps = { actions: GlassAction[]; filled?: boolean; iconSize?: number; circle?: boolean }

export type GlassFieldProps = { children: ReactNode; style?: StyleProp<ViewStyle> }

export type HighlightProps = { text: string; q: string; weight?: Weight }

export type Icon3DProps = { name: Icon3DName; size?: number }

export type MenuButtonsProps = { actions: MenuAction[] | MenuSection[] }

export type ScreenBarProps = { bar: TopBarProps & { actions?: GlassAction[]; items?: NativeStackHeaderItem[] }; children: (scroll: ScreenBarScroll) => ReactNode }

export type SegmentThumbProps = {
  index: number
  from?: number
  count: number
  inset: number
  size: number
  style: StyleProp<ViewStyle>
}

export type SettingsGroupProps = { title?: string; note?: string; children: ReactNode }

export type SheetHeadProps = { children: string }

export type SpinnerProps = { size?: number; color?: keyof Colors }

export type SwitchProps = {
  value: boolean
  onValueChange: (v: boolean) => void
  label: string
}

export type ToastSurfaceProps = { radius: number; shadow: string; children: ReactNode }

export type WordmarkProps = { size?: number }

export type XlBoardChromeProps = { children: ReactNode }

export type TextBarItemOptions = { fontSize?: number; disabled?: boolean; separate?: boolean; width?: number }

export type PropagationEvent = { stopPropagation: () => void }

export type SheetBodyProps = SheetProps & { homeInset?: number }

export type BeforeRemoveNavigation = { addListener: (type: 'beforeRemove', listener: () => void) => () => void }

export type JoinedWords = { children: ReactNode; label?: string }

export type WordClampLayout = { text: string; lines: string[]; widest: number }

export type WordClampFit = { text: string; line: string }
