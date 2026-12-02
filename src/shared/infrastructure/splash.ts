import * as SplashScreen from 'expo-splash-screen'

export const holdSplash = () => SplashScreen.preventAutoHideAsync()

export const hideSplash = () => SplashScreen.hideAsync().catch(() => undefined)
