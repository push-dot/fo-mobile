import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Text from './text'

type BadgeGlyph = { char: string; gap: number }

const Badge = ({ label, solid, verified, minWidth, glyph }: { label: string; solid?: boolean; verified?: boolean; minWidth?: number; glyph?: BadgeGlyph }) => {
  return (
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
}

const styles = StyleSheet.create((theme) => ({
  badge: (minWidth: number | undefined) => ({ minWidth, minHeight: 22, paddingHorizontal: 7, borderRadius: theme.radius.xs, backgroundColor: theme.colors.fill, alignItems: 'center', justifyContent: 'center' }),
  badgeSolid: { backgroundColor: theme.colors.t1 },
  badgeVerified: { backgroundColor: theme.colors.verifiedSoft },
  row: { flexDirection: 'row', alignItems: 'center' },
  ink: { color: theme.colors.t2 },
  inkSolid: { color: theme.colors.bg },
  inkVerified: { color: theme.colors.verified },
  glyph: (marginRight: number) => ({ marginRight }),
}))

export type { BadgeGlyph }

export default Badge
