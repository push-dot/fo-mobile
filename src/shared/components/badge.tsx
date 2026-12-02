import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Text from './text'
import type { BadgeProps } from './types'
import { BADGE_BOX } from './constants'

const Badge = ({ label, solid, verified, minWidth, glyph }: BadgeProps) => (
  <View style={[styles.badge(minWidth), solid && styles.badgeSolid, verified && styles.badgeVerified]}>
    <View style={styles.row}>
      {glyph ? (
        <Text v="c2" weight="800" style={[styles.ink, solid && styles.inkSolid, verified && styles.inkVerified, styles.glyph(glyph.gap)]}>
          {glyph.char}
        </Text>
      ) : null}
      <Text v="c2" weight="700" style={[styles.ink, solid && styles.inkSolid, verified && styles.inkVerified]} numberOfLines={1}>
        {label}
      </Text>
    </View>
    </View>
)

const styles = StyleSheet.create((theme) => ({
  badge: (minWidth: number | undefined) => ({ minWidth, minHeight: BADGE_BOX.minHeight, paddingHorizontal: BADGE_BOX.paddingHorizontal, borderRadius: theme.radius.xs, backgroundColor: theme.colors.fill, alignItems: 'center', justifyContent: 'center' }),
  badgeSolid: { backgroundColor: theme.colors.t1 },
  badgeVerified: { backgroundColor: theme.colors.verifiedSoft },
  row: { flexDirection: 'row', alignItems: 'center' },
  ink: { color: theme.colors.t2 },
  inkSolid: { color: theme.colors.bg },
  inkVerified: { color: theme.colors.verified },
  glyph: (marginRight: number) => ({ marginRight }),
}))

export default Badge
