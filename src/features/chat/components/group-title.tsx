import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { CHAT_GROUP_TITLE_LAYOUT } from '../constants'
import type { GroupTitleProps } from '../types'

const GroupTitle = ({ children, count }: GroupTitleProps) => (
  <Text v="c1" weight="700" color="t3" style={styles.title}>
    {children}
    {count !== undefined ? <Text v="c1" weight="700" color="t4">{` ${count}`}</Text> : null}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  title: { paddingTop: CHAT_GROUP_TITLE_LAYOUT.titlePaddingTop, paddingBottom: theme.spacing[2], paddingHorizontal: theme.spacing[6] },
}))

export default GroupTitle
