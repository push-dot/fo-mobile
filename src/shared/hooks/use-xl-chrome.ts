import { useContext } from 'react'
import { useWindowDimensions } from 'react-native'
import { isXlBoardText, isXlScale, xlChrome } from '@/shared/utils'
import { XlGate } from '@/shared/components/xl-gate'

export const useXlBoardText = () => isXlBoardText(useWindowDimensions().fontScale)

export const useXlChrome = () => {
  const gate = useContext(XlGate)
  const fontScale = useWindowDimensions().fontScale
  const xl = gate === 'board' ? isXlBoardText(fontScale) : isXlScale(fontScale)
  return { xl, ...xlChrome(xl) }
}
