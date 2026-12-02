import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { profilePath } from '@/shared/navigation/routes'
import { OFFER_THREAD_AVATAR } from '../constants'
import type { OfferThreadTitleProps } from '../types'
import { personLine, whoProfileLabel } from '../utils'
import Avatar from './avatar'

const OfferThreadTitle = ({ who }: OfferThreadTitleProps) => {
  const sub = personLine(who)
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={whoProfileLabel(who.displayName)}
      onPress={() => router.push(profilePath(who.id))}
      style={styles.who}
    >
      <Avatar name={who.displayName} url={who.avatarUrl} size={OFFER_THREAD_AVATAR} />
      <View style={styles.whoText}>
        <Text v="b2" weight="700" numberOfLines={1} accessibilityRole="header">
          {who.displayName}
        </Text>
        {sub ? (
          <Text v="c2" color="t3" numberOfLines={1}>
            {sub}
          </Text>
        ) : null}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  who: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingLeft: theme.spacing[1] },
  whoText: { flex: 1, minWidth: 0 },
}))

export default OfferThreadTitle
