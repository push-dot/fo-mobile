import { Stack } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { ConsentPromptListener } from '@/features/chat'
import {
  fullPageOptions,
  modalOptions,
  sheetOptions,
  tintedSheetOptions,
} from '@/shared/navigation'
import { useColors } from '@/theme'

export const unstable_settings = { anchor: '(tabs)' }

const SignedInStack = () => {
  const c = useColors()
  return (
    <View style={styles.root}>
      <ConsentPromptListener />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ animation: 'none' }} />
        <Stack.Screen name="compose" options={{ presentation: 'modal' }} />
        <Stack.Screen name="docs/push/[id]/rename" options={sheetOptions(c)} />
        <Stack.Screen name="edit-profile/[section]" options={modalOptions(c)} />
        <Stack.Screen name="choice" options={sheetOptions(c)} />
        <Stack.Screen name="consent" options={sheetOptions(c)} />
        <Stack.Screen name="reconsent-terms" options={{ gestureEnabled: false }} />
        <Stack.Screen name="terms-view" options={fullPageOptions()} />
        <Stack.Screen name="quick-start/[key]" options={sheetOptions(c)} />
        <Stack.Screen name="quick-start/[key]/all" options={modalOptions(c)} />
        <Stack.Screen name="material-picker" options={sheetOptions(c)} />
        <Stack.Screen name="review" options={modalOptions(c)} />
        <Stack.Screen name="bots/[botId]/color" options={sheetOptions(c)} />
        <Stack.Screen name="bots/[botId]/allowed" options={sheetOptions(c)} />
        <Stack.Screen name="bots/[botId]/schedules" options={sheetOptions(c)} />
        <Stack.Screen name="bots/new" options={modalOptions(c)} />
        <Stack.Screen name="materials/index" options={modalOptions(c)} />
        <Stack.Screen name="materials/[kind]/[id]" options={sheetOptions(c)} />
        <Stack.Screen name="materials/link-add" options={sheetOptions(c)} />
        <Stack.Screen name="materials/pick" options={sheetOptions(c)} />
        <Stack.Screen name="materials/create-pick" options={sheetOptions(c)} />
        <Stack.Screen name="account" options={modalOptions(c)} />
        <Stack.Screen name="plan" options={fullPageOptions()} />
        <Stack.Screen name="job-filter" options={tintedSheetOptions(c)} />
        <Stack.Screen name="apply" options={sheetOptions(c)} />
        <Stack.Screen name="contact" options={sheetOptions(c)} />
        <Stack.Screen name="hub-filter" options={tintedSheetOptions(c)} />
        <Stack.Screen name="proposal" options={sheetOptions(c, 'fitToContents')} />
        <Stack.Screen name="activity/add-event" options={sheetOptions(c)} />
        <Stack.Screen name="activity/calendar" options={sheetOptions(c)} />
        <Stack.Screen name="settings/pick" options={sheetOptions(c)} />
        <Stack.Screen
          name="docs/[id]/to-profile"
          options={{ ...sheetOptions(c), contentStyle: { backgroundColor: c.bg } }}
        />
        <Stack.Screen name="docs/[id]/rename" options={sheetOptions(c)} />
        <Stack.Screen name="offers/[id]/reply" options={sheetOptions(c)} />
      </Stack>
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  root: { flex: 1 },
}))

export default SignedInStack
