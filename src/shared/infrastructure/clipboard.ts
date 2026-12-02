import * as Clipboard from 'expo-clipboard'
import { Platform } from 'react-native'

export const copyText = (text: string) => Clipboard.setStringAsync(text)

export const readClipboard = async () => {
  if (Platform.OS === 'web') {
    const clip = globalThis.navigator?.clipboard
    if (!clip?.readText) return ''
    return clip.readText()
  }
  return Clipboard.getStringAsync()
}
