import { router } from 'expo-router'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { NativeTopBar } from '@/shared/components'
import type { SettingsShellProps } from '../types'
import { SETTINGS_SHELL_LAYOUT } from '../constants'

const SettingsShell = ({ title, children }: SettingsShellProps) => (
  <View style={styles.screen}>
    <NativeTopBar title={title} onBack={() => router.back()} />
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      {children}
    </ScrollView>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: { paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[5], paddingBottom: SETTINGS_SHELL_LAYOUT.contentPaddingBottom, gap: SETTINGS_SHELL_LAYOUT.contentGap },
}))

export default SettingsShell
