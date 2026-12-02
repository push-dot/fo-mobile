import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge, Text } from '@/shared/components'
import { VerifiedBadge } from '@/features/verification'
import { COMPANY_BADGE, AUTHOR_NAME_LAYOUT } from '../constants'
import type { AuthorNameProps } from '../types'

const AuthorName = ({ author, v, children }: AuthorNameProps) => {
  return (
    <View style={styles.row}>
      <Text v={v} weight="700" numberOfLines={1} style={styles.name}>
        {author.name}
      </Text>
      {author.company ? <Badge label={COMPANY_BADGE} solid /> : null}
      {author.verifiedCompany ? <VerifiedBadge name={author.verifiedCompany} /> : null}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: AUTHOR_NAME_LAYOUT.rowGap },
  name: { flexShrink: 1 },
})

export default AuthorName
