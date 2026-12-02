import { Text as RNText } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { MARK_PAD_EM } from '../../constants'
import type { MarkPadProps } from '../../types'

const MarkPad = ({ pt }: MarkPadProps) => <RNText style={styles.pad(pt)}>{'\xa0'}</RNText>

const styles = StyleSheet.create({
  pad: (pt: number) => ({ fontSize: pt / MARK_PAD_EM, letterSpacing: 0 }),
})

export default MarkPad
