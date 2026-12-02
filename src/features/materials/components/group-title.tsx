import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { GroupTitleProps } from '../types'
import { GROUP_TITLE_LAYOUT } from '../constants'

const GroupTitle = ({ label, count }: GroupTitleProps) => {
  return (
    <View accessible accessibilityRole="header" accessibilityLabel={count === undefined ? label : `${label} ${count}`} style={styles.group}>
      <Text v="c1" weight="700" color="t3">
        {label}
      </Text>
      {count === undefined ? null : (
        <Text v="c1" weight="700" color="t3">
          {count}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  group: { flexDirection: 'row', gap: GROUP_TITLE_LAYOUT.groupGap, paddingTop: GROUP_TITLE_LAYOUT.groupPaddingTop, paddingBottom: GROUP_TITLE_LAYOUT.groupPaddingBottom, paddingHorizontal: theme.spacing[5] },
}))

export default GroupTitle
