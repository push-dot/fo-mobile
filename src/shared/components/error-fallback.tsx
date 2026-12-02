import { useEffect } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { hideSplash } from '@/shared/infrastructure'
import Button from './button'
import { RETRY_LABEL, SCREEN_FAILED } from './constants'
import Text from './text'
import type { ErrorFallbackProps } from './types'

const ErrorFallback = ({ onRetry }: ErrorFallbackProps) => {
  useEffect(() => {
    void hideSplash()
  }, [])

  return (
    <View style={styles.screen}>
      <Text v="h2" style={styles.title}>
        {SCREEN_FAILED}
      </Text>
      <Button label={RETRY_LABEL} onPress={onRetry} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: theme.spacing[4], paddingHorizontal: theme.spacing[5], backgroundColor: theme.colors.bg },
  title: { textAlign: 'center' },
}))

export default ErrorFallback
