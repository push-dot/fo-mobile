import type { ReactNode } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge, Text, VerifiedBadge } from '../../../shared/components'
import { COMPANY_BADGE } from '../constants'
import type { SocialAuthorView } from '../types'

const AuthorName = ({ author, v, children }: { author: SocialAuthorView; v: 'b2' | 'c1'; children?: ReactNode }) => {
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
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { flexShrink: 1 },
})

export default AuthorName
