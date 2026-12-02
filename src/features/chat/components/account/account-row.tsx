import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { ACCOUNT_ROW_LAYOUT } from '../../constants'
import type { AccountRowProps } from '../../types'

const AccountRow = ({ label, value, bold, plain, onPress }: AccountRowProps) => {
  const body = (
    <View style={styles.row}>
      <Text v="b1" weight={bold ? '700' : undefined} style={styles.label}>
        {label}
      </Text>
      <View style={styles.value}>
        {value ? (
          <Text v="b2" color="t2">
            {value}
          </Text>
        ) : null}
        {plain ? null : <Icon name="chev" size={ACCOUNT_ROW_LAYOUT.chevIconSize} color="t3" />}
      </View>
    </View>
  )
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress}>
      {body}
    </Pressable>
  ) : (
    body
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { minHeight: ACCOUNT_ROW_LAYOUT.rowMinHeight, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  label: { flex: 1 },
  value: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
}))

export default AccountRow
