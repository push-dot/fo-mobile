import { Platform as WebPlatform } from 'react-native-web'

export * from 'react-native-web'

export const Platform = { ...WebPlatform, OS: 'ios', select: (spec: Record<string, unknown>) => spec.ios ?? spec.native ?? spec.default }
export const PlatformColor = (...names: string[]) => names[0]
export const DynamicColorIOS = (color: { light: string }) => color.light
