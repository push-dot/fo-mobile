import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { VerifiedBadge } from '@/features/verification'
import { Avatar, Badge, Icon, Text } from '@/shared/components'
import { givenName } from '@/shared/utils'
import { profilePath } from '@/shared/navigation/routes'
import { usePrefetchProfile } from '../api/hooks'
import { PROFILE_AVATAR, PROFILE_ROW_LAYOUT } from '../constants'
import { careerLine, statusLabel } from '../utils/filters'
import type { ProfileRowProps } from '../types'

const ProfileRow = ({ p }: ProfileRowProps) => {
  const prefetchProfile = usePrefetchProfile()
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(profilePath(p.userId))}
      onPressIn={() => prefetchProfile(p.userId)}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <Avatar initial={givenName(p.displayName)} url={p.avatarUrl} size={PROFILE_AVATAR} />
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text v="b1" weight="700" numberOfLines={1} style={styles.name}>
            {p.displayName}
          </Text>
          {p.careerStatus ? <Badge label={statusLabel(p.careerStatus)} /> : null}
        </View>
        <Text v="b2" color="t2" numberOfLines={1}>
          {p.headline}
        </Text>
        <Text v="c1" color="t3">
          {careerLine(p)}
        </Text>
        {p.verifiedCompany ? (
          <View style={styles.company}>
            <VerifiedBadge name={p.verifiedCompany.name} />
          </View>
        ) : null}
      </View>
      <Icon name="chev" size={PROFILE_ROW_LAYOUT.chevIconSize} color="t1" />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: PROFILE_ROW_LAYOUT.rowGap,
    paddingHorizontal: theme.spacing[5],
    paddingVertical: PROFILE_ROW_LAYOUT.rowPaddingVertical,
  },
  rowPressed: { backgroundColor: theme.colors.fill },
  body: { flex: 1, minWidth: 0, gap: theme.spacing[1] },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  name: { flexShrink: 1 },
  company: { flexDirection: 'row', marginTop: PROFILE_ROW_LAYOUT.companyMarginTop },
}))

export default ProfileRow
