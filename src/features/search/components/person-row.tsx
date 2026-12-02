import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { careerLine } from '@/features/hub'
import { Avatar, Highlight, Icon, Text } from '@/shared/components'
import { givenName } from '@/shared/utils'
import { profilePath } from '@/shared/navigation/routes'
import { PERSON_AVATAR, PERSON_ROW_LAYOUT } from '../constants'
import type { PersonRowProps } from '../types'

const PersonRow = ({ p, q, onOpen }: PersonRowProps) => {
  const career = careerLine(p)
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        onOpen()
        router.push(profilePath(p.userId))
      }}
      style={styles.row}
    >
      <Avatar initial={givenName(p.displayName)} url={p.avatarUrl} size={PERSON_AVATAR} />
      <View style={styles.body}>
        <Text v="b1" weight="700" numberOfLines={1}>
          <Highlight text={p.displayName} q={q} weight="700" />
        </Text>
        <Text v="b2" color="t2" numberOfLines={1}>
          <Highlight text={p.headline} q={q} />
        </Text>
        {career ? (
          <Text v="c1" color="t3" numberOfLines={1}>
            {career}
          </Text>
        ) : null}
      </View>
      <Icon name="chev" size={PERSON_ROW_LAYOUT.chevIconSize} color="t1" />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: PERSON_ROW_LAYOUT.rowGap, paddingHorizontal: theme.spacing[5], paddingVertical: PERSON_ROW_LAYOUT.rowPaddingVertical },
  body: { flex: 1, minWidth: 0, gap: 1 },
}))

export default PersonRow
