import type { ReactNode } from 'react'
import { Platform } from 'react-native'
import { keepWordsWhole } from '@/shared/utils'
import { BOARD_TRACK } from './constants'
import type { JoinedWords } from './types'

export const boardTracking = (fontSize: number) => (fontSize < BOARD_TRACK.from ? -(Platform.OS === 'ios' ? BOARD_TRACK.iosEm : BOARD_TRACK.otherEm) * (BOARD_TRACK.from - fontSize) * fontSize : 0)

export const joinWords = (children: ReactNode): JoinedWords => {
  const parts = Array.isArray(children) ? children : [children]
  if (Platform.OS !== 'ios' || !parts.every((n) => typeof n === 'string' || typeof n === 'number')) return { children }
  const joined = parts.map((n) => (typeof n === 'string' ? keepWordsWhole(n) : n))
  return joined.some((n, i) => n !== parts[i]) ? { children: joined, label: parts.join('') } : { children }
}
