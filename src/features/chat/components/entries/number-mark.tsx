import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { NUMBER_COL } from '../../constants'
import type { NumberMarkProps } from '../../types'

const NumberMark = ({ n, color = 't1' }: NumberMarkProps) => (
  <View style={styles.number}>
    <Text v="b1" color={color}>{`${n}.`}</Text>
  </View>
)

const styles = StyleSheet.create({
  number: { width: NUMBER_COL },
})

export default NumberMark
