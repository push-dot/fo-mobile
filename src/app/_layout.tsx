import { QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { queryClient, useAppStateFocus, useNetworkStatus, useSessionCacheReset } from '@/providers'
import { FlowStateProvider, ToastHost, noSelectionGrant } from '@/shared/components'
import { installErrorReporting } from '@/shared/infrastructure/error-reporting'
import { useSessionBootstrap, useSignedIn } from '@/features/auth'
import { SplashGate } from '@/features/home'
import { DesignThemeProvider, useThemeBootstrap, useThemeMode } from '@/theme'

installErrorReporting()

const RootLayout = () => {
  const ready = useSessionBootstrap()
  const themeReady = useThemeBootstrap()
  const signedIn = useSignedIn()
  const mode = useThemeMode()
  useAppStateFocus()
  useNetworkStatus()
  useSessionCacheReset()

  if (!ready || !themeReady) return null

  return (
    <DesignThemeProvider>
      <QueryClientProvider client={queryClient}>
        <FlowStateProvider>
          <SplashGate />
          <View style={styles.root} {...noSelectionGrant}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Protected guard={signedIn} redirectTo="/sign-in">
                <Stack.Screen name="(app)" />
              </Stack.Protected>
              <Stack.Protected guard={!signedIn}>
                <Stack.Screen name="sign-in" />
                <Stack.Screen name="phone" />
                <Stack.Screen name="verify-phone" />
                <Stack.Screen name="signup-terms" />
                <Stack.Screen name="terms-view" />
              </Stack.Protected>
            </Stack>
          </View>
          <ToastHost />
        </FlowStateProvider>
        <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      </QueryClientProvider>
    </DesignThemeProvider>
  )
}

const styles = StyleSheet.create(() => ({
  root: { flex: 1 },
}))

export { RootErrorBoundary as ErrorBoundary } from '@/shared/components'

export default RootLayout
