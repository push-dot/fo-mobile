import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { FIELD_RADIUS, OTP_BOX, OTP_LENGTH, OTP_BOXES_LAYOUT } from '../constants'
import type { OtpBoxesProps } from '../types'

const OtpBoxes = ({ value, active, error = false }: OtpBoxesProps) => (
  <View style={styles.row}>
    {Array.from({ length: OTP_LENGTH }, (_, index) => (
      <View key={index} style={[styles.box, active === index && (error ? styles.boxError : styles.boxActive)]}>
        {value[index] ? (
          <Text weight="800" style={styles.digit}>
            {value[index]}
          </Text>
        ) : active === index ? (
          <View style={styles.caret} />
        ) : null}
      </View>
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', gap: theme.spacing[2] },
  box: { flex: 1, height: OTP_BOX.height, borderRadius: FIELD_RADIUS, backgroundColor: theme.colors.bg2, borderWidth: OTP_BOXES_LAYOUT.boxBorderWidth, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  boxActive: { borderColor: theme.colors.ac },
  boxError: { borderColor: theme.colors.red },
  digit: { fontSize: OTP_BOX.digitSize, lineHeight: OTP_BOX.digitLine, fontVariant: ['tabular-nums'] },
  caret: { width: OTP_BOX.caretWidth, height: OTP_BOX.caretHeight, borderRadius: 1, backgroundColor: theme.colors.ac },
}))

export default OtpBoxes
