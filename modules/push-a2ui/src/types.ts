import type { NativeSyntheticEvent, StyleProp, ViewStyle } from 'react-native'

export type A2uiSurfaceViewProps = {
  messages: string[]
  theme: string
  interactive: boolean
  onAction?: (message: string) => void
  style?: StyleProp<ViewStyle>
}

export type NativeA2uiProps = Omit<A2uiSurfaceViewProps, 'onAction' | 'style'> & {
  onAction?: (event: NativeSyntheticEvent<{ message: string }>) => void
}
