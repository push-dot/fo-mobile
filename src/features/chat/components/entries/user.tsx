import { useState } from 'react'
import { useWindowDimensions } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useXlBoardText } from '@/shared/hooks/use-xl-chrome'
import { BUBBLE_CHROME, XL_CHAT_TRACKING, USER_LAYOUT } from '../../constants'
import { userBubbleMax } from '../../utils/bubble'
import type { UserBubbleProps } from '../../types'
import UserBubbleView from '../bubbles'
import FindText from '../header/find-text'
import Marked from '../header/marked'
import Appear from '../motion'

const UserBubble = ({ item }: UserBubbleProps) => {
  const maxWidth = userBubbleMax(useWindowDimensions().width, BUBBLE_CHROME.user)
  const xl = useXlBoardText()
  const [wrapped, setWrapped] = useState(false)
  return (
    <Appear kind="bubble" style={styles.bubble(maxWidth)}>
      <UserBubbleView attachment={item.attachment} minWidth={wrapped ? maxWidth : undefined}>
        <FindText itemId={item.id} v="b1" style={xl ? styles.textXl : styles.text} allowFontScaling={!xl} onTextLayout={(e) => setWrapped(e.nativeEvent.lines.length > 1)}>
          <Marked text={item.text} itemId={item.id} />
        </FindText>
      </UserBubbleView>
    </Appear>
  )
}

const styles = StyleSheet.create({
  bubble: (maxWidth: number) => ({ alignSelf: 'flex-end', maxWidth }),
  text: { lineHeight: USER_LAYOUT.textLineHeight },
  textXl: { fontSize: USER_LAYOUT.textXlFontSize, lineHeight: USER_LAYOUT.textXlLineHeight, letterSpacing: XL_CHAT_TRACKING },
})

export default UserBubble
