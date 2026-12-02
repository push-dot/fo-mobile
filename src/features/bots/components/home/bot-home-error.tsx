import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { HOME_ERROR_TITLE, LOAD_ERROR_BODY, RETRY_LABEL, BOT_HOME_ERROR_LAYOUT } from '../../constants'
import type { BotHomeErrorProps } from '../../types'

const BotHomeError = ({ onRetry }: BotHomeErrorProps) => (
  <View accessibilityRole="alert" style={styles.wrap}>
    <Text v="h3" weight="700" style={styles.copy}>
      {HOME_ERROR_TITLE}
    </Text>
    <Text v="b2" color="t3" style={styles.copy}>
      {LOAD_ERROR_BODY}
    </Text>
    <Button label={RETRY_LABEL} variant="secondary" size="sm" onPress={onRetry} style={styles.button} />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  wrap: { paddingTop: BOT_HOME_ERROR_LAYOUT.wrapPaddingTop, paddingHorizontal: BOT_HOME_ERROR_LAYOUT.wrapPaddingHorizontal, gap: theme.spacing[2], alignItems: 'center' },
  copy: { textAlign: 'center' },
  button: { alignSelf: 'center', marginTop: theme.spacing[3] },
}))

export default BotHomeError
