import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useColors } from '@/theme'
import { badgeCount } from './badge-count'
import { DISABLED_OPACITY, PRESS_SCALE, GLASS_ACTION } from './constants'
import Icon from './icon'
import Menu from './menu'
import Text from './text'
import type { GlassActionButtonProps } from './types'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'

const GlassActionButton = ({ a, width, iconSize = GLASS_ACTION.iconSize, filled }: GlassActionButtonProps) => {
  const c = useColors()
  const { button } = useXlChrome()
  const face = (
    <>
      <Icon name={a.icon} size={iconSize} color={a.active ? c.acText : c[a.color ?? 't1']} filled={a.active} />
      {a.badge ? (
        <View style={styles.badge}>
          <Text v="tab" weight="800" style={styles.badgeText}>
            {badgeCount(a.badge)}
          </Text>
        </View>
      ) : null}
    </>
  )
  if (a.menu) {
    return (
      <Menu actions={a.menu} accessibilityLabel={a.label}>
        <View style={[styles.box(button, width), filled && styles.filled]}>{face}</View>
      </Menu>
    )
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={a.label}
      accessibilityState={{ selected: !!a.active, disabled: !!a.disabled }}
      disabled={a.disabled}
      onPress={a.onPress}
      hitSlop={GLASS_ACTION.hitSlop}
      android_ripple={filled ? { color: c.fill2, foreground: true } : undefined}
      style={({ pressed }) => [styles.box(button, width), filled && styles.filled, filled && styles.pressable(pressed), a.disabled && styles.disabled]}
    >
      {face}
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  box: (height: number, minWidth: number) => ({ height, minWidth, alignItems: 'center', justifyContent: 'center' }),
  filled: { backgroundColor: theme.colors.fill, borderRadius: theme.radius.pill },
  disabled: { opacity: DISABLED_OPACITY },
  pressable: (pressed: boolean) => ({ overflow: 'hidden', transform: [{ scale: pressed ? PRESS_SCALE : 1 }] }),
  badge: {
    position: 'absolute',
    top: theme.spacing[1],
    right: GLASS_ACTION.badgeRight,
    minWidth: GLASS_ACTION.badgeSize,
    height: GLASS_ACTION.badgeSize,
    paddingHorizontal: GLASS_ACTION.badgePadding,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.t1,
    boxShadow: `0 0 0 2px ${theme.colors.bg}`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: theme.colors.bg },
}))

export default GlassActionButton
