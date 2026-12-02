import { spacing } from '@/theme/tokens'
import { IOS_HOME_LIFT } from './constants'

export const composerPadding = (ios: boolean, bottomInset: number, keyboardUp: boolean) => ({
  paddingHorizontal: spacing[3],
  paddingTop: ios ? IOS_HOME_LIFT : spacing[2],
  paddingBottom: ios
    ? keyboardUp
      ? Math.max(bottomInset - IOS_HOME_LIFT, spacing[2])
      : bottomInset + IOS_HOME_LIFT
    : (keyboardUp ? 0 : bottomInset) + spacing[2],
})
