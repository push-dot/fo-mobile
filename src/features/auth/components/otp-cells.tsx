import { TextInput, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { OTP_INPUT_LABEL, OTP_LENGTH, OTP_CELLS_LAYOUT } from '../constants'
import { otpDigits } from '../utils/auth-flow'
import OtpBoxes from './otp-boxes'
import type { OtpCellsProps } from '../types'

const OtpCells = ({ value, onChange, error }: OtpCellsProps) => (
  <View style={styles.wrap}>
    <OtpBoxes value={value} active={value.length < OTP_LENGTH ? value.length : null} error={error} />
    <TextInput
      accessibilityLabel={OTP_INPUT_LABEL}
      value={value}
      onChangeText={(next) => onChange(otpDigits(next))}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      autoComplete="sms-otp"
      maxLength={OTP_LENGTH}
      autoFocus
      caretHidden
      contextMenuHidden
      style={styles.input}
    />
  </View>
)

const styles = StyleSheet.create({
  wrap: { position: 'relative' },
  input: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, color: 'transparent', opacity: OTP_CELLS_LAYOUT.inputOpacity },
})

export default OtpCells
