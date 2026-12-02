import { PlatformColor } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Text from './text'
import type { SheetHeadProps } from './types'
import { SHEET_HEAD } from './constants'

const SheetHead = ({ children }: SheetHeadProps) => (
  <Text v="c1" style={styles.head}>
    {children}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  head: { color: PlatformColor('secondaryLabel'), paddingTop: SHEET_HEAD.paddingTop, paddingBottom: SHEET_HEAD.paddingBottom, paddingLeft: theme.spacing[4] },
}))

export default SheetHead
