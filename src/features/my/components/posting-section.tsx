import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { PostingSectionProps } from '../types'
import { POSTING_SECTION_LAYOUT } from '../constants'

const PostingSection = ({ title, items }: PostingSectionProps) => {
  if (!items.length) return null
  return (
    <View style={styles.section}>
      <Text v="h3" accessibilityRole="header">
        {title}
      </Text>
      {items.map((item) => (
        <View key={item} style={styles.item}>
          <View style={styles.bullet} />
          <Text v="b2" color="t2" style={styles.text}>
            {item}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  section: { gap: theme.spacing[2] },
  item: { flexDirection: 'row', gap: theme.spacing[2] },
  bullet: { width: POSTING_SECTION_LAYOUT.bulletWidth, height: POSTING_SECTION_LAYOUT.bulletHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.t3, marginTop: POSTING_SECTION_LAYOUT.bulletMarginTop },
  text: { flex: 1 },
}))

export default PostingSection
