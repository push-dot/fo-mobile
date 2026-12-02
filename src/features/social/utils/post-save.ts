import type { MenuAction } from '@/shared/components'
import { SAVE_COPY, SAVE_SYMBOL, ACTION_ICON } from '../constants'

export const saveMenuAction = (saved: boolean, onPress: () => void): MenuAction => ({
  key: 'save',
  label: saved ? SAVE_COPY.unsave : SAVE_COPY.save,
  systemImage: saved ? SAVE_SYMBOL.on : SAVE_SYMBOL.off,
  icon: ACTION_ICON.bookmark,
  onPress,
})
