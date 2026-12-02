import * as ExpoLinking from 'expo-linking'
import * as WebBrowser from 'expo-web-browser'
import { Linking } from 'react-native'
import { OPENABLE_URL, WEB_URL } from './constants'

export const openBrowser = async (url: string) => {
  if (WEB_URL.test(url)) await WebBrowser.openBrowserAsync(url)
}

export const openAuthSession = (url: string, redirectUri: string) => WebBrowser.openAuthSessionAsync(url, redirectUri)

export const openUrl = async (url: string) => {
  if (OPENABLE_URL.test(url)) await Linking.openURL(url)
}

export const openSystemSettings = () => ExpoLinking.openSettings()
