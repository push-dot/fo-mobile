import { router } from 'expo-router'
import { Platform, Pressable, View } from 'react-native'
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg'
import { StyleSheet } from 'react-native-unistyles'
import { Icon3D, Text } from '@/shared/components'
import { SHORTCUTS, SHORTCUT_LAYOUT } from '../constants'

const Shortcut = ({ label, icon, glow, opacity, href }: (typeof SHORTCUTS)[number]) => {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Svg style={styles.glow}>
        <Defs>
          <RadialGradient id={`glow-${icon}`} cx="85%" cy="115%" rx="130%" ry="90%" fx="85%" fy="115%">
            <Stop offset="0" stopColor={glow} stopOpacity={opacity} />
            <Stop offset="0.62" stopColor={glow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#glow-${icon})`} />
      </Svg>
      <Text v="b1" weight="700" style={styles.label}>
        {label}
      </Text>
      <View style={styles.icon}>
        <Icon3D name={icon} size={SHORTCUT_LAYOUT.icon3DSize} />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: { flex: 1, minHeight: SHORTCUT_LAYOUT.cardMinHeight, padding: SHORTCUT_LAYOUT.cardPadding, borderRadius: SHORTCUT_LAYOUT.cardBorderRadius, overflow: 'hidden', backgroundColor: theme.colors.bg2, transform: [{ scale: 1 }] },
  pressed: { transform: [{ scale: SHORTCUT_LAYOUT.pressedTransformScale }] },
  glow: { position: 'absolute', inset: 0 },
  label: { lineHeight: theme.type.b2.lineHeight, paddingBottom: SHORTCUT_LAYOUT.labelPaddingBottom },
  icon: {
    position: 'absolute',
    right: SHORTCUT_LAYOUT.iconRight,
    bottom: SHORTCUT_LAYOUT.iconBottom,
    transform: [{ rotate: '-8deg' }],
    ...(Platform.OS === 'ios'
      ? theme.shadow.icon
      : {
          filter: [
            {
              dropShadow: {
                offsetX: theme.shadow.icon.shadowOffset.width,
                offsetY: theme.shadow.icon.shadowOffset.height,
                standardDeviation: theme.shadow.icon.shadowRadius,
                color: `rgba(0,0,0,${theme.shadow.icon.shadowOpacity})`,
              },
            },
          ],
        }),
  },
}))

export default Shortcut
